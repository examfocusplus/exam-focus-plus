import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Class 7 Christmas Exam 2026 | Time Table, Portions & Question Papers - Exam Focus Plus",
  description:
    "Get Kerala Class 7 Christmas Exam 2026 timetable, subject-wise portions and 2025 previous year question papers. Access useful exam preparation resources for Class 7 students at Exam Focus Plus.",
  keywords: [
    "Class 7 Christmas Exam 2026",
    "Class 7 Christmas Exam Time Table 2026",
    "Class 7 Christmas Exam Portions 2026",
    "Class 7 Christmas Exam Question Papers 2025",
    "Class 7 Previous Year Question Papers",
    "Kerala Class 7 Study Materials",
    "Kerala Class 7 Christmas Exam",
    "Class 7 Exam Preparation",
    "Class 7 PDF Study Materials",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/class-7",
  },
  openGraph: {
    title: "Class 7 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 7 Christmas exam timetable, portions and previous year question papers for Kerala students.",
    url: "https://examfocusplus.in/class-7",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the complete Class 7 Christmas examination schedule with subject-wise dates and session details. Use the timetable to organise your study plan and prepare for each examination.",
    icon: "📅",
    href: "/class-7-christmas-timetable-26",
    button: "View Time Table",
    theme:
      "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/40",
    iconBg: "bg-blue-100 dark:bg-blue-900",
    buttonStyle: "bg-blue-700 hover:bg-blue-800",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Explore Class 7 Christmas examination preparation information. Check the syllabus guidance and use your school-provided portions to plan subject-wise revision.",
    icon: "📚",
    href: "/class-7-portions-26",
    button: "View Portions",
    theme:
      "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40",
    iconBg: "bg-emerald-100 dark:bg-emerald-900",
    buttonStyle: "bg-emerald-700 hover:bg-emerald-800",
  },
  {
    title: "Christmas Exam Question Papers 2025",
    description:
      "Practise with previous year Class 7 Christmas examination question papers. Access subject-wise English Medium and available Malayalam Medium PDF papers for revision.",
    icon: "📝",
    href: "/class-7-previous-year-questions-26",
    button: "View Question Papers",
    theme:
      "border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/40",
    iconBg: "bg-purple-100 dark:bg-purple-900",
    buttonStyle: "bg-purple-700 hover:bg-purple-800",
  },
];

const resourceDescriptions = [
  {
    badge: "Schedule & PDF",
    title: "Class 7 Christmas Exam Time Table 2026",
    description:
      "Date-wise exam schedule from 08/12/2026 to 17/12/2026 covering English, Malayalam 2, Language 1, Mathematics, Science, Social Science, Hindi, and Arts in AN sessions, along with a downloadable timetable PDF.",
    href: "/class-7-christmas-timetable-26",
    linkText: "Open Class 7 Time Table →",
  },
  {
    badge: "Syllabus & Revision",
    title: "Class 7 Christmas Exam Portions 2026",
    description:
      "Revision guidance for Class 7 Christmas exam chapters, tips on connecting Onam exam fundamentals with new lessons, and study planning support based on school-issued portions.",
    href: "/class-7-portions-26",
    linkText: "Open Class 7 Portions →",
  },
  {
    badge: "EM & MM PDFs",
    title: "Class 7 Christmas Exam Question Papers 2025",
    description:
      "Previous year Christmas examination question paper PDFs for Malayalam, Hindi, English, Social Science, Mathematics, and Science in English Medium and available Malayalam Medium for timed practice.",
    href: "/class-7-previous-year-questions-26",
    linkText: "Open Class 7 Question Papers →",
  },
  {
    badge: "Video Support",
    title: "Exam Focus Plus YouTube Channel",
    description:
      "Educational videos, subject discussions, exam guidance, and helpful revision resources for Kerala school students.",
    href: "https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1",
    linkText: "Visit YouTube Channel →",
    external: true,
  },
];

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

