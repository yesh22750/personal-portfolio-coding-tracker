import { sendContactNotification } from "../services/emailService.js";

async function testEmail() {
  try {
    await sendContactNotification({
      name: "Portfolio Test",
      email: "test@example.com",
      subject: "Email Configuration Test",
      message: "Test notification from personal-portfolio-coding-tracker.",
    });

    console.log("Contact notification sent successfully!");
  } catch (error) {
    console.error("Email notification test failed:", error.message);
    process.exitCode = 1;
  }
}

testEmail();
