import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Video Classes | Christmas Exam Answer Key Discussions | Exam Focus Plus",
  description:
    "Watch Kerala syllabus Christmas Exam answer key discussion video classes for Class 5, Class 6, Class 8, and Plus Two, along with timetables, portions, question papers, and Onam links at Exam Focus Plus.",
  keywords: [
    "Exam Focus Plus video classes",
    "Kerala Christmas exam answer key discussion",
    "Class 5 Christmas exam video classes",
    "Class 6 Christmas exam video classes",
    "Class 8 Christmas exam video classes",
    "Plus Two Christmas exam video classes",
    "Kerala syllabus video lessons",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/video-classes",
  },
  openGraph: {
    title: "Video Classes | Exam Focus Plus",
    description:
      "Watch subject-wise Christmas Exam answer key discussions and revise syllabus topics for Kerala school students.",
    url: "https://examfocusplus.in/video-classes",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

interface VideoEntry {
  subject: string;
  href: string;
}

interface RelatedLinkEntry {
  title: string;
  href: string;
}

interface VideoGroup {
  title: string;
  description: string;
  afterDescription: string;
  videos: VideoEntry[];
  related: RelatedLinkEntry[];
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

const videoGroups: VideoGroup[] = [
  {
    title: "Class 5 Christmas Exam Answer Key Discussion 2025",
    description:
      "Watch the Class 5 Christmas Exam 2025 answer key discussions for important subjects. These video classes help students review their answers, understand the correct solutions and identify topics that need more practice. Students can use these discussions along with their textbook and study materials to prepare better for upcoming examinations.",
    afterDescription:
      "After watching each discussion, revise the corresponding textbook chapters and practise similar questions. Use the related study materials below for additional preparation.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/KO4iF0Iqz1E" },
      { subject: "Malayalam 2", href: "https://youtu.be/bKKDNzhtsNE" },
      { subject: "Hindi", href: "https://youtu.be/RWUsBWEEVws" },
      { subject: "Maths", href: "https://youtu.be/FoZrIJPa3mQ" },
      { subject: "Science", href: "https://youtu.be/vcdrXajvcsA" },
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-5-christmas-timetable-26" },
      { title: "Class 5 Portions", href: "/class-5-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-5-previous-year-questions-26" },
    ],
  },
  {
    title: "Class 6 Christmas Exam Answer Key Discussion 2025",
    description:
      "Find Class 6 Christmas Exam 2025 answer key discussion videos for Malayalam, Hindi, Maths and Science. These subject-wise video lessons help students check their answers and understand the questions discussed in the examination. Students can revise important concepts, clear doubts and improve their preparation by following the discussions.",
    afterDescription:
      "Use these video discussions as a revision resource. For better preparation, refer to the textbook portions and practise questions from previous examinations.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/8-JnPX6NB6c" },
      { subject: "Malayalam 2", href: "https://youtu.be/uhztqJ6MWTU" },
      { subject: "Hindi", href: "https://youtu.be/leYkAEU1a8k" },
      { subject: "Maths", href: "https://youtu.be/Y32VrYBLcdo" },
      { subject: "Science", href: "https://youtu.be/wKj81c0puww" },
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-6-christmas-timetable-26" },
      { title: "Class 6 Portions", href: "/class-6-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-6-previous-year-questions-26" },
    ],
  },
  {
    title: "Class 8 Christmas Exam Answer Key Discussion 2025",
    description:
      "Prepare for revision with Class 8 Christmas Exam 2025 answer key discussion videos. Subject-wise discussions are provided for Malayalam, Hindi, English, Social Science and Mathematics. Students can use these lessons to review their examination answers, understand the solutions and revise important topics from their syllabus.",
    afterDescription:
      "Watch the relevant subject discussions and make a note of questions that need further revision. You can also explore the related portions and question paper resources below.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/g7UaemkjD40" },
      { subject: "Malayalam 2", href: "https://youtu.be/RVyb3JXnUC8" },
      { subject: "Hindi", href: "https://youtu.be/SIxJ2ywr4SM" },
      { subject: "English", href: "https://youtu.be/kJ-lGLh21Nk" },
      { subject: "Social Science", href: "https://youtu.be/tw3RbKP53XE" },
      { subject: "Maths", href: "https://youtu.be/s27cQLyGX6k" },
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-8-christmas-timetable-26" },
      { title: "Class 8 Portions", href: "/class-8-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-8-previous-year-questions-26" },
    ],
  },
  {
    title: "Plus Two Christmas Exam Answer Key Discussion 2025",
    description:
      "Check the Plus Two Christmas Exam 2025 answer key discussion videos for Physics and Mathematics. These discussions help Higher Secondary students review their answers, understand problem-solving methods and revise important concepts. Students can use the videos as an additional learning resource while preparing for school examinations and other academic assessments.",
    afterDescription:
      "Revise the related chapters after watching the discussions. Refer to the Plus Two study portions and other available learning resources for further practice.",
    videos: [
      { subject: "Physics", href: "https://youtu.be/V75rrg7aWOc" },
      { subject: "Maths", href: "https://youtu.be/lJz5WOuR3bc" },
    ],
    related: [
      {
        title: "Plus Two Christmas Exam Time Table",
        href: "/plus-two-science-christmas-timetable-2026",
      },
      { title: "Plus Two Portions", href: "/plus-two-portions-26" },
      { title: "Plus Two Study Materials", href: "/plus-two" },
    ],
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

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : "";
}

