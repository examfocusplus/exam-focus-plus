import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSLC Christmas Exam Time Table 2026 PDF | Kerala | Exam Focus Plus",
  description:
    "Check the Kerala SSLC Christmas Exam Time Table 2026 with subject-wise exam dates and FN/AN sessions. View and download the SSLC Christmas examination timetable PDF.",
  keywords: [
    "SSLC Christmas Exam Time Table 2026",
    "SSLC Christmas Exam Question Paper 2026",
    "SSLC Christmas Exam Question Paper 2025",
    "Kerala SSLC Time Table 2026",
    "SSLC Christmas Exam Dates 2026",
    "Class 10 Christmas Exam Time Table",
    "SSLC December Exam 2026",
    "SSLC Exam Schedule Kerala",
    "SSLC Timetable PDF",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc-christmas-timetable-26",
  },
  openGraph: {
    title: "SSLC Christmas Exam Time Table 2026",
    description:
      "View and download the Kerala SSLC Christmas Exam 2026 timetable with subject-wise dates and FN/AN sessions.",
    url: "https://examfocusplus.in/sslc-christmas-timetable-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const exams = [
  { date: "08/12/2026", day: "Tuesday", subject: "Language 1", session: "FN" },
  { date: "09/12/2026", day: "Wednesday", subject: "English", session: "FN" },
  { date: "10/12/2026", day: "Thursday", subject: "Social", session: "FN" },
  { date: "11/12/2026", day: "Friday", subject: "Chemistry", session: "FN" },
  { date: "14/12/2026", day: "Monday", subject: "Maths", session: "FN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Physics", session: "FN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Biology", session: "FN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Malayalam 2", session: "AN" },
  { date: "17/12/2026", day: "Thursday", subject: "Hindi", session: "FN" },
];

const pdfPath =
  "/pdf/christmas-exam-timetable/sslc-christmas-timetable-26.pdf";

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const highSchoolAndUpClasses = [
  { name: "Class 9 Exam Resources", href: "/class-9" },
  { name: "Class 8 Exam Resources", href: "/class-8" },
  { name: "Class 7 Exam Resources", href: "/class-7" },
  { name: "Class 6 Exam Resources", href: "/class-6" },
  { name: "Class 5 Exam Resources", href: "/class-5" },
];

