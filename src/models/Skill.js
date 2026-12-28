import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    category: { type: String, required: true, trim: true, index: true },
    icon: { type: String, default: "code", trim: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

skillSchema.index({ category: 1, order: 1 });

export const Skill = mongoose.model("Skill", skillSchema);
