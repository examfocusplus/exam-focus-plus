import type { Metadata } from "next";
import Link from "next/link";

const subjects = [
  {
    name: "English",
    file: "english_+1.pdf",
    tip: "Practise reading comprehension, editing, discourse formats (diary, speech, letter, report), and character/theme questions within strict word limits.",
  },
  {
    name: "Physics",
    file: "physics_+1.pdf",
    tip: "Focus on units & dimensions, kinematics/laws of motion numericals, rotational mechanics, work-energy, and ray/wave concepts.",
  },
  {
    name: "Chemistry",
    file: "chemistry_+1.pdf",
    tip: "Revise mole concept & stoichiometry calculations, chemical bonding/hybridisation, thermodynamics, equilibrium, and organic reaction mechanisms.",
  },
  {
    name: "Mathematics",
    file: "maths_+1.pdf",
    tip: "Drill trigonometric identities, complex numbers, permutations & combinations, sequences & series, straight lines, conic sections, and limits/derivatives.",
  },
  {
    name: "Biology",
    file: "biology_+1.pdf",
    tip: "Practise labelled diagrams, plant & human physiology pathways, cell cycle/biomolecules differences, and taxonomy/morphology examples.",
  },
];

export const metadata: Metadata = {
  title: "Plus One Previous Year Question Papers PDF | Exam Focus Plus",
  description:
    "Download Plus One previous year question papers for English, Physics, Chemistry, Mathematics and Biology. Access subject-wise question paper PDFs for exam preparation.",
  keywords: [
    "Plus One Previous Year Question Papers",
    "Plus One Question Papers PDF",
    "Plus One Physics Question Paper",
    "Plus One Maths Question Paper",
    "Plus One Biology Question Paper",
    "Kerala Plus One Question Papers",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/plus-one-previous-year-questions-26",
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
            Plus One Previous Year Question Papers
          </span>
        </nav>

        {/* Desktop 2-Column Layout: Left Main Content + Right Sidebar */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            {/* Hero Banner */}
            <header className="rounded-2xl bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-5 py-6 text-white shadow-sm sm:px-7 sm:py-7">
              <div className="mb-2 text-3xl sm:text-4xl">📚</div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-200">
                Exam Focus Plus • Kerala Higher Secondary (Class 11)
              </p>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Plus One Previous Year Question Papers
              </h1>
              <p className="mt-3 text-sm leading-6 text-green-50">
                Access subject-wise Plus One previous year question papers for
                English, Physics, Chemistry, Mathematics and Biology. View PDFs
                online or download them to practise real exam questions, test
                your speed, and strengthen your revision.
              </p>
            </header>

            {/* Why PYQs Matter for Plus One */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-lg font-bold text-gray-900 sm:text-xl">
                Why Previous Year Question Papers Are Essential in Plus One
              </h2>
              <div className="space-y-3 text-sm leading-7 text-gray-700">
                <p>
                  Transitioning from high school to Higher Secondary Plus One
                  introduces deeper concepts, multi-step numericals, and more
                  analytical question styles. Going through previous year
                  question papers shows you how textbook concepts are tested in
                  actual Kerala Plus One examinations.
                </p>
                <p>
                  Repeated question themes, choice patterns (such as
                  &ldquo;Answer any 5 out of 8&rdquo;), and score distribution
                  across short and long answers become clear once you solve
                  past papers before your Christmas, Model, or Annual exams.
                </p>
              </div>
            </section>

            {/* Subject-wise PYQ PDFs Grid */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-1 text-lg font-bold text-gray-900 sm:text-xl">
                Plus One Subject-wise Question Papers PDF
              </h2>
              <p className="mb-4 text-sm leading-6 text-gray-600">
                Select your subject below to view or download the available
                question paper PDF. Practising previous papers helps you
                understand question patterns and improve your exam preparation.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {subjects.map((subject) => {
                  const pdfPath =
                    "/pdf/previous-year-questions/" +
                    encodeURIComponent(subject.file);

                  return (
                    <article
                      key={subject.name}
                      className="flex flex-col justify-between rounded-xl border border-green-200 bg-white p-4 shadow-sm"
                    >
                      <div>
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-lg">
                            📄
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-gray-900">
                              {subject.name}
                            </h3>
                            <p className="text-xs text-gray-500">
                              Plus One Previous Year Question Paper
                            </p>
                          </div>
                        </div>

                        <p className="mb-4 text-xs leading-5 text-gray-600">
                          {subject.tip}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded-lg bg-green-700 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-green-800 sm:text-sm"
                        >
                          View PDF
                        </a>
                        <a
                          href={pdfPath}
                          download
                          className="flex-1 rounded-lg border border-green-700 px-3 py-2 text-center text-xs font-semibold text-green-800 transition hover:bg-green-50 sm:text-sm"
                        >
                          Download
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Step-by-Step Method to Solve PYQs */}
            <section className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm sm:p-6">
              <h2 className="mb-2 text-lg font-bold text-green-950">
                How to Practise Previous Year Question Papers Effectively
              </h2>
              <p className="mb-3 text-sm leading-6 text-green-900">
                Instead of simply reading questions and solutions passively,
                treat each past paper like a real mock test:
              </p>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-green-950">
                <li>
                  <strong>Use the 15-Minute Cool-Off Rule:</strong> Spend the
                  first 15 minutes reading the entire paper, marking sure-shot
                  questions, and picking the best options where choices are
                  given.
                </li>
                <li>
                  <strong>Stick to the Clock:</strong> Attempt the paper under
                  timed conditions without flipping through your textbook or
                  notes mid-way.
                </li>
                <li>
                  <strong>Self-Evaluate Strictly:</strong> Check units in
                  Physics/Chemistry answers, steps in Mathematics, and proper
                  headings/diagrams in Biology.
                </li>
                <li>
                  <strong>Maintain an Error Log:</strong> Write down every
                  question you got wrong or skipped so you can revise that exact
                  topic before the exam.
                </li>
              </ol>
            </section>

            {/* Common Mistakes Students Make While Practising PYQs */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-lg font-bold text-gray-900 sm:text-xl">
                Common Mistakes to Avoid During PYQ Practice
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                <li>
                  <strong>Starting PYQs Too Late:</strong> Waiting until the
                  night before the exam leaves no time to fix conceptual gaps.
                  Start solving topic-wise and full papers early.
                </li>
                <li>
                  <strong>Ignoring Included vs. Excluded Portions:</strong> Always
                  cross-check older question papers against your{" "}
                  <Link
                    href="/plus-one-portions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Christmas Exam Portions 2026
                  </Link>{" "}
                  so you focus on current syllabus chapters.
                </li>
                <li>
                  <strong>Skipping Rough Derivations &amp; Steps:</strong> In
                  Mathematics and numerical science questions, writing clean
                  intermediate steps earns partial marks even if a final
                  calculation goes slightly off.
                </li>
              </ul>
            </section>

            {/* Related Plus One Exam Resources */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-1 text-lg font-bold text-gray-900">
                Related Plus One Exam Resources
              </h2>
              <p className="mb-4 text-sm leading-6 text-gray-600">
                Find Plus One Christmas exam portions, timetable and other study
                resources to support your examination preparation.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Link
                  href="/plus-one"
                  className="rounded-xl border border-green-300 bg-green-100 p-3.5 text-center text-sm font-semibold text-green-950 shadow-sm transition hover:bg-green-200"
                >
                  Plus One Main Page →
                </Link>

                <Link
                  href="/plus-one-christmas-timetable-2026"
                  className="rounded-xl border border-green-300 bg-green-100 p-3.5 text-center text-sm font-semibold text-green-950 shadow-sm transition hover:bg-green-200"
                >
                  Christmas Exam Time Table →
                </Link>

                <Link
                  href="/plus-one-portions-26"
                  className="rounded-xl border border-green-300 bg-green-100 p-3.5 text-center text-sm font-semibold text-green-950 shadow-sm transition hover:bg-green-200"
                >
                  Christmas Exam Portions →
                </Link>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR (4 Columns) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Exam Focus Plus YouTube Channel */}
            <div className="rounded-2xl border border-red-900 bg-white p-5 text-center shadow-sm">
              <h2 className="mb-1 text-base font-bold text-gray-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mb-3 text-xs leading-5 text-gray-600 sm:text-sm">
                Watch subject-wise video classes, exam preparation tips and more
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

            {/* Quick Exam Checklist Box */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ✅ Quick Revision Checklist
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  Check exam dates on the{" "}
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Time Table
                  </Link>
                  .
                </li>
                <li>
                  Verify chapters on the{" "}
                  <Link
                    href="/plus-one-portions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Portions Page
                  </Link>
                  .
                </li>
                <li>
                  Solve at least 2–3 previous papers per subject before exam
                  week.
                </li>
                <li>
                  Carry ID card, pens, pencil, scale, and geometry tools to the
                  exam hall.
                </li>
              </ul>
            </div>

            {/* FAQ Card in Sidebar */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Plus One PYQ FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Are these PDFs free to view and download?
                  </h3>
                  <p className="mt-0.5">
                    Yes, students can open any listed Plus One subject PDF in
                    the browser or download it directly.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Which Plus One subjects are listed here?
                  </h3>
                  <p className="mt-0.5">
                    English, Physics, Chemistry, Mathematics, and Biology
                    question paper PDFs are available on this page.
                  </p>
                </div>
              </div>
            </div>

            {/* Plus One Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎓 Plus One Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-green-800">
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-green-50 hover:underline"
                  >
                    → Plus One Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-green-50 hover:underline"
                  >
                    → Plus One Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-portions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-green-50 hover:underline"
                  >
                    → Plus One Christmas Exam Portions 2026
                  </Link>
                </li>
              </ul>
            </div>

            {/* Plus Two Links */}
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

            {/* SSLC Links */}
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

        {/* Bottom Navigation */}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/plus-one"
            className="rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Back to Plus One
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}