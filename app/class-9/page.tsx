import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 9 Christmas Exam 2026 | Time Table, Portions & Question Papers",
  description:
    "Find Class 9 Christmas Exam 2026 timetable, subject-wise portions and previous year question papers for Kerala students. View and download study materials at Exam Focus Plus.",
  keywords: [
    "Class 9 Christmas Exam 2026",
    "Class 9 Christmas Exam Question Paper 2026",
    "Class 9 Christmas Exam Question Paper 2025",
    "Class 9 Christmas Exam Time Table",
    "Class 9 Christmas Exam Portions",
    "Class 9 Question Papers 2025",
    "Kerala Class 9 Study Materials",
    "9th Standard Christmas Exam",
    "Class 9 Previous Year Question Papers",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-9",
  },
  openGraph: {
    title: "Class 9 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 9 Christmas exam timetable, portions and previous year question papers for Kerala students.",
    url: "https://examfocusplus.in/class-9",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Class 9 Christmas examination timetable for 2026 with subject-wise exam dates and FN/AN sessions. View the timetable and plan your examination preparation.",
    icon: "📅",
    link: "/class-9-christmas-timetable-26",
    button: "View Time Table",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Access subject-wise Class 9 Christmas exam portions PDF. Study materials are available for Malayalam, Hindi, English, Mathematics, Biology, Chemistry, Physics, Geography and History.",
    icon: "📚",
    link: "/class-9-portions-26",
    button: "View Portions",
  },
  {
    title: "Christmas Exam Question Papers 2025",
    description:
      "Practise with Class 9 previous Christmas examination question papers. Access subject-wise question papers in English Medium and Malayalam Medium to improve your exam preparation.",
    icon: "📝",
    link: "/class-9-previous-year-questions-26",
    button: "View Question Papers",
  },
];

const pageHighlights = [
  {
    badge: "Schedule & PDF",
    title: "Complete Exam Dates & FN/AN Timings",
    detail:
      "View all 10 subject exam dates from 08/12/2026 to 17/12/2026 with Forenoon (FN) and Afternoon (AN) slots, plus direct PDF viewing and download.",
  },
  {
    badge: "9 Subjects",
    title: "Subject-Wise Christmas Portions PDFs",
    detail:
      "Download chapter-wise portions for Malayalam, Hindi, English, Mathematics, Biology, Chemistry, Physics, Geography, and History.",
  },
  {
    badge: "EM & MM",
    title: "Previous Year Christmas Question Papers",
    detail:
      "Practise with Class 9 Christmas Exam 2025 papers across English Medium and Malayalam Medium to understand question patterns and time management.",
  },
  {
    badge: "Study Support",
    title: "Revision Routine & Video Explanations",
    detail:
      "Combine PDF practice with structured chapter revision and educational videos on the Exam Focus Plus YouTube channel.",
  },
];

const class8ChristmasResources = [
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
  { name: "Class 8", href: "/class-8" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

export default function Class9Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900">Class 9 Christmas Exam 2026</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-800 px-6 py-9 text-center shadow-lg sm:px-10 sm:py-11">
              <p className="mb-3 text-sm font-bold tracking-widest text-blue-200">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                Class 9 Christmas Exam 2026
              </h1>

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-blue-100 sm:text-base">
                Welcome to the Class 9 Christmas Exam section of Exam Focus
                Plus. This page helps Kerala Class 9 students and parents
                access useful examination information and study materials in one
                place. Find the Christmas Exam Time Table 2026, subject-wise
                examination portions and previous year Christmas question
                papers. Students can check examination dates, identify the
                topics to study and practise previous question papers for better
                preparation. The resources are organised for easy access on
                mobile phones, tablets and computers. Visit the individual
                sections to view or download the available study materials.
              </p>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">
                Class 9 Christmas Exam Resources
              </h2>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sections.map((section) => (
                  <div
                    key={section.title}
                    className="flex flex-col rounded-2xl border border-blue-200 bg-blue-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-4 text-4xl">{section.icon}</div>

                    <h3 className="text-xl font-bold text-blue-950">
                      {section.title}
                    </h3>

                    <p className="mt-3 flex-grow leading-7 text-gray-700">
                      {section.description}
                    </p>

                    <Link
                      href={section.link}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-700 bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
                    >
                      {section.button}
                      <span>→</span>
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                Class 9 Christmas Exam Study Resources
              </h2>

              <p className="mb-5 leading-7 text-gray-600">
                Explore the individual Class 9 Christmas exam resource pages to
                access examination schedules, subject-wise portions and
                previous year question papers. You can also visit other class
                sections on Exam Focus Plus to find study materials and
                examination updates for different standards.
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

            {/* What Resources Are Included on This Page */}
            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                What You Get in Class 9 Christmas Exam Resources
              </h2>
              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
                Every linked resource on this page is organised so Kerala Class
                9 students can quickly find their exam schedule, check included
                chapters, and practise question papers without searching across
                multiple pages.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {pageHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-blue-100 bg-slate-50/80 p-4"
                  >
                    <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                      {item.badge}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-gray-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm leading-7 text-gray-700">
                <strong className="text-blue-950">How to Use This Page:</strong>{" "}
                Start by opening the{" "}
                <Link
                  href="/class-9-christmas-timetable-26"
                  className="font-semibold text-blue-700 underline"
                >
                  Christmas Exam Time Table 2026
                </Link>{" "}
                to note your subject dates, download the required PDFs from{" "}
                <Link
                  href="/class-9-portions-26"
                  className="font-semibold text-blue-700 underline"
                >
                  Christmas Exam Portions 2026
                </Link>
                , and finish your revision by practising with{" "}
                <Link
                  href="/class-9-previous-year-questions-26"
                  className="font-semibold text-blue-700 underline"
                >
                  Christmas Exam Question Papers 2025
                </Link>
                .
              </div>
            </section>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - YouTube, Tips, 8th & SSLC Christmas Links, Other Classes & Plus One/Two Box) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* YouTube Box */}
            <section className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                ▶️
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                Learn with Exam Focus Plus
              </h2>

              <p className="mt-2.5 text-sm leading-6 text-gray-700">
                Subscribe to our YouTube channel for exam preparation videos,
                question paper discussions, study tips and useful learning
                resources for Kerala school students.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                <span>▶️</span>
                Subscribe on YouTube
              </a>
            </section>

            {/* Class 9 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Class 9 Christmas Exam Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Start With the Schedule:</strong> Check{" "}
                  <Link
                    href="/class-9-christmas-timetable-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 9 Christmas Exam Time Table 2026
                  </Link>{" "}
                  and mark FN/AN sessions and any back-to-back subjects first.
                </li>
                <li>
                  <strong>Confirm Included Chapters:</strong> Open{" "}
                  <Link
                    href="/class-9-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 9 Christmas Exam Portions 2026
                  </Link>{" "}
                  for each subject so your revision stays focused on exam topics.
                </li>
                <li>
                  <strong>Balance Theory &amp; Practice:</strong> Combine short
                  notes and key concepts with numericals, diagrams, and written
                  answers.
                </li>
                <li>
                  <strong>Solve Past Question Papers:</strong> Practise with{" "}
                  <Link
                    href="/class-9-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 9 Christmas Exam Question Papers 2025
                  </Link>{" "}
                  under timed conditions to improve speed and accuracy.
                </li>
              </ul>
            </div>

            {/* Class 8 Christmas Exam Resources (3 Links) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 Class 8 Christmas Exam Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {class8ChristmasResources.map((item) => (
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
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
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
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 Other Classes Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {otherClasses.map((item) => (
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