import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Class 6 Christmas Exam Portions 2026 | Syllabus, Links & Resources | Exam Focus Plus",
  description:
    "Check Class 6 Christmas Exam Portions 2026, subject-wise portions, Class 5 & Class 6 Christmas exam links, Onam exam resources, previous year question papers and YouTube videos at Exam Focus Plus.",
  keywords: [
    "Class 6 Christmas Exam Portions 2026",
    "Class 6 Christmas Exam Time Table 2026",
    "Class 6 Christmas Exam Question Paper 2025",
    "Class 5 Christmas Exam Portions 2026",
    "Class 6 Onam Exam",
    "Class 6 portions Kerala",
    "Class 6 Christmas Exam",
    "Class 6 question papers",
    "Kerala syllabus Class 6",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-6-portions-26",
  },
  openGraph: {
    title: "Class 6 Christmas Exam Portions 2026 | Exam Focus Plus",
    description:
      "Class 6 Christmas exam portions, Class 5 & 6 Christmas links, Onam exam resources, question papers and YouTube classes for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-6-portions-26",
    type: "website",
  },
};

interface UsefulLinkItem {
  title: string;
  subtitle: string;
  href: string;
  tag: string;
  external?: boolean;
}

interface SubjectCardItem {
  id: string;
  subject: string;
  badge: string;
  summary: string;
  chapters: string[];
  examFocus: string;
  tip: string;
}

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

const subjectPortions: SubjectCardItem[] = [
  {
    id: "malayalam-1",
    subject: "Malayalam I",
    badge: "Christmas Portion",
    summary:
      "Chapters, stories, and poems covered up to the Christmas examination along with textbook activities.",
    chapters: [
      "Christmas term prose lessons (character traits, events, and theme)",
      "Christmas term poems (meaning, imagery, and Aswadana Kurippu)",
      "Vocabulary, word forms, letter writing, and short paragraph notes",
    ],
    examFocus: "Short answers, appreciation notes, and textual activities.",
    tip: "Read textbook paragraphs and poems carefully and practise writing clear points.",
  },
  {
    id: "malayalam-2",
    subject: "Malayalam II",
    badge: "Christmas Portion",
    summary:
      "Second term language usage, reading comprehension, grammar exercises, and writing tasks.",
    chapters: [
      "Reading passages and contextual comprehension questions",
      "Grammar topics (word structure, tense/usage, and sentence framing)",
      "Diary entry, notice/announcement points, and situational writing",
    ],
    examFocus: "Accurate grammar, spelling, and neat discourse structure.",
    tip: "Revise grammar rules with examples and check spelling before finishing.",
  },
  {
    id: "english",
    subject: "English",
    badge: "Christmas Portion",
    summary:
      "Units, stories, poems, grammar, and written discourses included in the Class 6 Christmas syllabus.",
    chapters: [
      "Christmas syllabus lessons and comprehension questions",
      "Poems, central idea, and line-based questions",
      "Grammar (tenses, prepositions, conjunctions), diary, letter, and dialogue",
    ],
    examFocus: "Discourse writing, vocabulary meaning, and correct grammar.",
    tip: "Practise writing short discourses in simple, grammatically correct sentences.",
  },
  {
    id: "hindi",
    subject: "Hindi",
    badge: "Christmas Portion",
    summary:
      "Lessons, poems, word meanings, and basic grammar covered up to the Christmas exam.",
    chapters: [
      "Christmas exam chapters and story-based questions",
      "Poems and main idea / meaning questions",
      "Vyakaran: opposites (Vilom), word meanings, gender/number, and sentences",
    ],
    examFocus: "Correct matras, neat script, and direct textbook answers.",
    tip: "Revise textbook exercises and practice Hindi spelling daily.",
  },
  {
    id: "mathematics",
    subject: "Mathematics",
    badge: "Christmas Portion",
    summary:
      "Core arithmetic, fractions/decimals, geometry basics, and word problems from the Christmas syllabus.",
    chapters: [
      "Number concepts, fractions, decimals, and operations",
      "Basic geometry, angles, shapes, and measurement units",
      "Word problems, patterns, and data handling activities",
    ],
    examFocus: "Step-by-step working, correct units, and word problems.",
    tip: "Solve textbook sums and previous year problems step by step on paper.",
  },
  {
    id: "basic-science",
    subject: "Basic Science",
    badge: "Christmas Portion",
    summary:
      "Science chapters, classroom experiments, observations, and concepts taught before the Christmas exam.",
    chapters: [
      "Living world, plants, adaptations, and everyday observations",
      "Matter, materials, changes, and lab activity conclusions",
      "Basic physical concepts, diagrams, and reason-based questions",
    ],
    examFocus: "Experiment observations, differences, and 'why/how' answers.",
    tip: "Remember aim, observation, and conclusion for every textbook activity.",
  },
  {
    id: "social-science",
    subject: "Social Science",
    badge: "Christmas Portion",
    summary:
      "History, geography, and civics chapters covered up to the Class 6 Christmas examination.",
    chapters: [
      "History chapters, timelines, and key developments",
      "Geography topics, maps/directions, and environment",
      "Civics concepts, community rules, and everyday examples",
    ],
    examFocus: "Short structured points, map/visual questions, and key terms.",
    tip: "Make short bullet points for each topic for quick last-day revision.",
  },
  {
    id: "it-activities",
    subject: "ICT & School Activities",
    badge: "Term Evaluation",
    summary:
      "Basic computer skills, school assignments, and continuous evaluation activities.",
    chapters: [
      "Basic digital tools, file handling, and safe computer habits",
      "Classroom activities, charts, and practical tasks",
    ],
    examFocus: "Practical steps, neat presentation, and timely completion.",
    tip: "Complete pending school activity work early so exam days stay focused.",
  },
];

