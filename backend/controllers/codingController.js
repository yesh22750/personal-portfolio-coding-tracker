import CodingProblem from "../models/CodingProblem.js";
export async function listProblems(req, res) {
  const { topic, difficulty } = req.query;
  const filter = {};
  if (topic) filter.topic = topic;
  if (difficulty) filter.difficulty = difficulty;
  res.json({
    problems: await CodingProblem.find(filter).sort({
      solvedAt: -1,
      createdAt: -1,
    }),
  });
}
export async function createProblem(req, res) {
  const p = await CodingProblem.create(req.body);
  res.status(201).json({ problem: p });
}
export async function updateProblem(req, res) {
  const p = await CodingProblem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!p) return res.status(404).json({ message: "Problem not found" });
  res.json({ problem: p });
}
export async function deleteProblem(req, res) {
  const p = await CodingProblem.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: "Problem not found" });
  res.json({ message: "Problem deleted" });
}
export async function analytics(req, res) {
  const rows = await CodingProblem.aggregate([
    { $group: { _id: "$difficulty", count: { $sum: 1 } } },
  ]);
  const topics = await CodingProblem.aggregate([
    { $group: { _id: "$topic", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
  res.json({
    difficulty: rows,
    topics,
    total: await CodingProblem.countDocuments(),
  });
}
