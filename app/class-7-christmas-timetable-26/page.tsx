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

export default function Class7ChristmasTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">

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

        <section className="mt-8 rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-900 sm:p-6">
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
                  <th className="px-4 py-4 text-center font-bold">Session</th>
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
            {exams.map((exam, index) => (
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

        <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30 sm:p-6">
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

        <section className="mt-8">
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

        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900 sm:p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Exam Focus Plus YouTube Channel
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
            Visit our YouTube channel for educational videos, exam discussions
            and useful learning resources for Kerala school students.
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
            className="inline-flex rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
          >
            ← Back to Class 7
          </Link>
        </div>

      </div>
    </main>
  );
}