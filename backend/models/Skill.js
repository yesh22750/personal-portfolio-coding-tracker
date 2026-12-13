import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      enum: [
        "Programming Languages",
        "Frontend",
        "Backend",
        "Database",
        "Developer Tools",
        "System Design",
        "Cloud & DevOps",
        "AI & GenAI",
      ],
    },

    level: {
      type: Number,
      min: 0,
      max: 100,
      default: 70,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Skill", schema);
