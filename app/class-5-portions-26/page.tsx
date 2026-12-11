import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Portions 2026 | Exam Focus Plus",
  description:
    "Explore Class 5 Christmas Exam Portions 2026 Kerala syllabus. Find study guidance, Christmas exam timetable, previous year question papers, Onam links, and video classes for Class 5 students.",
  keywords: [
    "Class 5 Christmas Exam Portions 2026",
    "Class 5 Christmas Exam Time Table 2026",
    "Class 5 Christmas Exam Question Papers",
    "Class 5 Kerala syllabus portions",
    "Class 5 Christmas examination",
    "Class 5 exam preparation",
    "Class 5 previous year question papers",
    "Kerala Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5-portions-26",
  },
  openGraph: {
    title: "Class 5 Christmas Exam Portions 2026",
    description:
      "Class 5 Christmas exam study guidance, timetable, previous year question papers and video classes.",
    url: "https://examfocusplus.in/class-5-portions-26",
    type: "website",
  },
};

interface VideoItem {
  subject: string;
  id: string;
}

interface SubjectGuideCard {
  subject: string;
  badge: string;
  focus: string;
  tip: string;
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

const videos: VideoItem[] = [
  {
    subject: "Malayalam 1",
    id: "KO4iF0Iqz1E",
  },
  {
    subject: "Malayalam 2",
    id: "bKKDNzhtsNE",
  },
  {
    subject: "Hindi",
    id: "RWUsBWEEVws",
  },
  {
    subject: "Mathematics",
    id: "FoZrIJPa3mQ",
  },
  {
    subject: "Science",
    id: "vcdrXajvcsA",
  },
];

const subjectPortionHighlights: SubjectGuideCard[] = [
  {
    subject: "Malayalam 1 & 2",
    badge: "Christmas Portion",
    focus: "Stories, poems, comprehension, grammar usage, and short writing tasks.",
    tip: "Read prose and poems aloud, note word meanings, and practise neat answers.",
  },
  {
    subject: "English",
    badge: "Christmas Portion",
    focus: "Lessons, poems, vocabulary, basic grammar, and simple discourses.",
    tip: "Practise framing short sentences and reading passages carefully.",
  },
  {
    subject: "Hindi",
    badge: "Christmas Portion",
    focus: "Chapters, poems, word meanings, opposites, and basic sentence building.",
    tip: "Check matras and spelling while revising textbook exercises.",
  },
  {
    subject: "Mathematics",
    badge: "Christmas Portion",
    focus: "Number operations, fractions/decimals, shapes/measurement, and word sums.",
    tip: "Solve problems step by step on paper and include proper units.",
  },
  {
    subject: "Environmental / Science",
    badge: "Christmas Portion",
    focus: "Living things, surroundings, simple observations, and everyday examples.",
    tip: "Connect classroom activities with real-life examples around you.",
  },
  {
    subject: "Social Science",
    badge: "Christmas Portion",
    focus: "Local surroundings, community life, maps/directions, and key facts.",
    tip: "Make short bullet points for quick revision before exam days.",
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

export default function Class5PortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Class 5 / Christmas Exam Portions 2026 */}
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
            Christmas Exam Portions 2026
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
                Class 5 Christmas Exam Portions 2026
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
                The Class 5 Christmas Examination is an opportunity for students
                to review the lessons they have learned during the academic year.
                Preparing with a clear understanding of the portions can make
                revision more organised and effective. Students are encouraged
                to read their textbooks, revisit classroom notes and practise
                exercises from each subject. Instead of studying everything at
                the last moment, divide the available time among subjects and
                revise regularly. A planned approach can help students become
                more familiar with their lessons and feel confident before the
                examination.
              </p>
            </section>

            {/* Preparation Guide */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Class 5 Christmas Exam Study Guide
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Begin your preparation by checking the lessons completed in each
                subject. Give priority to understanding the concepts rather than
                memorising answers. Read textbook activities, practise written
                exercises and make short notes of important points. Keep a
                separate revision schedule for subjects that require more
                attention. Regular practice and reviewing previously studied
                lessons can help students improve their learning and prepare
                systematically for the Christmas exam.
              </p>
            </section>

            {/* 2-Column Subject Portion Focus Grid */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Subject-Wise Revision Focus for Class 5
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Confirm exact chapter numbers with your school teacher&apos;s
                portion circular and revise each subject steadily.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {subjectPortionHighlights.map((item) => (
                  <div
                    key={item.subject}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {item.subject}
                        </h3>
                        <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-slate-600">
                        {item.focus}
                      </p>
                    </div>

                    <p className="mt-3 rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-5 text-slate-600">
                      <strong className="text-slate-800">Tip:</strong>{" "}
                      {item.tip}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Timetable & Question Papers (2-Column Grid inside Left Column) */}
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
                    Knowing the examination schedule in advance helps students
                    organise their revision and manage study time effectively.
                    Check the Class 5 Christmas Exam Time Table 2026 to plan
                    your preparation subject by subject.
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
                      📝
                    </span>
                    <h2 className="text-lg font-bold text-slate-800">
                      Class 5 Previous Year Question Papers
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    Practising previous year question papers is a useful way to
                    understand how examination questions are presented, test your
                    knowledge, and improve writing speed and time management.
                  </p>
                </div>

                <Link
                  href="/class-5-previous-year-questions-26"
                  className="mt-4 inline-flex w-fit items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 sm:text-sm"
                >
                  View Class 5 Question Papers →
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

            {/* Video Classes */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden="true">
                  🎥
                </span>
                <h2 className="text-xl font-bold text-slate-800">
                  Class 5 Christmas Exam Video Classes
                </h2>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Watch subject-wise video classes to support your Christmas
                examination preparation. These video discussions can help
                students revisit important questions, understand answers and
                revise topics covered in their lessons. Use them along with your
                textbooks and classroom notes for a more complete revision
                experience.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {videos.map((video) => (
                  <a
                    key={video.id}
                    href={"https://youtu.be/" + video.id}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative">
                      <img
                        src={
                          "https://img.youtube.com/vi/" +
                          video.id +
                          "/hqdefault.jpg"
                        }
                        alt={"Class 5 " + video.subject + " video class"}
                        className="aspect-video w-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-4xl text-white transition group-hover:bg-black/35">
                        ▶️
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="text-base font-semibold text-slate-800">
                        Class 5 {video.subject}
                      </h3>
                      <p className="mt-1 text-sm text-blue-600">
                        Watch Video Class →
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 sm:w-auto"
              >
                ▶️ Visit Exam Focus Plus YouTube Channel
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