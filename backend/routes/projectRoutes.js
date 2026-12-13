import { Router } from "express";
import * as c from "../controllers/projectController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const r = Router();
r.get("/", c.listProjects);
r.post("/", requireAuth, c.createProject);
r.put("/:id", requireAuth, c.updateProject);
r.delete("/:id", requireAuth, c.deleteProject);
export default r;
