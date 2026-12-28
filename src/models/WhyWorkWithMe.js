import mongoose from "mongoose";

const whyWorkWithMeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    icon: { type: String, required: true, trim: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const WhyWorkWithMe = mongoose.model("WhyWorkWithMe", whyWorkWithMeSchema);