const otherClasses = [
  {
    name: "Class 5",
    description: "Exam timetable, portions and question papers.",
    href: "/class-5",
    icon: "📘",
  },
  {
    name: "Class 6",
    description: "Study resources and Christmas exam updates.",
    href: "/class-6",
    icon: "📗",
  },
  {
    name: "Class 8",
    description: "Christmas exam materials and preparation resources.",
    href: "/class-8",
    icon: "📙",
  },
  {
    name: "Class 9",
    description: "Class 9 examination resources and study materials.",
    href: "/class-9",
    icon: "📕",
  },
  {
    name: "SSLC",
    description: "SSLC timetable, portions and question papers.",
    href: "/sslc",
    icon: "🎓",
  },
  {
    name: "Plus One",
    description: "Higher Secondary first year study resources.",
    href: "/plus-one",
    icon: "📚",
  },
  {
    name: "Plus Two",
    description: "Higher Secondary second year exam materials.",
    href: "/plus-two",
    icon: "📖",
  },
];

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

export default function Class7Page() {
  return (
    <main className="min-h-screen bg-slate-100 py-8 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 sm:text-sm">
          <Link
            href="/"
            className="text-blue-700 hover:underline dark:text-blue-400"
          >
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">
            Class 7 Christmas Exam 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-9 lg:col-span-8">
            {/* Main Introduction */}
            <section className="overflow-hidden rounded-2xl border border-blue-800 bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-800 px-5 py-9 text-center text-white shadow-lg sm:px-10 sm:py-12">
              <p className="mb-3 text-sm font-bold tracking-[0.2em] text-blue-200">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-extrabold sm:text-4xl">
                Class 7 Christmas Exam 2026
              </h1>

              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-cyan-300" />

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Welcome to the Class 7 Christmas Exam section of Exam Focus
                Plus. This page brings together useful examination resources for
                Kerala Class 7 students. Find the Christmas Exam Time Table
                2026, examination preparation information and previous year
                question papers in one place. Students can check examination
                dates, organise their revision schedule and practise with
                available question papers. These resources are arranged in
                separate sections for easy access. Whether you are preparing for
                upcoming examinations or revising previous lessons, Exam Focus
                Plus helps you find the required study materials easily.
              </p>
            </section>

            {/* Main Resources */}
            <section>
              <div className="mb-5">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Study Resources
                </p>

                <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl">
                  Class 7 Christmas Exam Resources
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Access the important examination resources and prepare for
                  your Class 7 Christmas examinations.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {sections.map((section) => (
                  <article
                    key={section.title}
                    className={
                      "flex flex-col rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6 " +
                      section.theme
                    }
                  >
                    <div
                      className={
                        "flex h-14 w-14 items-center justify-center rounded-xl text-3xl " +
                        section.iconBg
                      }
                    >
                      {section.icon}
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-gray-900 dark:text-white">
                      {section.title}
                    </h3>

                    <p className="mt-3 flex-grow text-sm leading-7 text-gray-700 dark:text-gray-300">
                      {section.description}
                    </p>

                    <Link
                      href={section.href}
                      className={
                        "mt-6 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-bold text-white shadow-sm transition " +
                        section.buttonStyle
                      }
                    >
                      {section.button}
                      <span className="ml-2">→</span>
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            {/* Detailed Description of Resources Available With Links */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                What&apos;s Included
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-gray-900 dark:text-white sm:text-2xl">
                Resources Available on This Page
              </h2>
              <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
                Here is what you can find in each Class 7 Christmas exam
                resource section, along with direct links to get started:
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {resourceDescriptions.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between rounded-xl border border-blue-100 bg-slate-50 p-4 dark:border-gray-700 dark:bg-gray-800/70"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                        {item.badge}
                      </span>
                      <h3 className="mt-2.5 text-base font-extrabold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          {item.linkText}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-block text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          {item.linkText}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Other Classes */}
            <section>
              <div className="mb-5">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  More Learning Resources
                </p>

                <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl">
                  Explore Other Classes
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Choose your class to explore available timetables, portions and
                  examination question papers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-500 sm:p-5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{item.icon}</span>

                      <h3 className="font-extrabold text-gray-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                        {item.name}
                      </h3>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-gray-600 dark:text-gray-400 sm:text-sm">
                      {item.description}
                    </p>

                    <span className="mt-3 inline-block text-xs font-bold text-blue-700 dark:text-blue-400">
                      Explore Class →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Left Bottom YouTube Channel Box */}
            <section className="overflow-hidden rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-5 shadow-sm dark:border-red-900 dark:from-red-950/40 dark:to-orange-950/30 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-100 text-3xl dark:bg-red-900">
                    ▶️
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
                      Exam Focus Plus YouTube Channel
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-700 dark:text-gray-300">
                      Watch educational videos, subject discussions and useful
                      exam preparation content for Kerala school students.
                      Subscribe to our channel to stay updated with new learning
                      resources.
                    </p>
                  </div>
                </div>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
                >
                  Subscribe on YouTube →
                </a>
              </div>
            </section>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Balanced with Descriptions & 5, 6, 7 Links) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Class 7 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                📌 Class 7 Christmas Exam Tips
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Simple steps to plan your revision and make the most of Class 7
                Christmas exam study materials.
              </p>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <li>
                  <strong>Check Exam Dates First:</strong> Open{" "}
                  <Link
                    href="/class-7-christmas-timetable-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Christmas Exam Time Table 2026
                  </Link>{" "}
                  to note dates and AN sessions from Dec 8 to Dec 17.
                </li>
                <li>
                  <strong>Organise Subject Portions:</strong> Review{" "}
                  <Link
                    href="/class-7-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Christmas Exam Portions 2026
                  </Link>{" "}
                  alongside your school chapters so no topic is missed.
                </li>
                <li>
                  <strong>Revise Key Concepts &amp; Exercises:</strong> Practise
                  textbook activities, definitions, math steps, and language
                  notes regularly.
                </li>
                <li>
                  <strong>Solve 2025 Question Papers:</strong> Try{" "}
                  <Link
                    href="/class-7-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Christmas Exam Question Papers 2025
                  </Link>{" "}
                  under timed conditions to build confidence.
                </li>
              </ul>
            </div>

            {/* Class 8 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 8 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Access Class 8 Christmas exam schedule, subject-wise portions,
                and previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class8ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70 dark:bg-blue-950/50"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline dark:text-blue-300">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Class 9 Christmas Exam Resources */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 9 Christmas Exam Resources
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Browse Class 9 Christmas exam timetable, portions PDFs, and
                previous year question papers.
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {class9ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2.5 transition hover:bg-blue-100/70 dark:bg-blue-950/50"
                    >
                      <span className="block font-semibold text-blue-700 hover:underline dark:text-blue-300">
                        → {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Classes Links (Class 5, 6, 7) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🏫 Other Classes Links
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Jump directly to study materials and exam pages for Class 5,
                Class 6, and Class 7.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {sidebarOtherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 transition hover:bg-blue-50 hover:underline dark:bg-gray-800/60"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separate Box: Plus One & Plus Two */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-5 shadow-sm dark:border-indigo-800 dark:bg-indigo-950/50">
              <h2 className="border-b border-indigo-200 pb-2.5 text-base font-extrabold text-indigo-950 dark:border-indigo-800 dark:text-indigo-100">
                🎓 Plus One &amp; Plus Two
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-indigo-900/80 dark:text-indigo-200/80 sm:text-sm">
                Explore Higher Secondary resources, schedules, and study guides
                for Plus One and Plus Two students.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-indigo-800 dark:text-indigo-200">
                {higherSecondaryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-white px-3 py-2 shadow-xs transition hover:bg-indigo-100 hover:underline dark:bg-indigo-900/60"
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