import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plus One Christmas Exam Time Table 2026 | Kerala | Exam Focus Plus",
  description:
    "Check the Kerala Plus One Christmas Exam Time Table 2026 with subject-wise dates and afternoon session timings for Mathematics, English, Physics, Chemistry, Biology and other subjects.",
  keywords: [
    "Plus One Christmas Exam Time Table 2026",
    "Plus One Christmas Exam Date 2026",
    "Kerala Plus One Christmas Exam Timetable",
    "Plus One Exam December 2026",
    "Plus One Maths Exam Date 2026",
    "Plus One Physics Exam Date 2026",
    "Plus One Chemistry Exam Date 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/plus-one-christmas-timetable-2026",
  },
  openGraph: {
    title: "Plus One Christmas Exam Time Table 2026",
    description:
      "Check the subject-wise Kerala Plus One Christmas Exam 2026 schedule and afternoon session timings.",
    url: "https://examfocusplus.in/plus-one-christmas-timetable-2026",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const timetable = [
  { date: "08/12/2026", day: "Tuesday", subject: "Mathematics", time: "AN", icon: "📐" },
  { date: "09/12/2026", day: "Wednesday", subject: "English", time: "AN", icon: "📖" },
  { date: "10/12/2026", day: "Thursday", subject: "Physics", time: "AN", icon: "⚛️" },
  { date: "11/12/2026", day: "Friday", subject: "Computer Science (CS)", time: "AN", icon: "💻" },
  { date: "15/12/2026", day: "Tuesday", subject: "Chemistry", time: "AN", icon: "🧪" },
  { date: "16/12/2026", day: "Wednesday", subject: "Biology", time: "AN", icon: "🧬" },
  { date: "17/12/2026", day: "Thursday", subject: "Second Language", time: "AN", icon: "📚" },
];

export default function PlusOneChristmasTimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-800 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/plus-one" className="text-green-800 hover:underline">
            Plus One
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            Plus One Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-1 text-xs font-bold tracking-widest text-green-800">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                Plus One Christmas Exam Time Table 2026
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                The Kerala Plus One Christmas Exam Time Table 2026 provides
                the subject-wise examination schedule for Higher Secondary
                First Year students. Check the dates for Mathematics,
                English, Physics, Computer Science, Chemistry, Biology and
                Second Language. All listed examinations are scheduled
                for the afternoon session (AN). Use the timetable to
                organise your revision, plan subject-wise preparation and
                keep track of upcoming examinations. Students can also
                access portions, weightage and previous year question
                papers through Exam Focus Plus.
              </p>
            </section>

            <section className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-4 py-5 text-white sm:px-6">
                <div className="text-3xl">🎄</div>
                <h2 className="mt-2 text-lg font-extrabold sm:text-xl">
                  PLUS ONE CHRISTMAS EXAM 2026
                </h2>
                <p className="mt-1 text-sm text-green-100">
                  Subject-wise Examination Schedule
                </p>
              </div>

              <div className="p-3 sm:p-5">
                <div className="hidden overflow-hidden rounded-xl border border-gray-200 sm:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-green-100 text-gray-800">
                        <th className="px-3 py-3 text-sm font-bold">Date</th>
                        <th className="px-3 py-3 text-sm font-bold">Day</th>
                        <th className="px-3 py-3 text-sm font-bold">Subject</th>
                        <th className="px-3 py-3 text-sm font-bold">Session</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timetable.map((item) => (
                        <tr
                          key={item.date}
                          className="border-t border-gray-200 hover:bg-green-50"
                        >
                          <td className="px-3 py-3 text-sm text-gray-700">
                            {item.date}
                          </td>
                          <td className="px-3 py-3 text-sm text-gray-700">
                            {item.day}
                          </td>
                          <td className="px-3 py-3 text-sm font-semibold text-gray-900">
                            {item.subject}
                          </td>
                          <td className="px-3 py-3">
                            <span className="rounded-md bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                              {item.time}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:hidden">
                  {timetable.map((item) => (
                    <div
                      key={item.date}
                      className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50/60 p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-xl">
                        {item.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-gray-900">
                          {item.subject}
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-600">
                          {item.date} · {item.day}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-md bg-green-700 px-2.5 py-1 text-xs font-bold text-white">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-900">
                  <strong>Note:</strong> AN means Afternoon Session.
                  Follow the examination instructions and reporting time
                  provided by your school.
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm">
              <h2 className="text-base font-bold text-green-950 sm:text-lg">
                Plus One Christmas Exam Preparation Tips
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-700">
                Check the timetable and prepare a revision plan for each
                subject. Complete the prescribed portions, practise
                previous year questions and revise important concepts.
                Keep sufficient time for Mathematics problem-solving
                and Science subject revision before each examination.
              </p>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                More Plus One Christmas Exam Resources
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Access the Plus One portions, subject-wise weightage and
                previous year question papers to support your Christmas
                examination preparation. These resources can help you
                revise topics and practise different question patterns.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/plus-one"
                  className="rounded-lg bg-green-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                >
                  Plus One Main Page
                </Link>

                <Link
                  href="/plus-one-portions-26"
                  className="rounded-lg border border-green-700 px-3.5 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
                >
                  📚 Portions &amp; Weightage
                </Link>

                <Link
                  href="/plus-one-previous-year-questions-26"
                  className="rounded-lg border border-green-700 px-3.5 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
                >
                  📝 Question Papers
                </Link>

                <Link
                  href="/plus-one-improvement-26"
                  className="rounded-lg border border-green-700 px-3.5 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
                >
                  Improvement Exam
                </Link>
              </div>
            </section>

            <div className="flex justify-center gap-3 pb-2">
              <Link
                href="/plus-one"
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                ← Back to Plus One
              </Link>
              <Link
                href="/"
                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
              >
                Home
              </Link>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-2xl border border-red-900 bg-white p-5 text-center shadow-sm">
              <div className="text-2xl text-red-900">▶️</div>
              <h2 className="mt-1 text-lg font-extrabold text-gray-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Watch educational videos, subject-wise classes and useful
                examination preparation content on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-lg bg-red-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-950"
              >
                ▶️ Visit YouTube Channel
              </a>
            </section>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  All listed Plus One Christmas exams are scheduled in the
                  Afternoon (AN) session.
                </li>
                <li>
                  Note the weekend gap between Computer Science (Dec 11) and
                  Chemistry (Dec 15) to plan revision.
                </li>
                <li>
                  Verify chapters on the{" "}
                  <Link
                    href="/plus-one-portions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Portions Page
                  </Link>{" "}
                  before final study.
                </li>
                <li>
                  Carry your school ID card and required exam stationery on
                  time.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    When does the Plus One Christmas Exam 2026 begin?
                  </h3>
                  <p className="mt-0.5">
                    It starts on Tuesday, December 8, 2026 with Mathematics
                    and concludes on Thursday, December 17, 2026 with Second
                    Language.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    What does AN stand for in the timetable?
                  </h3>
                  <p className="mt-0.5">
                    AN stands for Afternoon Session. Check exact reporting
                    times with your school.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📘 Plus Two Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-portions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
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
          </aside>
        </div>
      </div>
    </main>
  );
}