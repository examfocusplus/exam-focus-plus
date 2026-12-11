import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Onam Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check the Kerala Class 5 Onam Exam Time Table 2026 with subject-wise examination dates, days and session details. View or download the timetable PDF and explore Class 5 portions, previous year question papers and other exam resources at Exam Focus Plus.",
  keywords: [
    "Class 5 Onam Exam Time Table 2026",
    "Kerala Class 5 Onam Exam 2026",
    "Class 5 Onam Examination Schedule",
    "Class 5 Onam Exam Time Table PDF",
    "Class 5 Onam Exam Question Paper",
    "Kerala School Onam Exam 2026",
    "Class 5 Portions",
    "Class 5 Previous Year Question Papers",
    "Kerala School Exam Resources",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam/class-5",
  },
  openGraph: {
    title: "Class 5 Onam Exam Time Table 2026 Kerala",
    description:
      "View the Kerala Class 5 Onam Exam Time Table 2026 with subject-wise examination dates and session details. Download the timetable PDF at Exam Focus Plus.",
    url: "https://examfocusplus.in/onam-exam/class-5",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const exams = [
  {
    date: "13/08/2026",
    day: "Thursday",
    subject: "Malayalam 1 / Sanskrit / Arabic / Urdu",
    session: "FN",
  },
  {
    date: "14/08/2026",
    day: "Friday",
    subject: "English",
    session: "FN",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Social Science",
    session: "FN",
  },
  {
    date: "18/08/2026",
    day: "Tuesday",
    subject: "Science",
    session: "FN",
  },
  {
    date: "18/08/2026",
    day: "Tuesday",
    subject: "Arts",
    session: "AN",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "Mathematics",
    session: "FN",
  },
  {
    date: "20/08/2026",
    day: "Thursday",
    subject: "Hindi",
    session: "FN",
  },
  {
    date: "20/08/2026",
    day: "Thursday",
    subject: "Malayalam 2",
    session: "AN",
  },
];

const pdfUrl = "/pdf/class-5-onam-timetable-26.pdf";

const relatedResources = [
  {
    title: "Class 5 Christmas Exam Time Table 2026",
    description:
      "Check the Class 5 Christmas examination schedule and subject-wise exam dates.",
    href: "/class-5-christmas-timetable-26",
  },
  {
    title: "Class 5 Portions 2026",
    description:
      "Explore the Class 5 subject-wise portions and syllabus details for exam preparation.",
    href: "/class-5-portions-26",
  },
  {
    title: "Class 5 Previous Year Question Papers",
    description:
      "Find previous year question papers to understand question patterns and practise for examinations.",
    href: "/class-5-previous-year-questions-26",
  },
];

const otherClasses = [
  {
    title: "Class 6 Onam Exam",
    href: "/onam-exam/class-6",
  },
  {
    title: "Class 7 Onam Exam",
    href: "/onam-exam/class-7",
  },
  {
    title: "Class 8 Onam Exam",
    href: "/onam-exam/class-8",
  },
  {
    title: "Class 9 Onam Exam",
    href: "/onam-exam/class-9",
  },
  {
    title: "Class 10 Onam Exam",
    href: "/onam-exam/class-10",
  },
];

export default function Class5OnamTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/onam-exam" className="text-blue-700 hover:underline">
            Onam Exam 2026
          </Link>
          <span>/</span>
          <span className="text-gray-900">Class 5</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            {/* Heading and Introduction */}
            <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
              <p className="mb-2 text-xs font-semibold tracking-wider text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold sm:text-4xl">
                Class 5 Onam Exam Time Table 2026 Kerala
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                The Onam examination is an important part of the academic
                calendar for school students in Kerala. For Class 5 students,
                having the examination dates and subject details in advance can
                make preparation easier and more organised. This page provides
                the Class 5 Onam Exam Time Table 2026 with the scheduled dates,
                days and examination sessions for each subject. Students and
                parents can refer to the timetable to keep track of the
                examination schedule and plan their revision accordingly. The
                timetable is also available in PDF format for convenient viewing
                and downloading.
              </p>
            </div>

            {/* Examination Timetable */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Class 5 Onam Examination Schedule 2026
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  The following table shows the subject-wise examination dates,
                  days and sessions for the Kerala Class 5 Onam Examination
                  2026.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-200">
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
                        className={
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }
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
            </section>

            {/* PDF Download */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">
                Download Class 5 Onam Exam Time Table 2026
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                The Class 5 Onam Exam Time Table PDF provides the complete
                examination schedule in a convenient format. Students and
                parents can view the timetable online or download a copy to
                check the examination dates whenever required.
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

            {/* Related Class 5 Resources */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Related Class 5 Exam Resources
                </h2>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Students preparing for school examinations can explore other
                  Class 5 resources available on Exam Focus Plus. These pages
                  provide information about the Christmas examination schedule,
                  subject-wise portions and previous year question papers. They
                  can be used alongside the examination timetable to organise
                  study time and practise different subjects.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedResources.map((resource) => (
                  <Link
                    key={resource.href}
                    href={resource.href}
                    className="group rounded-xl border border-gray-200 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-md"
                  >
                    <h3 className="text-base font-bold text-gray-900 transition group-hover:text-blue-700">
                      {resource.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {resource.description}
                    </p>

                    <span className="mt-4 inline-block text-sm font-semibold text-blue-700">
                      Explore Resource →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Other Classes */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Onam Exam Time Table – Other Classes
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Looking for the Onam examination timetable for other classes?
                Select your class below to visit the corresponding Onam Exam
                page on Exam Focus Plus.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {otherClasses.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-4 text-center text-sm font-bold text-gray-800 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>

            {/* Preparation Tip */}
            <div className="rounded-xl border border-green-100 bg-green-50 p-4 shadow-sm">
              <p className="text-sm leading-6 text-gray-700">
                <strong>Preparation Tip:</strong> Students can use the
                examination schedule to organise their revision. Revising
                lessons regularly, practising textbook exercises and giving
                attention to every subject can help them prepare better for
                their examinations.
              </p>
            </div>

            {/* Back Navigation */}
            <div className="text-center">
              <Link
                href="/onam-exam"
                className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                ← Back to Onam Exam
              </Link>
            </div>

            {/* Footer */}
            <footer className="border-t border-gray-200 pt-5 text-center">
              <p className="text-sm leading-6 text-gray-500">
                Exam Focus Plus provides educational resources, examination
                timetables and study-related updates for Kerala school
                students.
              </p>

              <p className="mt-2 text-xs text-gray-400">
                © 2026 Exam Focus Plus. All rights reserved.
              </p>
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Channel */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                ▶️
              </div>

              <h2 className="text-lg font-bold text-gray-900">
                Learning Support for Class 5 Students
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Exam Focus Plus is an educational platform that aims to support
                school students with useful academic resources and examination
                updates. Students and parents can also visit our YouTube channel
                to explore educational content, learning support and updates
                related to school examinations.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Visit Exam Focus Plus YouTube Channel →
              </a>
            </section>

            {/* Class 5 Session & Study Tips */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Class 5 Exam &amp; Study Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Two-Session Days:</strong> Aug 18 has Science (FN) &amp;
                  Arts (AN), and Aug 20 has Hindi (FN) &amp; Malayalam 2 (AN)—pack
                  light snacks and take a calm break between sessions.
                </li>
                <li>
                  Read lessons aloud, practise multiplication tables and basic
                  word problems, and write neat answers.
                </li>
                <li>
                  Strong upper-primary habits in Class 5 make Classes 6–10 much
                  easier.
                </li>
              </ul>
            </div>

            {/* Class 5 FAQs */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Class 5 Quick FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    What do FN and AN stand for in the table?
                  </h3>
                  <p className="mt-0.5">
                    FN means Forenoon (morning session) and AN means Afternoon
                    session.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Can I download the Class 5 Onam timetable PDF?
                  </h3>
                  <p className="mt-0.5">
                    Yes, use View PDF or Download PDF in the timetable download
                    card.
                  </p>
                </div>
              </div>
            </div>

            {/* Class 6 to Class 10 Onam Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 Other Classes Onam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {otherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Main Exam Sections */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎓 Main Exam Sections
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC (Class 10)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One (Class 11)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two (Class 12)
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}