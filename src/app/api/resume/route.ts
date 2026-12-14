import { NextResponse } from "next/server";
import { getClientIp, getTrustedSiteOrigin, rateLimit, rateLimitResponse } from "@/lib/api-security";

const RESUME_FILENAME = "Hassan-Rashid-CV.pdf";
/** Static file in /public — fetched (not fs.readFile) so Turbopack NFT stays clean. */
const RESUME_PUBLIC_PATH = "/Hassan%20Rashid%20CV.pdf";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const limited = await rateLimit(`resume:${ip}`, 20, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec, "reason" in limited);

  try {
    const siteOrigin = getTrustedSiteOrigin(request);
    if (!siteOrigin) return new NextResponse("Resume unavailable", { status: 503 });
    const pdfUrl = new URL(RESUME_PUBLIC_PATH, siteOrigin);
    const pdfRes = await fetch(pdfUrl, { cache: "force-cache" });

    if (!pdfRes.ok) {
      return new NextResponse("PDF not found", { status: 404 });
    }

    const fileBuffer = await pdfRes.arrayBuffer();

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${RESUME_FILENAME}"`,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
      },
    });
  } catch (error) {
    console.error("Error serving PDF:", error);
    return new NextResponse("PDF not found", { status: 404 });
  }
}
