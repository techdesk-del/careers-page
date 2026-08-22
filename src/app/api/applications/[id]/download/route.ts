import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import { readFile } from "fs/promises";
import path from "path";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const secret = req.headers.get("x-admin-secret") || req.nextUrl.searchParams.get("secret");
    if (secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const application = await Application.findById(id);

    if (!application || !application.resumeUrl) {
      return NextResponse.json({ success: false, message: "Resume not found" }, { status: 404 });
    }

    const filePath = path.join(process.cwd(), "public", application.resumeUrl);
    const fileBuffer = await readFile(filePath);

    const filename = application.resumeOriginalName || path.basename(application.resumeUrl);
    const contentType = application.resumeMimeType || "application/octet-stream";

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`,
        "Content-Length": fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("GET /api/applications/[id]/download error:", error);
    return NextResponse.json({ success: false, message: "Failed to download resume" }, { status: 500 });
  }
}
