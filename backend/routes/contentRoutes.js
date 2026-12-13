import { Router } from "express";
import {
  education,
  experience,
  achievements,
} from "../controllers/contentController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const r = Router();
for (const [path, h] of [
  ["education", education],
  ["experience", experience],
  ["achievements", achievements],
]) {
  r.get(`/${path}`, (req, res) => h.list(req, res));
  r.post(`/${path}`, requireAuth, (req, res) => h.create(req, res));
  r.put(`/${path}/:id`, requireAuth, (req, res) => h.update(req, res));
  r.delete(`/${path}/:id`, requireAuth, (req, res) => h.remove(req, res));
}
export default r;
