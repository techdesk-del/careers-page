import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// GET all applications (Admin protected)
export async function GET(req: NextRequest) {
  try {
    const secret = req.headers.get("x-admin-secret");
    if (secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const applications = await Application.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, applications }, { status: 200 });
  } catch (error) {
    console.error("GET /api/applications error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}

// POST submit a new job application with resume file
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const position = formData.get("position") as string;
    const location = (formData.get("location") as string) || "Jaipur";
    const message = (formData.get("message") as string) || "";
    const resumeFile = formData.get("resume") as File | null;

    if (!name || !email || !phone || !position) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields (Name, Email, Phone, Position)." },
        { status: 400 }
      );
    }

    if (!resumeFile || typeof resumeFile === "string") {
      return NextResponse.json(
        { success: false, message: "Please upload your resume (PDF/DOC/DOCX/Image)." },
        { status: 400 }
      );
    }

    // Process and save resume file
    const bytes = await resumeFile.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize original filename and add unique timestamp prefix
    const originalName = resumeFile.name || "resume.pdf";
    const extension = path.extname(originalName) || ".pdf";
    const baseName = path
      .basename(originalName, extension)
      .replace(/[^a-zA-Z0-9_-]/g, "_");
    const uniqueFileName = `${Date.now()}_${baseName}${extension}`;

    // Target directory: public/uploads/resumes
    const uploadDir = path.join(process.cwd(), "public", "uploads", "resumes");
    await mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, uniqueFileName);
    await writeFile(filePath, buffer);

    const resumeUrl = `/uploads/resumes/${uniqueFileName}`;

    await connectDB();
    const application = await Application.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      position: position.trim(),
      location: location.trim(),
      message: message.trim(),
      resumeUrl,
      resumeOriginalName: originalName,
      resumeMimeType: resumeFile.type || "application/pdf",
      resumeSize: resumeFile.size || buffer.length,
      status: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully!",
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/applications error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
