import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Latest Updates | Kerala Christmas Exam 2026 & Video Classes | Exam Focus Plus",
  description:
    "Check the latest updates from Exam Focus Plus for Kerala syllabus students from Class 5 to Plus Two, including Christmas Exam 2026 resources, video classes, Onam links, and study materials.",
  keywords: [
    "Exam Focus Plus latest updates",
    "Kerala Christmas exam 2026 updates",
    "Class 5 to Plus Two latest updates",
    "Kerala syllabus exam updates",
    "Exam Focus Plus video classes",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/latest-updates",
  },
  openGraph: {
    title: "Latest Updates | Exam Focus Plus",
    description:
      "Latest academic updates, Christmas Exam 2026 study materials, and video classes for Kerala syllabus students.",
    url: "https://examfocusplus.in/latest-updates",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

interface ClassItem {
  title: string;
  icon: string;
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
    title: "Class 5",
    icon: "📚",
    description:
      "Explore Class 5 Christmas examination study resources for Kerala syllabus students. Use the available learning materials to revise important textbook topics and prepare for the examination. Students can refer to relevant study notes, question papers and subject resources available on Exam Focus Plus. Visit the Class 5 section regularly for useful academic updates and preparation support throughout the Christmas examination period.",
    href: "/class-5",
  },
  {
    title: "Class 6",
    icon: "✏️",
    description:
      "Prepare for the Class 6 Christmas examination with useful learning resources from Exam Focus Plus. Students can explore subject-wise study materials, revise important lessons and use available question papers for practice. Organised study and regular revision can help students understand their portions better. Visit the Class 6 resource section to find educational updates and learning support for the Kerala syllabus Christmas examination.",
    href: "/class-6",
  },
  {
    title: "Class 7",
    icon: "📝",
    description:
      "Find useful Christmas examination preparation resources for Kerala syllabus Class 7 students. Explore the available subject materials and use previous question papers to understand question patterns and practise important topics. Students can plan their revision according to the examination portions and make time for every subject. Visit the Class 7 section on Exam Focus Plus for study resources and academic updates.",
    href: "/class-7",
  },
  {
    title: "Class 8",
    icon: "📖",
    description:
      "Class 8 students can use Exam Focus Plus to access useful resources for Christmas examination preparation. Refer to available subject-wise materials, practise with question papers and revise textbook lessons according to the examination portions. Regular practice and a clear revision schedule can support better preparation. Visit the Class 8 section to explore the learning materials and educational updates provided for Kerala syllabus students.",
    href: "/class-8",
  },
  {
    title: "Class 9",
    icon: "📓",
    description:
      "Get ready for the Class 9 Christmas examination with organised study resources and learning support. Students can refer to available portions, subject materials and previous question papers to plan their revision. Practising questions and reviewing important textbook concepts can improve examination preparation. Explore the Class 9 section on Exam Focus Plus to find relevant educational resources and updates for Kerala syllabus students.",
    href: "/class-9",
  },
  {
    title: "SSLC Class 10",
    icon: "🎓",
    description:
      "Class 10 students can explore the SSLC section for Christmas examination study resources and academic updates. Use the available portions and previous question papers to understand the syllabus and practise important questions. Give attention to every subject and revise textbook lessons regularly before the examination. Exam Focus Plus provides organised learning resources to support SSLC students in their examination preparation.",
    href: "/sslc",
  },
  {
    title: "Plus One",
    icon: "📒",
    description:
      "Explore Plus One Christmas examination resources for Kerala Higher Secondary students. Students can use available subject-wise portions, previous year question papers and learning materials to prepare for the examination. Plan revision according to the subjects and practise questions regularly to improve understanding. Visit the Plus One section on Exam Focus Plus to access academic resources and useful updates for Higher Secondary examination preparation.",
    href: "/plus-one",
  },
  {
    title: "Plus Two",
    icon: "📑",
    description:
      "Plus Two students can find useful Christmas examination preparation resources through Exam Focus Plus. Refer to subject-wise portions, previous year question papers and available study materials to organise your revision. Practise important questions and review the topics included in the examination syllabus. Visit the Plus Two section regularly for learning resources and academic updates that can support your Higher Secondary examination preparation.",
    href: "/plus-two",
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

export default function LatestUpdatesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 text-slate-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
      <style>{`
        @keyframes headingBlink {
          0%, 100% {
            opacity: 1;
            text-shadow: 0 0 0 rgba(37, 99, 235, 0);
          }
          50% {
            opacity: 0.45;
            text-shadow: 0 0 14px rgba(37, 99, 235, 0.35);
          }
        }

        @keyframes blueBlinkBadge {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7);
          }
          50% {
            opacity: 0.35;
            transform: scale(1.06);
            box-shadow: 0 0 18px 4px rgba(37, 99, 235, 0.45);
          }
        }

        @keyframes greenBlinkBadge {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          }
          50% {
            opacity: 0.35;
            transform: scale(1.06);
            box-shadow: 0 0 18px 4px rgba(16, 185, 129, 0.45);
          }
        }

        @keyframes blueCardBlink {
          0%, 100% {
            border-color: rgb(37, 99, 235);
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.25), 0 8px 24px rgba(37, 99, 235, 0.14);
          }
          50% {
            border-color: rgb(147, 197, 253);
            box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.45), 0 12px 32px rgba(37, 99, 235, 0.28);
          }
        }

        @keyframes greenCardBlink {
          0%, 100% {
            border-color: rgb(5, 150, 105);
            box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25), 0 8px 24px rgba(16, 185, 129, 0.14);
          }
          50% {
            border-color: rgb(110, 231, 183);
            box-shadow: 0 0 0 5px rgba(16, 185, 129, 0.45), 0 12px 32px rgba(16, 185, 129, 0.28);
          }
        }

        @keyframes dotBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }

        .blink-heading {
          animation: headingBlink 1.3s ease-in-out infinite;
        }

        .blink-blue-badge {
          animation: blueBlinkBadge 1.1s ease-in-out infinite;
        }

        .blink-green-badge {
          animation: greenBlinkBadge 1.1s ease-in-out infinite;
        }

        .blink-blue-card {
          animation: blueCardBlink 1.5s ease-in-out infinite;
        }

        .blink-green-card {
          animation: greenCardBlink 1.5s ease-in-out infinite;
        }

        .blink-dot {
          animation: dotBlink 0.9s steps(2, start) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .blink-heading,
          .blink-blue-badge,
          .blink-green-badge,
          .blink-blue-card,
          .blink-green-card,
          .blink-dot {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Latest Updates */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 sm:text-sm"
        >
          <Link
            href="/"
            className="text-blue-700 hover:underline dark:text-blue-400"
          >
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-900 dark:text-white">
            Latest Updates
          </span>
        </nav>

        {/* Main 2-Column Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-8 lg:col-span-2">
            {/* Hero Header */}
            <header className="rounded-2xl bg-gradient-to-r from-indigo-950 via-blue-800 to-emerald-800 px-5 py-8 text-center text-white shadow-lg sm:px-8 sm:py-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-100 sm:text-sm">
                Exam Focus Plus
              </p>

              <h1 className="blink-heading text-2xl font-extrabold sm:text-4xl">
                Latest Updates
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                Welcome to the Latest Updates section of Exam Focus Plus, your
                learning resource platform for Kerala syllabus students. Find
                information about upcoming examinations, newly added study
                materials, question papers and educational video classes.
              </p>
            </header>

            {/* Latest Educational Updates with Blinking Headings & Cards */}
            <section>
              <div className="mb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="blink-heading text-xl font-extrabold sm:text-2xl">
                    Latest Educational Updates
                  </h2>
                  <span className="blink-blue-badge inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-extrabold tracking-wide text-white">
                    <span className="blink-dot h-2 w-2 rounded-full bg-white" />
                    EXAM UPDATES
                  </span>
                  <span className="blink-green-badge inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold tracking-wide text-white">
                    <span className="blink-dot h-2 w-2 rounded-full bg-white" />
                    NEW LESSONS
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                  Check the latest examination resources and video learning
                  updates available on Exam Focus Plus.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <article className="blink-blue-card rounded-2xl border-2 border-blue-600 bg-white p-5 shadow-sm dark:bg-gray-900 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-3xl">🎄</span>
                    <span className="blink-blue-badge inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-extrabold text-white">
                      <span className="blink-dot h-2 w-2 rounded-full bg-white" />
                      CHRISTMAS 2026
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    Examination Update
                  </p>

                  <h3 className="blink-heading mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
                    Kerala Christmas Exam 2026
                  </h3>

                  <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-gray-300">
                    Find Christmas examination preparation resources for Kerala
                    syllabus students from Class 5 to Class 12. Explore
                    class-wise study materials, examination portions and previous
                    question papers wherever available.
                  </p>

                  <Link
                    href="/christmas-exam-2026"
                    className="mt-5 inline-flex rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    View Christmas Exam Resources →
                  </Link>
                </article>

                <article className="blink-green-card rounded-2xl border-2 border-emerald-600 bg-white p-5 shadow-sm dark:bg-gray-900 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-3xl">🎬</span>
                    <span className="blink-green-badge inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                      <span className="blink-dot h-2 w-2 rounded-full bg-white" />
                      NEW CLASSES
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Video Learning
                  </p>

                  <h3 className="blink-heading mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
                    New Video Classes
                  </h3>

                  <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-gray-300">
                    Watch educational video classes from Exam Focus Plus to
                    support your regular studies and examination preparation.
                    Video lessons help students review textbook topics, understand
                    key concepts, and revise at their own pace.
                  </p>

                  <Link
                    href="/video-classes"
                    className="mt-5 inline-flex rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800"
                  >
                    Explore Video Classes →
                  </Link>
                </article>
              </div>
            </section>

            {/* Class-wise Study Materials */}
            <section>
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400 sm:text-sm">
                  Class-wise Study Materials
                </p>

                <h2 className="blink-heading mt-1.5 text-xl font-extrabold sm:text-2xl">
                  Christmas Exam 2026 Resources
                </h2>

                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-300">
                  Choose your class below to explore the available study
                  resources. Students can refer to examination portions, practise
                  previous question papers and use subject-wise learning
                  materials for Christmas examination preparation.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {classes.map((item) => (
                  <article
                    key={item.title}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-2xl dark:bg-gray-800">
                      {item.icon}
                    </div>

                    <h3 className="blink-heading mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 flex-grow text-sm leading-7 text-slate-600 dark:text-gray-300">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-4 inline-flex w-fit items-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
                    >
                      View Study Resources →
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="blink-heading text-xl font-bold text-gray-900 dark:text-white">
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
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="blink-heading text-xl font-bold text-gray-900 dark:text-white">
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

            {/* YouTube CTA Banner */}
            <section className="rounded-3xl bg-slate-900 px-6 py-8 text-center text-white dark:bg-gray-800 sm:px-8">
              <div className="text-4xl">▶️</div>

              <h2 className="blink-heading mt-3 text-xl font-extrabold sm:text-2xl">
                Learn with Exam Focus Plus
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-300">
                Explore educational video lessons and study support through our
                YouTube channel. Follow Exam Focus Plus for new video classes,
                subject explanations and examination preparation content for
                Kerala syllabus students.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/video-classes"
                  className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-200"
                >
                  Browse Video Classes
                </Link>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  Visit YouTube Channel ↗️
                </a>
              </div>
            </section>

            <div className="text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="blink-heading text-lg font-bold text-gray-900 dark:text-white">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-600 dark:text-gray-400">
                Watch educational videos, answer key discussions, and exam
                preparation tips on our YouTube channel.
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
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <h2 className="blink-heading text-sm font-bold text-gray-900 dark:text-white">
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