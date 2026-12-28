import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institute: { type: String, required: true, trim: true },
    session: { type: String, required: true, trim: true },
    cgpa: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    isCurrent: { type: Boolean, default: false },
    description: { type: String, default: "", trim: true },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    isVisible: { type: Boolean, default: true, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

educationSchema.index({ isVisible: 1, order: 1 });

export const Education = mongoose.model("Education", educationSchema);
