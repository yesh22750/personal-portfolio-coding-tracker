import { env } from "./env.js";

const allowedOrigins = new Set(
  [
    ...env.clientUrls,
    "https://personal-portfolio-application-iota.vercel.app",
  ].map((url) => url.trim().replace(/\/+$/, "")),
);

export const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin.trim().replace(/\/+$/, ""))) {
      return callback(null, true);
    }

    console.error("[CORS] Rejected origin:", origin);
    console.error("[CORS] Allowed origins:", [...allowedOrigins]);

    return callback(new Error("Origin not allowed by CORS"));
  },

  credentials: true,

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  allowedHeaders: ["Content-Type", "X-CSRF-Token"],
};
