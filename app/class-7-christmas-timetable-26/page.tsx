import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 7 Christmas Exam Time Table 2026 | Kerala - Exam Focus Plus",
  description:
    "Check the Kerala Class 7 Christmas Exam Time Table 2026. Find subject-wise examination dates, session details and useful study resources at Exam Focus Plus.",
  keywords: [
    "Class 7 Christmas Exam Time Table 2026",
    "Class 7 Christmas Exam Time Table",
    "Kerala Class 7 Exam Time Table",
    "Class 7 December Exam Time Table",
    "Class 7 Christmas Exam Dates 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/class-7-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 7 Christmas Exam Time Table 2026",
    description:
      "Kerala Class 7 Christmas examination timetable with subject-wise dates and session details.",
    url: "https://examfocusplus.in/class-7-christmas-timetable-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const exams = [
  { date: "08/12/2026", day: "Tuesday", subject: "English", session: "AN" },
  { date: "09/12/2026", day: "Wednesday", subject: "Malayalam 2", session: "AN" },
  { date: "10/12/2026", day: "Thursday", subject: "Language 1", session: "AN" },
  { date: "11/12/2026", day: "Friday", subject: "Mathematics", session: "AN" },
  { date: "14/12/2026", day: "Monday", subject: "Science", session: "AN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Social Science", session: "AN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Hindi", session: "AN" },
  { date: "17/12/2026", day: "Thursday", subject: "Arts", session: "AN" },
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

export default function Class7ChristmasTimetablePage() {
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
            Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                Exam Focus Plus
              </p>

              <h1 className="mt-3 text-2xl font-extrabold sm:text-4xl">
                Class 7 Christmas Exam Time Table 2026
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Find the Kerala Class 7 Christmas Exam Time Table 2026 with
                subject-wise examination dates and session details. This page
                provides the complete timetable in an easy-to-read format for
                students and parents. Students can check each examination date,
                plan their revision schedule and prepare for the Christmas
                examinations. The timetable is arranged date-wise to make it
                easier to follow on both mobile phones and computers.
              </p>
            </section>

            <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-900 sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                  Class 7 Christmas Exam Schedule 2026
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Subject-wise examination dates and afternoon session details.
                </p>
              </div>

              <div className="hidden overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-blue-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100">
                    <tr>
                      <th className="px-4 py-4 font-bold">Date</th>
                      <th className="px-4 py-4 font-bold">Day</th>
                      <th className="px-4 py-4 font-bold">Subject</th>
                      <th className="px-4 py-4 text-center font-bold">
                        Session
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {exams.map((exam, index) => (
                      <tr
                        key={exam.date}
                        className={
                          index % 2 === 0
                            ? "bg-white dark:bg-gray-900"
                            : "bg-gray-50 dark:bg-gray-800/60"
                        }
                      >
                        <td className="border-t border-gray-200 px-4 py-4 font-semibold text-gray-800 dark:border-gray-700 dark:text-gray-200">
                          {exam.date}
                        </td>
                        <td className="border-t border-gray-200 px-4 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-300">
                          {exam.day}
                        </td>
                        <td className="border-t border-gray-200 px-4 py-4 font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
                          {exam.subject}
                        </td>
                        <td className="border-t border-gray-200 px-4 py-4 text-center dark:border-gray-700">
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            {exam.session}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 sm:hidden">
                {exams.map((exam) => (
                  <div
                    key={exam.date}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-blue-700 dark:text-blue-300">
                        {exam.date}
                      </span>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {exam.session}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-gray-900 dark:text-white">
                      {exam.subject}
                    </h3>

                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      {exam.day}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-6 text-gray-600 dark:text-gray-300">
                Students are advised to follow the examination schedule and
                complete their subject-wise revision before each examination.
                Keep the required study materials ready and use the available
                revision resources for better preparation.
              </p>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30 sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Download Class 7 Christmas Exam Time Table 2026
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                View or download the Class 7 Christmas examination timetable PDF
                for offline reference.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/pdf/christmas-exam-timetable/class-7-christmas-timetable-26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  View Time Table
                </a>

                <a
                  href="/pdf/christmas-exam-timetable/class-7-christmas-timetable-26.pdf"
                  download
                  className="rounded-lg border border-blue-700 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950"
                >
                  Download PDF
                </a>
              </div>
            </section>

            <section className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Class 7 Christmas Exam Study Materials
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                Use the following study resources along with the examination
                timetable to organise your preparation.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Link
                  href="/class-7-portions-26"
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                >
                  <span className="text-2xl">📚</span>
                  <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                    Class 7 Christmas Exam Portions 2026
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Check the subject-wise portions and prepare according to the
                    examination syllabus.
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                    View Portions →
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
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Practise previous examination question papers to improve
                    preparation and confidence.
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                    View Question Papers →
                  </span>
                </Link>
              </div>
            </section>

            <section className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Explore Other Classes
              </h2>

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

            <div className="text-center">
              <Link
                href="/class-7"
                className="inline-flex rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
              >
                ← Back to Class 7
              </Link>
            </div>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Balanced with 5, 6, 7 Links) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Channel Box */}
            <section className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Exam Focus Plus YouTube Channel
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                Visit our YouTube channel for educational videos, exam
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

            {/* Class 7 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                📌 Class 7 Christmas Exam Tips
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Practical study tips to help Class 7 students organise revision
                around the Christmas examination schedule.
              </p>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <li>
                  <strong>Work Backward From Dates:</strong> Note the Dec 8 to Dec
                  17 AN exam dates and finish revising early subjects first.
                </li>
                <li>
                  <strong>Check Portions Before Studying:</strong> Review{" "}
                  <Link
                    href="/class-7-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 7 Christmas Exam Portions 2026
                  </Link>{" "}
                  so you focus on chapters included in the Christmas exam.
                </li>
                <li>
                  <strong>Revise Key Facts &amp; Practice:</strong> Go through
                  textbook activities, definitions, math steps, and language
                  notes regularly.
                </li>
                <li>
                  <strong>Practise Previous Question Papers:</strong> Use{" "}
                  <Link
                    href="/class-7-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 7 Previous Year Question Papers
                  </Link>{" "}
                  to build familiarity with question formats.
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