import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Eye, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "SSLC Christmas Exam Question Paper 2025 PDF | Kerala Class 10",
  description:
    "Download Kerala SSLC Christmas Exam Question Papers 2025 for Class 10. Get English Medium and Malayalam Medium question papers for Malayalam, English, Hindi, Maths, Biology, Physics, Chemistry and Social Science in PDF format.",
  keywords: [
    "SSLC Christmas Exam Question Paper 2025",
    "Kerala SSLC Christmas Exam 2025",
    "Class 10 Christmas Exam Question Papers",
    "SSLC Question Papers PDF",
    "SSLC English Medium Question Papers",
    "SSLC Malayalam Medium Question Papers",
    "Kerala Class 10 Question Papers",
    "SSLC Maths Question Paper 2025",
    "SSLC Biology Question Paper 2025",
    "SSLC Physics Question Paper 2025",
    "SSLC Chemistry Question Paper 2025",
    "SSLC Social Science Question Paper 2025",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/sslc-previous-year-questions-26",
  },
  openGraph: {
    title: "SSLC Christmas Exam Question Paper 2025",
    description:
      "Download Kerala SSLC Christmas Exam 2025 question papers in English and Malayalam Medium PDF.",
    url: "https://examfocusplus.in/sslc-previous-year-questions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const englishPapers = [
  { name: "Malayalam", file: "malayalam_10.pdf" },
  { name: "Hindi", file: "hindi_10.pdf" },
  { name: "English", file: "english_10.pdf" },
  { name: "Maths", file: "maths_10.pdf" },
  { name: "Biology", file: "biology_10.pdf" },
  { name: "Physics", file: "physics_10.pdf" },
  { name: "Chemistry", file: "chemistry_10.pdf" },
  { name: "Social Science", file: "social_10.pdf" },
];

const malayalamPapers = [
  { name: "Maths", file: "maths-mm_10.pdf" },
  { name: "Biology", file: "biology-mm_10.pdf" },
  { name: "Physics", file: "physics-mm_10.pdf" },
  { name: "Chemistry", file: "chemistry-mm_10.pdf" },
  { name: "Social Science", file: "social-mm_10.pdf" },
];

function PaperCard({
  name,
  file,
}: {
  name: string;
  file: string;
}) {
  const pdfPath = "/pdf/previous-year-questions/" + file;

  return (
    <div className="rounded-xl border border-green-100 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700">
          <FileText size={19} />
        </div>
        <h3 className="text-sm font-semibold text-gray-800">
          {name}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 rounded-lg bg-green-700 px-2 py-2 text-xs font-semibold text-white transition hover:bg-green-800"
        >
          <Eye size={14} />
          View
        </a>

        <a
          href={pdfPath}
          download={file}
          className="flex items-center justify-center gap-1 rounded-lg border border-green-700 bg-white px-2 py-2 text-xs font-semibold text-green-800 transition hover:bg-green-50"
        >
          <Download size={14} />
          Download
        </a>
      </div>
    </div>
  );
}

export default function SSLCPreviousYearQuestionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-5 sm:py-6">
      <div className="mx-auto max-w-6xl">

        <section className="mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 px-4 py-6 text-center text-white shadow-sm sm:px-7">
          <div className="mb-1 text-3xl">🎄</div>
          <p className="text-xs font-bold tracking-widest text-green-200">
            EXAM FOCUS PLUS
          </p>

          <h1 className="mt-1 text-xl font-extrabold sm:text-2xl">
            SSLC CHRISTMAS EXAM QUESTION PAPER 2025
          </h1>

          <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-green-100">
            Download Kerala SSLC Christmas Exam 2025 question papers
            for Class 10. Subject-wise PDFs are available in English
            Medium and Malayalam Medium. View or download these papers
            to practise questions and prepare for examinations.
          </p>
        </section>

        <section className="mb-5">
          <div className="mb-3 flex items-center justify-between border-b border-green-200 pb-2">
            <h2 className="text-lg font-bold text-gray-900">
              English Medium
            </h2>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
              8 Papers
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {englishPapers.map((paper) => (
              <PaperCard
                key={paper.file}
                name={paper.name}
                file={paper.file}
              />
            ))}
          </div>
        </section>

        <section className="mb-5">
          <div className="mb-3 flex items-center justify-between border-b border-green-200 pb-2">
            <h2 className="text-lg font-bold text-gray-900">
              Malayalam Medium
            </h2>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
              5 Papers
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {malayalamPapers.map((paper) => (
              <PaperCard
                key={paper.file}
                name={paper.name}
                file={paper.file}
              />
            ))}
          </div>
        </section>

        <section className="mb-5 rounded-xl border border-green-200 bg-green-50 p-3">
          <h2 className="text-sm font-bold text-green-950">
            How to Use Previous Year Question Papers
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-700">
            Practise these question papers after completing each
            subject. Try answering within the examination time and
            review your answers to identify topics that need more
            preparation.
          </p>
        </section>

        <section className="mb-5 overflow-hidden rounded-xl bg-red-600 p-4 text-center text-white">
          <div className="text-2xl">▶️</div>
          <h2 className="mt-1 text-lg font-extrabold">
            Exam Focus Plus YouTube Channel
          </h2>
          <p className="mt-1 text-sm leading-5 text-red-50">
            Watch educational videos and exam preparation classes
            for your studies.
          </p>
          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            Visit YouTube Channel →
          </a>
        </section>

        <section className="mb-5 rounded-xl border border-gray-200 bg-white p-3">
          <h2 className="text-center text-base font-bold text-gray-900">
            More SSLC Exam Resources
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              href="/sslc-christmas-timetable-26"
              className="rounded-lg border border-green-200 bg-green-50 p-2.5 text-center text-sm font-semibold text-green-900 hover:bg-green-100"
            >
              🎄 SSLC Christmas Exam Time Table
            </Link>

            <Link
              href="/sslc-portions-26"
              className="rounded-lg border border-green-200 bg-green-50 p-2.5 text-center text-sm font-semibold text-green-900 hover:bg-green-100"
            >
              📚 SSLC Christmas Exam Portions
            </Link>

            <Link
              href="/onam-exam/class-10"
              className="rounded-lg border border-green-200 bg-green-50 p-2.5 text-center text-sm font-semibold text-green-900 hover:bg-green-100 sm:col-span-2"
            >
              🌿 SSLC Onam Exam Resources
            </Link>
          </div>
        </section>

        <section className="mb-5 rounded-xl border border-gray-200 bg-white p-3">
          <h2 className="text-center text-base font-bold text-gray-900">
            Other Classes
          </h2>
          <p className="mt-1 text-center text-sm text-gray-600">
            Explore exam resources for other Kerala school classes.
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {[
              { name: "Class 5", href: "/class-5" },
              { name: "Class 6", href: "/class-6" },
              { name: "Class 7", href: "/class-7" },
              { name: "Class 8", href: "/class-8" },
              { name: "Class 9", href: "/class-9" },
              { name: "Plus One", href: "/plus-one" },
              { name: "Plus Two", href: "/plus-two" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-red-800 bg-white px-4 py-2 text-sm font-semibold text-red-900 transition hover:bg-red-50"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        <div className="flex justify-center gap-2 pb-2">
          <Link
            href="/sslc"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
          >
            ← Back to SSLC
          </Link>

          <Link
            href="/"
            className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            Home
          </Link>
        </div>

      </div>
    </main>
  );
}