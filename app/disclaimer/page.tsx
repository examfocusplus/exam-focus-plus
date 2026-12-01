import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | Exam Focus Plus",
  description:
    "Read the Exam Focus Plus disclaimer about educational information, exam schedules, study materials, PDF resources and external website links.",
  alternates: {
    canonical: "https://examfocusplus.in/disclaimer",
  },
  openGraph: {
    title: "Disclaimer | Exam Focus Plus",
    description:
      "Important information about the accuracy and use of educational resources provided by Exam Focus Plus.",
    url: "https://examfocusplus.in/disclaimer",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-5">
      <section className="mb-4 rounded-xl bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-900 p-5 text-white">
        <h1 className="mb-2 text-2xl font-bold">
          Disclaimer
        </h1>
        <p className="text-sm leading-6 text-blue-100">
          Important information about the educational content and resources
          available on Exam Focus Plus.
        </p>
      </section>

      <div className="space-y-3 text-sm leading-6 text-gray-700">
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            1. General Information
          </h2>
          <p>
            The information provided on Exam Focus Plus is intended for
            general educational and informational purposes. We publish
            examination timetables, syllabus portions, previous year question
            papers and other study resources to support students in their
            exam preparation.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            2. Accuracy of Information
          </h2>
          <p>
            We make reasonable efforts to provide useful and accurate
            educational information. However, we do not guarantee that all
            information is complete, current or error-free. Examination
            dates, timetables, syllabus portions and other academic details
            may change. Students should verify important information with
            their school, teachers or official education authorities before
            making decisions.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            3. Educational Purpose
          </h2>
          <p>
            The study materials, question papers and other resources on this
            website are provided to help students with learning and exam
            preparation. They should not be considered a guarantee of
            examination results or marks. Students are encouraged to follow
            their official syllabus and classroom instructions.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            4. External Links
          </h2>
          <p>
            Our website may contain links to third-party websites and
            services for additional information or resources. We do not
            control the content, availability or privacy practices of those
            external websites and are not responsible for their content.
            Visitors should review the terms and privacy policies of
            third-party websites they access.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            5. Advertisements
          </h2>
          <p>
            Exam Focus Plus may display advertisements through third-party
            advertising services, including Google AdSense. These services
            may use cookies or similar technologies to display and measure
            advertisements in accordance with their own policies. We do not
            control every advertisement displayed by third-party advertising
            providers.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            6. Affiliate Disclosure
          </h2>
          <p>
            Exam Focus Plus does not currently promote products or services
            through affiliate links. If affiliate links are introduced in the
            future, this page will be updated to disclose any commission
            that may be earned through qualifying purchases.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            7. Limitation of Responsibility
          </h2>
          <p>
            Visitors use the information and resources available on this
            website at their own discretion. Exam Focus Plus shall not be
            responsible for losses or inconvenience resulting from reliance
            on outdated, incomplete or inaccurate information.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            8. Contact Us
          </h2>
          <p>
            If you notice incorrect information, broken links or any issue
            with the content on our website, please contact us.
          </p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:deside.destination.tk23@gmail.com"
              className="font-semibold text-blue-700 hover:underline"
            >
              deside.destination.tk23@gmail.com
            </a>
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-block rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
          >
            Contact Us →
          </Link>
        </section>
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">
        Last updated: December 2026
      </p>
    </main>
  );
}