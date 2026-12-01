import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class 8 Christmas Exam 2026 | Time Table, Portions & Question Papers - Exam Focus Plus",
  description:
    "Get Kerala Class 8 Christmas Exam 2026 timetable, subject-wise portions and 2025 previous year question papers. Access exam preparation resources for Class 8 students at Exam Focus Plus.",
  keywords: [
    "Class 8 Christmas Exam 2026",
    "Class 8 Christmas Exam Time Table 2026",
    "Class 8 Christmas Exam Portions 2026",
    "Class 8 Christmas Exam Question Papers 2025",
    "Class 8 Christmas Exam Question Papers 2026",
    "Class 8 Christmas Exam Question Paper 2026",
    "Class 8 Previous Year Question Papers",
    "Kerala Class 8 Study Materials",
    "Kerala Class 8 Christmas Exam",
    "Class 8 Exam Preparation",
    "Class 8 PDF Study Materials",
    "Exam Focus Plus"
  ],
  alternates: {
    canonical: "/class-8",
  },
  openGraph: {
    title: "Class 8 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 8 Christmas exam timetable, portions and previous year question papers for Kerala students.",
    url: "https://examfocusplus.in/class-8",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Class 8 Christmas examination timetable with subject-wise dates and session details. Use the schedule to plan your revision and prepare for each examination.",
    icon: "📅",
    href: "/class-8-christmas-timetable-26",
    button: "View Time Table",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Access Class 8 Christmas exam portions and subject-wise PDF study materials. Check the lessons and topics included in the examination to organise your preparation.",
    icon: "📚",
    href: "/class-8-portions-26",
    button: "View Portions",
  },
  {
    title: "Christmas Exam Question Papers 2025",
    description:
      "Practise with Class 8 previous year Christmas examination question papers. English Medium and available Malayalam Medium PDF papers are provided for subject-wise practice.",
    icon: "📝",
    href: "/class-8-previous-year-questions-26",
    button: "View Question Papers",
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

export default function Class8Page() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">

        <section className="mb-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-9">
          <div className="mb-3 text-3xl">🎓</div>

          <p className="mb-2 text-sm font-bold tracking-wide text-blue-200">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            CLASS 8 CHRISTMAS EXAM 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
            Welcome to the Class 8 Christmas Exam section of Exam Focus
            Plus. This page helps Kerala Class 8 students and parents
            access useful examination resources in one place. Students
            can find the Christmas Exam Time Table 2026, subject-wise
            Christmas Exam Portions and Previous Year Question Papers
            2025. The timetable provides examination dates and session
            details to help students plan their revision. The portions
            section provides subject-wise study materials in PDF format.
            Students can also practise using previous year question
            papers to understand question patterns and improve their
            exam preparation. Available resources can be accessed
            through the links below on mobile phones, tablets and
            computers. Exam Focus Plus aims to make Kerala school
            examination resources simple and easy to access.
          </p>
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
              📘 Class 8 Christmas Exam Resources
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Access the timetable, subject-wise portions and previous
              year question papers for your examination preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <article
                key={section.title}
                className="flex flex-col rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 text-3xl">
                  {section.icon}
                </div>

                <h3 className="text-lg font-bold text-blue-950">
                  {section.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-blue-900">
                  {section.description}
                </p>

                <a
                  href={section.href}
                  className="mt-5 inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  {section.button}
                  <span className="ml-2">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">▶️</span>

            <div>
              <h2 className="font-bold text-red-950">
                Exam Focus Plus YouTube Channel
              </h2>

              <p className="mt-1 text-sm leading-6 text-red-800">
                Subscribe to Exam Focus Plus for educational videos,
                exam updates, question paper discussions and useful
                learning resources for school students.
              </p>
            </div>
          </div>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            ▶️ Subscribe to YouTube Channel
          </a>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Other Classes
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {otherClasses.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}