const videos = [
  { subject: "Malayalam 1", href: "https://youtu.be/8-JnPX6NB6c" },
  { subject: "Malayalam 2", href: "https://youtu.be/uhztqJ6MWTU" },
  { subject: "Hindi", href: "https://youtu.be/leYkAEU1a8k" },
  { subject: "Maths", href: "https://youtu.be/Y32VrYBLcdo" },
  { subject: "Science", href: "https://youtu.be/wKj81c0puww" },
];

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : "";
}

const classes = [
  {
    name: "Class 5",
    href: "/class-5",
    description: "Timetable, portions and question papers.",
  },
  {
    name: "Class 6",
    href: "/class-6",
    description: "Class 6 examination resources.",
  },
  {
    name: "Class 7",
    href: "/class-7",
    description: "Study materials and exam resources.",
  },
  {
    name: "Class 8",
    href: "/class-8",
    description: "Timetable, portions and question papers.",
  },
  {
    name: "Class 9",
    href: "/class-9",
    description: "Examination preparation materials.",
  },
  {
    name: "Class 10 (SSLC)",
    href: "/sslc",
    description: "SSLC study resources and exam updates.",
  },
  {
    name: "Plus One",
    href: "/plus-one",
    description: "Higher Secondary First Year resources.",
  },
  {
    name: "Plus Two",
    href: "/plus-two",
    description: "Higher Secondary Second Year resources.",
  },
];

