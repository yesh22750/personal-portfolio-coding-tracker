import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    title: String,
    issuer: String,
    issueDate: Date,
    credentialUrl: String,
    kind: {
      type: String,
      enum: ["Achievement", "Certification"],
      default: "Achievement",
    },
    description: String,
  },
  { timestamps: true },
);
export default mongoose.model("Achievement", schema);
