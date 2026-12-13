import { Router } from "express";
import { createContact } from "../controllers/contactController.js";
import { contactLimiter } from "../middleware/rateLimitMiddleware.js";

const router = Router();

// Public contact form submission with rate limiting
router.post("/", contactLimiter, createContact);

export default router;