import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Onam Exam Time Table 2026 Kerala | Class 5 to 10",
  description:
    "Find the Kerala Onam Exam Time Table 2026 for Classes 5 to 10. Access class-wise examination schedules, study materials and useful resources to plan your exam preparation.",
  keywords: [
    "Onam Exam Time Table 2026 Kerala",
    "onam exam 2026",
    "Class 5 Onam Exam Time Table",
    "Class 6 Onam Exam Time Table",
    "Class 7 Onam Exam Time Table",
    "Class 8 Onam Exam Time Table",
    "Class 9 Onam Exam Time Table",
    "SSLC Onam Exam Time Table 2026",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam",
  },
  openGraph: {
    title: "Onam Exam 2026 | Class 5 to 10",
    description:
      "Check class-wise Kerala Onam Exam Timetables for Classes 5 to 10 and access useful study resources.",
    url: "https://examfocusplus.in/onam-exam",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function OnamExamPage() {
  const classes = [
    { name: "Class 5", link: "/onam-exam/class-5", icon: "📘" },
    { name: "Class 6", link: "/onam-exam/class-6", icon: "📗" },
    { name: "Class 7", link: "/onam-exam/class-7", icon: "📙" },
    { name: "Class 8", link: "/onam-exam/class-8", icon: "📕" },
    { name: "Class 9", link: "/onam-exam/class-9", icon: "📚" },
    { name: "Class 10", link: "/onam-exam/class-10", icon: "🎓" },
  ];

  const christmasPyqLinks = [
    {
      label: "Class 5 Question Papers",
      sub: "Christmas Exam & Class 5",
      href: "/class-5",
      badge: "Class 5",
    },
    {
      label: "Class 6 Question Papers",
      sub: "Christmas Exam & Class 6",
      href: "/class-6",
      badge: "Class 6",
    },
    {
      label: "Class 7 Question Papers",
      sub: "Christmas Exam & Class 7",
      href: "/class-7",
      badge: "Class 7",
    },
    {
      label: "Class 8 Question Papers",
      sub: "Christmas Exam & Class 8",
      href: "/class-8",
      badge: "Class 8",
    },
    {
      label: "Class 9 Question Papers",
      sub: "Christmas Exam & Class 9",
      href: "/class-9",
      badge: "Class 9",
    },
    {
      label: "SSLC (Class 10) Christmas PYQs",
      sub: "English & Malayalam Medium",
      href: "/sslc-previous-year-questions-26",
      badge: "SSLC",
    },
    {
      label: "Plus One Christmas PYQs",
      sub: "Higher Secondary Class 11",
      href: "/plus-one-previous-year-questions-26",
      badge: "Plus One",
    },
    {
      label: "Plus Two Christmas PYQs",
      sub: "Higher Secondary Class 12",
      href: "/plus-two-previous-year-questions-26",
      badge: "Plus Two",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900">Onam Exam 2026</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <header className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
              <p className="mb-2 text-xs font-semibold tracking-widest text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold sm:text-4xl">
                ONAM EXAM 2026 | CLASS 5-10
              </h1>

              <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Looking for the Kerala Onam Exam Time Table 2026? This page
                brings together examination schedules for students from
                Class 5 to Class 10 in one place. Select your class to view
                the corresponding timetable and find the examination
                schedule. Students can use the available study materials,
                subject-wise portions and previous year question papers
                to organise their preparation. Checking the timetable early
                helps you plan revision, divide study time between subjects
                and avoid last-minute preparation. Explore the class-wise
                pages below to find the information and resources you need
                for the 2026 Onam examinations.
              </p>
            </header>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
                Onam Exam Time Table 2026 – Select Your Class
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
                Choose your class below to access the Kerala Onam examination
                timetable for 2026. Each class has a separate page with its
                examination schedule and relevant study information. Select
                the correct standard to view the details.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {classes.map((item) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    className="group rounded-xl border border-blue-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md"
                  >
                    <span className="mb-2 block text-3xl" aria-hidden="true">
                      {item.icon}
                    </span>

                    <span className="block text-base font-bold text-blue-800">
                      {item.name}
                    </span>

                    <span className="mt-1 block text-xs font-medium text-gray-500 group-hover:text-blue-700">
                      View Time Table
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Christmas Exam Previous Year Question Papers – All Classes */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
                📝 Christmas Exam Previous Year Question Papers (All Classes)
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
                Practise with previous year Christmas examination question
                papers across classes to understand question patterns, revise
                important chapters, and improve exam readiness. Select your
                class below to open the available resources.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {christmasPyqLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between rounded-xl border border-blue-100 bg-slate-50/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                        {item.badge}
                      </span>
                      <h3 className="mt-1.5 text-sm font-bold text-gray-900 group-hover:text-blue-800 sm:text-base">
                        {item.label}
                      </h3>
                      <p className="text-xs text-gray-500">{item.sub}</p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="ml-3 text-lg font-bold text-blue-700 transition group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-sm">
              <h2 className="mb-2 text-lg font-bold text-green-900">
                Plan Your Exam Preparation
              </h2>

              <p className="text-sm leading-7 text-green-800">
                Check your class timetable, review the portions and prepare
                a simple study schedule. Give enough time to every subject
                and practise answering questions regularly. Starting your
                revision early can help you prepare in a more organised way
                for the examinations.
              </p>
            </section>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm sm:p-6">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                ▶️
              </div>

              <h2 className="mb-2 text-lg font-bold text-gray-900">
                Exam Focus Plus – Online Study Resources
              </h2>

              <p className="mb-4 text-sm leading-6 text-gray-600">
                Exam Focus Plus supports school students through educational
                videos and online learning resources. Our YouTube channel
                shares study-related content to help students revise lessons,
                understand important concepts and practise for examinations.
                Students from Classes 5 to 10 can explore the available
                educational videos and use them alongside their textbooks
                and classroom notes.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Visit YouTube Channel →
              </a>
            </section>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Term Exam Revision Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  First-term Onam exam sets the base for Christmas and annual
                  exams—clear basics early so later chapters feel lighter.
                </li>
                <li>
                  Use the class-wise Onam timetable to space out revision across
                  languages, sciences, mathematics, and social studies.
                </li>
                <li>
                  Keep notes and solved questions neatly organised for quick
                  re-revision later in the year.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Onam Exam FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Which classes are covered on this page?
                  </h3>
                  <p className="mt-0.5">
                    Class 5, Class 6, Class 7, Class 8, Class 9, and Class 10
                    (SSLC) Onam exam schedules are linked above.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Where can I find Christmas previous year question papers?
                  </h3>
                  <p className="mt-0.5">
                    Use the Christmas Exam Previous Year Question Papers section
                    or the class links below to open each class page.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 Class 5 to Class 10 Onam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {classes.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.link}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.name} Onam Exam
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📚 Main Exam Sections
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