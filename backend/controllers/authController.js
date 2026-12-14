import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import { comparePassword } from "../utils/passwordUtils.js";
import generateToken from "../utils/generateToken.js";
import { env } from "../config/env.js";

const isProduction = env.nodeEnv === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const admin = await Admin.findOne({
    email: email.toLowerCase().trim(),
  });

  if (!admin || !(await comparePassword(password, admin.passwordHash))) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = generateToken(admin);

  res.cookie("portfolio_token", token, cookieOptions);

  return res.json({
    message: "Login successful",
    user: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
}

export async function currentUser(req, res) {
  try {
    const token = req.cookies?.portfolio_token;

    // Public visitor without a login session.
    if (!token) {
      return res.status(200).json({
        user: null,
      });
    }

    const payload = jwt.verify(token, env.jwtSecret, {
      issuer: "portfolio-api",
      audience: "portfolio-admin",
    });

    if (payload.role !== "admin") {
      return res.status(200).json({
        user: null,
      });
    }

    const admin = await Admin.findById(payload.sub).select(
      "_id name email role",
    );

    if (!admin) {
      return res.status(200).json({
        user: null,
      });
    }

    return res.status(200).json({
      user: admin,
    });
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(200).json({
        user: null,
      });
    }

    console.error("Session restoration error:", error);

    return res.status(500).json({
      message: "Unable to restore session",
    });
  }
}

export function logout(req, res) {
  res.clearCookie("portfolio_token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });

  return res.json({
    message: "Logged out successfully",
  });
}