export default function VideoClassesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 text-slate-800 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Video Classes */}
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
            Video Classes
          </span>
        </nav>

        {/* Main 2-Column Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-8 lg:col-span-2">
            {/* Hero Header */}
            <header className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 px-5 py-8 text-center text-white shadow-lg sm:px-8 sm:py-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>
              <h1 className="text-2xl font-extrabold sm:text-4xl">
                VIDEO CLASSES
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                Watch subject-wise Christmas Exam answer key discussions for
                different classes. Use these video lessons to review answers,
                revise important topics and support your exam preparation.
              </p>
            </header>

            {/* Video Groups */}
            <div className="space-y-8">
              {videoGroups.map((group, index) => (
                <section
                  key={group.title}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
                >
                  <div className="mb-5 border-b border-slate-200 pb-4 dark:border-gray-800">
                    <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Video Lessons {index + 1}
                    </p>
                    <h2 className="text-xl font-extrabold leading-snug text-gray-900 dark:text-white sm:text-2xl">
                      {group.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-7 text-gray-600 dark:text-gray-300">
                      {group.description}
                    </p>
                  </div>

                  <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-gray-800 dark:text-white sm:text-lg">
                    <span>▶️</span> Subject-wise Video Discussions
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {group.videos.map((video) => {
                      const videoId = getYouTubeId(video.href);

                      return (
                        <a
                          key={video.href}
                          href={video.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={"Watch " + video.subject + " video"}
                          className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                        >
                          <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-700">
                            {videoId ? (
                              <img
                                src={
                                  "https://img.youtube.com/vi/" +
                                  videoId +
                                  "/hqdefault.jpg"
                                }
                                alt={
                                  video.subject +
                                  " Christmas Exam answer key discussion video thumbnail"
                                }
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-4xl">
                                ▶️
                              </div>
                            )}

                            <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/30">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl text-white shadow-lg transition group-hover:scale-110">
                                ▶️
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3 p-3.5">
                            <div>
                              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                Answer Key Discussion 2025
                              </p>
                              <h4 className="mt-0.5 text-sm font-bold text-gray-900 dark:text-white sm:text-base">
                                {video.subject}
                              </h4>
                            </div>
                            <span className="shrink-0 text-xs font-bold text-red-600 dark:text-red-400 sm:text-sm">
                              Watch ↗️
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {group.afterDescription}
                  </p>

                  <div className="mt-5 rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">
                    <h3 className="mb-3 text-sm font-bold text-blue-900 dark:text-blue-200 sm:text-base">
                      ✏️ Related Study Materials
                    </h3>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {group.related.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="rounded-lg border border-blue-100 bg-white px-3.5 py-2.5 text-xs font-semibold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300 dark:hover:bg-gray-800 sm:text-sm"
                        >
                          📝 {item.title} →
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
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
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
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

            {/* More Learning Resources Banner */}
            <section className="rounded-2xl bg-indigo-50 p-6 text-center dark:bg-indigo-950/40">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                More Learning Resources
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-300">
                Explore Exam Focus Plus for exam timetables, syllabus portions,
                previous year question papers and more study resources.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Visit YouTube Channel ▶️
              </a>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-600 dark:text-gray-400">
                Watch educational videos, answer key discussions, and exam
                preparation tips on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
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

        <footer className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          <p>© 2026 Exam Focus Plus. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}