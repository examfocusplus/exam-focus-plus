import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Question Papers 2025 | Exam Focus Plus",
  description:
    "Download Class 5 Christmas Exam Question Papers for Kerala syllabus students. Access subject-wise previous question papers, exam preparation guidance, Christmas exam timetable and portions for Class 5.",
  keywords: [
    "Class 5 Christmas Exam Question Paper 2025",
    "Class 5 Christmas Exam Question Paper 2026",
    "Class 5 Maths Christmas Exam Question Paper",
    "Class 5 Science Christmas Exam Question Paper",
    "Class 5 Christmas Exam Question Papers Kerala",
    "Class 5 previous year question papers",
    "Class 5 English medium question papers",
    "Class 5 Malayalam medium question papers",
    "Class 5 Maths question paper",
    "Class 5 Science question paper",
    "Class 5 Social Science question paper",
    "Kerala syllabus Class 5",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5-previous-year-questions-26",
  },
  openGraph: {
    title: "Class 5 Christmas Exam Question Papers 2025",
    description:
      "Access subject-wise Class 5 Christmas exam question papers in English and Malayalam Medium.",
    url: "https://examfocusplus.in/class-5-previous-year-questions-26",
    type: "website",
  },
};

const subjects = [
  {
    name: "Malayalam 1",
    icon: "📘",
    papers: [{ medium: "English Medium", file: "malayalam-1_5.pdf" }],
  },
  {
    name: "Malayalam 2",
    icon: "📗",
    papers: [{ medium: "English Medium", file: "malayalam-2_5.pdf" }],
  },
  {
    name: "Hindi",
    icon: "📙",
    papers: [{ medium: "English Medium", file: "hindi_5.pdf" }],
  },
  {
    name: "English",
    icon: "📕",
    papers: [{ medium: "English Medium", file: "english_5.pdf" }],
  },
  {
    name: "Mathematics",
    icon: "📐",
    papers: [
      { medium: "English Medium", file: "maths_5.pdf" },
      { medium: "Malayalam Medium", file: "maths-mm_5.pdf" },
    ],
  },
  {
    name: "Social Science",
    icon: "🌍",
    papers: [
      { medium: "English Medium", file: "social_5.pdf" },
      { medium: "Malayalam Medium", file: "social-mm_5.pdf" },
    ],
  },
  {
    name: "Science",
    icon: "🔬",
    papers: [{ medium: "English Medium", file: "science_5.pdf" }],
  },
];

const relatedClasses = [
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Class 10 (SSLC)", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class5QuestionPapersPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Hero Section */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            CLASS 5 CHRISTMAS EXAM QUESTION PAPERS 2025
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            Welcome to the Class 5 Christmas Exam Question Papers section
            of Exam Focus Plus. Students following the Kerala syllabus can
            use these subject-wise papers as part of their examination
            preparation. Question papers are provided for Malayalam 1,
            Malayalam 2, Hindi, English, Mathematics, Social Science and
            Science. English Medium and Malayalam Medium options are
            available for selected subjects. Practising these papers helps
            students become familiar with different question formats and
            understand how to organise their answers. Use the available
            PDFs for revision, written practice and checking your
            preparation before the Christmas examination.
          </p>
        </section>

        {/* Question Papers */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Subject-wise Question Papers
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Choose the required subject and medium to open or download
              the question paper. Students can practise the papers after
              revising the corresponding textbook lessons. Try completing
              each paper independently to understand your preparation
              level and identify areas that need additional practice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">
                    {subject.icon}
                  </span>

                  <h3 className="text-lg font-bold text-slate-800">
                    {subject.name}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {subject.papers.map((paper) => (
                    <div
                      key={paper.file}
                      className="rounded-lg bg-slate-50 p-3"
                    >
                      <p className="mb-2 text-xs font-semibold text-slate-600">
                        {paper.medium}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={"/pdf/previous-year-questions/" + paper.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                          View PDF
                        </a>

                        <a
                          href={"/pdf/previous-year-questions/" + paper.file}
                          download
                          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Preparation Guide */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">✏️</span>
            <h2 className="text-xl font-bold text-slate-800">
              How to Practise Class 5 Question Papers
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Before attempting a question paper, make sure you have revised
            the relevant chapters and understood the important concepts.
            Set aside time to answer questions without looking at the
            textbook. Once you finish, review your answers and revisit
            lessons where you made mistakes. Practising different subjects
            regularly can improve your writing skills, accuracy and ability
            to complete questions within the available examination time.
          </p>
        </section>

        {/* Time Table Link */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">📅</span>

            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Christmas Exam Time Table 2026
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            A clear understanding of the examination schedule helps
            students plan their revision according to the available time.
            Check the Class 5 Christmas Exam Time Table 2026 to know the
            examination dates and arrange your subject-wise preparation.
            Keeping the timetable in mind can help students distribute
            their study time properly and avoid rushing through lessons
            just before the examination.
          </p>

          <Link
            href="/class-5-christmas-timetable-26"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            View Class 5 Exam Time Table
          </Link>
        </section>

        {/* Portions Link */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">📚</span>

            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Christmas Exam Portions 2026
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Reviewing the examination portions is an important step
            before practising previous year question papers. Students
            should first identify the lessons included for the Christmas
            examination and revise the topics covered in class. Following
            the portions along with textbook exercises can make question
            paper practice more focused and help students use their
            preparation time effectively.
          </p>

          <Link
            href="/class-5-portions-26"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
          >
            View Class 5 Exam Portions
          </Link>
        </section>

        {/* Related Classes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Christmas Exam Resources – Other Classes
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Exam Focus Plus provides examination-related resources for
            students across different classes. Explore the available
            class pages to find study materials, examination updates
            and question paper resources for other levels of the
            Kerala syllabus.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {relatedClasses.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="text-center">
          <Link
            href="/class-5"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Class 5
          </Link>
        </div>

      </div>
    </main>
  );
}