import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Plus One Christmas Exam 2026 | Time Table | Question Paper | Exam Focus Plus",
  description:
    "Find Kerala Plus One Christmas Exam 2026 question papers, examination timetable, subject-wise portions, Onam Exam resources and Plus One Improvement Exam materials.",
  keywords: [
    "Plus One Christmas Exam 2026",
    "Plus One Christmas Exam Question Paper 2026",
    "plus one christmas exam question paper 2025",
    "Plus One Christmas Question Papers",
    "Kerala Plus One Christmas Exam",
    "Plus One Christmas Exam Timetable 2026",
    "Plus One Christmas Exam Portions",
    "Plus One Previous Year Question Papers",
    "Plus One Onam Exam",
    "Plus One Improvement Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/plus-one",
  },
  openGraph: {
    title: "Plus One Exam Resources | Exam Focus Plus",
    description:
      "Plus One Christmas Exam, Onam Exam and Improvement Exam study resources for Kerala Higher Secondary students.",
    url: "https://examfocusplus.in/plus-one",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function PlusOnePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-800 hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900">Plus One</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-1 text-xs font-bold tracking-widest text-green-800">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                Kerala Plus One Exam Resources 2026
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Welcome to the Plus One study resource section of Exam Focus
                Plus. Kerala Higher Secondary students can access Christmas
                Exam, Onam Exam and Improvement Exam materials here. Find
                examination timetables, subject-wise portions, question papers
                and useful preparation resources organised into separate
                sections.
              </p>
            </section>

            {/* Christmas Exam Card */}
            <section className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm">
              <div className="grid sm:grid-cols-[170px_1fr]">
                <div className="flex min-h-36 items-center justify-center bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 p-4 text-center text-white">
                  <div>
                    <div className="text-4xl">🎄</div>
                    <p className="mt-2 text-base font-extrabold">PLUS ONE</p>
                    <p className="text-xs font-semibold text-green-100">
                      CHRISTMAS EXAM 2026
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h2 className="text-lg font-bold text-gray-900">
                    Plus One Christmas Exam 2026
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Prepare for the Kerala Plus One Christmas examination with
                    subject-wise study materials. Check the examination schedule,
                    download available portions and weightage, and practise
                    using previous year question papers for better preparation.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href="/plus-one-christmas-timetable-2026"
                      className="rounded-lg bg-green-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      📅 Time Table
                    </Link>

                    <Link
                      href="/plus-one-portions-26"
                      className="rounded-lg bg-green-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      📚 Portions &amp; Weightage
                    </Link>

                    <Link
                      href="/plus-one-previous-year-questions-26"
                      className="rounded-lg bg-green-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      📝 Previous Year Papers
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Onam Exam Card */}
            <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
              <div className="grid sm:grid-cols-[170px_1fr]">
                <div className="flex min-h-32 items-center justify-center bg-gradient-to-br from-amber-700 via-amber-600 to-orange-500 p-4 text-center text-white">
                  <div>
                    <div className="text-4xl">🌿</div>
                    <p className="mt-2 text-base font-extrabold">PLUS ONE</p>
                    <p className="text-xs font-semibold text-amber-100">
                      ONAM EXAM
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h2 className="text-lg font-bold text-gray-900">
                    Plus One Onam Exam
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Access Plus One Onam examination study materials and
                    available resources for Kerala Higher Secondary students.
                    Explore subject-related question papers and preparation
                    materials to revise important topics before the
                    examination.
                  </p>

                  <Link
                    href="/onam-exam/plus-one"
                    className="mt-3 inline-flex rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800"
                  >
                    View Onam Exam Resources →
                  </Link>
                </div>
              </div>
            </section>

            {/* Improvement Exam Card */}
            <section className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
              <div className="grid sm:grid-cols-[170px_1fr]">
                <div className="flex min-h-32 items-center justify-center bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 p-4 text-center text-white">
                  <div>
                    <div className="text-4xl">📘</div>
                    <p className="mt-2 text-base font-extrabold">PLUS ONE</p>
                    <p className="text-xs font-semibold text-blue-100">
                      IMPROVEMENT EXAM
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h2 className="text-lg font-bold text-gray-900">
                    Plus One Improvement Exam 2026
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Find available Plus One Improvement Exam question papers and
                    answer key resources. Students can use these materials to
                    practise subject-wise questions, review answers and prepare
                    for improvement examinations.
                  </p>

                  <Link
                    href="/plus-one-improvement-26"
                    className="mt-3 inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    View Improvement Resources →
                  </Link>
                </div>
              </div>
            </section>

            {/* Why Scoring Well in Plus One Helps Plus Two */}
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm">
              <h2 className="text-lg font-bold text-emerald-950">
                Why Scoring Well in Plus One Helps in Plus Two
              </h2>
              <p className="mt-2 text-sm leading-6 text-emerald-950">
                Many Higher Secondary students treat Class 11 lightly, but
                strong Plus One fundamentals make Class 12 much smoother and
                support your overall Higher Secondary score. Study consistently
                from the start rather than leaving everything until the last
                week:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-emerald-900">
                <li>
                  Core concepts in Physics, Chemistry, Mathematics, Biology,
                  Computer Science, and language skills build directly into Plus
                  Two topics.
                </li>
                <li>
                  Good marks in Plus One add real value to your combined Plus
                  One + Plus Two total and keep you stress-free during the
                  final board year.
                </li>
                <li>
                  If any subject feels tough early on, use Onam, Christmas, and
                  Improvement exam practice to fix gaps step by step.
                </li>
              </ul>
            </section>

            {/* Other Classes */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-center text-lg font-bold text-gray-900">
                Other Classes
              </h2>

              <p className="mt-1 text-center text-sm leading-6 text-gray-600">
                Explore examination timetables, subject-wise portions and
                question papers for other Kerala school classes. Select your
                class below to access the available study materials and
                examination resources on Exam Focus Plus.
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {otherClasses.map((item) => (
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
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="overflow-hidden rounded-2xl border border-red-900 bg-white p-5 text-center shadow-sm">
              <div className="text-3xl text-red-900">▶️</div>

              <h2 className="mt-1 text-lg font-extrabold text-gray-900">
                Exam Focus Plus YouTube Channel
              </h2>

              <p className="mt-1 text-sm leading-6 text-gray-600">
                Watch educational videos, subject-wise learning sessions and
                examination preparation content through the Exam Focus Plus
                YouTube channel. Explore more learning resources and useful
                updates for your studies.
              </p>

              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-950"
              >
                ▶️ Visit YouTube Channel
              </a>
            </section>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Plus One Study Roadmap
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  Check the exam schedule on the{" "}
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Christmas Time Table
                  </Link>{" "}
                  and plan weekly targets.
                </li>
                <li>
                  Download chapter lists from{" "}
                  <Link
                    href="/plus-one-portions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Portions &amp; Weightage
                  </Link>{" "}
                  so no topic is missed.
                </li>
                <li>
                  Practise real questions from{" "}
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Plus One Previous Year Papers
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/plus-one-improvement-26"
                    className="font-semibold text-green-800 underline"
                  >
                    Improvement Exam Resources
                  </Link>
                  .
                </li>
                <li>
                  Focus on neat steps, clear diagrams, and regular revision
                  rather than last-minute cramming.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Plus One FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Which Plus One exam sections are available here?
                  </h3>
                  <p className="mt-0.5">
                    You can access Plus One Christmas Exam 2026, Onam Exam
                    resources, and Improvement Exam 2026 materials from this
                    page.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Can I switch to Plus Two or SSLC resources from here?
                  </h3>
                  <p className="mt-0.5">
                    Yes, use the Plus Two and SSLC links below or the Other
                    Classes section.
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
                    href="/plus-two"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two Main Page
                  </Link>
                </li>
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

        {/* Bottom Navigation */}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}