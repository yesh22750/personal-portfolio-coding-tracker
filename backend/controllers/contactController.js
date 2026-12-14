import Contact from "../models/Contact.js";
import { sendContactNotification } from "../services/emailService.js";

/**
 * Validate, persist, and notify on public contact form submissions.
 */
export async function createContact(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanSubject = subject ? String(subject).trim() || "Portfolio Contact" : "Portfolio Contact";
    const cleanMessage = String(message).trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Save contact message to MongoDB first so messages are never lost.
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    let emailSent = false;

    try {
      await sendContactNotification({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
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
}
