import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import { unlink } from "fs/promises";
import path from "path";

// PATCH — update application status (e.g. Reviewed, Shortlisted, Rejected)
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const secret = req.headers.get("x-admin-secret");
    if (secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const body = await req.json();

    const application = await Application.findByIdAndUpdate(
      id,
      { status: body.status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return NextResponse.json({ success: false, message: "Application not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, application }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/applications/[id] error:", error);
    return NextResponse.json({ success: false, message: "Failed to update application" }, { status: 500 });
  }
}

// DELETE — delete application and associated resume file
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const secret = req.headers.get("x-admin-secret");
    if (secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return NextResponse.json({ success: false, message: "Application not found" }, { status: 404 });
    }

    // Try deleting resume file from public directory
    if (application.resumeUrl) {
      try {
        const filePath = path.join(process.cwd(), "public", application.resumeUrl);
        await unlink(filePath);
      } catch (err) {
        console.warn("Could not delete resume file from disk:", err);
      }
    }

    return NextResponse.json({ success: true, message: "Application deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/applications/[id] error:", error);
    return NextResponse.json({ success: false, message: "Failed to delete application" }, { status: 500 });
  }
}
