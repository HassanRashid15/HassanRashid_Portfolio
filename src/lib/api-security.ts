import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { isIP } from "node:net";
import { resolveRateLimitBackendFailure } from "@/lib/rate-limit-fallback";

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
  // Only read a header that the deployment proxy is configured to overwrite.
  // Vercel supplies x-vercel-forwarded-for; self-hosted deployments can name
  // their trusted proxy header explicitly. Never fall back to a client header.
  const trustedHeader = process.env.TRUSTED_CLIENT_IP_HEADER?.trim().toLowerCase()
    || (process.env.VERCEL === "1" ? "x-vercel-forwarded-for" : "");
  if (!trustedHeader) return "unknown";

  const forwarded = request.headers.get(trustedHeader)?.split(",")[0]?.trim();
  return forwarded && isIP(forwarded) ? forwarded : "unknown";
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
): Promise<
  | { ok: true }
  | { ok: false; retryAfterSec: number }
  | { ok: false; retryAfterSec: number; reason: "unavailable" }
> {
  const upstash = getUpstashLimiter(limit, windowMs);
  if (!upstash) {
    return resolveRateLimitBackendFailure(
      process.env.NODE_ENV === "production",
      () => memoryRateLimit(key, limit, windowMs),
    );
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
    console.error("[rateLimit] Upstash error:", err);
    return resolveRateLimitBackendFailure(
      process.env.NODE_ENV === "production",
      () => memoryRateLimit(key, limit, windowMs),
    );
  }
}

export function rateLimitResponse(retryAfterSec: number, unavailable = false) {
  return NextResponse.json(
    {
      error: unavailable
        ? "Service is temporarily unavailable. Please try again later."
        : "Too many requests. Please try again later.",
    },
    {
      status: unavailable ? 503 : 429,
      headers: { "Retry-After": String(retryAfterSec) },
    },
  );
}

export type JsonObjectResult =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; reason: "invalid_json" | "too_large" };

/** Read a JSON object with a hard byte cap, including chunked requests. */
export async function readJsonObject(
  request: Request,
  maxBytes = 16 * 1024,
): Promise<JsonObjectResult> {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (contentType !== "application/json" && !contentType?.endsWith("+json")) {
    return { ok: false, reason: "invalid_json" };
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, reason: "too_large" };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, reason: "invalid_json" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "invalid_json" };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const parsed: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, reason: "invalid_json" };
    }
    return { ok: true, body: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, reason: "invalid_json" };
  }
}

export function jsonBodyErrorResponse(reason: "invalid_json" | "too_large") {
  return NextResponse.json(
    { error: reason === "too_large" ? "Request body too large" : "Invalid JSON body" },
    { status: reason === "too_large" ? 413 : 400 },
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

  if (!origin) {
    if (process.env.NODE_ENV !== "production") return null;
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let originValue: string;
  let requestOrigin: string;
  try {
    originValue = new URL(origin).origin;
    const host = request.headers.get("host");
    const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()
      || new URL(request.url).protocol.replace(":", "");
    if (!host || (protocol !== "http" && protocol !== "https")) throw new Error("Invalid request origin");
    requestOrigin = new URL(`${protocol}://${host}`).origin;
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (originValue !== requestOrigin) {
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

/** Use deployment configuration for public asset URLs; never trust a production Host header. */
export function getTrustedSiteOrigin(request: Request): string | null {
  const configured = process.env.PUBLIC_SITE_URL?.trim()
    || process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelHost = process.env.VERCEL_URL?.trim();
  const candidate = configured
    || (vercelHost ? (/^https?:\/\//i.test(vercelHost) ? vercelHost : `https://${vercelHost}`) : "")
    || (process.env.NODE_ENV === "production" ? "" : request.url);
  if (!candidate) return null;

  try {
    const url = new URL(candidate);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      url.username ||
      url.password ||
      (process.env.NODE_ENV === "production" && url.protocol !== "https:")
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}
