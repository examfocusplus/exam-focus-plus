import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Question Papers 2025 | Exam Focus Plus",
  description:
    "Download Class 5 Christmas Exam Question Papers for Kerala syllabus students. Access subject-wise previous question papers, exam preparation guidance, Christmas exam timetable, portions, Onam links, and YouTube resources for Class 5.",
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

interface ClassResourceGroup {
  className: string;
  portionsHref: string;
  timetableHref: string;
  questionsHref: string;
}

const subjects: SubjectPaperItem[] = [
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

const class5ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 5 Christmas Exam Portions 2026",
    subtitle: "Subject-wise Christmas exam syllabus and study guide for Class 5.",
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
    title: "Class 5 Onam Exam Portions & Notes",
    subtitle: "First term / Onam exam portions and revision notes for Class 5.",
    href: "/class-5-onam-portions",
    tag: "Onam Exam",
  },
  {
    title: "Class 5 Onam Exam Question Papers",
    subtitle: "Previous year Onam examination question papers for practice.",
    href: "/class-5-onam-question-papers",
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

const classesWithThreeLinks: ClassResourceGroup[] = [
  {
    className: "Class 5",
    portionsHref: "/class-5-portions-26",
    timetableHref: "/class-5-christmas-timetable-26",
    questionsHref: "/class-5-previous-year-questions-26",
  },
  {
    className: "Class 6",
    portionsHref: "/class-6-portions-26",
    timetableHref: "/class-6-christmas-timetable-26",
    questionsHref: "/class-6-previous-year-questions-26",
  },
  {
    className: "Class 7",
    portionsHref: "/class-7-portions-26",
    timetableHref: "/class-7-christmas-timetable-26",
    questionsHref: "/class-7-previous-year-questions-26",
  },
  {
    className: "Class 8",
    portionsHref: "/class-8-portions-26",
    timetableHref: "/class-8-christmas-timetable-26",
    questionsHref: "/class-8-previous-year-questions-26",
  },
  {
    className: "Class 9",
    portionsHref: "/class-9-portions-26",
    timetableHref: "/class-9-christmas-timetable-26",
    questionsHref: "/class-9-previous-year-questions-26",
  },
  {
    className: "Class 10 (SSLC)",
    portionsHref: "/sslc-portions-26",
    timetableHref: "/sslc-christmas-timetable-26",
    questionsHref: "/sslc-previous-year-questions-26",
  },
  {
    className: "Plus One",
    portionsHref: "/plus-one-portions-26",
    timetableHref: "/plus-one-christmas-timetable-2026",
    questionsHref: "/plus-one-previous-year-questions-26",
  },
  {
    className: "Plus Two",
    portionsHref: "/plus-two-portions-26",
    timetableHref: "/plus-two-science-christmas-timetable-2026",
    questionsHref: "/plus-two-previous-year-questions-26",
  },
];

export default function Class5QuestionPapersPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Class 5 / Previous Year Question Papers */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/class-5" className="text-blue-700 hover:underline">
            Class 5
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">
            Previous Year Question Papers
          </span>
        </nav>

        {/* Main 2-Column Split Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Section */}
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-100 sm:text-sm">
                Exam Focus Plus
              </p>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 5 CHRISTMAS EXAM QUESTION PAPERS 2025
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
                Welcome to the Class 5 Christmas Exam Question Papers section of
                Exam Focus Plus. Students following the Kerala syllabus can use
                these subject-wise papers as part of their examination
                preparation. Question papers are provided for Malayalam 1,
                Malayalam 2, Hindi, English, Mathematics, Social Science and
                Science. English Medium and Malayalam Medium options are
                available for selected subjects. Practising these papers helps
                students become familiar with different question formats and
                understand how to organise their answers. Use the available PDFs
                for revision, written practice and checking your preparation
                before the Christmas examination.
              </p>
            </section>

            {/* Subject-wise Question Papers (2-Column Grid inside Left Column) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-800">
                  Class 5 Subject-wise Question Papers
                </h2>

                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                  Choose the required subject and medium to open or download the
                  question paper. Students can practise the papers after revising
                  the corresponding textbook lessons. Try completing each paper
                  independently to understand your preparation level and
                  identify areas that need additional practice.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm transition hover:border-blue-300 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden="true">
                        {subject.icon}
                      </span>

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
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">
                  ✏️
                </span>
                <h2 className="text-xl font-bold text-slate-800">
                  How to Practise Class 5 Question Papers
                </h2>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Before attempting a question paper, make sure you have revised
                the relevant chapters and understood the important concepts. Set
                aside time to answer questions without looking at the textbook.
                Once you finish, review your answers and revisit lessons where
                you made mistakes. Practising different subjects regularly can
                improve your writing skills, accuracy and ability to complete
                questions within the available examination time.
              </p>
            </section>

            {/* Time Table & Portions Cards (2-Column Grid inside Left Column) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl" aria-hidden="true">
                      📅
                    </span>
                    <h2 className="text-lg font-bold text-slate-800">
                      Class 5 Christmas Exam Time Table 2026
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    A clear understanding of the examination schedule helps
                    students plan their revision according to the available time.
                    Check the Class 5 Christmas Exam Time Table 2026 to know the
                    examination dates and arrange your preparation.
                  </p>
                </div>

                <Link
                  href="/class-5-christmas-timetable-26"
                  className="mt-4 inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >
                  View Class 5 Exam Time Table →
                </Link>
              </section>

              <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl" aria-hidden="true">
                      📚
                    </span>
                    <h2 className="text-lg font-bold text-slate-800">
                      Class 5 Christmas Exam Portions 2026
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    Reviewing the examination portions is an important step
                    before practising previous year question papers. Identify the
                    lessons included for the Christmas examination and revise
                    topics covered in class.
                  </p>
                </div>

                <Link
                  href="/class-5-portions-26"
                  className="mt-4 inline-flex w-fit items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 sm:text-sm"
                >
                  View Class 5 Exam Portions →
                </Link>
              </section>
            </div>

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

            {/* Onam Exam Hub & YouTube Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Onam Exam Hub &amp; YouTube Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Access Onam exam resources across classes and visit the Exam Focus
                Plus YouTube channel.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  href="/onam-exam"
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold text-blue-600">
                    ONAM EXAM HUB
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Onam Exam Resources Hub (All Classes)
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Explore all Onam exam study resources and updates across
                    classes.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                    Open Page →
                  </span>
                </Link>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-red-200 bg-red-50/50 p-3.5 transition hover:border-red-400 hover:bg-red-50"
                >
                  <span className="text-[11px] font-semibold text-red-600">
                    YOUTUBE CHANNEL
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Exam Focus Plus YouTube Channel
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Watch video classes, answer keys, and exam preparation
                    sessions.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-red-600">
                    Open YouTube ↗️
                  </span>
                </a>
              </div>
            </section>

            {/* YouTube Channel Banner */}
            <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-3xl">
                  ▶️
                </div>

                <div className="flex-grow">
                  <h2 className="text-xl font-bold text-slate-900">
                    Learn More with Exam Focus Plus
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    Visit the Exam Focus Plus YouTube channel for subject-wise
                    video lessons, examination discussions, answer key
                    explanations and useful learning resources. Students can
                    watch video discussions to understand questions, revise
                    important concepts and clear their doubts. Subscribe to our
                    channel to stay connected with new educational videos and
                    examination updates for Kerala syllabus students.
                  </p>

                  <Link
                    href="https://youtube.com/@examfocusplus-hg7hb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
                  >
                    Subscribe on YouTube →
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, subject-wise classes and exam
                preparation tips on our YouTube channel.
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

            {classesWithThreeLinks.map((cls) => (
              <section
                key={cls.className}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <h2 className="text-sm font-bold text-slate-900">
                  {cls.className} Resources
                </h2>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
                  <Link
                    href={cls.portionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    1. {cls.className} Portions →
                  </Link>
                  <Link
                    href={cls.timetableHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    2. {cls.className} Time Table →
                  </Link>
                  <Link
                    href={cls.questionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    3. {cls.className} Question Papers →
                  </Link>
                </div>
              </section>
            ))}
          </aside>
        </div>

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