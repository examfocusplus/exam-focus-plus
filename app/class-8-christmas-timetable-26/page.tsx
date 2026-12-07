import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 8 Christmas Exam Time Table 2026 | Kerala",
  description:
    "Check Kerala Class 8 Christmas Exam Time Table 2026 with subject-wise dates and AN sessions. View and download the Class 8 Christmas examination timetable PDF.",
  keywords: [
    "Class 8 Christmas Exam Time Table 2026",
    "Class 8 Christmas Exam 2026 Kerala",
    "8th Standard Christmas Exam Timetable",
    "Kerala Class 8 Exam Time Table",
    "Class 8 December Exam Timetable 2026",
    "Class 8 Christmas Exam Schedule",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-8-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 8 Christmas Exam Time Table 2026",
    description:
      "View and download the Kerala Class 8 Christmas Exam 2026 timetable.",
    url: "https://examfocusplus.in/class-8-christmas-timetable-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const exams = [
  { date: "08/12/2026", day: "Tuesday", subject: "Language 1", session: "AN", icon: "📖" },
  { date: "09/12/2026", day: "Wednesday", subject: "English", session: "AN", icon: "📝" },
  { date: "10/12/2026", day: "Thursday", subject: "Social Science", session: "AN", icon: "🌍" },
  { date: "11/12/2026", day: "Friday", subject: "Hindi", session: "AN", icon: "📚" },
  { date: "14/12/2026", day: "Monday", subject: "Mathematics", session: "AN", icon: "📐" },
  { date: "15/12/2026", day: "Tuesday", subject: "Science", session: "AN", icon: "🔬" },
  { date: "16/12/2026", day: "Wednesday", subject: "Malayalam 2", session: "AN", icon: "📕" },
  { date: "17/12/2026", day: "Thursday", subject: "Arts", session: "AN", icon: "🎨" },
];

const pdfPath =
  "/pdf/christmas-exam-timetable/class-8-christmas-exam-timetable-26.pdf";

