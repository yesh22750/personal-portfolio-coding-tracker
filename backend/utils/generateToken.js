import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
export default function generateToken(admin) {
  if (!env.jwtSecret) throw new Error("JWT_SECRET is not configured");
  return jwt.sign(
    { sub: admin._id.toString(), role: admin.role },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
      issuer: "portfolio-api",
      audience: "portfolio-admin",
    },
  );
}
