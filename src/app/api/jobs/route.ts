import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Job from "@/models/Job";

// GET all active jobs
export async function GET() {
  try {
    await connectDB();
    const jobs = await Job.find({ isActive: true }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, jobs }, { status: 200 });
  } catch (error) {
    console.error("GET /api/jobs error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

// POST create a new job (admin only)
export async function POST(req: NextRequest) {
  try {
    // Simple secret check
    const secret = req.headers.get("x-admin-secret");
    if (secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await req.json();
    const { title, department, location, count, description } = body;

    if (!title) {
      return NextResponse.json(
        { success: false, message: "Job title is required" },
        { status: 400 }
      );
    }

    const job = await Job.create({
      title,
      department: department || "General",
      location: location || "Jaipur",
      count: count || 1,
      description: description || "",
      isActive: true,
    });

    return NextResponse.json({ success: true, job }, { status: 201 });
  } catch (error) {
    console.error("POST /api/jobs error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create job" },
      { status: 500 }
    );
  }
}
