import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "CHRISTMAS EXAM 2026 | CLASS 5-12 | Timetable, Portions & Study Materials | Exam Focus Plus",
  description:
    "Get Kerala Christmas Exam 2026 updates for Classes 5 to 12. Explore class-wise exam resources, Christmas exam timetable, syllabus portions, previous year question papers, Onam links, and video classes for Kerala syllabus students.",
  keywords: [
    "Kerala Christmas Exam 2026",
    "Christmas Exam Time Table 2026 Kerala",
    "christmas exam question paper 2026",
    "christmas exam question paper 2025",
    "Kerala Christmas Exam Portions 2026",
    "Christmas Exam Study Materials Kerala",
    "Class 5 Christmas Exam 2026",
    "Class 6 Christmas Exam 2026",
    "Class 7 Christmas Exam 2026",
    "Class 8 Christmas Exam 2026",
    "Class 9 Christmas Exam 2026",
    "SSLC Christmas Exam 2026",
    "Plus One Christmas Exam 2026",
    "Plus Two Christmas Exam 2026",
    "Kerala Previous Year Question Papers",
    "Christmas Exam Video Classes",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/christmas-exam-2026",
  },
};

interface ClassItem {
  name: string;
  icon: string;
  href: string;
  description: string;
}

interface ResourceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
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

const classes: ClassItem[] = [
  {
    name: "Class 5",
    icon: "📘",
    href: "/class-5",
    description: "Study resources and exam updates for Class 5 students.",
  },
  {
    name: "Class 6",
    icon: "📗",
    href: "/class-6",
    description: "Class 6 Christmas exam information and learning resources.",
  },
  {
    name: "Class 7",
    icon: "📙",
    href: "/class-7",
    description: "Prepare for the Class 7 Christmas examination.",
  },
  {
    name: "Class 8",
    icon: "📚",
    href: "/class-8",
    description: "Find useful study materials and exam updates for Class 8.",
  },
  {
    name: "Class 9",
    icon: "✏️",
    href: "/class-9",
    description: "Explore Class 9 exam resources and preparation materials.",
  },
  {
    name: "SSLC - Class 10",
    icon: "🎓",
    href: "/sslc",
    description: "Access SSLC Christmas exam resources and study support.",
  },
  {
    name: "Plus One - Class 11",
    icon: "📝",
    href: "/plus-one",
    description: "Find Plus One exam resources and subject-wise materials.",
  },
  {
    name: "Plus Two - Class 12",
    icon: "📖",
    href: "/plus-two",
    description: "Explore Plus Two study resources and exam updates.",
  },
];

const resources: ResourceItem[] = [
  {
    icon: "📅",
    title: "Christmas Exam Timetable",
    description:
      "Check available examination schedules and plan your preparation according to the exam dates.",
    href: "/sslc-christmas-timetable-26",
  },
  {
    icon: "📋",
    title: "Syllabus & Portions",
    description:
      "Review the available subject-wise portions and identify the chapters to study for the examination.",
    href: "/plus-two-portions-26",
  },
  {
    icon: "📝",
    title: "Previous Year Question Papers",
    description:
      "Practise with previous examination question papers to understand question patterns and improve preparation.",
    href: "/sslc-previous-year-questions-26",
  },
  {
    icon: "🎥",
    title: "Video Classes",
    description:
      "Learn through educational video lessons and subject discussions available on our YouTube channel.",
    href: "/video-classes",
  },
];