const class9ChristmasResources = [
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

const sslcChristmasResources = [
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
  { name: "Class 9", href: "/class-9" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

export default function Class8ChristmasTimetablePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/class-8" className="text-blue-700 hover:underline">
            Class 8
          </Link>
          <span>/</span>
          <span className="text-slate-900">
            Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <section className="rounded-2xl border border-blue-200 bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-9">
              <div className="mb-3 text-3xl">📅</div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 8 CHRISTMAS EXAM TIME TABLE 2026
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                Find the Kerala Class 8 Christmas Examination Time Table 2026
                with subject-wise examination dates and afternoon sessions.
                This page provides the complete examination schedule for
                students preparing for the Christmas examination. Check the
                dates for Language 1, English, Social Science, Hindi,
                Mathematics, Science, Malayalam 2 and Arts. Students can use
                this timetable to organise their revision, prepare subject-wise
                study plans and manage their examination preparation
                effectively. The timetable is arranged in a simple format for
                easy access on mobile phones, tablets and computers. You can
                also view or download the timetable PDF for future reference.
              </p>
            </section>

            <section className="rounded-2xl border border-blue-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="mb-2 text-xl font-bold text-slate-800 sm:text-2xl">
                Class 8 Christmas Exam Subject-wise Schedule
              </h2>

              <p className="mb-5 text-sm leading-6 text-slate-600">
                Check the Christmas examination date, day and AN session for
                each subject.
              </p>

              <div className="hidden overflow-hidden rounded-xl border border-blue-200 bg-white sm:block">
                <table className="w-full text-left">
                  <thead className="bg-blue-50 text-sm text-slate-700">
                    <tr>
                      <th className="px-5 py-4 font-bold">Date</th>
                      <th className="px-5 py-4 font-bold">Day</th>
                      <th className="px-5 py-4 font-bold">Subject</th>
                      <th className="px-5 py-4 text-center font-bold">
                        Session
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {exams.map((exam) => (
                      <tr
                        key={exam.date + exam.subject}
                        className="border-t border-blue-100"
                      >
                        <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                          {exam.date}
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {exam.day}
                        </td>
                        <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                          <span className="mr-2">{exam.icon}</span>
                          {exam.subject}
                        </td>
                        <td className="px-5 py-4 text-center">
                          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold text-blue-800">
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
                  <article
                    key={exam.date + exam.subject}
                    className="rounded-xl border border-blue-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="text-2xl">{exam.icon}</span>
                        <div className="min-w-0">
                          <h3 className="font-bold text-slate-800">
                            {exam.subject}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {exam.day}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">
                        {exam.session}
                      </span>
                    </div>

                    <div className="mt-3 border-t border-blue-100 pt-3 text-sm font-semibold text-slate-600">
                      📅 {exam.date}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-blue-950">
                Class 8 Christmas Exam Preparation
              </h2>
              <p className="mt-2 text-sm leading-7 text-blue-900">
                Use the Christmas examination schedule to plan your revision in
                advance. Prepare each subject according to its examination date
                and keep enough time for revision. Download the timetable PDF so
                that you can refer to the schedule whenever required.
              </p>
            </section>

            <section className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📄</span>
                <div>
                  <h2 className="font-bold text-blue-950">
                    Class 8 Christmas Exam Time Table PDF
                  </h2>
                  <p className="mt-1 text-sm text-blue-800">
                    View or download the complete Christmas examination schedule.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-700 px-3 py-3 text-center text-sm font-semibold text-white hover:bg-blue-800"
                >
                  👁️ View PDF
                </a>

                <a
                  href={pdfPath}
                  download
                  className="rounded-lg border border-blue-700 bg-white px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-100"
                >
                  ⬇️ Download
                </a>
              </div>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/class-8-portions-26"
                className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
              >
                <div className="text-2xl">📚</div>
                <h2 className="mt-2 font-bold text-blue-950">
                  Class 8 Christmas Exam Portions
                </h2>
                <p className="mt-1 text-sm text-blue-800">
                  Check the Christmas examination portions and subject-wise study
                  materials.
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-blue-700">
                  View Portions →
                </span>
              </Link>

              <Link
                href="/class-8-previous-year-questions-26"
                className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
              >
                <div className="text-2xl">📝</div>
                <h2 className="mt-2 font-bold text-blue-950">
                  Class 8 Christmas Exam Question Papers
                </h2>
                <p className="mt-1 text-sm text-blue-800">
                  Practise with previous year question papers for Christmas exam
                  preparation.
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-blue-700">
                  View Question Papers →
                </span>
              </Link>
            </section>

            <section className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-800">
                Other Classes
              </h2>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-lg border border-blue-200 bg-white px-4 py-3 text-center text-sm font-bold text-blue-800 shadow-sm transition hover:bg-blue-700 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </section>

            <div className="text-center">
              <Link
                href="/class-8"
                className="inline-block rounded-lg border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-50"
              >
                ← Back to Class 8
              </Link>
            </div>

            <footer className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - YouTube, Tips, 9th & SSLC Christmas Links, Other Classes & Plus One/Two Box) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Box */}
            <section className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-blue-950">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-sm leading-6 text-blue-900">
                Visit the Exam Focus Plus YouTube channel for educational videos,
                exam updates and useful learning resources.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                ▶️ Visit YouTube Channel
              </a>
            </section>

            {/* Class 8 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                📌 Class 8 Christmas Exam Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-slate-700 sm:text-sm">
                <li>
                  <strong>Plan Around AN Sessions:</strong> All Class 8 Christmas
                  exams from Dec 8 to Dec 17 are scheduled in the afternoon
                  (AN), so keep morning hours for calm revision and rest.
                </li>
                <li>
                  <strong>Check Portions First:</strong> Review{" "}
                  <Link
                    href="/class-8-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 8 Christmas Exam Portions 2026
                  </Link>{" "}
                  to confirm every chapter included for each subject.
                </li>
                <li>
                  <strong>Revise Core Concepts &amp; Steps:</strong> Focus on
                  textbook exercises, key terms, formulas, and neat diagram
                  labels.
                </li>
                <li>
                  <strong>Practise Previous Papers:</strong> Solve{" "}
                  <Link
                    href="/class-8-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 8 Christmas Exam Previous Year Question Papers
                  </Link>{" "}
                  before exam dates to build confidence and speed.
                </li>
              </ul>
            </div>

            {/* Class 9 Christmas Exam Resources (3 Links) */}
            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                🎄 Class 9 Christmas Exam Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {class9ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SSLC Christmas Exam Resources (3 Links) */}
            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                🎄 SSLC Christmas Exam Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {sslcChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Classes Links */}
            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                🏫 Other Classes Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {otherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-slate-50 px-3 py-2 transition hover:bg-blue-50 hover:underline"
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
                Explore Higher Secondary resources for Plus One and Plus Two
                students.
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