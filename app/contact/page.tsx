import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Exam Focus Plus",
  description:
    "Contact Exam Focus Plus for questions, suggestions, PDF issues, corrections and educational support.",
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

        <section className="mb-4 rounded-xl bg-gradient-to-r from-indigo-950 to-blue-800 p-5 text-white shadow-md sm:p-7">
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
                <p className="text-sm text-gray-600">Kerala, India</p>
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

        <ContactForm />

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