const examPreparationTips: string[] = [
  "Select your class page first to check the latest timetable, syllabus portions, and previous year question papers.",
  "Create a realistic daily revision plan covering every subject instead of leaving difficult lessons for the final days.",
  "Solve previous year question papers under timed conditions to improve writing speed, accuracy, and time management.",
  "Use YouTube answer key and lesson discussions to clarify doubts and reinforce textbook concepts.",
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
    title: "Class 5 Onam Exam 2026",
    subtitle: "Class 5 Onam exam study resources.",
    href: "/onam-exam/class-5",
    tag: "Onam Exam",
  },
  {
    title: "Class 6 Onam Exam 2026",
    subtitle: "Class 6 Onam exam study resources.",
    href: "/onam-exam/class-6",
    tag: "Onam Exam",
  },
  {
    title: "Class 7 Onam Exam 2026",
    subtitle: "Class 7 Onam exam study resources.",
    href: "/onam-exam/class-7",
    tag: "Onam Exam",
  },
  {
    title: "Class 8 Onam Exam 2026",
    subtitle: "Class 8 Onam exam study resources.",
    href: "/onam-exam/class-8",
    tag: "Onam Exam",
  },
  {
    title: "Class 9 Onam Exam 2026",
    subtitle: "Class 9 Onam exam study resources.",
    href: "/onam-exam/class-9",
    tag: "Onam Exam",
  },
  {
    title: "SSLC Onam Exam 2026",
    subtitle: "Class 10 (SSLC) Onam exam study resources.",
    href: "/onam-exam/class-10",
    tag: "Onam Exam",
  },
  {
    title: "Exam Focus Plus YouTube Channel",
    subtitle: "Watch answer key discussions, lessons and exam updates on YouTube.",
    href: "https://youtube.com/@examfocusplus-hg7hb",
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

export default function ChristmasExamPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 text-gray-800 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Christmas Exam 2026 */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-gray-600 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 sm:text-sm"
        >
          <Link
            href="/"
            className="text-green-700 hover:underline dark:text-green-400"
          >
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            Christmas Exam 2026
          </span>
        </nav>

        {/* Main 2-Column Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Introduction */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-green-700 dark:text-green-400 sm:text-sm">
                Exam Focus Plus
              </p>

              <h1 className="mb-4 text-2xl font-extrabold leading-tight text-gray-900 dark:text-white sm:text-4xl">
                Kerala Christmas Exam 2026
              </h1>

              <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                Welcome to the Kerala Christmas Exam 2026 study resource page.
                Students studying in Classes 5 to 12 can explore examination
                updates, class-wise study materials, syllabus portions,
                timetables and previous year question papers. This page brings
                together useful learning resources to help students organise
                their Christmas examination preparation. Select your class to find
                the available information and study materials. Check this page
                regularly for updates and use the provided resources to revise
                important topics, practise questions and prepare confidently for
                your examinations.
              </p>
            </section>

            {/* Class-wise Updates Box */}
            <section className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/30">
              <h2 className="mb-2.5 text-xl font-bold text-gray-900 dark:text-white">
                Christmas Exam 2026 – Class-wise Updates
              </h2>
              <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
                The Christmas examination is an important opportunity for
                students to review the lessons covered during the academic year.
                Preparing early with the correct syllabus portions, examination
                timetable and previous year question papers can make revision
                more organised. Exam Focus Plus provides separate class-wise
                pages for Kerala syllabus students. Visit your class page to
                explore the resources currently available. Timetable and study
                material information will be updated as it becomes available.
              </p>
            </section>

            {/* Select Your Class */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Select Your Class
                </h2>
                <p className="mt-1.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                  Choose your class to access Christmas examination updates and
                  related study resources.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {classes.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3.5 rounded-xl border border-gray-200 bg-gray-50/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-green-500 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/60"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl dark:bg-green-950">
                      {item.icon}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-gray-900 dark:text-white sm:text-base">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-gray-600 dark:text-gray-400">
                        {item.description}
                      </span>
                    </span>

                    <span className="text-base font-semibold text-green-700 transition group-hover:translate-x-1 dark:text-green-400">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Christmas Exam Study Resources */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
                Christmas Exam Study Resources
              </h2>
              <p className="mb-5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Make use of these learning resources to support your examination
                preparation. Availability may vary by class.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {resources.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-xl border border-gray-200 bg-gray-50/70 p-4 shadow-sm transition hover:border-green-500 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/60"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl shadow-xs dark:bg-gray-900">
                      {item.icon}
                    </div>
                    <h3 className="mb-1.5 text-base font-bold text-gray-900 group-hover:text-green-700 dark:text-white dark:group-hover:text-green-400">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                      {item.description}
                    </p>
                    <span className="mt-3 inline-block text-xs font-semibold text-green-700 dark:text-green-400 sm:text-sm">
                      Explore Resource →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Study & Exam Preparation Tips */}
            <section className="rounded-2xl border border-blue-100 bg-blue-50/80 p-5 shadow-sm dark:border-blue-900/50 dark:bg-blue-950/25 sm:p-6">
              <h2 className="text-lg font-bold text-blue-950 dark:text-blue-200 sm:text-xl">
                Study &amp; Exam Preparation Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-6 text-blue-900 dark:text-blue-100/90 sm:text-sm">
                {examPreparationTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Class 5 &amp; Class 6 Christmas Exam Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
                Quick links for Class 5 and Class 6 Christmas exam portions,
                time table, and previous year question papers.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                    Class 5 Christmas Links
                  </h3>
                  {class5ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-gray-200 bg-gray-50 p-3 transition hover:border-blue-400 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800"
                    >
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                    Class 6 Christmas Links
                  </h3>
                  {class6ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-gray-200 bg-gray-50 p-3 transition hover:border-blue-400 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800"
                    >
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Onam Exam & YouTube Links */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Onam Exam &amp; YouTube Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-gray-600 dark:text-gray-400 sm:text-sm">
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
                      className="block rounded-xl border border-red-200 bg-red-50/50 p-3.5 transition hover:border-red-400 hover:bg-red-50 dark:border-red-900/60 dark:bg-red-950/20"
                    >
                      <span className="text-[11px] font-semibold text-red-600 dark:text-red-400">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                        {item.subtitle}
                      </p>
                      <span className="mt-1.5 inline-block text-xs font-semibold text-red-600 dark:text-red-400">
                        Open YouTube ↗️
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block rounded-xl border border-gray-200 bg-gray-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800"
                    >
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                        {item.subtitle}
                      </p>
                      <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700 dark:text-blue-400">
                        Open Page →
                      </span>
                    </Link>
                  )
                )}
              </div>
            </section>

            {/* Video Classes Banner */}
            <section className="rounded-2xl bg-gray-900 p-7 text-center text-white shadow-sm dark:bg-black">
              <div className="mb-3 text-4xl">🎥</div>
              <h2 className="mb-3 text-2xl font-bold">
                Christmas Exam Video Classes
              </h2>
              <p className="mx-auto mb-5 max-w-2xl text-sm leading-7 text-gray-300">
                Watch educational video classes, subject explanations and exam
                preparation discussions through the Exam Focus Plus YouTube
                channel. These video lessons can help students revise topics,
                understand important concepts and prepare for their
                examinations. Visit our Video Classes page to explore available
                lessons.
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/video-classes"
                  className="rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                  Explore Video Classes
                </Link>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-gray-900"
                >
                  Visit YouTube Channel ↗️
                </a>
              </div>
            </section>

            {/* Bottom Preparation Note */}
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-2.5 text-xl font-bold text-gray-900 dark:text-white">
                Prepare for Kerala Christmas Examination 2026
              </h2>
              <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                A good preparation plan starts with understanding the syllabus and
                dividing the available study time effectively. Students can refer
                to the examination timetable, revise the prescribed portions,
                practise previous year question papers and use video lessons for
                additional learning support. Parents and teachers can also use
                these resources to guide students during revision. Keep visiting
                Exam Focus Plus for class-wise Christmas examination updates,
                study materials and educational resources for Kerala syllabus
                students.
              </p>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-600 dark:text-gray-400">
                Watch educational videos, subject explanations and exam
                preparation support on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb"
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
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <h2 className="text-sm font-bold text-gray-900 dark:text-white">
                  {cls.className} Resources
                </h2>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
                  <Link
                    href={cls.portionsHref}
                    className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800 dark:text-blue-400"
                  >
                    1. {cls.className} Portions →
                  </Link>
                  <Link
                    href={cls.timetableHref}
                    className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800 dark:text-blue-400"
                  >
                    2. {cls.className} Time Table →
                  </Link>
                  <Link
                    href={cls.questionsHref}
                    className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800 dark:text-blue-400"
                  >
                    3. {cls.className} Question Papers →
                  </Link>
                </div>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}