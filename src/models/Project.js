import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    thumbnail: { type: String, required: true, trim: true },
    techStack: { type: [String], default: [] },
    category: { type: String, required: true, trim: true, index: true },
    liveUrl: { type: String, default: "", trim: true },
    githubUrl: { type: String, default: "", trim: true },
    details: { type: String, default: "", trim: true },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

projectSchema.index({ isFeatured: 1, order: 1 });

export const Project = mongoose.model("Project", projectSchema);
