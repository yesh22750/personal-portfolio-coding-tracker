import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import Admin from "../models/Admin.js";

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.portfolio_token;

    if (!token) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const payload = jwt.verify(token, env.jwtSecret, {
      issuer: "portfolio-api",
      audience: "portfolio-admin",
    });

    if (payload.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    const admin = await Admin.findById(payload.sub).select(
      "_id name email role",
    );

    if (!admin) {
      return res.status(401).json({
        message: "Admin account not found",
      });
    }

    req.admin = admin;
    return next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired session",
    });
  }
}
