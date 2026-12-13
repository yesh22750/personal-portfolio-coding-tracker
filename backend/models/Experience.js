import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    company: String,
    role: String,
    startDate: Date,
    endDate: Date,
    description: String,
    highlights: [String],
  },
  { timestamps: true },
);
export default mongoose.model("Experience", schema);
