import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 6 Christmas Exam Time Table 2026 | Kerala - Exam Focus Plus",
  description:
    "Check the Kerala Class 6 Christmas Exam Time Table 2026 with subject-wise examination dates and afternoon session details. View and download the Class 6 Christmas exam timetable PDF at Exam Focus Plus.",
  keywords: [
    "Class 6 Christmas Exam Time Table 2026",
    "Class 6 Christmas Exam Question Paper 2026",
    "Class 6 Christmas Exam Question Paper 2025",
    "Class 6 Christmas Exam 2026",
    "Kerala Class 6 Exam Time Table",
    "Class 6 Christmas Examination Schedule",
    "Class 6 Exam Time Table PDF",
    "Class 6 December Exam 2026",
    "Kerala School Christmas Exam 2026",
    "Class 6 Study Materials",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/class-6-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 6 Christmas Exam Time Table 2026",
    description:
      "View and download the Kerala Class 6 Christmas Exam Time Table 2026 PDF with subject-wise examination dates.",
    url: "https://examfocusplus.in/class-6-christmas-timetable-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const exams = [
  { date: "08/12/2026", day: "Tuesday", subject: "Language 1", session: "AN" },
  { date: "09/12/2026", day: "Wednesday", subject: "Malayalam 2", session: "AN" },
  { date: "10/12/2026", day: "Thursday", subject: "Hindi", session: "AN" },
  { date: "11/12/2026", day: "Friday", subject: "Social Science", session: "AN" },
  { date: "14/12/2026", day: "Monday", subject: "Mathematics", session: "AN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Arts", session: "AN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Science", session: "AN" },
  { date: "17/12/2026", day: "Thursday", subject: "English", session: "AN" },
];

const pdfUrl =
  "/pdf/christmas-exam-timetable/class-6-christmas-timetable-26.pdf";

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

const classes = [
  {
    name: "Class 5",
    href: "/class-5",
    description:
      "Christmas exam timetable, portions and previous year question papers.",
  },
  {
    name: "Class 6",
    href: "/class-6",
    description:
      "Study resources and examination updates for Class 6 students.",
  },
  {
    name: "Class 7",
    href: "/class-7",
    description: "Find exam schedules, study portions and question papers.",
  },
  {
    name: "Class 8",
    href: "/class-8",
    description: "Explore useful learning materials for Class 8 examinations.",
  },
  {
    name: "Class 9",
    href: "/class-9",
    description: "Access exam resources and preparation materials for Class 9.",
  },
  {
    name: "Class 10 (SSLC)",
    href: "/sslc",
    description: "Find SSLC examination resources, portions and question papers.",
  },
  {
    name: "Plus One",
    href: "/plus-one",
    description: "Explore Higher Secondary First Year study materials.",
  },
  {
    name: "Plus Two",
    href: "/plus-two",
    description: "Access Higher Secondary Second Year exam resources.",
  },
];

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

