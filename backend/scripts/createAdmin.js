import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import { env } from "../config/env.js";
import Admin from "../models/Admin.js";
import { hashPassword } from "../utils/passwordUtils.js";
try {
  if (!env.adminEmail || !env.adminPassword)
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env");
  await connectDatabase();
  const email = env.adminEmail.toLowerCase();
  let admin = await Admin.findOne({ email });
  const passwordHash = await hashPassword(env.adminPassword);
  if (admin) {
    admin.name = env.adminName;
    admin.passwordHash = passwordHash;
    await admin.save();
    console.log("Admin account updated");
  } else {
    await Admin.create({ name: env.adminName, email, passwordHash });
    console.log("Admin account created");
  }
  await mongoose.disconnect();
  process.exit(0);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
