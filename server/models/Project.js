import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: {
      type: String,
      enum: ["Web development", "Backend and APIs", "Digital marketing"],
      default: "Web development",
    },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    tags: [{ type: String, trim: true }],
    liveUrl: { type: String, trim: true, default: "" },
    repoUrl: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
