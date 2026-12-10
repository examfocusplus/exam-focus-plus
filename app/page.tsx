import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Exam Focus Plus | Kerala School Study Materials & Exam Updates",
  description:
    "Exam Focus Plus is an educational platform for Kerala syllabus students. Find SSLC, Plus One, Plus Two and Class 5 to 9 study materials, examination timetables, syllabus portions, previous year question papers, model question papers, answer keys, notes and educational updates.",
  keywords: [
    "Exam Focus Plus",
    "Kerala syllabus study materials",
    "SSLC study materials Kerala",
    "SSLC Christmas exam timetable 2026",
    "Class 5 Christmas exam timetable 2026",
    "Class 6 Christmas exam timetable 2026",
    "Class 7 Christmas exam timetable 2026",
    "Class 8 Christmas exam timetable 2026",
    "Class 9 Christmas exam timetable 2026",
    "SSLC Christmas exam question paper 2025",
    "SSLC Christmas exam question paper 2026",
    "Plus One Christmas exam question paper 2026",
    "Plus Two Christmas exam question paper 2026",
    "Kerala Christmas exam portions",
    "Previous year question papers Kerala",
    "Kerala model question papers",
    "Kerala exam answer keys",
    "Kerala school exam updates",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/",
  },
  openGraph: {
    title: "Exam Focus Plus | Kerala School Study Materials",
    description:
      "Explore Kerala syllabus study materials, exam timetables, portions, question papers, answer keys and educational updates.",
    url: "https://examfocusplus.in/",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const categories = [
  {
    title: "Plus Two",
    subtitle: "Class 12 Science, Commerce & Humanities Materials",
    href: "/plus-two",
    icon: "🎓",
    color: "from-blue-600 to-blue-400",
  },
  {
    title: "Plus One",
    subtitle: "Class 11 Notes, Portions & Question Papers",
    href: "/plus-one",
    icon: "📘",
    color: "from-purple-600 to-purple-400",
  },
  {
    title: "SSLC",
    subtitle: "Class 10 Notes, Previous Papers & Answer Keys",
    href: "/sslc",
    icon: "📚",
    color: "from-emerald-600 to-green-400",
  },
  {
    title: "Class 9",
    subtitle: "Term Exam Notes & Model Question Papers",
    href: "/class-9",
    icon: "📝",
    color: "from-pink-600 to-rose-400",
  },
  {
    title: "Class 8",
    subtitle: "Chapter Summaries & Question Papers",
    href: "/class-8",
    icon: "📖",
    color: "from-cyan-600 to-sky-400",
  },
  {
    title: "Class 7",
    subtitle: "Study Notes, Worksheets & Exam Papers",
    href: "/class-7",
    icon: "✏️",
    color: "from-indigo-600 to-indigo-400",
  },
  {
    title: "Class 6",
    subtitle: "Term Exam Materials & Answer Keys",
    href: "/class-6",
    icon: "📒",
    color: "from-teal-600 to-teal-400",
  },
  {
    title: "Class 5",
    subtitle: "Basic Concepts, Notes & Question Papers",
    href: "/class-5",
    icon: "📗",
    color: "from-red-600 to-orange-400",
  },
];

const quickResources = [
  {
    title: "Latest Updates",
    subtitle: "Kerala School Exam Timetables, Portions & Notifications",
    href: "/latest-updates",
    icon: "🔔",
    color: "from-orange-500 to-amber-400",
  },
  {
    title: "Christmas Exam 2026",
    subtitle: "Class 5 to 12 Second Term Question Papers & Keys",
    href: "/christmas-exam-2026",
    icon: "📝",
    color: "from-green-600 to-emerald-400",
  },
  {
    title: "Video Classes",
    subtitle: "Subject-wise Question Paper Discussions & Revision",
    href: "/video-classes",
    icon: "▶️",
    color: "from-red-600 to-rose-400",
  },
];

const studyFeatures = [
  {
    title: "Updated Syllabus & Exam Portions",
    description:
      "Access official SCERT and DHSE Kerala syllabus outlines and term-wise exam portions for Onam, Christmas, Model, and Annual Public Examinations so you can focus on the exact chapters required for each test.",
  },
  {
    title: "Previous Year & Model Question Papers",
    description:
      "Practising real question papers from earlier Kerala state board exams helps students understand question patterns, mark distributions, and time management across both English and Malayalam mediums.",
  },
  {
    title: "Step-by-Step Answer Keys",
    description:
      "Review clear, structured answer keys prepared after examinations to evaluate your performance, identify weak areas, and learn how to present answers effectively for maximum marks.",
  },
  {
    title: "Concise Chapter-Wise Revision Notes",
    description:
      "Quick-revision summaries, key formulas, definitions, and important short-answer points organised subject-wise to make last-minute exam preparation stress-free and structured.",
  },
];

const studyTips = [
  {
    step: "01. Check Official Exam Portions First",
    detail:
      "Before starting revision for First Term (Onam), Second Term (Christmas), or Annual Exams, list the prescribed chapters for each subject and prioritize high-weightage units.",
  },
  {
    step: "02. Solve Question Papers Under Timed Conditions",
    detail:
      "Attempt at least three previous year or model question papers per subject within the actual exam duration. Comparing your answers with verified answer keys improves accuracy and writing speed.",
  },
  {
    step: "03. Revise Diagrams, Formulas & Key Terms Daily",
    detail:
      "For Science, Mathematics, and Social Science subjects, maintain a dedicated revision sheet for formulas, labeled diagrams, historical dates, and definitions to review during the final week.",
  },
  {
    step: "04. Combine Reading with Video Discussions",
    detail:
      "When a topic or tricky question feels unclear, watch subject-wise question paper discussion videos to understand step-by-step problem-solving methods and common exam mistakes to avoid.",
  },
];

const faqs = [
  {
    question: "Which classes and syllabi are covered on Exam Focus Plus?",
    answer:
      "Exam Focus Plus provides study resources exclusively tailored for Kerala State Syllabus (SCERT & DHSE) students from Class 5 to Class 12, including SSLC (Class 10), Plus One (Class 11), and Plus Two (Class 12).",
  },
  {
    question: "Are study materials available in both English and Malayalam mediums?",
    answer:
      "Yes. Depending on the subject and examination, we organise question papers, answer keys, and revision notes for both English Medium and Malayalam Medium students.",
  },
  {
    question: "How quickly are exam answer keys and question papers updated?",
    answer:
      "We regularly update timetables, syllabus portions, model papers, and post-exam answer keys during Onam, Christmas, Model, and Public Board examination schedules.",
  },
  {
    question: "Are the study resources on Exam Focus Plus free to access?",
    answer:
      "Yes, all articles, exam timetables, syllabus portions, study notes, and educational updates published on Exam Focus Plus are free for students, parents, and teachers to read and use for exam preparation.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-gray-950 dark:text-gray-100">
      {/* Hero Section */}
      <section className="px-4 pb-7 pt-8 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-800 to-indigo-700 px-5 py-8 text-white shadow-lg sm:px-10 sm:py-12">
          <p className="mb-3 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide">
            KERALA STATE SYLLABUS LEARNING PORTAL
          </p>

          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Your Exams.
            <br />
            Your Preparation.
            <br />
            Your Success.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            Structured study materials, previous year question papers, verified
            answer keys, syllabus portions, and timely exam updates for Kerala
            school students from Class 5 to Plus Two.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/latest-updates"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 transition hover:bg-blue-50"
            >
              Explore Latest Updates <span>→</span>
            </Link>
            <Link
              href="/sslc"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              SSLC Study Materials
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Resources */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Explore Resources
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Quick Access
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
            Jump directly to recent exam notifications, term question papers,
            and video lessons.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {quickResources.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className={`h-2 bg-gradient-to-r ${item.color}`} />

              <div className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl dark:bg-gray-800">
                  {item.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-gray-400">
                    {item.subtitle}
                  </p>
                </div>

                <span className="text-xl text-blue-700 transition group-hover:translate-x-1 dark:text-blue-400">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Class Categories */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Choose Your Class
          </p>

          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Explore Class-Wise Study Materials
          </h2>

          <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
            Select your class below to browse subject-wise notes, model papers,
            syllabus portions, and answer keys.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className={`h-2 bg-gradient-to-r ${category.color}`} />

              <div className="p-4 sm:p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl transition group-hover:scale-105 dark:bg-gray-800 sm:h-14 sm:w-14 sm:text-3xl">
                  {category.icon}
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
                  {category.title}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500 dark:text-gray-400 sm:text-sm">
                  {category.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-gray-800">
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-400 sm:text-sm">
                    Explore
                  </span>
                  <span className="text-lg text-blue-700 transition group-hover:translate-x-1 dark:text-blue-400">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What We Provide Section (Value & Depth for Students & AdSense) */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Comprehensive Academic Support
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            How Exam Focus Plus Helps You Prepare
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
            Everything Kerala school students need to plan, practise, and
            revise effectively throughout the academic year.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {studyFeatures.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Study Guide & Exam Preparation Strategy */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Student Study Guide
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Smart Preparation Tips for Kerala Board & Term Exams
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
            Scoring well in Kerala SSLC, Plus One, Plus Two, and Upper Primary
            or High School term examinations requires consistent practice and
            familiarity with SCERT question patterns. Follow this structured
            four-step approach using our free study materials:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {studyTips.map((tip) => (
              <div
                key={tip.step}
                className="rounded-2xl bg-slate-50 p-5 dark:bg-gray-800/60"
              >
                <h3 className="text-base font-extrabold text-blue-900 dark:text-blue-300">
                  {tip.step}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-300">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
          <h2 className="mb-3 text-xl font-extrabold text-slate-900 dark:text-white">
            About Exam Focus Plus
          </h2>

          <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-gray-300">
            <p>
              Exam Focus Plus is an independent educational platform built to
              support Kerala State Syllabus students in their day-to-day
              learning and examination preparation. Students studying in Class
              5, Class 6, Class 7, Class 8, Class 9, SSLC (Class 10), Plus One
              (Class 11), and Plus Two (Class 12) can access organised academic
              resources through our portal.
            </p>
            <p>
              We publish examination timetables, term-wise syllabus portions,
              previous year question papers, model question papers, answer
              keys, chapter summaries, and verified school exam updates. Every
              resource is categorised by class and exam term so students,
              parents, and teachers can locate relevant materials without
              confusion. Along with written study guides on this website, Exam
              Focus Plus provides video explanations and post-exam paper
              reviews through our official YouTube channel.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Common Questions
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
            >
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* YouTube Section */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-red-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-3xl dark:bg-red-950">
              ▶️
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                Watch & Learn
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Exam Focus Plus on YouTube
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-gray-400">
                Watch educational videos, exam preparation classes, and
                question paper discussions for Kerala syllabus students.
              </p>
            </div>
          </div>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?si=kPU2Qwy-Ind0u4UI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Visit Channel <span>↗️</span>
          </a>
        </div>
      </section>
    </main>
  );
}