export default function Class6ChristmasTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/class-6" className="text-blue-700 hover:underline">
            Class 6
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
              <p className="mb-3 text-sm font-semibold tracking-wider text-blue-100">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold sm:text-4xl">
                Class 6 Christmas Exam Time Table 2026
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Find the Kerala Class 6 Christmas examination timetable for 2026
                with subject-wise examination dates, days and session details.
                Students can use this schedule to plan their revision and prepare
                for each subject. The complete timetable is also available as a
                PDF for easy viewing and downloading.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Class 6 Christmas Examination Schedule
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Check all examination dates and afternoon session details in
                  the timetable below.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full table-fixed text-left">
                  <thead className="bg-blue-700 text-white">
                    <tr>
                      <th className="w-[28%] px-2 py-3 text-xs font-semibold sm:w-[25%] sm:px-5 sm:py-4 sm:text-sm">
                        Date
                      </th>
                      <th className="w-[25%] px-2 py-3 text-xs font-semibold sm:w-[25%] sm:px-5 sm:py-4 sm:text-sm">
                        Day
                      </th>
                      <th className="w-[29%] px-2 py-3 text-xs font-semibold sm:w-[30%] sm:px-5 sm:py-4 sm:text-sm">
                        Subject
                      </th>
                      <th className="w-[18%] px-2 py-3 text-xs font-semibold sm:w-[20%] sm:px-5 sm:py-4 sm:text-sm">
                        Session
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {exams.map((exam, index) => (
                      <tr
                        key={exam.date + exam.subject}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="break-words px-2 py-4 text-xs text-gray-700 sm:px-5 sm:text-sm">
                          {exam.date}
                        </td>
                        <td className="break-words px-2 py-4 text-xs text-gray-700 sm:px-5 sm:text-sm">
                          {exam.day}
                        </td>
                        <td className="break-words px-2 py-4 text-xs font-semibold text-gray-900 sm:px-5 sm:text-sm">
                          {exam.subject}
                        </td>
                        <td className="px-2 py-4 sm:px-5">
                          <span className="inline-block rounded-full bg-orange-100 px-2 py-1 text-xs font-bold text-orange-700 sm:px-3">
                            {exam.session}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">
                Download Class 6 Christmas Exam Time Table 2026
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                View or download the complete Class 6 Christmas examination
                timetable PDF for offline reference.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  View PDF
                </a>

                <a
                  href={pdfUrl}
                  download
                  className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Download PDF
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-green-100 bg-green-50 p-4">
              <p className="text-sm leading-6 text-gray-700">
                <strong>Preparation Tip:</strong> Use the examination schedule
                to prepare a daily revision plan. Give enough time to every
                subject and revise important lessons before the examination.
              </p>
            </div>

            {/* 6th Onam Exam Reference Link */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-amber-950">
                🌼 Class 6 Onam Exam Resources
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-700">
                Looking for Class 6 Onam exam schedule and first term study
                resources to revise earlier chapters? Visit our Onam Exam page.
              </p>
              <Link
                href="/onam-exam"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
              >
                Open Onam Exam Page →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-3 text-2xl">📚</div>
                <h2 className="text-lg font-bold text-gray-900">
                  Class 6 Christmas Exam Portions 2026
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Check the Class 6 Christmas exam portions and use the
                  subject-wise study resources to organise your preparation.
                  Refer to the portions while revising each subject.
                </p>
                <Link
                  href="/class-6-portions-26"
                  className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  View Class 6 Portions
                </Link>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-3 text-2xl">📝</div>
                <h2 className="text-lg font-bold text-gray-900">
                  Class 6 Previous Year Question Papers
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Practise with previous year Christmas exam question papers to
                  understand different question patterns and improve your
                  preparation before the examination.
                </p>
                <Link
                  href="/class-6-previous-year-questions-26"
                  className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  View Question Papers
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Class 6 Christmas Exam Video Classes
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Watch the available Exam Focus Plus video lessons to revise
                important topics and prepare for the Class 6 Christmas
                examination. Visit our YouTube channel for subject-wise learning
                videos and exam discussions.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Watch Class 6 Video Classes
              </a>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
                Explore Resources for Other Classes
              </h2>
              <p className="mb-5 text-sm leading-6 text-gray-600">
                Find Christmas exam timetables, portions and previous year
                question papers for other Kerala school classes on Exam Focus
                Plus.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {classes.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-400 hover:shadow-md"
                  >
                    <h3 className="font-bold text-blue-700">{item.name}</h3>
                    <p className="mt-2 text-xs leading-5 text-gray-600">
                      {item.description}
                    </p>
                    <span className="mt-3 inline-block text-sm font-semibold text-blue-600">
                      Explore Resources →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Left Bottom YouTube Channel Box */}
            <div className="rounded-xl border border-red-100 bg-white p-5 text-center shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Subscribe to Exam Focus Plus
              </h2>
              <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-gray-600">
                Exam Focus Plus provides learning resources, examination
                updates, question paper discussions and preparation support for
                Kerala school students. Subscribe to our YouTube channel to
                follow new educational videos and exam-related updates.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Subscribe on YouTube
              </a>
            </div>

            <div className="text-center">
              <Link
                href="/class-6"
                className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                ← Back to Class 6
              </Link>
            </div>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Descriptions, Tips, 8th & 9th Christmas Links, 5-7 Links & Plus One/Two Box) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Class 6 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Class 6 Christmas Exam Tips
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 sm:text-sm">
                Simple revision steps to help Class 6 students prepare smoothly
                for every Christmas exam date.
              </p>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Plan Around AN Sessions:</strong> Note the Dec 8 to Dec
                  17 schedule and revise early subjects like Language 1 and
                  Malayalam 2 first.
                </li>
                <li>
                  <strong>Check Portions Before Revision:</strong> Open{" "}
                  <Link
                    href="/class-6-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 6 Christmas Exam Portions 2026
                  </Link>{" "}
                  to list chapters for each subject.
                </li>
                <li>
                  <strong>Revise Textbooks &amp; Notes:</strong> Go through
                  class notes, key terms, math problems, and language exercises
                  regularly.
                </li>
                <li>
                  <strong>Practise Previous Papers:</strong> Solve{" "}
                  <Link
                    href="/class-6-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 6 Previous Year Question Papers
                  </Link>{" "}
                  to get familiar with question styles.
                </li>
              </ul>
            </div>

            {/* Class 8 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 Class 8 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 sm:text-sm">
                Access Class 8 Christmas exam schedule, subject-wise portions,
                and previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class8ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Class 9 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 Class 9 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 sm:text-sm">
                Browse Class 9 Christmas exam timetable, portions PDFs, and
                previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class9ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Classes Links (Class 5, 6, 7) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 Other Classes Links
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 sm:text-sm">
                Jump directly to study materials and exam pages for Class 5,
                Class 6, and Class 7.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {sidebarOtherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 transition hover:bg-blue-50 hover:underline"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separate Box: Plus One & Plus Two */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-5 shadow-sm">
              <h2 className="border-b border-indigo-200 pb-2.5 text-base font-extrabold text-indigo-950">
                🎓 Plus One &amp; Plus Two
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-indigo-900/80 sm:text-sm">
                Explore Higher Secondary resources, schedules, and study guides
                for Plus One and Plus Two students.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-indigo-800">
                {higherSecondaryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-white px-3 py-2 shadow-xs transition hover:bg-indigo-100 hover:underline"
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