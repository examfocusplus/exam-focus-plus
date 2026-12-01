import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 7 Christmas Exam Portions 2026 | Kerala - Exam Focus Plus",
  description:
    "Find Kerala Class 7 Christmas Exam Portions 2026 and useful subject-wise exam preparation information at Exam Focus Plus.",
  keywords: [
    "Class 7 Christmas Exam Portions 2026",
    "Class 7 Christmas Exam Portions",
    "Kerala Class 7 Portions 2026",
    "Class 7 Subject Wise Portions",
    "Class 7 Christmas Exam Syllabus",
    "Class 7 Exam Preparation",
    "Kerala School Exam Materials",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/class-7-portions-26",
  },
  openGraph: {
    title: "Class 7 Christmas Exam Portions 2026",
    description:
      "Find Class 7 Christmas examination portions and exam preparation information for Kerala students.",
    url: "https://examfocusplus.in/class-7-portions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class7PortionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl">

        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-9 text-center text-white shadow-md sm:px-8">
          <p className="mb-3 text-sm font-semibold tracking-wider text-blue-100">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold sm:text-4xl">
            Class 7 Christmas Exam Portions 2026
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
            Welcome to the Class 7 Christmas Exam Portions page of
            Exam Focus Plus. This page provides useful examination
            preparation information for Kerala Class 7 students.
            Students can use their school syllabus and textbook
            lessons to organise their revision before the Christmas
            examination. A proper study routine, regular revision
            and practising textbook questions can help students
            improve their understanding and prepare confidently
            for the examination.
          </p>
        </section>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Class 7 Christmas Exam Preparation
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
            Prepare a subject-wise revision plan and give enough
            time to every lesson. Revise important concepts,
            practise textbook exercises and clear doubts before
            the examination. Students should follow the portions
            provided by their respective schools for the final
            preparation.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Class 7 Exam Resources
          </h2>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Explore the available Class 7 examination resources
            at Exam Focus Plus.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">

            <Link
              href="/class-7-christmas-timetable-26"
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
            >
              <span className="text-2xl">📅</span>

              <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                Class 7 Christmas Exam Time Table 2026
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                Check the subject-wise examination dates and
                session details for the Class 7 Christmas exam.
              </p>

              <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                View Time Table →
              </span>
            </Link>

            <Link
              href="/class-7-previous-year-questions-26"
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
            >
              <span className="text-2xl">📝</span>

              <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                Class 7 Previous Year Question Papers
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                Practise previous examination question papers
                to improve subject knowledge and exam confidence.
              </p>

              <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                View Question Papers →
              </span>
            </Link>

          </div>
        </section>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Exam Focus Plus YouTube Channel
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
            Visit the Exam Focus Plus YouTube channel for
            educational videos, subject discussions and useful
            learning resources for Kerala school students.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Visit YouTube Channel
          </a>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Explore Other Classes
          </h2>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Find examination resources and study materials
            for other classes.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {otherClasses.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-white px-4 py-4 text-center text-sm font-bold text-gray-800 transition hover:border-blue-500 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:text-blue-300"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/class-7"
            className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
          >
            ← Back to Class 7
          </Link>
        </div>

      </div>
    </main>
  );
}