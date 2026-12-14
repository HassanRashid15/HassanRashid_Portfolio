import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { buildCspHeader } from "@/lib/csp";

const MUTATING = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function applyApiGuards(request: NextRequest, requestHeaders: Headers) {
  const requestId = crypto.randomUUID();
  requestHeaders.set("x-request-id", requestId);

  if (!MUTATING.has(request.method)) {
    return { ok: true as const, requestId };
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false as const,
        response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
      };
    }
    return { ok: true as const, requestId };
  }

  try {
    const host = request.headers.get("host");
    const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()
      || new URL(request.url).protocol.replace(":", "");
    if (!host || (protocol !== "http" && protocol !== "https")) throw new Error("Invalid request origin");
    if (new URL(origin).origin !== new URL(`${protocol}://${host}`).origin) {
      return {
        ok: false as const,
        response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
      };
    }
  } catch {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return { ok: true as const, requestId };
}

/**
 * Next.js 16 proxy:
 * - Per-request CSP nonce (no script-src 'unsafe-inline')
 * - API same-origin guards + request ids
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api/");

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCspHeader(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  let requestId: string | undefined;

  if (isApi) {
    const guard = applyApiGuards(request, requestHeaders);
    if (!guard.ok) return guard.response;
    requestId = guard.requestId;
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", csp);
  if (requestId) response.headers.set("x-request-id", requestId);

  return response;
}

export const config = {
  matcher: [
    // Pages (skip static assets + prefetches)
    {
      source: "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|xml|woff2?)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
    // API routes (always)
    "/api/:path*",
  ],
};
