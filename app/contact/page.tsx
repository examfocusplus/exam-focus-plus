import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Exam Focus Plus",
  description:
    "Contact Exam Focus Plus for questions, suggestions, PDF issues, corrections and educational support. Reach us through email or our contact form.",
  alternates: {
    canonical: "https://examfocusplus.in/contact",
  },
  openGraph: {
    title: "Contact Us | Exam Focus Plus",
    description:
      "Get in touch with Exam Focus Plus for questions, suggestions and support.",
    url: "https://examfocusplus.in/contact",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-4xl">

        <section className="mb-5 rounded-xl bg-gradient-to-r from-indigo-950 to-blue-800 p-5 text-white shadow-md sm:p-7">
          <p className="mb-2 text-sm font-semibold tracking-wide text-blue-200">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Contact Us
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100">
            Have a question, suggestion or need help with our study
            materials? Get in touch with Exam Focus Plus. We welcome
            your feedback and enquiries.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-gray-900">
            Get in Touch
          </h2>

          <div className="space-y-4">

            <div className="flex items-start gap-3">
              <span className="text-2xl">📧</span>
              <div>
                <h3 className="text-sm font-bold text-gray-800">
                  Email Address
                </h3>
                <a
                  href="mailto:deside.destination.tk23@gmail.com"
                  className="break-all text-sm text-blue-700 hover:underline"
                >
                  deside.destination.tk23@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <h3 className="text-sm font-bold text-gray-800">
                  Location
                </h3>
                <p className="text-sm text-gray-600">
                  Kerala, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 shrink-0 text-red-600"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
              <div>
                <h3 className="text-sm font-bold text-gray-800">
                  YouTube Channel
                </h3>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-700 hover:underline"
                >
                  Visit Exam Focus Plus on YouTube →
                </a>
              </div>
            </div>

          </div>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            Send Us a Message
          </h2>

          <p className="mb-4 text-sm leading-6 text-gray-600">
            Fill out the form below to send us your questions,
            suggestions, feedback or reports about website errors
            and PDF materials.
          </p>

          <form
            action="https://formsubmit.co/deside.destination.tk23@gmail.com"
            method="POST"
            className="space-y-3"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Contact Message - Exam Focus Plus"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="text"
              name="_honey"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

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
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
                name="subject"
                required
                defaultValue=""
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
                <option value="Content Correction">
                  Content Correction
                </option>
                <option value="Suggestion or Feedback">
                  Suggestion or Feedback
                </option>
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
                placeholder="Write your message here..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Send Message →
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <h2 className="mb-2 text-base font-bold text-blue-950">
            How We Can Help
          </h2>

          <p className="text-sm leading-6 text-blue-900">
            You can contact us regarding educational resources,
            examination updates, PDF download problems, incorrect links,
            content corrections or general suggestions. Your feedback
            helps us improve Exam Focus Plus.
          </p>
        </section>

      </div>
    </main>
  );
}