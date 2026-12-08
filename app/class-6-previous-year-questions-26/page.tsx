import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 6 Christmas Exam Question Papers 2025 | Exam Focus Plus",
  description:
    "Download Class 6 Christmas Exam Question Papers 2025 in English and Malayalam Medium. Access subject-wise Kerala syllabus question papers, Class 5 & 6 Christmas links, Onam resources, and YouTube videos on Exam Focus Plus.",
  keywords: [
    "Class 6 Christmas Exam Question Paper 2025",
    "Class 6 Christmas Exam Question Paper 2026",
    "Class 6 question papers Kerala",
    "Class 6 previous year question papers",
    "Class 6 Malayalam medium question papers",
    "Class 6 English medium question papers",
    "Kerala syllabus Class 6",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-6-previous-year-questions-26",
  },
  openGraph: {
    title: "Class 6 Christmas Exam Question Papers 2025",
    description:
      "Download Class 6 Christmas examination previous question papers in English and Malayalam Medium.",
    url: "https://examfocusplus.in/class-6-previous-year-questions-26",
    type: "website",
  },
};

interface PaperFile {
  medium: string;
  file: string;
}

interface SubjectPaperItem {
  name: string;
  icon: string;
  papers: PaperFile[];
}

interface UsefulLinkItem {
  title: string;
  subtitle: string;
  href: string;
  tag: string;
  external?: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

const subjects: SubjectPaperItem[] = [
  {
    name: "Malayalam 1",
    icon: "📘",
    papers: [{ medium: "English Medium", file: "malayalam-1_6.pdf" }],
  },
  {
    name: "Malayalam 2",
    icon: "📗",
    papers: [{ medium: "English Medium", file: "malayalam-2_6.pdf" }],
  },
  {
    name: "Hindi",
    icon: "📙",
    papers: [{ medium: "English Medium", file: "hindi_6.pdf" }],
  },
  {
    name: "English",
    icon: "📕",
    papers: [{ medium: "English Medium", file: "english_6.pdf" }],
  },
  {
    name: "Mathematics",
    icon: "📐",
    papers: [
      { medium: "English Medium", file: "maths_6.pdf" },
      { medium: "Malayalam Medium", file: "maths-mm_6.pdf" },
    ],
  },
  {
    name: "Social Science",
    icon: "🌍",
    papers: [
      { medium: "English Medium", file: "social_6.pdf" },
      { medium: "Malayalam Medium", file: "social-mm_6.pdf" },
    ],
  },
  {
    name: "Science",
    icon: "🔬",
    papers: [
      { medium: "English Medium", file: "science_6.pdf" },
      { medium: "Malayalam Medium", file: "science-mm_6.pdf" },
    ],
  },
];

const class5ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 5 Christmas Exam Portions 2026",
    subtitle: "Subject-wise Christmas exam syllabus and chapter list for Class 5.",
    href: "/class-5-portions-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Exam Time Table 2026",
    subtitle: "Check exam dates and session schedule for Class 5 Christmas exam.",
    href: "/class-5-christmas-timetable-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Previous Year Questions",
    subtitle: "Practise Class 5 Christmas exam previous year question papers.",
    href: "/class-5-previous-year-questions-26",
    tag: "Class 5 · Christmas",
  },
];

const class6ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 6 Christmas Exam Portions 2026",
    subtitle: "Complete Class 6 Christmas exam syllabus and subject portions.",
    href: "/class-6-portions-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Exam Time Table 2026",
    subtitle: "Check Class 6 Christmas examination dates and afternoon sessions.",
    href: "/class-6-christmas-timetable-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Previous Year Questions",
    subtitle: "Practise Class 6 Christmas exam previous year question papers.",
    href: "/class-6-previous-year-questions-26",
    tag: "Class 6 · Christmas",
  },
];

const onamAndYoutubeLinks: UsefulLinkItem[] = [
  {
    title: "Class 6 Onam Exam Portions & Notes",
    subtitle: "First term / Onam exam portions and revision notes for Class 6.",
    href: "/class-6-onam-portions",
    tag: "Onam Exam",
  },
  {
    title: "Class 6 Onam Exam Question Papers",
    subtitle: "Previous year Onam examination question papers for practice.",
    href: "/class-6-onam-question-papers",
    tag: "Onam Exam",
  },
  {
    title: "Onam Exam Resources Hub (All Classes)",
    subtitle: "Browse Onam exam portions, question papers and answer keys.",
    href: "/onam-exam",
    tag: "Onam Exam",
  },
  {
    title: "Exam Focus Plus YouTube Channel",
    subtitle: "Watch answer key discussions, lessons and exam updates on YouTube.",
    href: "https://www.youtube.com/@examfocusplus-hg7hb",
    tag: "YouTube",
    external: true,
  },
];

const importantInstructions = [
  "Ensure you select the right subject and medium PDF before viewing or downloading.",
  "Solve past papers within standard exam duration to build writing speed.",
  "Revise formulas, concepts, and key textbook points daily before the exam.",
  "Carry your school ID card and required stationery to the examination hall.",
];

const sidebarFaqs: FaqItem[] = [
  {
    question: "Are these Class 6 question paper PDFs free?",
    answer:
      "Yes, students can view the PDFs online or download them for offline exam practice.",
  },
  {
    question: "Which mediums are available for Class 6 question papers?",
    answer:
      "Papers are available in English Medium and Malayalam Medium for core subjects like Mathematics, Social Science, and Science.",
  },
  {
    question: "Where can I find Class 5 & 6 Christmas links, Onam links, and YouTube?",
    answer:
      "All Class 5 & 6 Christmas exam links, Onam exam resources, and the Exam Focus Plus YouTube channel link are included on this page.",
  },
];

