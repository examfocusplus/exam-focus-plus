import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 7 Christmas Exam Question Papers 2025 | Kerala - Exam Focus Plus",
  description:
    "Download Class 7 Christmas Exam Question Papers 2025 for Kerala students. Access English Medium and Malayalam Medium subject-wise previous year question papers in PDF format at Exam Focus Plus.",
  keywords: [
    "Class 7 Christmas Exam Question Paper 2025",
    "Class 7 Christmas Exam Question Paper 2026",
    "Class 7 Christmas Question Papers PDF",
    "Kerala Class 7 Previous Year Question Papers",
    "Class 7 English Medium Question Papers",
    "Class 7 Malayalam Medium Question Papers",
    "Class 7 Christmas Exam Papers",
    "Class 7 Maths Question Paper",
    "Class 7 Science Question Paper",
    "Class 7 Social Science Question Paper",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/class-7-previous-year-questions-26",
  },
  openGraph: {
    title: "Class 7 Christmas Exam Question Papers 2025",
    description:
      "Find Class 7 Christmas examination previous year question papers in English and Malayalam Medium PDF format.",
    url: "https://examfocusplus.in/class-7-previous-year-questions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const subjects = [
  {
    name: "Malayalam",
    icon: "📖",
    papers: [{ medium: "English Medium", file: "malayalam_7.pdf" }],
  },
  {
    name: "Hindi",
    icon: "📝",
    papers: [{ medium: "English Medium", file: "hindi_7.pdf" }],
  },
  {
    name: "English",
    icon: "🔤",
    papers: [{ medium: "English Medium", file: "english_7.pdf" }],
  },
  {
    name: "Social Science",
    icon: "🌍",
    papers: [
      { medium: "English Medium", file: "social_7.pdf" },
      { medium: "Malayalam Medium", file: "social-mm_7.pdf" },
    ],
  },
  {
    name: "Mathematics",
    icon: "📐",
    papers: [
      { medium: "English Medium", file: "maths_7.pdf" },
      { medium: "Malayalam Medium", file: "maths-mm_7.pdf" },
    ],
  },
  {
    name: "Science",
    icon: "🔬",
    papers: [
      { medium: "English Medium", file: "science_7.pdf" },
      { medium: "Malayalam Medium", file: "science-mm_7.pdf" },
    ],
  },
];

const class8ChristmasResources = [
  {
    label: "Class 8 Christmas Exam Time Table 2026",
    note: "Subject-wise dates and AN sessions",
    href: "/class-8-christmas-timetable-26",
  },
  {
    label: "Class 8 Christmas Exam Portions 2026",
    note: "Subject-wise portions PDFs & video",
    href: "/class-8-portions-26",
  },
  {
    label: "Class 8 Christmas Exam Previous Year Question Papers",
    note: "2025 papers for practice",
    href: "/class-8-previous-year-questions-26",
  },
];

const class9ChristmasResources = [
  {
    label: "Class 9 Christmas Exam Time Table 2026",
    note: "Exam dates and FN/AN schedule",
    href: "/class-9-christmas-timetable-26",
  },
  {
    label: "Class 9 Christmas Exam Portions 2026",
    note: "Subject-wise portions PDFs",
    href: "/class-9-portions-26",
  },
  {
    label: "Class 9 Christmas Exam Previous Year Question Papers",
    note: "2025 EM & MM question papers",
    href: "/class-9-previous-year-questions-26",
  },
];

const sidebarOtherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
];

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

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

