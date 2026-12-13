import { Router } from "express";

import { login, currentUser, logout } from "../controllers/authController.js";

const router = Router();

router.post("/login", login);

// Public session check: returns user:null when not logged in.
router.get("/me", currentUser);

// Logout must work even if the session has expired.
router.post("/logout", logout);

export default router;
