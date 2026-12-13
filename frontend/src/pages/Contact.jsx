// import testEmail  from '.../scripts/testEmail.js';
import { useState } from "react";
import { sendContactMessage } from "../services/contactService";
import toast from "react-hot-toast";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      const result = await sendContactMessage(form);

      if (result.emailSent) {
        toast.success("Message sent successfully!");
      } else {
        toast.error("Message saved, but Gmail notification failed.");
      }

      setForm(initialForm);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to send your message. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="section-pad">
      <div className="container-wide max-w-3xl">
        <p className="eyebrow">CONTACT</p>

        <h1 className="display text-5xl font-extrabold mt-3">Let's connect.</h1>

        <p className="muted mt-4 mb-8">
          Have a question or an idea? Send a note.
        </p>

        <form onSubmit={handleSubmit} className="card p-7 grid gap-4">
          <input
            className="field"
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            maxLength={100}
            required
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="field"
            type="email"
            name="email"
            placeholder="Email address"
            autoComplete="email"
            maxLength={254}
            required
            value={form.email}
            onChange={handleChange}
          />

          <input
            className="field"
            type="text"
            name="subject"
            placeholder="Subject"
            maxLength={150}
            value={form.subject}
            onChange={handleChange}
          />

          <textarea
            className="field min-h-36"
            name="message"
            placeholder="Your message"
            maxLength={5000}
            required
            value={form.message}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={busy}
            className="btn-primary justify-center disabled:opacity-60"
          >
            {busy ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
