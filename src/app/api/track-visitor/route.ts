import { NextResponse } from "next/server";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/api-security";

/** Lightweight no-op tracker stub — avoids 404 HTML and spam. */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`track-visitor:${ip}`, 30, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ ok: true });
}
