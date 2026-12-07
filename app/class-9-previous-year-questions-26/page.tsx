import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  Eye,
  Download,
  BookOpen,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Class 9 Christmas Exam Question Paper 2025 PDF | Kerala",
  description:
    "Download Class 9 Christmas Exam Question Paper 2025 PDFs. Get Malayalam, English, Hindi, Biology, Chemistry, Physics and Social Science question papers in English and Malayalam medium.",
  keywords: [
    "Class 9 Christmas Exam Question Paper 2025",
    "class 9 christmas exam question paper 2025",
    "Class 9 Christmas Exam Question Paper 2026",
    "class 9 christmas exam question paper 2026",
    "class 9 christmas exam answer key 2026",
    "Class 9 Christmas Exam Answer key 2026",
    "Class 9 Christmas Question Papers Kerala",
    "Class 9 Previous Year Question Papers",
    "9th Standard Christmas Exam Papers",
    "Class 9 Malayalam Medium Question Papers",
    "Class 9 English Medium Question Papers",
    "Kerala Class 9 Study Materials",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical:
      "https://examfocusplus.in/class-9-previous-year-questions-26",
  },
  openGraph: {
    title: "Class 9 Christmas Exam Question Paper 2025",
    description:
      "Download Class 9 Christmas Exam 2025 question papers in English and Malayalam Medium.",
    url: "https://examfocusplus.in/class-9-previous-year-questions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const englishMedium = [
  { name: "Malayalam", file: "malayalam-1_9.pdf", icon: "📖" },
  { name: "English", file: "english_9.pdf", icon: "📝" },
  { name: "Hindi", file: "hindi_9.pdf", icon: "📚" },
  { name: "Biology", file: "biology_9.pdf", icon: "🧬" },
  { name: "Chemistry", file: "chemistry_9.pdf", icon: "🧪" },
  { name: "Physics", file: "physics_9.pdf", icon: "⚛️" },
  { name: "Social Science", file: "social_9.pdf", icon: "🌍" },
  { name: "Mathematics", file: "maths_9.pdf", icon: "📐" },
];

const malayalamMedium = [
  { name: "Biology", file: "biology-mm_9.pdf", icon: "🧬" },
  { name: "Chemistry", file: "chemistry-mm_9.pdf", icon: "🧪" },
  { name: "Physics", file: "physics-mm_9.pdf", icon: "⚛️" },
  { name: "Social Science", file: "social-mm_9.pdf", icon: "🌍" },
  { name: "Mathematics", file: "maths-mm_9.pdf", icon: "📐" },
];

