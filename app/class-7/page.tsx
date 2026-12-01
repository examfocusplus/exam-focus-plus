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
    theme: "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/40",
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
    theme: "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40",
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
    theme: "border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/40",
    iconBg: "bg-purple-100 dark:bg-purple-900",
    buttonStyle: "bg-purple-700 hover:bg-purple-800",
  },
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

export default function Class7Page() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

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
            Welcome to the Class 7 Christmas Exam section of Exam
            Focus Plus. This page brings together useful examination
            resources for Kerala Class 7 students. Find the Christmas
            Exam Time Table 2026, examination preparation information
            and previous year question papers in one place. Students
            can check examination dates, organise their revision
            schedule and practise with available question papers.
            These resources are arranged in separate sections for
            easy access. Whether you are preparing for upcoming
            examinations or revising previous lessons, Exam Focus
            Plus helps you find the required study materials easily.
          </p>
        </section>

        {/* Main Resources */}
        <section className="mt-10">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              Study Resources
            </p>

            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl">
              Class 7 Christmas Exam Resources
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Access the important examination resources and prepare
              for your Class 7 Christmas examinations.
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

        {/* YouTube Channel */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-5 shadow-sm dark:border-red-900 dark:from-red-950/40 dark:to-orange-950/30 sm:p-7">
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
                  Watch educational videos, subject discussions and
                  useful exam preparation content for Kerala school
                  students. Subscribe to our channel to stay updated
                  with new learning resources.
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

        {/* Other Classes */}
        <section className="mt-10">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              More Learning Resources
            </p>

            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl">
              Explore Other Classes
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Choose your class to explore available timetables,
              portions and examination question papers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {otherClasses.map((item, index) => (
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

      </div>
    </main>
  );
}