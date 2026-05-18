import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  try {
    console.log("[API/clear-cache] Triggering dynamic Next.js path cache revalidation...");

    // Revalidate dynamic and static static-page cache listings
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/project-detail");
    revalidatePath("/project-detail/[id]");

    console.log("[API/clear-cache] Core routes successfully revalidated.");
    return NextResponse.json({
      success: true,
      cleared: true,
      message: "Server static page caches successfully revalidated.",
    });
  } catch (error: any) {
    console.error("[API/clear-cache] Error processing cache revalidation:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: "Use POST to trigger cache revalidation." }, { status: 405 });
}
