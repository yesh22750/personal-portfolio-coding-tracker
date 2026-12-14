import nodemailer from "nodemailer";
import { env } from "../config/env.js";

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

function buildContactEmailPayload({ name, email, subject, message }) {
  const safeName = escapeHTML(name);
  const safeEmail = escapeHTML(email);
  const safeSubject = escapeHTML(subject);
  const safeMessage = escapeHTML(message).replace(/\n/g, "<br>");

  return {
    subject: `Portfolio Message: ${subject}`,
    text: [
      "New Portfolio Contact Message",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #382f2a;">
        <h2 style="color: #16866a;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: 0; border-top: 1px solid #eae5dc; margin: 16px 0;" />
        <p><strong>Message:</strong></p>
        <div style="padding: 15px; background: #f5f5f5; border-radius: 8px; line-height: 1.6;">
          ${safeMessage}
        </div>
        <hr style="border: 0; border-top: 1px solid #eae5dc; margin: 16px 0;" />
        <p style="font-size: 12px; color: #77716b;">Sent from your Personal Portfolio website.</p>
      </div>
    `,
  };
}

/**
 * Send a contact notification over HTTPS (Resend) when RESEND_API_KEY is set,
 * falling back to Gmail SMTP via Nodemailer for local environments.
 */
export async function sendContactNotification({ name, email, subject, message }) {
  const receiver = env.contactReceiver || env.emailUser || env.adminEmail;

  if (!receiver) {
    throw new Error(
      "Contact receiver email is missing. Set CONTACT_RECEIVER.",
    );
  }

  const content = buildContactEmailPayload({ name, email, subject, message });

  if (env.resendApiKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.resendFrom,
        to: [receiver],
        reply_to: email,
        subject: content.subject,
        text: content.text,
        html: content.html,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Resend API error (${response.status}): ${errorBody}`);
    }

    return response.json();
  }

  if (!env.emailUser || !env.emailPass) {
    throw new Error(
      "Email configuration is missing. Set RESEND_API_KEY (recommended on Render) or EMAIL_USER and EMAIL_PASS.",
    );
  }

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

  return transporter.sendMail({
    from: `"Portfolio Contact" <${env.emailUser}>`,
    to: receiver,
    replyTo: email,
    subject: content.subject,
    text: content.text,
    html: content.html,
  });
}
