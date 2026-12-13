import Project from "../models/Project.js";
export async function listProjects(req, res) {
  res.json({
    projects: await Project.find().sort({ sortOrder: 1, createdAt: -1 }),
  });
}
export async function createProject(req, res) {
  res.status(201).json({ project: await Project.create(req.body) });
}
export async function updateProject(req, res) {
  const p = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!p) return res.status(404).json({ message: "Project not found" });
  res.json({ project: p });
}
export async function deleteProject(req, res) {
  const p = await Project.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: "Project not found" });
  res.json({ message: "Project deleted" });
}
