import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  try {
    console.log("[API/cache-clear] Triggering server static route cache revalidation...");

    // Revalidate static page paths
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/project-detail");
    revalidatePath("/project-detail/[id]");

    console.log("[API/cache-clear] Caches cleared successfully.");
    return NextResponse.json({
      success: true,
      cleared: true,
      message: "Server static page caches successfully revalidated.",
    });
  } catch (error: any) {
    console.error("[API/cache-clear] Error processing cache revalidation:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: "Use POST to trigger cache revalidation." }, { status: 405 });
}
