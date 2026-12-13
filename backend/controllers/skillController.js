import mongoose from "mongoose";
import Skill from "../models/Skill.js";

// GET /api/skills
export async function listSkills(req, res) {
  try {
    const skills = await Skill.find().sort({
      sortOrder: 1,
      name: 1,
    });

    return res.status(200).json({ skills });
  } catch (error) {
    console.error("List skills error:", error);

    return res.status(500).json({
      message: "Failed to fetch skills",
    });
  }
}

// POST /api/skills
export async function createSkill(req, res) {
  try {
    const { name, category, level, sortOrder } = req.body;

    if (!name?.trim() || !category?.trim()) {
      return res.status(400).json({
        message: "Skill name and category are required",
      });
    }

    const skill = await Skill.create({
      name: name.trim(),
      category: category.trim(),
      level: level ?? 70,
      sortOrder: sortOrder ?? 0,
    });

    return res.status(201).json({
      message: "Skill created successfully",
      skill,
    });
  } catch (error) {
    console.error("Create skill error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "This skill already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Failed to create skill",
    });
  }
}

// PUT /api/skills/:id
export async function updateSkill(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid skill ID",
      });
    }

    const { name, category, level, sortOrder } = req.body;

    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (category !== undefined) updates.category = category.trim();
    if (level !== undefined) updates.level = level;
    if (sortOrder !== undefined) updates.sortOrder = sortOrder;

    const skill = await Skill.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    return res.status(200).json({
      message: "Skill updated successfully",
      skill,
    });
  } catch (error) {
    console.error("Update skill error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "This skill already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Failed to update skill",
    });
  }
}

// DELETE /api/skills/:id
export async function deleteSkill(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid skill ID",
      });
    }

    const skill = await Skill.findByIdAndDelete(id);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    return res.status(200).json({
      message: "Skill deleted successfully",
    });
  } catch (error) {
    console.error("Delete skill error:", error);

    return res.status(500).json({
      message: "Failed to delete skill",
    });
  }
}
