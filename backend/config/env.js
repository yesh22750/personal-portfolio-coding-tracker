import "dotenv/config";

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",

  // MongoDB
  mongoUri: process.env.MONGODB_URI,

  // JWT Authentication
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

  // Frontend CORS
  clientUrls: (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((x) => x.trim()),

  // Admin
  adminName: process.env.ADMIN_NAME || "Yeshwanth A",
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,

  // GitHub
  githubUsername: process.env.GITHUB_USERNAME,
  githubToken: process.env.GITHUB_TOKEN,

  // Email notifications (Resend HTTPS API for Render free tier, SMTP fallback for local)
  resendApiKey: process.env.RESEND_API_KEY,
  resendFrom:
    process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  contactReceiver: process.env.CONTACT_RECEIVER,
};