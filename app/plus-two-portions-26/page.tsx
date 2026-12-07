import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plus Two Christmas Exam Portions & Weightage 2026",
  description:
    "Check and download Kerala Plus Two Christmas Exam 2026 subject-wise portions and weightage PDFs. Access Physics, Chemistry, Mathematics, Biology, Computer Science and English study materials.",
  alternates: {
    canonical: "https://examfocusplus.in/plus-two-portions-26",
  },
};

const subjects = [
  {
    name: "Physics",
    file: "physics-12.pdf",
    icon: "⚛️",
    focus: "Electrostatics, Current Electricity, Magnetism, Optics & Modern Physics derivations and numericals.",
  },
  {
    name: "Chemistry",
    file: "chemistry-12.pdf",
    icon: "🧪",
    focus: "Physical chemistry numericals, Coordination Compounds, Aldehydes, Ketones, Amines & named reactions.",
  },
  {
    name: "Mathematics",
    file: "maths-12.pdf",
    icon: "📐",
    focus: "Matrices & Determinants, Continuity & Differentiability, Integrals, Differential Equations & Vectors.",
  },
  {
    name: "Biology",
    file: "biology-12.pdf",
    icon: "🧬",
    focus: "Sexual Reproduction, Genetics & Evolution, Biotechnology principles & applications, and Ecology.",
  },
  {
    name: "Computer Science",
    file: "computer-science-12.pdf",
    icon: "💻",
    focus: "C++ OOP concepts, Data Structures, Web Technologies, Database Management (SQL) & Boolean Algebra.",
  },
  {
    name: "English",
    file: "english-12.pdf",
    icon: "📖",
    focus: "Prose, poetry themes, character sketches, discourse writing (speeches, reports, articles) & comprehension.",
  },
];

