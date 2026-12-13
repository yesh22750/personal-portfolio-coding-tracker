import nodemailer from "nodemailer";
import { env } from "../config/env.js";

async function testEmail() {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: env.emailUser,
        pass: env.emailPass,
      },
    });

    await transporter.verify();

    console.log("Gmail SMTP connection successful!");
    console.log("Ready to send portfolio contact notifications.");
  } catch (error) {
    console.error("Gmail connection failed:", error.message);
    process.exitCode = 1;
  }
}

testEmail();