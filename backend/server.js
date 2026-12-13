import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";
import { corsOptions } from "./config/cors.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import codingRoutes from "./routes/codingRoutes.js";
import githubRoutes from "./routes/githubRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

const app = express();
app.set("trust proxy", 1);


app.disable("x-powered-by");

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

let databaseConnection;

async function ensureDatabaseConnection() {
  if (!databaseConnection) {
    databaseConnection = connectDatabase().catch((error) => {
      databaseConnection = null;
      throw error;
    });
  }

  await databaseConnection;
}

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "personal-portfolio-coding-tracker-api",
  });
});

app.use(async (req, res, next) => {
  try {
    await ensureDatabaseConnection();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/coding", codingRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/content", contentRoutes);

app.use(notFound);
app.use(errorHandler);

if (!process.env.VERCEL) {
  app.listen(env.port, async () => {
    console.log(`API listening on port ${env.port}`);

    try {
      await ensureDatabaseConnection();
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
    }
  });
}

export default app;