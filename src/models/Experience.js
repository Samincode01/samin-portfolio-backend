import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    location: { type: String, default: "", trim: true },
    employmentType: { type: String, default: "", trim: true },
    isCurrent: { type: Boolean, default: false },
    description: { type: String, default: "", trim: true },
    responsibilities: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    isVisible: { type: Boolean, default: true, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

experienceSchema.index({ isVisible: 1, order: 1 });

export const Experience = mongoose.model("Experience", experienceSchema);
