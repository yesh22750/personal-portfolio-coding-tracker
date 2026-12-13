import { Router } from "express";
import { overview } from "../controllers/dashboardController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const r = Router();
r.get("/overview", requireAuth, overview);
export default r;
