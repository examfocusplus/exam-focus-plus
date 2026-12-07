import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Christmas Exam 2026 – Time Table, Portions & Question Papers | Exam Focus Plus",
  description:
    "Kerala SSLC Christmas Exam 2026 is expected to start on 8 December and continue until 17 December 2026. Get timetable updates, SSLC exam portions PDFs and previous year question papers at Exam Focus Plus.",
  keywords: [
    "SSLC Christmas Exam 2026",
    "SSLC Christmas Exam Time Table 2026",
    "sslc christmas exam question paper 2026",
    "sslc christmas exam question paper 2025",
    "Kerala SSLC Time Table 2026",
    "SSLC Exam Dates 2026",
    "Class 10 Christmas Exam 2026",
    "SSLC Christmas Exam Portions 2026",
    "Kerala SSLC Portions PDF",
    "SSLC Previous Year Question Papers",
    "SSLC Question Papers PDF",
    "Kerala Class 10 Study Materials",
    "SSLC Exam Preparation 2026",
    "SSLC Onam Exam",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/sslc",
  },
  openGraph: {
    title:
      "SSLC Christmas Exam 2026 – Time Table, Portions & Question Papers",
    description:
      "Kerala SSLC Christmas Exam 2026 is expected from 8 December to 17 December 2026. Explore SSLC portions, timetable updates and study resources.",
    url: "https://examfocusplus.in/sslc",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const resources = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Kerala SSLC Christmas Exam 2026 subject-wise timetable with examination dates and FN/AN sessions. View the complete schedule and download the timetable PDF to plan your revision.",
    icon: "📅",
    href: "/sslc-christmas-timetable-26",
    button: "View Time Table",
    status: "Time Table Available",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Find SSLC Class 10 subject-wise Christmas exam portions and available PDF study materials. Use the portions to identify the chapters included in the examination and organise your subject-wise preparation.",
    icon: "📚",
    href: "/sslc-portions-26",
    button: "View Portions",
    status: "Study Materials",
  },
  {
    title: "Previous Year Question Papers",
    description:
      "Practise with SSLC previous year Christmas examination question papers. Reviewing earlier papers helps students understand question patterns, practise important topics and improve their exam preparation.",
    icon: "📝",
    href: "/sslc-previous-year-questions-26",
    button: "View Question Papers",
    status: "Question Paper PDFs",
  },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const lowerClasses = [
  { name: "Class 9 Resources", href: "/class-9" },
  { name: "Class 8 Resources", href: "/class-8" },
  { name: "Class 7 Resources", href: "/class-7" },
  { name: "Class 6 Resources", href: "/class-6" },
  { name: "Class 5 Resources", href: "/class-5" },
];

