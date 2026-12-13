import nodemailer from "nodemailer";
import Contact from "../models/Contact.js";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.emailUser,
    pass: env.emailPass,
  },
});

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

export async function createContact(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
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

    // Save message in MongoDB first
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // Send Gmail notification
    try {
      if (!env.emailUser || !env.emailPass || !env.contactReceiver) {
        throw new Error("Email configuration is incomplete.");
      }

      await transporter.sendMail({
        from: `"Portfolio Contact" <${env.emailUser}>`,
        to: env.contactReceiver,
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
            <p style="white-space:pre-wrap;line-height:1.6;">${escapeHTML(cleanMessage)}</p>

            <hr style="border:0;border-top:1px solid #eae5dc;margin:20px 0;" />

            <p style="font-size:12px;color:#77716b;">
              Sent through your portfolio contact form.
            </p>
          </div>
        `,
      });

      return res.status(201).json({
        message: "Your message has been sent successfully!",
        emailSent: true,
        contactId: contact._id,
      });
    } catch (emailError) {
      console.error("Gmail notification failed:", emailError.message);

      return res.status(201).json({
        message: "Your message was saved, but email notification could not be sent.",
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