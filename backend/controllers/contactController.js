import Contact from "../models/Contact.js";
import { env } from "../config/env.js";
import nodemailer from "nodemailer";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanMessage = String(message).trim();

    if (
      cleanName.length < 2 ||
      cleanName.length > 100 ||
      cleanMessage.length < 10 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid contact information.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Save contact message to MongoDB
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    });

    let emailSent = false;

    try {
      if (!env.emailUser || !env.emailPass || !env.contactReceiver) {
        throw new Error("Email configuration is missing.");
      }

      // Gmail SMTP transporter
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: env.emailUser,
          pass: env.emailPass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      const safeName = escapeHTML(cleanName);
      const safeEmail = escapeHTML(cleanEmail);
      const safeMessage = escapeHTML(cleanMessage).replace(/\n/g, "<br>");

      await transporter.sendMail({
        from: `"Portfolio Contact" <${env.emailUser}>`,
        to: env.contactReceiver,
        replyTo: cleanEmail,
        subject: `New Portfolio Contact Message from ${cleanName}`,
        text: `
New Portfolio Contact Message

Name: ${cleanName}
Email: ${cleanEmail}

Message:
${cleanMessage}
        `,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>New Portfolio Contact Message</h2>

            <p><strong>Name:</strong> ${safeName}</p>

            <p><strong>Email:</strong> ${safeEmail}</p>

            <p><strong>Message:</strong></p>

            <div style="
              padding: 15px;
              background: #f5f5f5;
              border-radius: 8px;
              line-height: 1.6;
            ">
              ${safeMessage}
            </div>

            <hr />

            <p>Sent from your Personal Portfolio website.</p>
          </div>
        `,
      });

      emailSent = true;

      console.log("Contact notification email sent successfully.");
    } catch (emailError) {
      console.error("Contact email notification failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? "Your message has been sent successfully!"
        : "Message saved, but email notification failed.",
      emailSent,
      contactId: contact._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your message. Please try again.",
    });
  }
};