import CodingProblem from "../models/CodingProblem.js";
import Project from "../models/Project.js";
import Skill from "../models/Skill.js";
export async function overview(req, res) {
  const [problems, projects, skills] = await Promise.all([
    CodingProblem.countDocuments(),
    Project.countDocuments(),
    Skill.countDocuments(),
  ]);
  res.json({ overview: { problems, projects, skills } });
}
