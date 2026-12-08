"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", "6d823dba-8db2-499e-ae54-b6d62809b7aa");
    formData.append("subject", "New Contact Message - Exam Focus Plus");
    formData.append("from_name", "Exam Focus Plus Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("Your message has been sent successfully. Thank you!");
        form.reset();
      } else {
        setStatus(
          result.message || "Unable to send your message. Please try again."
        );
      }
    } catch {
      setStatus("Something went wrong. Please try again later.");
    }

    setLoading(false);
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-2 text-xl font-bold text-gray-900">
        Send Us a Message
      </h2>

      <p className="mb-4 text-sm leading-6 text-gray-600">
        Fill out the form below to send us your questions, suggestions,
        feedback, or reports about website errors and PDF materials.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            maxLength={100}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            maxLength={150}
            placeholder="Enter your email address"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            Subject
          </label>
          <select
            id="contact-subject"
            name="topic"
            required
            defaultValue=""
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="" disabled>
              Select a subject
            </option>
            <option value="General Enquiry">General Enquiry</option>
            <option value="Question Paper or PDF Issue">
              Question Paper or PDF Issue
            </option>
            <option value="Website Error or Broken Link">
              Website Error or Broken Link
            </option>
            <option value="Content Correction">Content Correction</option>
            <option value="Suggestion or Feedback">Suggestion or Feedback</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            Your Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            placeholder="Write your message here (include class, subject, or link details if reporting an issue)..."
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message →"}
        </button>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm font-medium text-blue-900"
          >
            {status}
          </p>
        )}
      </form>
    </section>
  );
}