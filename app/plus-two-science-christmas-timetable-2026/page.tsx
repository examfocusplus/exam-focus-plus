import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plus Two Christmas Exam Time Table 2026 | Exam Focus Plus",
  description:
    "Plus Two Science Christmas Exam Time Table 2026 for Mathematics, Biology and Computer Science students. Check exam dates, subjects, timings, exam pattern, preparation guide and download the timetable PDF.",
  alternates: {
    canonical: "/plus-two-science-christmas-timetable-2026",
  },
};

const timetable = [
  { date: "09/12/2026", day: "Wednesday", subject: "Physics", time: "FN" },
  { date: "10/12/2026", day: "Thursday", subject: "2nd Language", time: "FN" },
  { date: "11/12/2026", day: "Friday", subject: "Mathematics", time: "FN" },
  { date: "14/12/2026", day: "Monday", subject: "Chemistry", time: "FN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Biology", time: "FN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Computer Science", time: "FN" },
  { date: "17/12/2026", day: "Thursday", subject: "English", time: "FN" },
];

export default function PlusTwoScienceTimetablePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/plus-two" className="text-blue-700 hover:underline">
            Plus Two
          </Link>
          <span>/</span>
          <span className="text-slate-800">
            Plus Two Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* Desktop 2-Column Portal Layout (Stacks cleanly on Mobile) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns on Desktop) */}
          <div className="space-y-7 lg:col-span-8">
            <header className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 p-6 text-white shadow-md sm:p-8">
              <div className="mb-3 flex items-center gap-3 text-3xl sm:text-4xl">
                <span>📅</span>
                <span>📚</span>
                <span>🎓</span>
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-200">
                Exam Focus Plus • Kerala Higher Secondary
              </p>

              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Plus Two Christmas Exam Time Table 2026 – Science Stream
              </h1>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Complete subject-wise exam schedule, timing details, exam
                pattern overview, revision tips, and official PDF download for
                Kerala Class 12 Science students.
              </p>
            </header>

            {/* Introduction & Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Plus Two Science Christmas Examination 2026 Overview
              </h2>

              <div className="space-y-4 text-sm leading-7 text-slate-700">
                <p>
                  The Plus Two Christmas Examination 2026 (Second Term
                  Evaluation) is a major milestone for Higher Secondary
                  second-year students following the Kerala SCERT / DHSE
                  syllabus. Since the Christmas exam covers a major portion of
                  the Class 12 syllabus, performing well in this examination
                  builds strong confidence ahead of the Model and Final Public
                  Examinations.
                </p>
                <p>
                  This page provides the complete subject-wise examination
                  timetable for Plus Two Science combinations, including
                  Mathematics, Biology, and Computer Science streams. Along
                  with the exam dates and Forenoon (FN) session timings, we
                  have included exam structure details, subject-wise revision
                  strategies, and direct links to{" "}
                  <Link
                    href="/plus-two-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Christmas Exam Portions 2026
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Previous Year Question Papers
                  </Link>{" "}
                  to help you prepare thoroughly.
                </p>
              </div>
            </section>

            {/* Main Timetable Table + Download Button Right Below */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-blue-900 p-4 text-white sm:p-5">
                <h2 className="text-lg font-bold">
                  📋 Plus Two Science Christmas Examination Time Table 2026
                </h2>
                <p className="mt-1 text-xs text-blue-100">
                  Applicable for Physics, Chemistry, Maths, Biology &amp;
                  Computer Science Combinations
                </p>
              </div>

              <div className="p-3 sm:p-5">
                <table className="w-full table-fixed border-collapse text-center">
                  <thead>
                    <tr className="bg-blue-50 text-slate-800">
                      <th className="w-[26%] border border-slate-200 px-1 py-3 text-xs font-bold sm:text-sm">
                        Date
                      </th>
                      <th className="w-[26%] border border-slate-200 px-1 py-3 text-xs font-bold sm:text-sm">
                        Day
                      </th>
                      <th className="w-[34%] border border-slate-200 px-1 py-3 text-xs font-bold sm:text-sm">
                        Subject
                      </th>
                      <th className="w-[14%] border border-slate-200 px-1 py-3 text-xs font-bold sm:text-sm">
                        Time
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {timetable.map((item, index) => (
                      <tr
                        key={item.date}
                        className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                      >
                        <td className="border border-slate-200 px-1 py-3 text-xs font-semibold text-slate-800 sm:text-sm">
                          {item.date}
                        </td>
                        <td className="border border-slate-200 px-1 py-3 text-xs text-slate-700 sm:text-sm">
                          {item.day}
                        </td>
                        <td className="break-words border border-slate-200 px-1 py-3 text-xs font-semibold text-slate-800 sm:text-sm">
                          {item.subject}
                        </td>
                        <td className="border border-slate-200 px-1 py-3 text-xs font-bold text-blue-800 sm:text-sm">
                          {item.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="mt-3 text-center text-xs text-slate-500">
                  Note: FN stands for Forenoon (Morning Session). Students
                  should verify exact bell timings with their respective
                  Higher Secondary schools.
                </p>

                {/* Download Button Directly Below Timetable Table */}
                <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-center sm:p-5">
                  <p className="text-sm font-bold text-slate-900">
                    📥 Download Plus Two Christmas Exam Time Table 2026 PDF
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Save a copy of the schedule for offline study planning.
                  </p>
                  <a
                    href="/pdf/christmas-exam-timetable/plus-two-christmas-exam-timetable-2026.pdf"
                    download
                    className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    ⬇️ Download Time Table PDF
                  </a>
                </div>
              </div>
            </section>

            {/* Exam Pattern & Marking Scheme */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Exam Pattern, Cool-Off Time &amp; Marking Structure
              </h2>
              <p className="text-sm leading-7 text-slate-700">
                Understanding the Kerala DHSE question paper pattern helps
                students manage time efficiently during the Forenoon session:
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-6 text-slate-700">
                <li>
                  <strong>Subjects with Practicals (60 Scores):</strong> Physics,
                  Chemistry, Biology (Botany &amp; Zoology), and Computer
                  Science carry 60 maximum scores for the written theory exam
                  with a duration of 2 hours plus 15 minutes cool-off time.
                </li>
                <li>
                  <strong>Subjects without Practicals (80 Scores):</strong>{" "}
                  Mathematics, English, and Second Languages carry 80 maximum
                  scores with a writing duration of 2 hours 30 minutes plus 15
                  minutes cool-off time.
                </li>
                <li>
                  <strong>Cool-Off Time Strategy:</strong> Use the initial 15
                  minutes solely to read all choices carefully, select the
                  questions you know best, and plan the sequence of answers.
                </li>
              </ul>
            </section>

            {/* Subject-Wise Preparation & Revision Guide */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Subject-Wise Study &amp; Revision Plan for Christmas Exam 2026
              </h2>

              <p className="text-sm leading-7 text-slate-700">
                Because Physics, Second Language, and Mathematics are scheduled
                back-to-back from December 9 to December 11 without any gap
                days, advance planning is crucial:
              </p>

              <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
                <div>
                  <h3 className="font-bold text-slate-900">
                    1. Physics &amp; Mathematics (Dec 9 &amp; Dec 11)
                  </h3>
                  <p className="mt-1">
                    Revise all important derivations, ray/wave optics diagrams,
                    and electrostatics formulas before December 9. For
                    Mathematics, practise integration, differential equations,
                    and vector algebra problems in advance so that one evening
                    is enough for final formula revision.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    2. Chemistry Weekend Revision (Dec 12 &amp; Dec 13)
                  </h3>
                  <p className="mt-1">
                    Use the Saturday and Sunday break after Mathematics to
                    focus on Organic Chemistry named reactions, conversions,
                    electrochemistry numericals, and coordination compounds
                    ahead of Monday&apos;s exam.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    3. Biology, Computer Science &amp; English (Dec 14–17)
                  </h3>
                  <p className="mt-1">
                    Keep labelled diagrams, Genetics/Biotechnology key points,
                    C++/SQL syntax queries, and English discourse formats ready
                    as concise notes for quick evening revision.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR (4 Columns on Desktop, Stacks below on Mobile) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Plus Two Resources Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                📚 Plus Two Study Resources
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-two-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two All Subjects &amp; Study Hub
                  </Link>
                </li>
              </ul>
            </div>

            {/* Important Instructions for Students in Sidebar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-slate-700 sm:text-sm">
                <li>
                  Reach the exam hall at least 30 minutes before the Forenoon
                  session starts.
                </li>
                <li>
                  Carry your school ID card, blue/black pens, pencil, scale,
                  and geometry instruments as required.
                </li>
                <li>
                  Check included chapters on the{" "}
                  <Link
                    href="/plus-two-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Portions Page
                  </Link>{" "}
                  before final revision.
                </li>
                <li>
                  Avoid starting brand-new chapters on the night before the
                  exam; focus on formulas, definitions, and PYQs.
                </li>
              </ul>
            </div>

            {/* FAQ Section in Sidebar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-slate-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-slate-900">
                    When does Plus Two Christmas Exam 2026 start?
                  </h3>
                  <p className="mt-0.5">
                    It begins on Wednesday, December 9, 2026 (Physics) and
                    ends on Thursday, December 17, 2026 (English).
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    What does FN mean?
                  </h3>
                  <p className="mt-0.5">
                    FN stands for Forenoon (morning examination session).
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Where can I get previous papers &amp; answer keys?
                  </h3>
                  <p className="mt-0.5">
                    Visit{" "}
                    <Link
                      href="/plus-two-previous-year-questions-26"
                      className="font-semibold text-blue-700 underline"
                    >
                      Plus Two PYQs 2026
                    </Link>{" "}
                    for question papers and answer discussion.
                  </p>
                </div>
              </div>
            </div>

            {/* Exam Focus Plus YouTube Channel Box in Sidebar */}
            <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm">
              <h2 className="border-b border-red-100 pb-3 text-base font-extrabold text-slate-900">
                ▶️ Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-3 text-xs leading-6 text-slate-700 sm:text-sm">
                Watch exam answer keys, chapter revisions, and preparation tips
                on our official YouTube channel:
              </p>
              <div className="mt-3">
                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-red-200 bg-white px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                >
                  ▶ Visit Exam Focus Plus on YouTube
                </a>
              </div>
            </div>

            {/* Plus One Related Links Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                🎓 Plus One Exam Links
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Study Materials
                  </Link>
                </li>
              </ul>
            </div>

            {/* SSLC Related Links Box Directly Below Plus One */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Study Materials
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center">
          <Link
            href="/plus-two"
            className="text-sm font-bold text-blue-700 hover:underline"
          >
            ← Return to Plus Two Page
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Exam Focus Plus | Kerala Higher Secondary Exam Updates
          </p>
        </footer>
      </div>
    </main>
  );
}