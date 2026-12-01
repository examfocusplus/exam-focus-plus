import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 7 Christmas Exam Time Table 2026 | Kerala - Exam Focus Plus",
  description:
    "Check the Kerala Class 7 Christmas Exam Time Table 2026 with subject-wise dates and afternoon session details. View and download the timetable PDF and find portions, question papers and video classes at Exam Focus Plus.",
  keywords: [
    "Class 7 Christmas Exam Time Table 2026",
    "Class 7 Christmas Exam Question Paper 2026",
    "Class 7 Christmas Exam Question Paper 2025",
    "Class 7 Christmas Exam 2026",
    "Kerala Class 7 Exam Time Table",
    "Class 7 Christmas Examination Schedule",
    "Class 7 Exam Time Table PDF",
    "Class 7 December Exam 2026",
    "Kerala School Christmas Exam 2026",
    "Class 7 Study Materials",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-7-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 7 Christmas Exam Time Table 2026",
    description:
      "View the Kerala Class 7 Christmas Exam Time Table 2026, download the PDF and explore related study resources.",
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

const videos = [
  { subject: "Malayalam 1", href: "https://youtube.com/@examfocusplus-hg7hb" },
  { subject: "Malayalam 2", href: "https://youtube.com/@examfocusplus-hg7hb" },
  { subject: "Hindi", href: "https://youtube.com/@examfocusplus-hg7hb" },
  { subject: "Mathematics", href: "https://youtube.com/@examfocusplus-hg7hb" },
  { subject: "Science", href: "https://youtube.com/@examfocusplus-hg7hb" },
];

const pdfUrl =
  "/pdf/christmas-exam-timetable/class-7-christmas-timetable-26.pdf";

const classes = [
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
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Hero */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-8 text-center text-white shadow-md sm:px-8 sm:py-10">
          <p className="mb-3 text-sm font-semibold tracking-wider text-blue-100">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold sm:text-4xl">
            Class 7 Christmas Exam Time Table 2026
          </h1>

          <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-blue-50 sm:text-base">
            Welcome to the Class 7 Christmas Exam Time Table 2026 page
            at Exam Focus Plus. This page provides the Kerala Class 7
            Christmas examination schedule with subject-wise dates,
            days and afternoon session details. The examination period
            is scheduled from 8 December to 17 December 2026. Students
            can refer to the timetable to organise their daily study
            routine and plan revision before each examination. The
            schedule is presented in a clear format for easy access
            on mobile phones and computers. A downloadable PDF is also
            provided for students and parents who prefer to keep an
            offline copy of the examination timetable.
          </p>
        </section>

        {/* Timetable */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Class 7 Christmas Examination Schedule
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              The examination schedule below lists all eight subjects
              and their respective dates. All examinations are
              scheduled for the afternoon session (AN).
            </p>
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm sm:block">
            <table className="w-full text-left">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold">Date</th>
                  <th className="px-5 py-4 text-sm font-semibold">Day</th>
                  <th className="px-5 py-4 text-sm font-semibold">Subject</th>
                  <th className="px-5 py-4 text-sm font-semibold">Session</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam, index) => (
                  <tr
                    key={exam.date + exam.subject}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {exam.date}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {exam.day}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                      {exam.subject}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                        {exam.session}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile timetable */}
          <div className="grid gap-3 sm:hidden">
            {exams.map((exam) => (
              <div
                key={exam.date + exam.subject}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      {exam.date} · {exam.day}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-gray-900">
                      {exam.subject}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    {exam.session}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* After timetable */}
        <section className="rounded-xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="font-bold text-blue-900">
            Plan Your Christmas Exam Preparation
          </h2>
          <p className="mt-2 text-sm leading-6 text-blue-800">
            The examinations are conducted over eight days within
            the period from 8 to 17 December. Use the available
            preparation days wisely. Revise the next subject after
            completing each examination and keep your textbooks
            and practice materials ready.
          </p>
        </section>

        {/* PDF Download */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">
            Download Class 7 Christmas Exam Time Table 2026
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Keep a copy of the complete examination timetable on
            your device for quick reference while preparing for
            the Christmas examinations.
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
        </section>

        {/* Related resources */}
        <section>
          <h2 className="mb-2 text-xl font-bold text-gray-900">
            Related Class 7 Exam Resources
          </h2>
          <p className="mb-5 text-sm leading-6 text-gray-600">
            Continue your preparation with the Class 7 examination
            portions and previous year question papers.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/class-7-portions-26"
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-3xl">📚</span>
              <h3 className="mt-3 font-bold text-gray-900">
                Class 7 Christmas Exam Portions 2026
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Check subject-wise portions and organise your
                revision according to the lessons included
                for the Christmas examination.
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-blue-700">
                View Portions →
              </span>
            </Link>

            <Link
              href="/class-7-previous-year-questions-26"
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-3xl">📝</span>
              <h3 className="mt-3 font-bold text-gray-900">
                Class 7 Previous Year Question Papers
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Practise subject-wise Christmas exam question
                papers to understand question patterns and
                improve your examination preparation.
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-blue-700">
                View Question Papers →
              </span>
            </Link>
          </div>
        </section>

        {/* Video classes */}
        <section>
          <h2 className="text-xl font-bold text-gray-900">
            Class 7 Video Classes
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Watch subject-wise learning videos and examination
            discussions on the Exam Focus Plus YouTube channel.
            These videos can be used as additional revision support.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {videos.map((video) => (
              <a
                key={video.subject}
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative flex aspect-video items-center justify-center bg-gray-100">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-sm text-white">
                    ▶️
                  </span>
                </div>
                <div className="p-2">
                  <p className="text-center text-xs font-semibold text-gray-800">
                    {video.subject}
                  </p>
                  <p className="mt-1 text-center text-xs text-blue-700">
                    Watch Video
                  </p>
                </div>
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Subject-specific Class 7 video links can be added here
            when available.
          </p>
        </section>

        {/* YouTube channel */}
        <section className="rounded-xl border border-red-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Exam Focus Plus YouTube Channel
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Visit our YouTube channel for answer key discussions,
            subject-wise video lessons and useful examination
            preparation content for school students.
          </p>
          <a
            href="https://youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Visit YouTube Channel →
          </a>
        </section>

        {/* Other classes */}
        <section>
          <h2 className="mb-2 text-xl font-bold text-gray-900">
            Explore Other Classes
          </h2>
          <p className="mb-5 text-sm leading-6 text-gray-600">
            Find Christmas examination resources and study materials
            for other classes at Exam Focus Plus.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-white px-4 py-4 text-center text-sm font-semibold text-gray-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Back */}
        <div className="pt-2 text-center">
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