export default function Class6PortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            Class 6 Christmas Exam Portions 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            Check Class 6 Christmas Exam Portions 2026, subject-wise topics,
            Class 5 and Class 6 Christmas exam links, Onam exam resources,
            previous year question papers, and YouTube answer key discussions
            on Exam Focus Plus.
          </p>
        </section>

        {/* 2-Column Subject-Wise Portions Grid */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Subject-Wise Portions 2026
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Subject-wise chapters, exam focus areas, and quick revision tips
            for Kerala syllabus Class 6 students. Confirm exact chapter numbers
            with your school portion list.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {subjectPortions.map((item) => (
              <div
                key={item.id}
                id={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {item.subject}
                    </h3>
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
                    {item.summary}
                  </p>

                  <ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-700">
                    {item.chapters.map((ch) => (
                      <li key={ch}>{ch}</li>
                    ))}
                  </ul>

                  <p className="mt-3 text-xs leading-5 text-blue-700">
                    <strong>Focus:</strong> {item.examFocus}
                  </p>
                </div>

                <p className="mt-3 rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-5 text-slate-600">
                  <strong className="text-slate-800">Tip:</strong> {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Useful Links: Class 5 & Class 6 Christmas Links (3 each) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Class 5 &amp; Class 6 Christmas Exam Links
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Quick links for Class 5 and Class 6 Christmas exam portions, time
            table, and previous year question papers.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Class 5 Christmas 3 Links */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-blue-800">
                Class 5 Christmas Exam Resources
              </h3>
              {class5ChristmasLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                    {link.tag}
                  </span>
                  <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                    {link.title}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {link.subtitle}
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                    Open Link →
                  </span>
                </Link>
              ))}
            </div>

            {/* Class 6 Christmas 3 Links */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-blue-800">
                Class 6 Christmas Exam Resources
              </h3>
              {class6ChristmasLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                    {link.tag}
                  </span>
                  <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                    {link.title}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {link.subtitle}
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                    Open Link →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Onam Exam & YouTube Links (2-Column Grid) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Onam Exam &amp; YouTube Resources
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Access Class 6 Onam exam portions, Onam question papers, and Exam
            Focus Plus YouTube classes.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {onamAndYoutubeLinks.map((item) =>
              item.external ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-red-100 bg-red-50/40 p-4 transition hover:border-red-300 hover:bg-red-50"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-red-600">
                    {item.tag}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {item.subtitle}
                  </p>
                  <span className="mt-2 inline-block text-xs font-semibold text-red-600">
                    Visit Channel ↗️
                  </span>
                </a>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                    {item.tag}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {item.subtitle}
                  </p>
                  <span className="mt-2 inline-block text-xs font-semibold text-blue-700">
                    Explore →
                  </span>
                </Link>
              )
            )}
          </div>
        </section>

        {/* YouTube Answer Key Videos */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-2 text-2xl">🎥</div>

          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Answer Key Discussion 2025
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Watch subject-wise answer key discussions for the Class 6 Christmas
            Examination 2025.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {videos.map((video) => {
              const videoId = getYouTubeId(video.href);

              return (
                <a
                  key={video.subject}
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Watch Class 6 " + video.subject + " video"}
                  className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:border-blue-400 hover:shadow-md"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={
                        "https://img.youtube.com/vi/" +
                        videoId +
                        "/hqdefault.jpg"
                      }
                      alt={
                        "Class 6 " +
                        video.subject +
                        " Christmas exam answer key discussion"
                      }
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm text-white shadow-md">
                        ▶️
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 p-2 sm:p-3">
                    <h3 className="text-xs font-bold text-slate-800 sm:text-sm">
                      {video.subject}
                    </h3>

                    <span className="text-xs font-semibold text-red-600">
                      Watch ↗️
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Subscribe Box */}
        <section className="rounded-2xl border border-red-100 bg-white p-5 text-center shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-800">
            Subscribe to Exam Focus Plus
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Get educational videos, answer key discussions and examination
            updates through our YouTube channel.
          </p>

          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Subscribe on YouTube
          </a>
        </section>

        {/* Other Classes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Explore Resources for Other Classes
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Browse examination resources for other classes.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50 sm:p-4"
              >
                <h3 className="font-bold text-blue-700">{item.name}</h3>

                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {item.description}
                </p>

                <span className="mt-2 inline-block text-xs font-semibold text-blue-600">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/class-6"
            className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
          >
            ← Back to Class 6
          </Link>
        </div>
      </div>
    </main>
  );
}