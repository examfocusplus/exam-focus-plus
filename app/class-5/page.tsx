import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam 2026 | Time Table, Portions & Question Papers",
  description:
    "Find Class 5 Christmas Exam 2026 resources for Kerala syllabus students. Check the Christmas exam timetable, subject-wise portions, previous year question papers, Onam links, YouTube classes, and study resources for other classes at Exam Focus Plus.",
  keywords: [
    "Class 5 Christmas Exam 2026",
    "Class 5 Christmas Exam Time Table 2026",
    "Class 5 Christmas Exam Portions 2026",
    "Class 5 Christmas Exam Question Papers 2025",
    "Class 5 Previous Year Question Papers",
    "Class 5 Kerala Syllabus",
    "Kerala Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5",
  },
  openGraph: {
    title: "Class 5 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 5 Christmas exam timetable, portions, previous year question papers and study resources for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-5",
    type: "website",
  },
};

interface SectionItem {
  title: string;
  description: string;
  icon: string;
  button: string;
  link: string;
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

const sections: SectionItem[] = [
  {
    title: "Christmas Exam Time Table",
    description:
      "Check the Class 5 Christmas Exam Time Table 2026 with subject-wise examination dates and sessions. Students can use the timetable to organise their study schedule, plan revision and prepare for each examination. The schedule includes Forenoon (FN) and Afternoon (AN) sessions.",
    icon: "📅",
    button: "View Time Table",
    link: "/class-5-christmas-timetable-26",
  },
  {
    title: "Christmas Exam Portions",
    description:
      "Explore Class 5 Christmas Exam Portions 2026 and find useful information for subject-wise exam preparation. Revise textbook lessons, practise important questions and follow a regular study plan. Proper revision and time management can help students prepare confidently for the examination.",
    icon: "📚",
    button: "View Portions",
    link: "/class-5-portions-26",
  },
  {
    title: "Previous Year Question Papers",
    description:
      "Access Class 5 Christmas Exam Question Papers 2025 for Malayalam 1, Malayalam 2, Hindi, English, Mathematics, Social Science and Science. English Medium and Malayalam Medium question papers are available for selected subjects. Practise previous papers to understand question patterns and improve exam preparation.",
    icon: "📝",
    button: "View Question Papers",
    link: "/class-5-previous-year-questions-26",
  },
];

const includedResourcesList: string[] = [
  "Class 5 Christmas Exam Time Table 2026 with subject-wise dates and Forenoon (FN) / Afternoon (AN) sessions.",
  "Class 5 Christmas Exam Portions 2026 with chapter focus points and structured revision guidance.",
  "Class 5 Christmas Exam Question Papers 2025 in English Medium and Malayalam Medium for selected subjects.",
  "Class 5 & Class 6 Christmas links, Onam exam resources, and Exam Focus Plus YouTube video lessons.",
];

const studyTipsList: string[] = [
  "Start revising textbook lessons early and follow a simple daily study plan.",
  "Practise solving previous year question papers within a fixed time limit.",
  "Revisit mistakes after checking answers and revise difficult topics more than once.",
  "Keep short notes for key concepts and take regular breaks to stay fresh.",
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

export default function Class5Page() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Class 5 */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">Class 5</span>
        </nav>

        {/* Main 2-Column Layout: Left Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Introduction */}
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                Class 5 Christmas Exam 2026
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
                Welcome to the Class 5 Christmas Exam section of Exam Focus
                Plus. This page is designed to help Kerala syllabus Class 5
                students and parents find useful examination information and
                study resources in one place. Students can access the Christmas
                Exam Time Table 2026, subject-wise examination portions and
                previous year Christmas exam question papers. The timetable
                provides subject-wise examination dates and sessions to help
                students plan their revision. The portions page offers useful
                information to organise subject-wise preparation. Students can
                also practise previous year question papers from different
                subjects, including available English Medium and Malayalam Medium
                papers. Regular revision, textbook reading and question paper
                practice can help students improve their understanding, time
                management and confidence. These resources are designed to be
                accessible on mobile phones, tablets and computers.
              </p>
            </section>

            {/* Class 5 Exam Resources */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Class 5 Christmas Exam Resources
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {sections.map((section) => (
                  <div
                    key={section.title}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm transition hover:border-blue-300 hover:bg-white"
                  >
                    <div className="mb-3 text-3xl" aria-hidden="true">
                      {section.icon}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {section.title}
                    </h3>

                    <p className="mt-2.5 flex-grow text-xs leading-6 text-slate-600 sm:text-sm">
                      {section.description}
                    </p>

                    <Link
                      href={section.link}
                      className="mt-5 inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                    >
                      {section.button} →
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Included Resources & Study Tips (2-Column Grid inside Left Column) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-bold text-slate-900">
                  What Resources Are Included
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-6 text-slate-600 sm:text-sm">
                  {includedResourcesList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-blue-100 bg-blue-50/80 p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-bold text-blue-950">
                  Study &amp; Revision Tips
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-6 text-blue-900 sm:text-sm">
                  {studyTipsList.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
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

            {/* YouTube Channel */}
            <section className="rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
              <div className="mb-3 text-4xl" aria-hidden="true">
                ▶️
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                Subscribe to Exam Focus Plus on YouTube
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Visit the Exam Focus Plus YouTube channel for educational videos,
                subject discussions, examination-related content and useful
                learning support. Students can watch available video lessons and
                question paper discussions to revise important topics and
                strengthen their understanding. Subscribe to the channel to stay
                updated when new educational videos are published.
              </p>

              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                <span aria-hidden="true">▶️</span>
                Subscribe on YouTube
              </a>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, subject discussions and exam
                preparation support on our YouTube channel.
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

        {/* Back to Home */}
        <div className="text-center">
          <Link
            href="/"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}