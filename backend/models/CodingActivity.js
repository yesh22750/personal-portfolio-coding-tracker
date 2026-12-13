import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    count: { type: Number, default: 0 },
    source: { type: String, default: "manual" },
  },
  { timestamps: true },
);
export default mongoose.model("CodingActivity", schema);
