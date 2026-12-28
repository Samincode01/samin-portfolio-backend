import mongoose from "mongoose";

const resumeFileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: "resume_file",
      unique: true,
      immutable: true,
      select: false,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    contentType: {
      type: String,
      required: true,
      default: "application/pdf",
    },
    size: {
      type: Number,
      required: true,
      min: 1,
    },
    data: {
      type: Buffer,
      required: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

export const ResumeFile = mongoose.model("ResumeFile", resumeFileSchema);
