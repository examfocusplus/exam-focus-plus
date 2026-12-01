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
      "Get in touch with Exam Focus Plus for educational support, feedback and website-related queries.",
    url: "https://examfocusplus.in/contact",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-5">
      <section className="mb-4 rounded-xl bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-900 p-5 text-white">
        <h1 className="mb-2 text-2xl font-bold">
          Contact Us
        </h1>
        <p className="text-sm leading-6 text-blue-100">
          Have a question, suggestion or problem with a PDF or website link?
          Contact Exam Focus Plus. We are happy to hear from you.
        </p>
      </section>

      <ContactForm />

      <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-bold text-gray-900">
          Contact Information
        </h2>

        <div className="space-y-3 text-sm text-gray-700">
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:deside.destination.tk23@gmail.com"
              className="font-medium text-blue-700 hover:underline"
            >
              deside.destination.tk23@gmail.com
            </a>
          </p>

          <p>
            <strong>Location:</strong> Kerala, India
          </p>

          <p>
            <strong>YouTube:</strong>{" "}
            <a
              href="https://www.youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-red-700 hover:underline"
            >
              ▶️ Exam Focus Plus
            </a>
          </p>
        </div>
      </section>

      <p className="text-center text-xs leading-5 text-gray-500">
        We welcome your feedback and suggestions to improve Exam Focus Plus.
      </p>
    </main>
  );
}