export default function SSLCTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 text-gray-800 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="text-green-700 hover:underline">
            SSLC
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            SSLC Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Introduction */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-1 text-xs font-bold tracking-widest text-green-700">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                SSLC Christmas Exam Time Table 2026
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                The Kerala SSLC Christmas Exam Time Table 2026 provides
                the subject-wise examination dates for Class 10 students.
                The schedule includes Language 1, English, Social Science,
                Chemistry, Maths, Physics, Biology, Malayalam 2 and Hindi.
                Students can check the examination dates and FN/AN sessions
                below. Use this timetable to organise your revision,
                prepare a subject-wise study plan and practise before
                each examination. The complete timetable is also available
                in PDF format for easy reference.
              </p>
            </section>

            {/* Timetable */}
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-5 py-5 text-white sm:px-7">
                <div className="text-4xl">🎄</div>

                <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                  SSLC CHRISTMAS EXAM 2026
                </h2>

                <p className="mt-1 text-sm text-green-100">
                  Class 10 Subject-wise Examination Schedule
                </p>
              </div>

              <div className="p-3 sm:p-5">
                <div className="mb-4 text-center">
                  <h3 className="text-lg font-extrabold text-gray-900">
                    Examination Schedule
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    December 2026
                  </p>
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-hidden rounded-xl border border-green-100 sm:block">
                  <table className="w-full table-fixed text-left text-sm">
                    <thead className="bg-green-800 text-white">
                      <tr>
                        <th className="w-[22%] px-4 py-3">Date</th>
                        <th className="w-[23%] px-4 py-3">Day</th>
                        <th className="w-[35%] px-4 py-3">Subject</th>
                        <th className="w-[20%] px-4 py-3 text-center">
                          Session
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {exams.map((exam, index) => (
                        <tr
                          key={index}
                          className="border-t border-green-50 even:bg-green-50/50"
                        >
                          <td className="px-4 py-3 font-semibold text-gray-700">
                            {exam.date}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {exam.day}
                          </td>

                          <td className="px-4 py-3 font-semibold text-gray-800">
                            {exam.subject}
                          </td>

                          <td className="px-4 py-3 text-center">
                            <span className="inline-flex rounded-full bg-green-100 px-3 py-1 font-bold text-green-800">
                              {exam.session}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="space-y-2.5 sm:hidden">
                  {exams.map((exam, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-green-100 bg-green-50/60 p-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-green-700">
                            {exam.day}
                          </p>

                          <p className="mt-1 text-sm font-bold text-gray-800">
                            {exam.date}
                          </p>
                        </div>

                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                          {exam.session}
                        </span>
                      </div>

                      <div className="mt-2 border-t border-green-100 pt-2">
                        <p className="font-bold text-gray-900">
                          {exam.subject}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Session Information */}
                <div className="mt-4 flex flex-wrap justify-center gap-5 rounded-lg bg-green-50 p-3 text-xs text-gray-700">
                  <span>
                    <strong className="text-green-800">FN</strong> – Forenoon
                  </span>

                  <span>
                    <strong className="text-green-800">AN</strong> – Afternoon
                  </span>
                </div>

                <div className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  <strong>Note:</strong> FN means Forenoon Session and AN
                  means Afternoon Session. Please follow the examination
                  instructions provided by your school.
                </div>
              </div>
            </section>

            {/* PDF Download */}
            <section className="rounded-2xl border border-green-200 bg-green-50 p-4 text-center shadow-sm sm:p-5">
              <div className="mb-2 text-3xl">📄</div>

              <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                Download SSLC Christmas Exam Time Table 2026
              </h2>

              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-gray-600">
                View or download the complete SSLC Christmas examination
                timetable in PDF format. Keep a copy for easy reference
                while planning your revision.
              </p>

              <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  View PDF →
                </a>

                <a
                  href={pdfPath}
                  download="sslc-christmas-timetable-26.pdf"
                  className="inline-flex items-center justify-center rounded-lg border border-green-700 bg-white px-5 py-2.5 text-sm font-bold text-green-800 transition hover:bg-green-100"
                >
                  Download PDF ↓
                </a>
              </div>
            </section>

            {/* Preparation */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-lg font-bold text-gray-900">
                SSLC Christmas Exam Preparation
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Check the examination dates and sessions carefully.
                Prepare a subject-wise study plan, revise the completed
                chapters and practise previous year question papers.
                Give extra attention to subjects scheduled earlier and
                keep the timetable available for regular reference.
              </p>
            </section>

            {/* Related Resources */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-lg font-bold text-gray-900">
                More SSLC Christmas Exam Resources
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Explore SSLC Christmas exam portions and previous year
                question papers to support your Class 10 examination
                preparation.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/sslc-portions-26"
                  className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                >
                  Christmas Exam Portions
                </Link>

                <Link
                  href="/sslc-previous-year-questions-26"
                  className="rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-100"
                >
                  Previous Year Question Papers
                </Link>

                <Link
                  href="/sslc"
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  ← Back to SSLC
                </Link>
              </div>
            </section>

            {/* Other Classes */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                Other Classes
              </h2>

              <p className="mb-3 text-sm leading-6 text-gray-600">
                Explore examination timetables, study portions and
                previous year question papers for other Kerala school
                classes.
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-lg border border-green-200 bg-green-100 px-3 py-2.5 text-center text-sm font-bold text-green-900 shadow-sm transition hover:bg-green-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - SSLC, Class 5-9 & HSS Portal Guidance) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Channel Card */}
            <div className="rounded-2xl border border-red-900 bg-white p-5 text-center shadow-sm">
              <div className="text-3xl text-red-900">▶️</div>
              <h2 className="mt-1 text-lg font-extrabold text-gray-900">
                Exam Focus Plus YouTube
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Watch SSLC answer keys, chapter revisions, and exam
                guidance videos on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-950"
              >
                ▶️ Visit YouTube Channel
              </a>
            </div>

            {/* SSLC Exam Day & Session Alert */}
            <div className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ⏰ SSLC Session &amp; Day Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Dec 16 Double Session:</strong> Biology is in the FN
                  session and Malayalam 2 is in the AN session on the same
                  day—plan rest and quick revision in between.
                </li>
                <li>
                  Most papers fall in the Forenoon (FN) session; reach school
                  early with hall ticket/ID card and blue/black pens.
                </li>
                <li>
                  Keep diagrams, map points, equations, and grammar rules
                  ready for subjects coming up in the first week.
                </li>
              </ul>
            </div>

            {/* HSS Stream & Higher Secondary Portal Note */}
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-sm">
              <h2 className="border-b border-sky-200 pb-2.5 text-base font-extrabold text-sky-950">
                🎓 After SSLC: HSS &amp; Stream Guide
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-sky-950 sm:text-sm">
                Strong SSLC fundamentals make your transition to Higher
                Secondary (HSS) much easier when choosing between:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-6 text-sky-900 sm:text-sm">
                <li>
                  <strong>Science:</strong> Physics, Chemistry, Mathematics,
                  Biology or Computer Science.
                </li>
                <li>
                  <strong>Humanities &amp; Commerce:</strong> History,
                  Economics, Political Science, Accountancy, Business Studies
                  and related combinations.
                </li>
                <li>
                  <strong>VHSE / Technical:</strong> Skill-focused vocational and
                  applied streams alongside core academics.
                </li>
              </ul>
              <p className="mt-2.5 text-xs font-medium text-sky-900">
                Pick the stream that matches your strengths and long-term goals
                rather than following trends blindly.
              </p>
            </div>

            {/* SSLC Quick Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Class 9 to Class 5 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📖 Class 9 to Class 5 Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {highSchoolAndUpClasses.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* HSS Portal Quick Access */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📚 HSS Class Portal Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One (Class 11) Portal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two (Class 12) Portal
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