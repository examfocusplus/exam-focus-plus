import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 8 Christmas Exam Question Paper 2025 PDF | Kerala",
  description:
    "Download Class 8 Christmas Exam Question Papers 2025 PDF for English and Malayalam Medium. Access Arabic, English, Hindi, Malayalam, Science, Social Science and Maths papers.",
  keywords: [
    "Class 8 Christmas Exam Question Paper 2025",
    "Class 8 Christmas Exam Question Paper 2026",
    "Class 8 Previous Year Question Papers",
    "Kerala Class 8 Christmas Exam Papers",
    "8th Standard Christmas Question Papers",
    "Class 8 Malayalam Medium Question Papers",
    "Class 8 English Medium Question Papers",
    "Class 8 Maths Question Paper PDF",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical:
      "https://examfocusplus.in/class-8-previous-year-questions-26",
  },
  openGraph: {
    title: "Class 8 Christmas Exam Question Paper 2025",
    description:
      "View and download Class 8 Christmas exam question papers in English and Malayalam Medium.",
    url: "https://examfocusplus.in/class-8-previous-year-questions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const subjects = [
  {
    name: "Arabic",
    icon: "📖",
    papers: [{ medium: "English Medium", file: "arabic_8.pdf" }],
  },
  {
    name: "English",
    icon: "📝",
    papers: [{ medium: "English Medium", file: "english_8.pdf" }],
  },
  {
    name: "Hindi",
    icon: "📚",
    papers: [{ medium: "English Medium", file: "hindi_8.pdf" }],
  },
  {
    name: "Malayalam 1",
    icon: "📕",
    papers: [{ medium: "English Medium", file: "malayalam-1_8.pdf" }],
  },
  {
    name: "Malayalam 2",
    icon: "📗",
    papers: [{ medium: "English Medium", file: "malayalam-2_8.pdf" }],
  },
  {
    name: "Science",
    icon: "🔬",
    papers: [{ medium: "English Medium", file: "science_8.pdf" }],
  },
  {
    name: "Social Science",
    icon: "🌍",
    papers: [
      { medium: "English Medium", file: "social_8.pdf" },
      { medium: "Malayalam Medium", file: "social-mm_8.pdf" },
    ],
  },
  {
    name: "Mathematics",
    icon: "📐",
    papers: [
      { medium: "English Medium", file: "maths_8.pdf" },
      { medium: "Malayalam Medium", file: "maths-mm_8.pdf" },
    ],
  },
];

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

export default function Class8PreviousYearQuestionsPage() {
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
            Christmas Exam Previous Year Question Papers
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <section className="rounded-2xl border border-blue-200 bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-9">
              <div className="mb-3 text-3xl">📚</div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 8 CHRISTMAS EXAM QUESTION PAPER 2025
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                Access Class 8 previous Christmas examination question papers
                for practice. Subject-wise PDFs are available in English Medium
                and Malayalam Medium wherever provided. Practise these papers to
                understand question patterns, revise important topics and improve
                your exam preparation. Students can select their subject and
                preferred medium to access the available question papers. These
                resources help students become familiar with the examination
                format and prepare more confidently for their upcoming exams.
              </p>
            </section>

            <section className="rounded-2xl border border-blue-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                  📝 Class 8 Christmas Exam Subject-wise Question Papers
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Choose your subject and medium to view or download the
                  Christmas Exam 2025 PDF.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => (
                  <article
                    key={subject.name}
                    className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-3xl">{subject.icon}</span>

                      <div>
                        <h3 className="text-lg font-bold text-blue-950">
                          {subject.name}
                        </h3>
                        <p className="text-xs text-blue-700">
                          Class 8 | Christmas Exam 2025
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {subject.papers.map((paper) => {
                        const pdfPath =
                          "/pdf/previous-year-questions/" + paper.file;

                        return (
                          <div
                            key={paper.file}
                            className="rounded-lg border border-blue-200 bg-white p-3"
                          >
                            <p className="mb-3 text-sm font-semibold text-blue-950">
                              {paper.medium}
                            </p>

                            <div className="flex gap-2">
                              <a
                                href={pdfPath}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-blue-800"
                              >
                                👁️ View PDF
                              </a>

                              <a
                                href={pdfPath}
                                download
                                aria-label={
                                  "Download " +
                                  subject.name +
                                  " " +
                                  paper.medium +
                                  " question paper"
                                }
                                className="flex-1 rounded-lg border border-blue-700 bg-white px-3 py-2.5 text-center text-sm font-semibold text-blue-700 hover:bg-blue-100"
                              >
                                ⬇️ Download
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-blue-950">
                📌 How to Use Class 8 Christmas Exam Previous Year Question Papers
              </h2>
              <p className="mt-2 text-sm leading-7 text-blue-900">
                Practise the available question papers after completing your
                subject-wise revision. Try answering the questions within a
                fixed time to improve your speed and understand the examination
                pattern. Review your answers and identify topics that need more
                preparation.
              </p>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/class-8-christmas-timetable-26"
                className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
              >
                <div className="text-2xl">📅</div>
                <h2 className="mt-2 font-bold text-blue-950">
                  Class 8 Christmas Exam Time Table
                </h2>
                <p className="mt-1 text-sm text-blue-800">
                  Check the subject-wise Christmas examination dates and
                  sessions.
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-blue-700">
                  View Time Table →
                </span>
              </Link>

              <Link
                href="/class-8-portions-26"
                className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
              >
                <div className="text-2xl">📚</div>
                <h2 className="mt-2 font-bold text-blue-950">
                  Class 8 Christmas Exam Portions
                </h2>
                <p className="mt-1 text-sm text-blue-800">
                  Access subject-wise Christmas examination portions.
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-blue-700">
                  View Portions →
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
                    className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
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
            {/* YouTube Channel Box */}
            <section className="rounded-xl border border-red-200 bg-red-50 p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">▶️</span>

                <div>
                  <h2 className="font-bold text-red-950">
                    Exam Focus Plus YouTube Channel
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-red-800">
                    Subscribe to Exam Focus Plus for educational videos, exam
                    updates and useful learning resources.
                  </p>
                </div>
              </div>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                ▶️ Subscribe to YouTube Channel
              </a>
            </section>

            {/* Class 8 Christmas Exam Tips */}
            <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                📌 Class 8 Christmas Exam Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-slate-700 sm:text-sm">
                <li>
                  <strong>Attempt Under Time Limit:</strong> Solve each 2025
                  paper in one sitting without opening your textbook to build
                  exam stamina.
                </li>
                <li>
                  <strong>Check Included Syllabus:</strong> Verify topics with{" "}
                  <Link
                    href="/class-8-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 8 Christmas Exam Portions 2026
                  </Link>{" "}
                  so you focus on active chapters.
                </li>
                <li>
                  <strong>Analyse Every Mistake:</strong> Highlight questions you
                  hesitated on and revise those specific textbook concepts and
                  steps.
                </li>
                <li>
                  <strong>Follow Exam Schedule:</strong> Plan your subject
                  practice order alongside{" "}
                  <Link
                    href="/class-8-christmas-timetable-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Class 8 Christmas Exam Time Table 2026
                  </Link>
                  .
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