import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    institution: String,
    qualification: String,
    field: String,
    startDate: Date,
    endDate: Date,
    description: String,
  },
  { timestamps: true },
);
export default mongoose.model("Education", schema);
