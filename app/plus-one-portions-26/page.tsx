import type { Metadata } from "next";
import Link from "next/link";

const subjects = [
  { name: "Mathematics", file: "maths-11.pdf" },
  { name: "Physics", file: "physics-11.pdf" },
  { name: "Chemistry", file: "chemistry-11.pdf" },
  { name: "Biology", file: "biology-11.pdf" },
  { name: "Computer Science", file: "computer-science-11.pdf" },
];

export const metadata: Metadata = {
  title: "Plus One Christmas Exam Portions & Weightage 2026 | Exam Focus Plus",
  description:
    "Download Plus One Christmas Exam 2026 subject-wise portions and weightage PDFs for Mathematics, Physics, Chemistry, Biology, Computer Science and English.",
  keywords: [
    "Plus One Christmas Exam Portions 2026",
    "Plus One Christmas Exam Weightage",
    "Plus One Portions PDF",
    "Plus One Physics Portions",
    "Plus One Maths Portions",
    "Plus One Chemistry Portions",
    "Kerala Plus One Exam Portions",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/plus-one-portions-26",
  },
  openGraph: {
    title: "Plus One Christmas Exam Portions 2026 | Exam Focus Plus",
    description:
      "Subject-wise Plus One Christmas Exam portions and weightage PDFs for 2026.",
    url: "https://examfocusplus.in/plus-one-portions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function PlusOnePortionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-800 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/plus-one" className="text-green-800 hover:underline">
            Plus One
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            Plus One Christmas Exam Portions &amp; Weightage 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-2xl bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-5 py-6 text-white shadow-sm sm:px-7">
              <div className="mb-2 text-3xl">🎄</div>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Plus One Christmas Exam Portions &amp; Weightage 2026
              </h1>
              <p className="mt-3 text-sm leading-6 text-green-50">
                Get the subject-wise Plus One Christmas Exam 2026 portions and
                weightage PDFs. Check the prescribed topics for each subject and
                use them to organise your revision and exam preparation.
              </p>
            </div>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-1 text-lg font-bold text-gray-900 sm:text-xl">
                Plus One Christmas Exam Portions PDF 2026
              </h2>
              <p className="mb-4 text-sm leading-5 text-gray-600">
                Select a subject to view or download its portions and weightage.
                Check the topics carefully before starting your preparation.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => {
                  const pdfPath = "/pdf/portions/" + subject.file;

                  return (
                    <div
                      key={subject.file}
                      className="rounded-xl border border-green-200 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-lg">
                          📘
                        </div>
                        <h3 className="text-sm font-bold text-gray-900">
                          {subject.name}
                        </h3>
                      </div>

                      <p className="mb-3 text-xs text-gray-500">
                        Plus One Christmas Exam 2026
                      </p>

                      <div className="flex gap-2">
                        <a
                          href={pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded-lg bg-green-700 px-2.5 py-2 text-center text-xs font-semibold text-white transition hover:bg-green-800"
                        >
                          View PDF
                        </a>
                        <a
                          href={pdfPath}
                          download
                          className="flex-1 rounded-lg border border-green-700 px-2.5 py-2 text-center text-xs font-semibold text-green-800 transition hover:bg-green-50"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-1 text-lg font-bold text-gray-900">
                Plus One Christmas Exam Portions 2026 Video Guide
              </h2>
              <p className="mb-4 text-sm leading-6 text-gray-600">
                Watch the subject-wise portions explanation video to understand
                the topics included for the Plus One Christmas Examination 2026.
              </p>

              <a
                href="https://youtu.be/M0cfo4IIOhc?si=WNvmT_A3-uKkQNNf"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative mx-auto max-w-md overflow-hidden rounded-xl bg-gray-900">
                  <img
                    src="https://img.youtube.com/vi/M0cfo4IIOhc/hqdefault.jpg"
                    alt="Plus One Christmas Exam Portions 2026 video"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <span className="flex h-12 w-16 items-center justify-center rounded-xl bg-red-900 text-2xl text-white shadow-lg transition group-hover:bg-red-950">
                      ▶️
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-center text-sm font-semibold text-green-800 group-hover:underline">
                  Watch Plus One Christmas Exam Portions 2026
                </p>
              </a>
            </section>

            <section className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm">
              <h2 className="mb-2 text-base font-bold text-green-950 sm:text-lg">
                Preparation &amp; Study Tips for Plus One Portions
              </h2>
              <p className="mb-3 text-sm leading-6 text-green-950">
                Download the portions for each subject and prepare a revision
                schedule. Focus on the prescribed topics, practise important
                questions and revise regularly before the examination.
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-green-900">
                <li>
                  Mark included chapters first and separate core formulas,
                  definitions, and diagrams for quick review.
                </li>
                <li>
                  Give extra practice slots to Mathematics problems, Physics/Chemistry
                  numericals, and Biology diagrams.
                </li>
                <li>
                  Pair your portion checklist with{" "}
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="font-semibold text-green-950 underline"
                  >
                    Plus One Previous Year Question Papers
                  </Link>{" "}
                  to test how questions are asked from each topic.
                </li>
              </ul>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-gray-900">
                Related Plus One Exam Resources
              </h2>
              <p className="mb-4 text-sm leading-6 text-gray-600">
                Explore the Plus One Christmas exam timetable, previous question
                papers and other study resources on Exam Focus Plus.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Link
                  href="/plus-one"
                  className="rounded-xl border border-green-200 bg-white p-3.5 text-center text-sm font-semibold text-green-900 transition hover:bg-green-50"
                >
                  Plus One Main Page
                </Link>
                <Link
                  href="/plus-one-christmas-timetable-2026"
                  className="rounded-xl border border-green-200 bg-white p-3.5 text-center text-sm font-semibold text-green-900 transition hover:bg-green-50"
                >
                  Christmas Exam Time Table
                </Link>
                <Link
                  href="/plus-one-previous-year-questions-26"
                  className="rounded-xl border border-green-200 bg-white p-3.5 text-center text-sm font-semibold text-green-900 transition hover:bg-green-50"
                >
                  Previous Year Question Papers
                </Link>
              </div>
            </section>

            <div className="flex flex-wrap justify-center gap-3 pb-2">
              <Link
                href="/plus-one"
                className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-900"
              >
                Back to Plus One
              </Link>
              <Link
                href="/"
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Home
              </Link>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-red-900 bg-white p-5 text-center shadow-sm">
              <h2 className="mb-1 text-base font-bold text-gray-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mb-3 text-sm leading-6 text-gray-600">
                Watch more subject-wise video classes, exam preparation tips and
                study materials on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-950"
              >
                ▶️ Visit YouTube Channel
              </a>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  Check the right subject PDF before starting chapter-wise
                  revision.
                </li>
                <li>
                  Plan your daily study targets using the{" "}
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Christmas Time Table 2026
                  </Link>
                  .
                </li>
                <li>
                  Avoid skipping derivations, theorems, and key terms listed in
                  the syllabus.
                </li>
                <li>
                  Confirm any school-level portion notes with your subject
                  teachers.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Can I download the Plus One portions PDFs for offline use?
                  </h3>
                  <p className="mt-0.5">
                    Yes, use View PDF to open in your browser or Download to
                    save the PDF directly.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Which subjects are available on this page?
                  </h3>
                  <p className="mt-0.5">
                    Mathematics, Physics, Chemistry, Biology, and Computer
                    Science PDFs are listed above.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📘 Plus Two Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-portions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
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