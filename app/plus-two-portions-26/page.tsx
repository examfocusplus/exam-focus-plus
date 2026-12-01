import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plus Two Christmas Exam Portions & Weightage 2026",
  description:
    "Check and download Kerala Plus Two Christmas Exam 2026 subject-wise portions and weightage PDFs. Access Physics, Chemistry, Mathematics, Biology, Computer Science, English and Second Language study materials.",
  alternates: {
    canonical: "https://examfocusplus.in/plus-two-portions-26",
  },
};

const subjects = [
  { name: "Physics", file: "physics-12.pdf", icon: "⚛️" },
  { name: "Chemistry", file: "chemistry-12.pdf", icon: "🧪" },
  { name: "Mathematics", file: "maths-12.pdf", icon: "📐" },
  { name: "Biology", file: "biology-12.pdf", icon: "🧬" },
  { name: "Computer Science", file: "computer-science-12.pdf", icon: "💻" },
  { name: "English", file: "english-12.pdf", icon: "📖" },
];

export default function PlusTwoPortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-4 sm:px-4 sm:py-5">
      <div className="mx-auto max-w-5xl">

        <section className="mb-4 rounded-xl bg-gradient-to-r from-indigo-950 to-blue-800 p-4 text-white shadow-md sm:p-5">
          <div className="mb-2 text-3xl">📚</div>

          <h1 className="text-xl font-bold leading-tight sm:text-2xl">
            Plus Two Christmas Exam Portions &amp; Weightage 2026
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100">
            Prepare for the Kerala Plus Two Christmas Examination 2026 with
            subject-wise portions and weightage. This page provides easy access
            to PDF study materials for Physics, Chemistry, Mathematics, Biology
            and Computer Science, along with English. Students can refer to
            individual subject PDFs to identify the topics included in the
            examination and understand their respective weightage.
          </p>

          <p className="mt-2 text-sm leading-6 text-blue-100">
            These resources are organised in one place to make exam preparation
            easier. Open the subject PDFs online or download them for offline
            reading and revision. Use the portions to plan your study schedule
            and complete the required topics before the examination.
          </p>
        </section>

        <section className="mb-4">
          <h2 className="mb-1 text-lg font-bold text-slate-800 sm:text-xl">
            Plus Two Subject-wise Portions
          </h2>

          <p className="mb-3 text-sm leading-5 text-slate-600">
            Choose your subject below to check the Christmas Exam 2026 portions
            and weightage. Each PDF is provided separately for easy access.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const pdfPath = "/pdf/portions/" + subject.file;

              return (
                <article
                  key={subject.file}
                  className="rounded-xl border border-blue-200 bg-white p-3 shadow-sm"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-3xl">{subject.icon}</span>

                    <div>
                      <h3 className="text-base font-bold text-slate-800">
                        {subject.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Plus Two | Christmas Exam 2026
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-lg bg-blue-700 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      View PDF
                    </a>

                    <a
                      href={pdfPath}
                      download
                      className="flex-1 rounded-lg border border-blue-700 px-3 py-2 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      ⬇️ Download
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-3">
          <h2 className="mb-2 text-base font-bold text-blue-950">
            How to Use Plus Two Exam Portions
          </h2>

          <p className="mb-2 text-sm leading-5 text-blue-900">
            Before starting your revision, check the portions PDF for each
            subject and identify the chapters included in the Christmas
            examination.
          </p>

          <ul className="list-inside list-disc space-y-1 text-sm leading-5 text-blue-900">
            <li>Download or open the PDF for your subject.</li>
            <li>Check the included chapters and topics carefully.</li>
            <li>Make a study plan based on the available preparation time.</li>
            <li>Revise important concepts and practise textbook questions.</li>
            <li>Use previous year question papers for additional practice.</li>
          </ul>
        </section>

        <section className="mb-4 rounded-xl border border-indigo-200 bg-white p-3">
          <h2 className="mb-1 text-base font-bold text-slate-800">
            Plus Two Christmas Exam Preparation Tips
          </h2>

          <p className="text-sm leading-5 text-slate-600">
            Give priority to the topics included in the prescribed portions.
            For Mathematics, practise problems regularly. For Physics and
            Chemistry, revise important concepts, equations and numerical
            problems. Biology and Computer Science students can prepare
            chapter-wise notes and revise key terms. Regular revision and
            question paper practice can help improve exam readiness.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-3">
          <h2 className="mb-1 text-base font-bold text-blue-950">
            Important Information
          </h2>

          <p className="text-sm leading-5 text-blue-900">
            The subject-wise PDFs are provided for convenient exam preparation.
            Check that you have selected the correct subject before opening or
            downloading a document. If a PDF does not open, try again later.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-blue-200 bg-white p-3">
          <h2 className="text-base font-bold text-slate-800">
            More Plus Two Exam Resources
          </h2>

          <p className="mt-1 text-sm leading-5 text-slate-600">
            Explore other Plus Two Christmas examination resources on Exam
            Focus Plus. Access the timetable and previous year question papers
            to support your preparation.
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <a
              href="/plus-two"
              className="rounded-lg border border-sky-200 bg-sky-100 p-3 text-center text-sm font-semibold text-sky-950 hover:bg-sky-200"
            >
              🏠 Plus Two Main Page →
            </a>

            <a
              href="/plus-two-science-christmas-timetable-2026"
              className="rounded-lg border border-sky-200 bg-sky-100 p-3 text-center text-sm font-semibold text-sky-950 hover:bg-sky-200"
            >
              📅 Exam Time Table →
            </a>

            <a
              href="/plus-two-previous-year-questions-26"
              className="rounded-lg border border-sky-200 bg-sky-100 p-3 text-center text-sm font-semibold text-sky-950 hover:bg-sky-200"
            >
              📝 Previous Year Papers →
            </a>
          </div>
        </section>

        <div className="text-center">
          <a
            href="/plus-two"
            className="inline-block rounded-lg border border-blue-700 bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            ← Back to Plus Two
          </a>
        </div>

      </div>
    </main>
  );
}