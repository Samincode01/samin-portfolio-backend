import mongoose from "mongoose";

const allowedAdminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["owner", "admin"],
      default: "admin",
    },
    addedBy: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const AllowedAdmin = mongoose.model("AllowedAdmin", allowedAdminSchema);