export default function PlusTwoPortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/plus-two" className="text-blue-700 hover:underline">
            Plus Two
          </Link>
          <span>/</span>
          <span className="text-slate-800">
            Plus Two Christmas Exam Portions &amp; Weightage 2026
          </span>
        </nav>

        {/* Desktop 2-Column Portal Layout (Stacks cleanly on Mobile) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns on Desktop) */}
          <div className="space-y-7 lg:col-span-8">
            <header className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-blue-800 to-blue-700 p-6 text-white shadow-md sm:p-8">
              <div className="mb-3 text-3xl sm:text-4xl">📚</div>

              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-200">
                Exam Focus Plus • Kerala Higher Secondary
              </p>

              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Plus Two Christmas Exam Portions &amp; Weightage 2026
              </h1>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Prepare for the Kerala Plus Two Christmas Examination 2026 with
                subject-wise portions and weightage. Open PDFs online or
                download them for offline revision across Physics, Chemistry,
                Mathematics, Biology, Computer Science, and English.
              </p>
            </header>

            {/* Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Plus Two Christmas Examination 2026 Syllabus &amp; Portions Overview
              </h2>

              <div className="space-y-4 text-sm leading-7 text-slate-700">
                <p>
                  Knowing the exact chapters and score weightage before starting
                  revision saves valuable study hours for Kerala Higher
                  Secondary second-year students. The Christmas examination
                  evaluates a substantial share of the Class 12 syllabus and
                  helps students identify strong and weak chapters before the
                  final board exams.
                </p>
                <p>
                  Below you can view or download subject-wise portions PDFs for
                  Plus Two Science subjects. Pair these portions with our{" "}
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Christmas Exam Time Table 2026
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="font-semibold text-blue-700 underline"
                  >
                    Plus Two Previous Year Question Papers
                  </Link>{" "}
                  for structured exam preparation.
                </p>
              </div>
            </section>

            {/* Subject-wise PDF Grid */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-1 text-xl font-bold text-slate-900">
                Plus Two Subject-wise Portions &amp; Weightage PDFs
              </h2>

              <p className="mb-5 text-sm leading-6 text-slate-600">
                Choose your subject below to view or download the Christmas Exam
                2026 portions and weightage PDF.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {subjects.map((subject) => {
                  const pdfPath = "/pdf/portions/" + subject.file;

                  return (
                    <article
                      key={subject.file}
                      className="flex flex-col justify-between rounded-xl border border-blue-200 bg-slate-50/60 p-4 shadow-sm"
                    >
                      <div>
                        <div className="mb-2.5 flex items-center gap-3">
                          <span className="text-3xl">{subject.icon}</span>
                          <div>
                            <h3 className="text-base font-bold text-slate-900">
                              {subject.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              Plus Two | Christmas Exam 2026
                            </p>
                          </div>
                        </div>

                        <p className="mb-4 text-xs leading-5 text-slate-600">
                          {subject.focus}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded-lg bg-blue-700 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-blue-800 sm:text-sm"
                        >
                          View PDF
                        </a>

                        <a
                          href={pdfPath}
                          download
                          className="flex-1 rounded-lg border border-blue-700 bg-white px-3 py-2 text-center text-xs font-semibold text-blue-700 transition hover:bg-blue-50 sm:text-sm"
                        >
                          ⬇️ Download
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* How to Use Portions */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                How to Use Plus Two Exam Portions Effectively
              </h2>

              <p className="mb-3 text-sm leading-7 text-slate-700">
                Before starting your revision, check the portions PDF for each
                subject and list the chapters included in the Christmas
                examination:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                <li>
                  Open or download the PDF for your subject and mark all
                  included chapters and sub-topics.
                </li>
                <li>
                  Prioritise high-weightage chapters first so core marks are
                  secured early.
                </li>
                <li>
                  Create a realistic day-by-day checklist aligned with your{" "}
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="font-semibold text-blue-700 underline"
                  >
                    exam timetable
                  </Link>
                  .
                </li>
                <li>
                  Revise key definitions, formulas, equations, and diagrams
                  after finishing each chapter.
                </li>
                <li>
                  Practise previous year questions from the included chapters to
                  understand question framing and mark distribution.
                </li>
              </ul>
            </section>

            {/* Preparation Tips */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Plus Two Christmas Exam Preparation Tips
              </h2>

              <div className="space-y-3 text-sm leading-7 text-slate-700">
                <p>
                  Give priority to the prescribed portions rather than spending
                  extra time on unincluded topics. For{" "}
                  <strong>Mathematics</strong>, practise step-by-step problem
                  solving daily across calculus, algebra, and vectors. For{" "}
                  <strong>Physics</strong> and <strong>Chemistry</strong>,
                  maintain a formula and reaction sheet for quick revision.
                </p>
                <p>
                  <strong>Biology</strong> and <strong>Computer Science</strong>{" "}
                  students benefit from clear labelled diagrams, structured
                  definitions, and syntax/query practice. For{" "}
                  <strong>English</strong>, revise lesson summaries and practise
                  writing formats under timed conditions.
                </p>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR (4 Columns on Desktop, Stacks below on Mobile) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Plus Two Resources Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                📚 Plus Two Study Resources
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Exam Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two All Subjects &amp; Study Hub
                  </Link>
                </li>
              </ul>
            </div>

            {/* Important Instructions for Students in Sidebar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-slate-700 sm:text-sm">
                <li>
                  Verify that you select the right subject PDF before opening
                  or downloading.
                </li>
                <li>
                  Cross-check school-level portion updates or lab/practical
                  guidelines with your subject teachers.
                </li>
                <li>
                  Use the{" "}
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="font-semibold text-blue-700 underline"
                  >
                    Christmas Time Table
                  </Link>{" "}
                  to allocate more days to subjects with less gap time.
                </li>
                <li>
                  If a PDF does not open immediately, refresh or try again
                  shortly.
                </li>
              </ul>
            </div>

            {/* FAQ Section in Sidebar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-slate-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Can I download the Plus Two portions PDFs for offline study?
                  </h3>
                  <p className="mt-0.5">
                    Yes, click View PDF to read in the browser or Download to
                    save the file directly to your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Which subjects are included on this page?
                  </h3>
                  <p className="mt-0.5">
                    Physics, Chemistry, Mathematics, Biology, Computer Science,
                    and English portion PDFs are provided.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Where can I find previous year question papers?
                  </h3>
                  <p className="mt-0.5">
                    Visit{" "}
                    <Link
                      href="/plus-two-previous-year-questions-26"
                      className="font-semibold text-blue-700 underline"
                    >
                      Plus Two Previous Year Questions
                    </Link>{" "}
                    for past papers and practice sets.
                  </p>
                </div>
              </div>
            </div>

            {/* Exam Focus Plus YouTube Channel Box in Sidebar */}
            <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm">
              <h2 className="border-b border-red-100 pb-3 text-base font-extrabold text-slate-900">
                ▶️ Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-3 text-xs leading-6 text-slate-700 sm:text-sm">
                Watch exam answer keys, chapter revisions, and preparation tips
                on our official YouTube channel:
              </p>
              <div className="mt-3">
                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-red-200 bg-white px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                >
                  ▶ Visit Exam Focus Plus on YouTube
                </a>
              </div>
            </div>

            {/* Plus One Related Links Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                🎓 Plus One Exam Links
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One Study Materials
                  </Link>
                </li>
              </ul>
            </div>

            {/* SSLC Related Links Box Directly Below Plus One */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-slate-200 pb-3 text-base font-extrabold text-slate-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Previous Year Question Papers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-slate-50 px-3 py-2.5 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Study Materials
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center">
          <Link
            href="/plus-two"
            className="text-sm font-bold text-blue-700 hover:underline"
          >
            ← Return to Plus Two Page
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Exam Focus Plus | Kerala Higher Secondary Exam Updates
          </p>
        </footer>
      </div>
    </main>
  );
}