const class8ChristmasResources = [
  {
    label: "Class 8 Christmas Exam Time Table 2026",
    href: "/class-8-christmas-timetable-26",
  },
  {
    label: "Class 8 Christmas Exam Portions 2026",
    href: "/class-8-portions-26",
  },
  {
    label: "Class 8 Christmas Exam Previous Year Question Papers",
    href: "/class-8-previous-year-questions-26",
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
  { name: "Class 8", href: "/class-8" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const higherSecondaryLinks = [
  { name: "Plus One (Class 11)", href: "/plus-one" },
  { name: "Plus Two (Class 12)", href: "/plus-two" },
];

function QuestionPaperSection({
  title,
  description,
  subjects,
}: {
  title: string;
  description: string;
  subjects: { name: string; file: string; icon: string }[];
}) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm dark:border-blue-900 dark:bg-gray-900 sm:p-5">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => {
          const pdfPath = "/pdf/previous-year-questions/" + subject.file;

          return (
            <article
              key={subject.file}
              className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-blue-900 dark:bg-gray-900"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl dark:bg-blue-950">
                  {subject.icon}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {subject.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Class 9 | Christmas Exam 2025
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <Eye size={16} />
                  View PDF
                </a>

                <a
                  href={pdfPath}
                  download
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-700 bg-white px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 dark:bg-gray-900 dark:text-blue-300 dark:hover:bg-blue-950"
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Class9PreviousYearQuestionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/class-9" className="text-blue-700 hover:underline">
            Class 9
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            Christmas Exam Previous Year Question Papers
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-800 p-5 text-white shadow-md sm:p-7">
              <div className="mb-3 text-3xl">📚</div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 9 CHRISTMAS EXAM QUESTION PAPER 2025
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Prepare for your Class 9 Christmas examinations with previous
                Christmas exam question papers. This page provides subject-wise
                question paper PDFs in English Medium and Malayalam Medium.
                Students can access papers for Malayalam, English, Hindi,
                Biology, Chemistry, Physics, Social Science and Mathematics.
                Practising previous Christmas question papers can help students
                understand the examination pattern, revise important topics and
                improve time management. Select your preferred medium and subject
                to view or download the available PDF for practice.
              </p>
            </section>

            <QuestionPaperSection
              title="Class 9 Christmas Exam English Medium Question Papers"
              description="Select a subject to view or download the Class 9 Christmas Exam 2025 question paper in English Medium. Practise these papers to become familiar with the Christmas examination pattern and question types."
              subjects={englishMedium}
            />

            <QuestionPaperSection
              title="Class 9 Christmas Exam Malayalam Medium Question Papers"
              description="Select a subject to view or download the Class 9 Christmas Exam 2025 question paper in Malayalam Medium. These subject-wise papers can support Christmas revision and examination practice."
              subjects={malayalamMedium}
            />

            <section className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40">
              <div className="mb-2 flex items-center gap-2">
                <BookOpen
                  size={20}
                  className="text-blue-700 dark:text-blue-300"
                />
                <h2 className="font-bold text-gray-900 dark:text-white">
                  Class 9 Christmas Exam Question Paper Practice Tips
                </h2>
              </div>

              <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                Try answering previous Christmas question papers within the
                examination time limit. Review your answers, identify topics that
                need more attention and revise the relevant textbook lessons.
                Practising regularly can help improve confidence and time
                management.
              </p>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/class-9-christmas-timetable-26"
                className="rounded-xl border border-blue-100 bg-white p-4 transition hover:shadow-md dark:border-blue-900 dark:bg-gray-900"
              >
                <div className="mb-2 flex items-center gap-2">
                  <GraduationCap
                    size={21}
                    className="text-blue-700 dark:text-blue-300"
                  />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Class 9 Christmas Exam Time Table
                  </h3>
                </div>

                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Check the subject-wise Christmas examination dates and
                  sessions.
                </p>

                <span className="mt-3 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                  View Time Table →
                </span>
              </Link>

              <Link
                href="/class-9-portions-26"
                className="rounded-xl border border-blue-100 bg-white p-4 transition hover:shadow-md dark:border-blue-900 dark:bg-gray-900"
              >
                <div className="mb-2 flex items-center gap-2">
                  <FileText
                    size={21}
                    className="text-blue-700 dark:text-blue-300"
                  />
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Class 9 Christmas Exam Portions
                  </h3>
                </div>

                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Access subject-wise Christmas exam portions PDFs for your
                  revision.
                </p>

                <span className="mt-3 inline-block text-sm font-bold text-blue-700 dark:text-blue-300">
                  View Portions →
                </span>
              </Link>
            </section>

            <section className="rounded-2xl bg-red-50 p-5 dark:bg-red-950/30">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600 dark:bg-red-900">
                  ▶️
                </div>

                <h2 className="font-bold text-gray-900 dark:text-white">
                  Subscribe to Exam Focus Plus
                </h2>

                <p className="max-w-2xl text-sm leading-6 text-gray-700 dark:text-gray-300">
                  Follow our YouTube channel for educational videos,
                  exam-related updates and useful learning support for school
                  students.
                </p>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  <span className="text-lg">▶️</span>
                  Subscribe on YouTube
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="font-bold text-gray-900 dark:text-white">
                Class 9 Christmas Exam Study Materials
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
                Explore more Class 9 Christmas exam study resources on Exam Focus
                Plus. Find Christmas examination timetables, subject-wise
                portions and previous year question papers in one place. These
                materials can help you organise your revision, practise
                important questions and prepare for the Christmas examination.
                Visit the Class 9 resource page to access the available study
                materials and updates.
              </p>

              <Link
                href="/class-9"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                View Class 9 Resources
              </Link>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="text-center text-lg font-bold text-gray-900 dark:text-white">
                Other Classes
              </h2>

              <p className="mx-auto mt-2 mb-4 max-w-3xl text-center text-sm leading-7 text-gray-600 dark:text-gray-300">
                Exam Focus Plus provides useful study resources for students
                across different school classes. Explore the available class
                pages to find examination timetables, subject-wise portions and
                previous year question papers. Choose your class below to access
                relevant learning materials, exam updates and preparation support
                for your studies.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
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
          </div>

          {/* RIGHT SIDEBAR (4 Columns - 4 Exam Tips, 8th & SSLC Christmas Links, Other Classes & Plus One/Plus Two Box) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* 4 Exam Tips */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                📌 Class 9 Christmas Exam Tips (4 Points)
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-gray-700 dark:text-gray-300 sm:text-sm">
                <li>
                  <strong>Simulate Timed Exam Conditions:</strong> Solve 2025
                  question papers in a single sitting without notes to judge
                  pace and accuracy.
                </li>
                <li>
                  <strong>Check Portions Before &amp; After:</strong> Cross-check
                  questions with{" "}
                  <Link
                    href="/class-9-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 9 Christmas Exam Portions 2026
                  </Link>{" "}
                  so you focus on current syllabus topics.
                </li>
                <li>
                  <strong>Review Weak Areas &amp; Mistakes:</strong> Note down
                  repeatedly missed steps, definitions, or diagrams and revise
                  those textbook sections.
                </li>
                <li>
                  <strong>Plan With Exam Dates:</strong> Align your paper practice
                  order with{" "}
                  <Link
                    href="/class-9-christmas-timetable-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                  >
                    Class 9 Christmas Exam Time Table 2026
                  </Link>{" "}
                  ahead of December exams.
                </li>
              </ul>
            </div>

            {/* Class 8 Christmas Exam Resources (3 Links) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 Class 8 Christmas Exam Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {class8ChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline dark:bg-blue-950/50"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SSLC Christmas Exam Resources (3 Links) */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🎄 SSLC Christmas Exam Resources
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {sslcChristmasResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-blue-50/70 px-3 py-2 transition hover:bg-blue-100/70 hover:underline dark:bg-blue-950/50"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Classes Links */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm dark:border-blue-900 dark:bg-gray-900">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900 dark:border-gray-800 dark:text-white">
                🏫 Other Classes Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                {otherClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 transition hover:bg-blue-50 hover:underline dark:bg-gray-800/60"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separate Box: Plus One & Plus Two */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-5 shadow-sm dark:border-indigo-800 dark:bg-indigo-950/50">
              <h2 className="border-b border-indigo-200 pb-2.5 text-base font-extrabold text-indigo-950 dark:border-indigo-800 dark:text-indigo-100">
                🎓 Plus One &amp; Plus Two
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-indigo-900/80 dark:text-indigo-200/80 sm:text-sm">
                Explore Higher Secondary resources for Plus One and Plus Two
                students.
              </p>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-indigo-800 dark:text-indigo-200">
                {higherSecondaryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-white px-3 py-2 shadow-xs transition hover:bg-indigo-100 hover:underline dark:bg-indigo-900/60"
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