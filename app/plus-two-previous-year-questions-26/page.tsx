import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Plus Two Christmas Exam Question Paper 2025 | Previous Year Question Papers PDF",
  description:
    "Download Kerala Plus Two previous year question papers for exam preparation. Access Physics and Mathematics question paper PDFs and practise important questions to prepare for the Plus Two examinations.",
  alternates: {
    canonical:
      "https://examfocusplus.in/plus-two-previous-year-questions-26",
  },
};

const subjects = [
  { name: "Physics", file: "physics_+2.pdf", icon: "⚛️" },
  { name: "Mathematics", file: "maths_+2.pdf", icon: "📐" },
  { name: "Chemistry", file: "chemistry_+2.pdf", icon: "🧪" },
  { name: "Biology", file: "biology_+2.pdf", icon: "🧬" },
  { name: "English", file: "english_+2.pdf", icon: "📖" },
  { name: "Hindi", file: "hindi_+2.pdf", icon: "📝" },
];

export default function PlusTwoPreviousYearQuestionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/plus-two" className="text-blue-700 hover:underline">
            Plus Two
          </Link>
          <span>/</span>
          <span className="text-slate-900">
            Plus Two Previous Year Question Papers
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-8">
              <div className="mb-3 text-3xl">📄</div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                Plus Two Previous Year Question Papers
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                Prepare for your Kerala Plus Two examinations with previous year
                question papers. Practising question papers helps students
                understand the examination pattern, question types and important
                topics from different subjects. This page provides subject-wise
                PDF resources for Plus Two students, making it easier to access
                question papers in one place. Students can open the available
                PDFs online or download them for offline practice. Regular
                practice can help improve time management, identify areas that
                need more attention and build confidence before examinations.
                Choose your subject below to access the available question
                papers.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-1 text-xl font-bold text-slate-800 sm:text-2xl">
                Subject-wise Question Papers
              </h2>

              <p className="mb-5 text-sm text-slate-600">
                Select a subject to view or download its question paper PDF.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => {
                  const pdfPath =
                    "/pdf/previous-year-questions/" + subject.file;

                  return (
                    <article
                      key={subject.name}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <span className="text-3xl">{subject.icon}</span>

                        <div>
                          <h3 className="text-base font-bold text-slate-800">
                            {subject.name}
                          </h3>
                          <p className="text-xs text-slate-500">
                            Plus Two Question Papers
                          </p>
                        </div>
                      </div>

                      {subject.file ? (
                        <div className="flex gap-2">
                          <a
                            href={pdfPath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 rounded-lg bg-blue-700 px-2.5 py-2 text-center text-xs font-semibold text-white hover:bg-blue-800 sm:text-sm"
                          >
                            View PDF
                          </a>

                          <a
                            href={pdfPath}
                            download
                            className="flex-1 rounded-lg border border-blue-700 px-2.5 py-2 text-center text-xs font-semibold text-blue-700 hover:bg-blue-50 sm:text-sm"
                          >
                            ⬇️ Download
                          </a>
                        </div>
                      ) : (
                        <div className="rounded-lg bg-slate-100 px-3 py-2.5 text-center text-sm font-semibold text-slate-500">
                          Coming Soon
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
              <strong>Preparation Tip:</strong> Try solving previous year
              question papers within the examination time limit. Review your
              answers and revise the topics where you need improvement.
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-800">
                More Higher Secondary Exam Resources
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore our Plus One study materials and examination resources.
                Students preparing for improvement examinations can also access
                the dedicated Plus One Improvement Exam page.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href="/plus-one"
                  className="rounded-lg border border-slate-300 bg-white p-3 text-center text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                >
                  📘 Plus One Resources →
                </a>

                <a
                  href="/plus-one-improvement-26"
                  className="rounded-lg border border-slate-300 bg-white p-3 text-center text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                >
                  📝 Plus One Improvement Exam →
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-lg font-bold text-slate-800">
                How to Get Maximum Benefit from Previous Papers
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                <li>
                  Attempt each question paper without looking at textbook notes
                  first so you can spot real weak areas.
                </li>
                <li>
                  Check syllabus inclusion on the{" "}
                  <Link
                    href="/plus-two-portions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Portions Page
                  </Link>{" "}
                  and plan exam dates with the{" "}
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Time Table
                  </Link>
                  .
                </li>
                <li>
                  Practise step-by-step calculations, derivations, and diagram
                  labelling so presentation stays neat under time pressure.
                </li>
              </ul>
            </section>

            <div className="text-center">
              <a
                href="/plus-two"
                className="inline-block rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                ← Back to Plus Two
              </a>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-2xl border border-red-900 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800">
                Exam Focus Plus YouTube Channel
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Watch educational videos, subject-wise classes and exam
                preparation tips on our YouTube channel. Follow Exam Focus Plus
                for more learning resources and examination updates.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-950"
              >
                ▶️ Visit YouTube Channel
              </a>
            </section>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-slate-700 sm:text-sm">
                <li>
                  Ensure you select the right subject PDF before viewing or
                  downloading.
                </li>
                <li>
                  Solve past papers within standard exam duration to build
                  writing speed.
                </li>
                <li>
                  Revise formulas, equations, and key definitions daily before
                  the exam.
                </li>
                <li>
                  Carry your school ID card and required stationery to the exam
                  centre.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-slate-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Are these Plus Two question paper PDFs free?
                  </h3>
                  <p className="mt-0.5">
                    Yes, you can view the PDFs online or download them for
                    offline study.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Which subjects are included on this page?
                  </h3>
                  <p className="mt-0.5">
                    Physics, Mathematics, Chemistry, Biology, English, and
                    Hindi PDFs are listed.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                🎓 Plus One Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-improvement-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Improvement Exam
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Previous Year Questions
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline"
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