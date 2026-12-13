import { Router } from "express";
import {
  listSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../controllers/skillController.js";

import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

// Public
router.get("/", listSkills);

// Admin only
router.post("/", requireAuth, createSkill);
router.put("/:id", requireAuth, updateSkill);
router.delete("/:id", requireAuth, deleteSkill);

export default router;