const classes = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class6QuestionPapersPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Breadcrumb Navigation: Home / Class 6 / Previous Year Question Papers */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/class-6" className="text-blue-700 hover:underline">
            Class 6
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">
            Previous Year Question Papers
          </span>
        </nav>

        {/* Main 2-Column Split Layout (Left Main Content + Right Sidebar like Plus Two) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Section */}
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-lg">
                📝
              </div>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 6 CHRISTMAS EXAM QUESTION PAPER 2025
              </h1>

              <p className="mt-3 text-sm leading-7 text-blue-50 sm:text-base">
                Find Class 6 Christmas examination question papers for 2025.
                This page provides subject-wise question papers for students
                following the Kerala syllabus. Students can access available
                papers in English Medium and Malayalam Medium and use them for
                examination preparation. Practising previous question papers
                helps students understand different question patterns, revise
                important textbook lessons and improve their ability to complete
                examinations within the given time.
              </p>
            </section>

            {/* Subject-wise Question Papers (2-Column Grid inside Left Column) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-800">
                  Subject-wise Question Papers
                </h2>
                <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                  Choose your subject and select the available medium to view
                  or download the Christmas examination question paper. Keep
                  these PDFs for revision and practice.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm transition hover:border-blue-300 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{subject.icon}</span>
                      <h3 className="text-base font-bold text-slate-800">
                        {subject.name}
                      </h3>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {subject.papers.map((paper) => (
                        <div
                          key={paper.file}
                          className="rounded-lg border border-slate-200/80 bg-white p-3"
                        >
                          <p className="mb-2 text-xs font-semibold text-slate-600">
                            {paper.medium}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            <a
                              href={"/pdf/previous-year-questions/" + paper.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >
                              View PDF
                            </a>

                            <a
                              href={"/pdf/previous-year-questions/" + paper.file}
                              download
                              className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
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
            <section className="rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h2 className="font-bold text-blue-900">
                How to Use Previous Year Question Papers
              </h2>

              <p className="mt-2 text-sm leading-6 text-blue-800">
                First, revise the relevant textbook chapters and understand the
                important concepts from each subject. Then try answering these
                previous question papers without referring to your textbook.
                Follow a time limit similar to an actual examination and check
                your answers after completing the paper. Identify the questions
                you found difficult and revise those lessons again. Regular
                practice can help students improve their confidence, understand
                question patterns and manage their examination time more
                effectively.
              </p>
            </section>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Class 5 &amp; Class 6 Christmas Exam Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Quick links for Class 5 and Class 6 Christmas exam portions,
                time table, and previous year question papers.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Class 5 Christmas Links (3) */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 5 Christmas Links
                  </h3>
                  {class5ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>

                {/* Class 6 Christmas Links (3) */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 6 Christmas Links
                  </h3>
                  {class6ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Onam Exam & YouTube Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Onam Exam &amp; YouTube Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Onam exam portions, Onam question papers, and Exam Focus Plus
                YouTube channel link.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {onamAndYoutubeLinks.map((item) =>
                  item.external ? (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-xl border border-red-200 bg-red-50/50 p-3.5 transition hover:border-red-400 hover:bg-red-50"
                    >
                      <span className="text-[11px] font-semibold text-red-600">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {item.subtitle}
                      </p>
                      <span className="mt-1.5 inline-block text-xs font-semibold text-red-600">
                        Open YouTube ↗️
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {item.subtitle}
                      </p>
                      <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                        Open Page →
                      </span>
                    </Link>
                  )
                )}
              </div>
            </section>

            {/* Related Resources */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-800">
                  Related Class 6 Exam Resources
                </h2>
                <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                  Use the Class 6 Christmas exam timetable and portions along
                  with these question papers to organise your examination
                  preparation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  href="/class-6-christmas-timetable-26"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🗓️</span>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Class 6 Christmas Exam Time Table 2026
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    Check the examination schedule and plan your study time
                    according to the exam dates. Start preparing early and
                    revise each subject before its examination.
                  </p>
                  <span className="mt-2.5 inline-block text-xs font-semibold text-blue-700">
                    View Time Table →
                  </span>
                </Link>

                <Link
                  href="/class-6-portions-26"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📚</span>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Class 6 Christmas Exam Portions 2026
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    Refer to the available subject-wise portions and organise
                    your revision. Use the portions together with previous
                    question papers for focused preparation.
                  </p>
                  <span className="mt-2.5 inline-block text-xs font-semibold text-blue-700">
                    View Portions →
                  </span>
                </Link>
              </div>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width - Matching Plus Two Page Design) */}
          <aside className="space-y-6 lg:col-span-1">
            {/* Exam Focus Plus YouTube Channel Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, subject-wise classes and exam
                preparation tips on our YouTube channel. Follow Exam Focus Plus
                for more learning resources and examination updates.
              </p>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-900"
              >
                <span>▶</span>
                <span>Visit YouTube Channel</span>
              </a>
            </section>

            {/* Important Instructions for Students Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                📌 Important Instructions for Students
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-5 text-slate-600">
                {importantInstructions.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>

            {/* Frequently Asked Questions Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3">
                {sidebarFaqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-xs font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* Class Navigation */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-800">
              Explore Exam Resources by Class
            </h2>
            <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
              Find examination timetables, portions and question papers for
              other classes through Exam Focus Plus.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Back to Class */}
        <div className="text-center">
          <Link
            href="/class-6"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Class 6
          </Link>
        </div>
      </div>
    </main>
  );
}