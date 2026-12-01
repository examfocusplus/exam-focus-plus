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

export default function SSLCTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-4 text-gray-800 sm:px-5 sm:py-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Introduction */}
        <section className="mb-5">
          <p className="mb-2 text-xs font-bold tracking-widest text-green-700">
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
        <section className="mb-5 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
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
                    <th className="w-[20%] px-4 py-3 text-center">Session</th>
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
        <section className="mb-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-center shadow-sm sm:p-5">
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
        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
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
        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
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
        <section className="mb-4">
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
    </main>
  );
}