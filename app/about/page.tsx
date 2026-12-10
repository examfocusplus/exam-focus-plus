import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Exam Focus Plus",
  description:
    "Learn about Exam Focus Plus, an educational platform providing Kerala syllabus students from Class 5 to Plus Two with exam timetables, portions, question papers, answer key guidance and study resources.",
  keywords: [
    "About Exam Focus Plus",
    "Exam Focus Plus Kerala",
    "Kerala syllabus study materials",
    "Class 5 to Plus Two exam resources",
    "Kerala Christmas exam portions timetable question papers",
    "Exam Focus Plus YouTube channel",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/about",
  },
  openGraph: {
    title: "About Us | Exam Focus Plus",
    description:
      "Learn about Exam Focus Plus and our educational resources for Kerala school students from Class 5 to Plus Two.",
    url: "https://examfocusplus.in/about",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

interface ClassResourceGroup {
  className: string;
  portionsHref: string;
  timetableHref: string;
  questionsHref: string;
}

const offerings = [
  {
    title: "Exam Timetables & Schedules",
    description:
      "Clear exam date sheets and session details (FN/AN) so students and parents can plan revision ahead of time.",
  },
  {
    title: "Subject-Wise Portions & Syllabus Guides",
    description:
      "Structured chapter coverage and revision focus areas to help students organise textbook study systematically.",
  },
  {
    title: "Previous Year Question Papers",
    description:
      "Past exam papers across mediums where available so students can practise patterns, accuracy, and time management.",
  },
  {
    title: "Video Lessons & Answer Key Discussions",
    description:
      "Subject-wise video explanations and question discussions through the Exam Focus Plus YouTube channel.",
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

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / About Us */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">About Us</span>
        </nav>

        {/* Main 2-Column Layout: Left Main Content + Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Section */}
            <section className="rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-200 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                About Exam Focus Plus
              </h1>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                Welcome to Exam Focus Plus, an educational platform built to
                support Kerala syllabus school students from Class 5 to Plus Two
                with organised exam timetables, syllabus portions, previous year
                question papers, revision guidance, and video learning resources
                in one place.
              </p>
            </section>

            {/* Who We Are */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">Who We Are</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Exam Focus Plus is an academic resource website focused on
                helping students, parents, and teachers find term examination
                materials quickly without searching across scattered sources. We
                organise pages class-wise and subject-wise across Classes 5 to
                12 so learners can move smoothly between timetables, portions,
                and past question papers.
              </p>
            </section>

            {/* What We Offer (2-Column Grid) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">What We Offer</h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Core study and examination resources designed for Kerala school
                students:
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {offerings.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Our Mission & How We Support Students */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Our mission is to make structured exam preparation accessible and
                stress-free for every student. By combining syllabus awareness,
                timed practice with previous papers, and clear concept revision,
                we aim to help students build steady study habits and approach
                examinations with confidence.
              </p>
            </section>

            {/* YouTube Channel */}
            <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Our YouTube Channel
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-slate-700">
                Alongside the website, Exam Focus Plus publishes educational
                videos, lesson walkthroughs, and exam answer key discussions on
                YouTube so students can review questions step by step and clear
                doubts visually.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-red-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-900"
                >
                  <span>▶</span>
                  <span>Visit Our YouTube Channel</span>
                </a>

                <Link
                  href="/christmas-exam-2026"
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  Explore Exam Resources →
                </Link>
              </div>
            </section>

            {/* Commitment & Accuracy Note */}
            <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-blue-950">
                Our Commitment &amp; Verification Note
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-blue-900">
                We strive to keep study materials clean, accurate, and easy to
                navigate across mobile and desktop devices. Because individual
                schools or academic circulars may specify local adjustments in
                dates or chapter counts, students are encouraged to verify final
                schedules and portion lists with their school teachers and
                official notices.
              </p>
            </section>

            {/* Closing Box */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Thank You for Visiting!
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
                Thank you for making Exam Focus Plus part of your learning and
                exam preparation journey.
              </p>
              <Link
                href="/"
                className="mt-4 inline-flex items-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Visit Homepage →
              </Link>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, answer key discussions, and exam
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
      </div>
    </main>
  );
}