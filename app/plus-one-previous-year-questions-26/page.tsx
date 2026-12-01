import Link from "next/link";

const subjects = [
  { name: "English", file: "english_+1.pdf" },
  { name: "Physics", file: "physics_+1.pdf" },
  { name: "Chemistry", file: "chemistry_+1.pdf" },
  { name: "Mathematics", file: "maths_+1.pdf" },
  { name: "Biology", file: "biology_+1.pdf" },
];

export const metadata = {
  title: "Plus One Christmas Exam Question Paper 2025 | PDF | Exam Focus Plus",
  description:
    "Download Plus One previous year question papers for English, Physics, Chemistry, Mathematics and Biology. Access subject-wise question paper PDFs for exam preparation.",
  keywords: [
    "Plus One Previous Year Question Papers",
    "plus one christmas exam question paper 2025",
    "plus one christmas exam question paper 2026",
    "Plus One Question Papers PDF",
    "Plus One Physics Question Paper",
    "Plus One Maths Question Paper",
    "Plus One Biology Question Paper",
    "Kerala Plus One Question Papers",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical:
      "https://examfocusplus.in/plus-one-previous-year-questions-26",
  },
  openGraph: {
    title: "Plus One Previous Year Question Papers | Exam Focus Plus",
    description:
      "Access subject-wise Plus One previous year question paper PDFs for exam preparation.",
    url: "https://examfocusplus.in/plus-one-previous-year-questions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function PlusOnePreviousYearQuestionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-4 sm:px-4 sm:py-5">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 rounded-xl bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-4 py-5 text-center text-white shadow-sm">
          <div className="mb-1 text-3xl">📚</div>
          <h1 className="text-xl font-bold sm:text-2xl">
            Plus One Previous Year Question Papers
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-5 text-green-50">
            Access subject-wise Plus One previous year question papers for
            English, Physics, Chemistry, Mathematics and Biology. Download
            the PDFs and practise questions to prepare for your examinations.
          </p>
        </div>

        <section className="mb-4">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Plus One Subject-wise Question Papers PDF
          </h2>
          <p className="mb-3 text-sm leading-5 text-gray-600">
            Select your subject to view or download the available question
            paper. Practising previous papers helps you understand question
            patterns and improve your exam preparation.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const pdfPath =
                "/pdf/previous-year-questions/" +
                encodeURIComponent(subject.file);

              return (
                <div
                  key={subject.name}
                  className="rounded-lg border border-green-200 bg-white p-3 shadow-sm"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-lg">
                      📄
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      {subject.name}
                    </h3>
                  </div>

                  <p className="mb-3 text-xs text-gray-500">
                    Plus One Previous Year Question Paper
                  </p>

                  <div className="flex gap-2">
                    <a
                      href={pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-md bg-green-700 px-2 py-2 text-center text-xs font-semibold text-white hover:bg-green-800"
                    >
                      View PDF
                    </a>
                    <a
                      href={pdfPath}
                      download
                      className="flex-1 rounded-md border border-green-700 px-2 py-2 text-center text-xs font-semibold text-green-800 hover:bg-green-50"
                    >
                      Download
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3">
          <h2 className="mb-1 text-base font-bold text-green-950">
            How to Practise Previous Year Question Papers
          </h2>
          <p className="text-sm leading-5 text-green-900">
            Try solving each question paper within the examination time
            limit. Review your answers after completing the paper and identify
            topics that need more practice. Regular revision can improve
            confidence and time management.
          </p>
        </section>

        <section className="mb-4">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Related Plus One Exam Resources
          </h2>
          <p className="mb-3 text-sm leading-5 text-gray-600">
            Find Plus One Christmas exam portions, timetable and other study
            resources to support your examination preparation.
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link
              href="/plus-one"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Plus One Main Page
            </Link>
            <Link
              href="/plus-one-christmas-timetable-2026"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Christmas Exam Time Table
            </Link>
            <Link
              href="/plus-one-portions-26"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Christmas Exam Portions
            </Link>
          </div>
        </section>

        <div className="mb-4 rounded-lg border border-red-900 bg-white p-3 text-center">
          <h2 className="mb-1 text-base font-bold text-gray-900">
            Exam Focus Plus YouTube Channel
          </h2>
          <p className="mb-3 text-sm text-gray-600">
            Watch subject-wise video classes, exam preparation tips and more
            study materials on our YouTube channel.
          </p>
          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-red-900 px-5 py-2 text-sm font-semibold text-white hover:bg-red-950"
          >
            ▶️ Visit YouTube Channel
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/plus-one"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white hover:bg-green-900"
          >
            Back to Plus One
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}