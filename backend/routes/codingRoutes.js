import { Router } from "express";
import * as c from "../controllers/codingController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { codingSchema } from "../validators/codingValidator.js";
const r = Router();
r.get("/problems", requireAuth, c.listProblems);
r.post("/problems", requireAuth, validateBody(codingSchema), c.createProblem);
r.put(
  "/problems/:id",
  requireAuth,
  validateBody(codingSchema.partial()),
  c.updateProblem,
);
r.delete("/problems/:id", requireAuth, c.deleteProblem);
r.get("/analytics", requireAuth, c.analytics);
export default r;
