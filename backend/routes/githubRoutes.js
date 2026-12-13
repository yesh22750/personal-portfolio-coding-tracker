import { Router } from "express";
import { profile, repos } from "../controllers/githubController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const r = Router();
r.get("/profile", requireAuth, profile);
r.get("/repos", requireAuth, repos);
export default r;
