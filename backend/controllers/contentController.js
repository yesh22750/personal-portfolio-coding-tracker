import Education from "../models/Education.js";
import Experience from "../models/Experience.js";
import Achievement from "../models/Achievement.js";
const handlers = (Model) => ({
  list: async (req, res) =>
    res.json({ items: await Model.find().sort({ createdAt: -1 }) }),
  create: async (req, res) =>
    res.status(201).json({ item: await Model.create(req.body) }),
  update: async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Record not found" });
    res.json({ item });
  },
  remove: async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record deleted" });
  },
});
export const education = handlers(Education);
export const experience = handlers(Experience);
export const achievements = handlers(Achievement);
