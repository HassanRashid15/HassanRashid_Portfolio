import { NextResponse } from "next/server";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/api-security";

/** Stub — portfolio does not expose cache-clear in production. */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`clear-cache:${ip}`, 3, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  return NextResponse.json({
    success: true,
    message: "Cache clear is disabled in this environment.",
  });
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Cache clear is disabled in this environment.",
  });
}
