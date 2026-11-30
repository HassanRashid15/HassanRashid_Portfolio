import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

type RateBucket = { count: number; resetAt: number };

/** Best-effort in-memory limiter (per server instance). Used when Upstash is not configured. */
const rateBuckets = new Map<string, RateBucket>();

const upstashLimiters = new Map<string, Ratelimit>();

function getUpstashLimiter(limit: number, windowMs: number): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  const key = `${limit}:${windowMs}`;
  let limiter = upstashLimiters.get(key);
  if (!limiter) {
    const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
    limiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(limit, `${windowSec} s`),
      prefix: "portfolio-rl",
      analytics: false,
    });
    upstashLimiters.set(key, limiter);
  }
  return limiter;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function memoryRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  if (bucket.count >= limit) {
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { ok: true };
}

/**
 * Rate limit with Upstash Redis when configured (shared across Vercel instances).
 * Falls back to in-memory limiting for local/dev.
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ ok: true } | { ok: false; retryAfterSec: number }> {
  const upstash = getUpstashLimiter(limit, windowMs);
  if (!upstash) {
    return memoryRateLimit(key, limit, windowMs);
  }

  try {
    const result = await upstash.limit(key);
    if (result.success) return { ok: true };
    const retryAfterSec = Math.max(
      1,
      Math.ceil((result.reset - Date.now()) / 1000),
    );
    return { ok: false, retryAfterSec };
  } catch (err) {
    console.error("[rateLimit] Upstash error, falling back to memory:", err);
    return memoryRateLimit(key, limit, windowMs);
  }
}

export function rateLimitResponse(retryAfterSec: number) {
  return NextResponse.json(
    { error: "Too many requests. Please try again later." },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSec) },
    },
  );
}

/** Generic client-facing error — never forward upstream/provider messages. */
export function safeErrorResponse(
  status: number,
  clientMessage: string,
  logLabel: string,
  err?: unknown,
) {
  if (err !== undefined) {
    console.error(`[${logLabel}]`, err);
  }
  return NextResponse.json({ error: clientMessage }, { status });
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/\0/g, "").trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return EMAIL_RE.test(email);
}

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

/** True if any known honeypot field was filled (bots / autofill traps). */
export function hasFilledHoneypot(body: Record<string, unknown>): boolean {
  return (
    isHoneypotFilled(body.website) ||
    isHoneypotFilled(body.company_url) ||
    isHoneypotFilled(body.hp_field)
  );
}

/** Quiet success used when honeypot trips (do not tip off bots). */
export function honeypotOkResponse() {
  return NextResponse.json({ success: true });
}

/**
 * Require same-origin for mutating API calls.
 * Allows missing Origin only in non-production (curl/Postman local testing).
 */
export function assertSameOrigin(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin) {
    if (process.env.NODE_ENV !== "production") return null;
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!host) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (originHost !== host) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return null;
}

/**
 * Only allow same-origin relative asset paths or absolute URLs on this request's host.
 * Blocks external image URLs (tracking / phishing via email clients).
 */
export function normalizeAllowedAssetUrl(
  raw: string,
  requestOrigin: string,
): string {
  if (!raw) return "";

  if (raw.startsWith("/") && !raw.startsWith("//")) {
    // Disallow path tricks
    if (raw.includes("\\") || raw.includes("..")) return "";
    return `${requestOrigin}${raw}`;
  }

  try {
    const url = new URL(raw);
    const allowed = new URL(requestOrigin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    if (url.host !== allowed.host) return "";
    return url.toString();
  } catch {
    return "";
  }
}
