import { NextRequest, NextResponse } from "next/server";
import { unlink } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const { imageUrl } = await request.json();

    // Only delete uploaded files (not the original project images)
    if (imageUrl && imageUrl.startsWith("/uploads/")) {
      const filepath = path.join(process.cwd(), "public", imageUrl);
      try {
        await unlink(filepath);
      } catch {
        // File might not exist, ignore
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 }
    );
  }
}