export default function Class7QuestionPapersPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 sm:text-sm">
          <Link
            href="/"
            className="text-blue-700 hover:underline dark:text-blue-300"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href="/class-7"
            className="text-blue-700 hover:underline dark:text-blue-300"
          >
            Class 7
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">
            Christmas Exam Question Papers 2025
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-8 text-center text-white shadow-md sm:px-8">
              <p className="mb-3 text-sm font-semibold tracking-wider text-blue-100">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold sm:text-4xl">
                Class 7 Christmas Exam Question Paper 2025
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Find Class 7 Christmas examination question papers for 2025 on
                Exam Focus Plus. This page provides subject-wise previous year
                question papers for Kerala students in English Medium and
                Malayalam Medium wherever available. Students can use these
                papers to practise questions, understand examination patterns and
                improve their preparation. View or download the available PDF
                question papers for revision and practice. These resources can
                also help students identify important topics and improve their
                confidence before examinations.
              </p>
            </section>

            <section>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                  Class 7 Subject-wise Question Papers
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Select a subject and choose your preferred medium to view or
                  download the previous year Christmas examination question paper.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                  >
                    <div className="mb-3 text-3xl">{subject.icon}</div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {subject.name}
                    </h3>

                    <div className="mt-4 space-y-3">
                      {subject.papers.map((paper) => {
                        const pdfUrl =
                          "/pdf/previous-year-questions/" + paper.file;

                        return (
                          <div
                            key={paper.file}
                            className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800"
                          >
                            <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
                              {paper.medium}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              <a
                                href={pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                              >
                                View PDF
                              </a>

                              <a
                                href={pdfUrl}
                                download
                                className="rounded-lg border border-blue-600 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-gray-700"
                              >
                                Download
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Preparation Tip
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                Practise previous year question papers after revising each
                subject. Try answering the questions within a fixed time to
                improve speed and time management. Review your answers and spend
                more time on topics that need additional practice.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Class 7 Christmas Exam Resources
              </h2>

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
                    Check the subject-wise examination dates and session details
                    for the Class 7 Christmas exam.
                  </p>

                  <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                    View Time Table →
                  </span>
                </Link>

                <Link
                  href="/class-7-portions-26"
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                >
                  <span className="text-2xl">📚</span>

                  <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                    Class 7 Christmas Exam Portions 2026
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    Find useful examination preparation information and guidance
                    for Class 7 students.
                  </p>

                  <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                    View Portions →
                  </span>
                </Link>
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Explore Other Classes
              </h2>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Explore examination resources and study materials for other
                classes at Exam Focus Plus.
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

            {/* Left Bottom YouTube Channel Box */}
            <section className="rounded-xl border border-red-200 bg-red-50/70 p-5 shadow-sm dark:border-red-900/60 dark:bg-red-950/20 sm:p-7">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Exam Focus Plus YouTube Channel
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
                Visit our YouTube channel for educational videos, subject
                discussions and useful learning resources for Kerala school
                students.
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

            <div className="text-center">
              <Link
                href="/class-7"
                className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                ← Back to Class 7
              </Link>
            </div>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Balanced with Descriptions & 5, 6, 7 Links) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Class 7 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                📌 Class 7 Christmas Exam Tips
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Smart practice habits for solving 2025 Class 7 question papers
                effectively before the exam.
              </p>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <li>
                  <strong>Revise First, Then Solve:</strong> Go through your
                  notes and{" "}
                  <Link
                    href="/class-7-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 7 Christmas Exam Portions 2026
                  </Link>{" "}
                  before attempting a paper.
                </li>
                <li>
                  <strong>Set a Time Limit:</strong> Practise answering questions
                  within a fixed time to improve speed and exam accuracy.
                </li>
                <li>
                  <strong>Choose Your Medium Carefully:</strong> Check English
                  Medium and Malayalam Medium PDFs where available for Social
                  Science, Mathematics, and Science.
                </li>
                <li>
                  <strong>Track Weak Topics:</strong> Note any questions you miss
                  and revise those lessons again before the exam date on{" "}
                  <Link
                    href="/class-7-christmas-timetable-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 7 Christmas Exam Time Table 2026
                  </Link>
                  .
                </li>
              </ul>
            </div>

            {/* Class 8 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 8 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Access Class 8 Christmas exam schedule, subject-wise portions,
                and previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class8ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70 dark:bg-blue-950/50"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline dark:text-blue-300">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Class 9 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 9 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Browse Class 9 Christmas exam timetable, portions PDFs, and
                previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class9ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70 dark:bg-blue-950/50"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline dark:text-blue-300">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Classes Links (Class 5, 6, 7) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🏫 Other Classes Links
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Jump directly to study materials and exam pages for Class 5,
                Class 6, and Class 7.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {sidebarOtherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 transition hover:bg-blue-50 hover:underline dark:bg-gray-800/60"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separate Box: Plus One & Plus Two */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-5 shadow-sm dark:border-indigo-800 dark:bg-indigo-950/50">
              <h2 className="border-b border-indigo-200 pb-2.5 text-base font-extrabold text-indigo-950 dark:border-indigo-800 dark:text-indigo-100">
                🎓 Plus One &amp; Plus Two
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-indigo-900/80 dark:text-indigo-200/80 sm:text-sm">
                Explore Higher Secondary resources, schedules, and study guides
                for Plus One and Plus Two students.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-indigo-800 dark:text-indigo-200">
                {higherSecondaryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-white px-3 py-2 shadow-xs transition hover:bg-indigo-100 hover:underline dark:bg-indigo-900/60"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}