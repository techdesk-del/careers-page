import mongoose, { Schema, Document, Model } from "mongoose";

export interface IApplication extends Document {
  name: string;
  email: string;
  phone: string;
  position: string;
  location: string;
  message?: string;
  resumeUrl: string;
  resumeOriginalName: string;
  resumeMimeType: string;
  resumeSize: number;
  status: "Pending" | "Reviewed" | "Shortlisted" | "Rejected";
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    name: {
      type: String,
      required: [true, "Applicant name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    position: {
      type: String,
      required: [true, "Job position is required"],
      trim: true,
    },
    location: {
      type: String,
      default: "Jaipur",
      trim: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    resumeUrl: {
      type: String,
      required: [true, "Resume file URL is required"],
    },
    resumeOriginalName: {
      type: String,
      required: [true, "Original filename is required"],
    },
    resumeMimeType: {
      type: String,
      default: "application/pdf",
    },
    resumeSize: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Shortlisted", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent model re-compilation during development hot-reload
const Application: Model<IApplication> =
  mongoose.models.Application ?? mongoose.model<IApplication>("Application", ApplicationSchema);

export default Application;
