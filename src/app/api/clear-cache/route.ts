import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  try {
    // Revalidate dynamic and static page cache listings
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/project-detail");
    revalidatePath("/project-detail/[id]");

    return NextResponse.json({
      success: true,
      cleared: true,
      message: "Server static page caches successfully revalidated.",
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    console.error("[API/clear-cache] Error processing cache revalidation:", error);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: "Use POST to trigger cache revalidation." }, { status: 405 });
}