export default function SSLCPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-800 hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900">SSLC (Class 10)</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-9">
              <div className="absolute -right-5 -top-7 text-7xl opacity-10 sm:text-8xl">
                🎄
              </div>

              <div className="relative">
                <p className="mb-1 text-xs font-bold tracking-[0.18em] text-green-200">
                  EXAM FOCUS PLUS
                </p>

                <div className="mb-2 text-4xl sm:text-5xl">🎄</div>

                <h1 className="text-2xl font-extrabold sm:text-4xl">
                  SSLC Christmas Exam 2026
                </h1>

                <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-green-100">
                  Welcome to the SSLC study resources section of Exam Focus
                  Plus. Kerala Class 10 students can find the Christmas Exam
                  2026 timetable, subject-wise portions and previous year
                  question papers here. Check the examination schedule,
                  identify the chapters to study and practise using available
                  question papers. These resources can help you plan your
                  revision, manage your study time and prepare for each
                  subject. You can also visit our SSLC Onam Exam section for
                  additional examination materials.
                </p>

                <div className="mt-4 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                  Class 10 Study Resources
                </div>
              </div>
            </section>

            {/* Christmas Resources */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-4 text-center">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  SSLC Christmas Exam Resources
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Timetable, portions and question papers for your exam
                  preparation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resources.map((item) => (
                  <div
                    key={item.title}
                    className="flex h-full flex-col rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100">
                      <span className="text-2xl">{item.icon}</span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-6 text-gray-700">
                      {item.description}
                    </p>

                    <div className="mt-3">
                      <span className="mb-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-800">
                        {item.status}
                      </span>

                      <Link
                        href={item.href}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                      >
                        {item.button}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Onam Exam Resources */}
            <section className="rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-2xl">
                  🌿
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-green-700">
                    Additional Examination Resources
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-gray-900">
                    SSLC Onam Exam
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-gray-700">
                    Find the available Class 10 Onam examination study
                    materials and related resources on our separate SSLC
                    Onam Exam page.
                  </p>

                  <Link
                    href="/onam-exam/class-10"
                    className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                  >
                    Explore SSLC Onam Exam →
                  </Link>
                </div>
              </div>
            </section>

            {/* Preparation Guide */}
            <section className="rounded-xl border border-green-100 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📖</span>
                <h2 className="text-lg font-bold text-gray-900">
                  How to Prepare for SSLC Examinations
                </h2>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Begin by checking the timetable and downloading the
                subject-wise portions. Divide the available chapters into a
                daily study plan and revise each subject regularly. After
                completing a chapter, practise questions from previous year
                papers. This helps you become familiar with question patterns,
                identify topics that need more attention and improve your time
                management.
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded-lg bg-green-50 p-3">
                  <p className="text-sm font-bold text-green-800">
                    01. Check Portions
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Know which chapters are included in the examination.
                  </p>
                </div>

                <div className="rounded-lg bg-green-50 p-3">
                  <p className="text-sm font-bold text-green-800">
                    02. Plan Revision
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Set aside time for every subject and revise regularly.
                  </p>
                </div>

                <div className="rounded-lg bg-green-50 p-3">
                  <p className="text-sm font-bold text-green-800">
                    03. Practise Papers
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Solve previous papers to improve exam readiness.
                  </p>
                </div>
              </div>
            </section>

            {/* Other Classes */}
            <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-xl font-bold text-gray-900">
                Other Classes
              </h2>

              <p className="mb-3 mt-1 text-sm leading-6 text-gray-600">
                Explore examination timetables, portions, question papers and
                other study materials available for different Kerala school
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

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Section */}
            <section className="rounded-xl border border-red-200 bg-red-50 p-5 text-center shadow-sm">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                ▶️
              </div>

              <h2 className="text-lg font-bold text-gray-900">
                Learn with Exam Focus Plus
              </h2>

              <p className="mx-auto mt-2 text-sm leading-6 text-gray-600">
                Watch exam preparation videos, question paper discussions,
                study tips and useful learning resources on our YouTube
                channel.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                ▶️ Subscribe on YouTube
              </a>
            </section>

            {/* SSLC Revision & Scoring Checklist */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎯 SSLC Scoring Checklist
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  Build a strong base in Class 10 subjects—it helps both in
                  final SSLC exams and when choosing your Higher Secondary
                  stream.
                </li>
                <li>
                  Revise core formulas, definitions, diagrams, and map points
                  every week.
                </li>
                <li>
                  Use the{" "}
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="font-semibold text-green-800 underline"
                  >
                    SSLC Time Table
                  </Link>{" "}
                  to balance tough and easy subjects before exam dates.
                </li>
              </ul>
            </div>

            {/* SSLC FAQs */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ SSLC Quick FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    What can I find on this SSLC page?
                  </h3>
                  <p className="mt-0.5">
                    Direct links to the Christmas Exam 2026 Time Table,
                    Portions PDFs, Previous Year Question Papers, and Onam Exam
                    resources.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Are resources available for lower classes and Plus One/Two?
                  </h3>
                  <p className="mt-0.5">
                    Yes, use the class navigation cards or the quick links
                    below to open any class section.
                  </p>
                </div>
              </div>
            </div>

            {/* Class 9 to Class 5 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📖 Class 9 to Class 5 Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {lowerClasses.map((item) => (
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

            {/* Plus One & Plus Two Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎓 Higher Secondary Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Main Page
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