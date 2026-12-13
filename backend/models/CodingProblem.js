import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    platform: { type: String, default: "Other" },
    topic: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    problemUrl: String,
    solutionUrl: String,
    status: {
      type: String,
      enum: ["Solved", "Attempted", "Review"],
      default: "Solved",
    },
    solvedAt: { type: Date, default: Date.now },
    notes: String,
  },
  { timestamps: true },
);
export default mongoose.model("CodingProblem", schema);
