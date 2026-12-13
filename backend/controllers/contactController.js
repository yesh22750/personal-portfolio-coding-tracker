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

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: env.emailUser,
    pass: env.emailPass,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

export async function createContact(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: "Name, email and message are required.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject?.trim() || "Portfolio Contact";
    const cleanMessage = message.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        message: "Please provide a valid email address.",
      });
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Save contact message in MongoDB first.
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // Send notification using Gmail SMTP.
    try {
      const receiver = env.contactReceiver || env.emailUser;

      if (!env.emailUser || !env.emailPass || !receiver) {
        throw new Error("Gmail SMTP configuration is incomplete.");
      }

      const result = await transporter.sendMail({
        from: `"Portfolio Contact" <${env.emailUser}>`,
        to: receiver,
        replyTo: cleanEmail,
        subject: `Portfolio Message: ${cleanSubject}`,

        text: `
New message from your portfolio.

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
        `,

        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#382f2a;">
            <h2 style="color:#16866a;">New Portfolio Message</h2>

            <p><strong>Name:</strong> ${escapeHTML(cleanName)}</p>
            <p><strong>Email:</strong> ${escapeHTML(cleanEmail)}</p>
            <p><strong>Subject:</strong> ${escapeHTML(cleanSubject)}</p>

            <hr style="border:0;border-top:1px solid #eae5dc;margin:20px 0;" />

            <h3>Message</h3>

            <p style="white-space:pre-wrap;line-height:1.6;">
              ${escapeHTML(cleanMessage)}
            </p>

            <hr style="border:0;border-top:1px solid #eae5dc;margin:20px 0;" />

            <p style="font-size:12px;color:#77716b;">
              Sent through your portfolio contact form.
            </p>
          </div>
        `,
      });

      console.log("Gmail notification sent successfully:", result.messageId);

      return res.status(201).json({
        message: "Your message has been sent successfully!",
        emailSent: true,
        contactId: contact._id,
      });

    } catch (emailError) {
      console.error(
        "Gmail notification failed:",
        emailError.message
      );

      return res.status(201).json({
        message: "Message saved, but Gmail notification failed.",
        emailSent: false,
        contactId: contact._id,
      });
    }

  } catch (error) {
    console.error("Contact submission failed:", error);

    return res.status(500).json({
      message: "Unable to submit your message. Please try again later.",
    });
  }
}