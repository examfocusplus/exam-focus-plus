import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  BookOpen,
  FileText,
  Eye,
  Download,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Class 9 Christmas Exam Time Table 2026 PDF – Kerala",
  description:
    "Download Kerala Class 9 Christmas Exam Time Table 2026 PDF. Check subject-wise exam dates and FN, AN timings for Language 1, Hindi, English, Social Science, Physics, Maths, Malayalam 2, Biology, Chemistry and Arts.",
  keywords: [
    "Class 9 Christmas Exam Time Table 2026",
    "Kerala Class 9 Time Table 2026",
    "Class 9 Christmas Exam 2026",
    "9th Standard Christmas Exam Time Table",
    "Class 9 Exam Date 2026",
    "Kerala Class 9 Exam Schedule",
    "Class 9 Christmas Exam Timetable PDF",
    "Class 9 Language 1 Exam",
    "Class 9 Hindi Exam 2026",
    "Class 9 English Exam 2026",
    "Class 9 Social Science Exam 2026",
    "Class 9 Maths Exam 2026",
    "Class 9 Christmas Exam PDF Download",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-9-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 9 Christmas Exam Time Table 2026",
    description:
      "Check and download Kerala Class 9 Christmas Exam 2026 timetable with subject-wise dates and FN, AN timings.",
    url: "https://examfocusplus.in/class-9-christmas-timetable-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const pdfPath =
  "/pdf/christmas-exam-timetable/class-9-christmas-exam-timetable-26.pdf";

const timetable = [
  { date: "08/12/2026", day: "Tuesday", subject: "Language 1", session: "FN" },
  { date: "08/12/2026", day: "Tuesday", subject: "Hindi", session: "AN" },
  { date: "09/12/2026", day: "Wednesday", subject: "English", session: "FN" },
  { date: "10/12/2026", day: "Thursday", subject: "Social Science", session: "FN" },
  { date: "11/12/2026", day: "Friday", subject: "Physics", session: "FN" },
  { date: "14/12/2026", day: "Monday", subject: "Maths", session: "FN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Malayalam 2", session: "FN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Biology", session: "AN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Chemistry", session: "FN" },
  { date: "17/12/2026", day: "Thursday", subject: "Arts", session: "FN" },
];

const class8ChristmasLinks = [
  {
    label: "Class 8 Christmas Exam Time Table 2026",
    href: "/class-8-christmas-timetable-26",
  },
  {
    label: "Class 8 Christmas Exam Portions 2026",
    href: "/class-8-portions-26",
  },
  {
    label: "Class 8 Christmas Exam Previous Year Question Papers",
    href: "/class-8-previous-year-questions-26",
  },
];

const class9ChristmasLinks = [
  {
    label: "Class 9 Christmas Exam Time Table 2026",
    href: "/class-9-christmas-timetable-26",
  },
  {
    label: "Class 9 Christmas Exam Portions 2026",
    href: "/class-9-portions-26",
  },
  {
    label: "Class 9 Christmas Exam Previous Year Question Papers",
    href: "/class-9-previous-year-questions-26",
  },
];

const sslcChristmasLinks = [
  {
    label: "SSLC Christmas Exam Time Table 2026",
    href: "/sslc-christmas-timetable-26",
  },
  {
    label: "SSLC Christmas Exam Portions 2026",
    href: "/sslc-portions-26",
  },
  {
    label: "SSLC Christmas Exam Previous Year Question Papers",
    href: "/sslc-previous-year-questions-26",
  },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class9ChristmasTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/class-9" className="text-blue-700 hover:underline">
            Class 9
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-800 p-5 text-white shadow-md sm:p-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
                <CalendarDays size={17} />
                Kerala Class 9
              </div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 9 CHRISTMAS EXAM TIME TABLE 2026
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Get the Kerala Class 9 Christmas Exam Time Table 2026 with the
                complete subject-wise examination schedule. Students can check
                examination dates, days and FN or AN sessions for all ten
                subjects. The timetable is organised to help students understand
                their exam schedule and prepare in advance. You can also view
                the timetable online or download the PDF for easy access while
                planning your Christmas examination preparation.
              </p>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm dark:border-blue-900 dark:bg-gray-900 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                    <CalendarDays size={23} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                      Class 9 Christmas Exam Examination Schedule
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      December 2026
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  10 Exams
                </span>
              </div>

              <div className="hidden overflow-hidden rounded-xl border border-blue-100 dark:border-blue-900 sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-100">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 font-semibold">Day</th>
                      <th className="px-4 py-3 font-semibold">Subject</th>
                      <th className="px-4 py-3 text-center font-semibold">
                        Time
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {timetable.map((item, index) => (
                      <tr
                        key={index}
                        className="border-t border-blue-100 text-gray-700 dark:border-blue-900 dark:text-gray-200"
                      >
                        <td className="px-4 py-3 font-medium">{item.date}</td>
                        <td className="px-4 py-3">{item.day}</td>
                        <td className="px-4 py-3 font-semibold">
                          {item.subject}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={
                              "inline-flex min-w-12 justify-center rounded-full px-3 py-1 text-xs font-bold " +
                              (item.session === "FN"
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                : "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200")
                            }
                          >
                            {item.session}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-2 sm:hidden">
                {timetable.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-2 rounded-xl border border-blue-100 p-3 dark:border-blue-900"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.date} · {item.day}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                        {item.subject}
                      </p>
                    </div>

                    <span
                      className={
                        "shrink-0 rounded-full px-3 py-1 text-xs font-bold " +
                        (item.session === "FN"
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                          : "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200")
                      }
                    >
                      {item.session}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-300">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
                  FN – Forenoon
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500"></span>
                  AN – Afternoon
                </span>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm dark:border-blue-900 dark:bg-gray-900 sm:p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                  <FileText size={22} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">
                    Class 9 Christmas Exam Time Table PDF
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    View or download the complete examination schedule
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <Eye size={17} />
                  View PDF
                </a>

                <a
                  href={pdfPath}
                  download
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <Download size={17} />
                  Download PDF
                </a>
              </div>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40">
                <div className="mb-2 flex items-center gap-2">
                  <Clock
                    size={19}
                    className="text-blue-700 dark:text-blue-300"
                  />
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Christmas Exam Sessions
                  </h3>
                </div>

                <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                  FN means Forenoon and AN means Afternoon. Check the session
                  mentioned against each subject and plan your exam-day
                  schedule accordingly.
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40">
                <div className="mb-2 flex items-center gap-2">
                  <BookOpen
                    size={19}
                    className="text-blue-700 dark:text-blue-300"
                  />
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Christmas Exam Preparation
                  </h3>
                </div>

                <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                  Follow the examination dates and organise your revision
                  subject by subject. Give extra time to difficult topics and
                  practise previous question papers before each examination.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <GraduationCap size={24} />
              </div>

              <h2 className="font-bold text-gray-900 dark:text-white">
                More Class 9 Christmas Exam Resources
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
                Explore the Class 9 Christmas exam study resources available on
                Exam Focus Plus to support your Christmas examination
                preparation. Find useful learning materials, subject-wise
                portions and previous year question papers. Visit the Class 9
                resource page to access the available materials and check for
                updates added for students.
              </p>

              <Link
                href="/class-9"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                View Class 9 Resources
              </Link>
            </section>

            <section className="rounded-2xl bg-red-50 p-5 dark:bg-red-950/30">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600 dark:bg-red-900">
                  ▶️
                </div>

                <h2 className="font-bold text-gray-900 dark:text-white">
                  Subscribe to Exam Focus Plus
                </h2>

                <p className="max-w-2xl text-sm leading-6 text-gray-700 dark:text-gray-300">
                  Follow our YouTube channel for educational videos,
                  exam-related updates and useful learning support for school
                  students.
                </p>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  <span className="text-lg">▶️</span>
                  Subscribe on YouTube
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="text-center text-lg font-bold text-gray-900 dark:text-white">
                Other Classes
              </h2>

              <p className="mx-auto mt-2 mb-4 max-w-3xl text-center text-sm leading-7 text-gray-600 dark:text-gray-300">
                Exam Focus Plus provides study resources for students across
                different school classes. Explore the available class pages to
                find examination timetables, subject-wise portions and previous
                year question papers. Choose your class below to access the
                relevant learning materials and exam preparation resources.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - 4 Exam Tips, 8th, 9th & SSLC Christmas Links + FAQ) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* 4 Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                📌 Class 9 Christmas Exam Tips (4 Points)
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <li>
                  <strong>Watch Double-Session Days:</strong> Dec 8 has Language
                  1 (FN) &amp; Hindi (AN), and Dec 15 has Malayalam 2 (FN)
                  &amp; Biology (AN)—plan your rest and quick revision between
                  sittings.
                </li>
                <li>
                  <strong>Check Subject-Wise Portions Early:</strong> Match your
                  chapters against{" "}
                  <Link
                    href="/class-9-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 9 Christmas Exam Portions 2026
                  </Link>{" "}
                  so no topic is missed.
                </li>
                <li>
                  <strong>Practise Numericals &amp; Diagrams:</strong> Dedicate
                  focused slots to Physics, Maths, Chemistry, and Biology
                  problems and labelled diagrams.
                </li>
                <li>
                  <strong>Solve Past Papers:</strong> Use{" "}
                  <Link
                    href="/class-9-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 9 Christmas Exam Previous Year Question Papers
                  </Link>{" "}
                  to build speed and confidence before each exam day.
                </li>
              </ul>
            </div>

            {/* Class 9 Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 9 Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {class9ChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline dark:bg-blue-950/50"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Class 8 Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 8 Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {class8ChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline dark:bg-blue-950/50"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SSLC Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 SSLC Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {sslcChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline dark:bg-blue-950/50"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick FAQ */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                ❓ Class 9 Christmas Exam FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    When do Class 9 Christmas exams start and end in December
                    2026?
                  </h3>
                  <p className="mt-0.5">
                    They start on 08/12/2026 (Language 1 &amp; Hindi) and end on
                    17/12/2026 (Arts).
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Where can I get Class 8, Class 9, and SSLC Christmas
                    resources?
                  </h3>
                  <p className="mt-0.5">
                    Use the Class 9, Class 8, and SSLC Christmas Exam Links
                    cards right above in the sidebar.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}