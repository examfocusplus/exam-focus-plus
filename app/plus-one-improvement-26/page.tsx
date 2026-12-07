import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Plus One Improvement Exam 2026 Question Papers, Answer Keys & Video Discussions",
  description:
    "Download Kerala Plus One Improvement Exam 2026 question papers and answer keys. Watch subject-wise Botany, Zoology, Mathematics, English and Physics answer key discussions on Exam Focus Plus.",
  keywords: [
    "Plus One Improvement Exam 2026",
    "Kerala Plus One Improvement Question Papers",
    "Plus One Improvement Answer Key 2026",
    "Plus One Physics Question Paper",
    "Plus One Mathematics Question Paper",
    "Plus One English Question Paper",
    "Plus One Biology Question Paper",
    "Plus One Botany Answer Key",
    "Plus One Zoology Answer Key",
    "Plus One Improvement Video Discussion",
    "Kerala Higher Secondary Exam",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/plus-one-improvement-26",
  },
  openGraph: {
    title: "Plus One Improvement Exam 2026 | Exam Focus Plus",
    description:
      "Plus One Improvement Exam 2026 question papers, answer keys and subject-wise YouTube video discussions.",
    url: "https://examfocusplus.in/plus-one-improvement-26",
    type: "website",
  },
};

const subjects = [
  {
    name: "Physics",
    icon: "⚛️",
    questionPaper: "/pdf/plus-one-improvement-26/physics-question-paper.pdf",
    answerKey: "/pdf/plus-one-improvement-26/physics-answerkey.pdf",
  },
  {
    name: "Mathematics",
    icon: "📐",
    questionPaper: "/pdf/plus-one-improvement-26/maths-question-paper.pdf",
    answerKey: "/pdf/plus-one-improvement-26/maths-answerkey.pdf",
  },
  {
    name: "English",
    icon: "📖",
    questionPaper: "/pdf/plus-one-improvement-26/english-question-paper.pdf",
    answerKey: "/pdf/plus-one-improvement-26/english-answerkey.pdf",
  },
  {
    name: "Biology",
    icon: "🧬",
    questionPaper: "/pdf/plus-one-improvement-26/biology-question-paper.pdf",
    answerKey: "",
  },
  {
    name: "Chemistry",
    icon: "🧪",
    questionPaper: "/pdf/plus-one-improvement-26/chemistry-question-paper.pdf",
    answerKey: "",
  },
];

const videos = [
  { name: "Botany", icon: "🌿", url: "https://youtu.be/dblPaFNnCqc" },
  { name: "Zoology", icon: "🦋", url: "https://youtu.be/PMmKTgGnTUg" },
  { name: "Mathematics", icon: "📐", url: "https://youtu.be/X1VD0TvbqKk" },
  { name: "English", icon: "📖", url: "https://youtu.be/IUbUJnhAh4Y" },
  { name: "Physics", icon: "⚛️", url: "https://youtu.be/NPKnqVuK9hk" },
];

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : "";
}

export default function PlusOneImprovementPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 dark:bg-gray-950 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-gray-400 sm:text-sm">
          <Link
            href="/"
            className="text-blue-700 hover:underline dark:text-blue-400"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href="/plus-one"
            className="text-blue-700 hover:underline dark:text-blue-400"
          >
            Plus One
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-gray-200">
            Plus One Improvement Exam 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <header className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400 sm:text-sm">
                Exam Focus Plus
              </p>

              <h1 className="text-2xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-4xl">
                Plus One Improvement Exam 2026
              </h1>

              <p className="mt-3 text-sm font-medium text-slate-600 dark:text-gray-300 sm:text-base">
                Question Papers, Answer Keys &amp; Video Discussions
              </p>
            </header>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                About Plus One Improvement Exam 2026
              </h2>

              <p className="text-sm leading-7 text-slate-700 dark:text-gray-300 sm:text-base">
                The Kerala Plus One Improvement Exam 2026 provides Higher
                Secondary students with an opportunity to improve their academic
                performance. Exam Focus Plus brings together useful examination
                resources, including subject-wise question papers, answer keys
                and video discussions. Students can download the available
                question papers, check their answers and review important topics
                through the provided learning materials. Practising previous
                examination questions can help students understand question
                patterns, improve time management and identify areas that need
                more attention. Students can also watch subject-wise question
                paper and answer key discussions on our YouTube channel. Visit
                this page to access the available resources and support your
                improvement examination preparation.
              </p>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <div className="bg-gradient-to-r from-blue-900 to-blue-600 px-5 py-6 text-white sm:px-7">
                <h2 className="text-xl font-bold sm:text-2xl">
                  📚 Subject-wise Question Papers &amp; Answer Keys
                </h2>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Download the available examination question papers and answer
                  keys for revision and practice.
                </p>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-gray-700">
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl dark:bg-blue-950">
                        {subject.icon}
                      </span>
                      <h3 className="font-bold text-slate-800 dark:text-white">
                        {subject.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <a
                        href={subject.questionPaper}
                        download
                        className="rounded-lg bg-blue-700 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
                      >
                        Question Paper ↓
                      </a>

                      {subject.name === "Biology" ? (
                        <>
                          <a
                            href="/pdf/plus-one-improvement-26/zoology-answerkey.pdf"
                            download
                            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-emerald-700 sm:text-sm"
                          >
                            Zoology Key ↓
                          </a>
                          <a
                            href="/pdf/plus-one-improvement-26/botany-answerkey.pdf"
                            download
                            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-emerald-700 sm:text-sm"
                          >
                            Botany Key ↓
                          </a>
                        </>
                      ) : subject.answerKey ? (
                        <a
                          href={subject.answerKey}
                          download
                          className="rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-emerald-700 sm:text-sm"
                        >
                          Answer Key ↓
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-5">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 sm:text-sm">
                  Exam Focus Plus YouTube
                </p>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                  🎥 Question Paper &amp; Answer Key Discussions
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-400 sm:text-base">
                  Watch subject-wise video discussions to understand the
                  questions, review answers and learn how to approach the
                  examination. Select a video below to watch the discussion on
                  YouTube.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <div className="bg-slate-100 px-5 py-4 dark:bg-gray-800">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Subject-wise Video Links
                  </h3>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-gray-700">
                  {videos.map((video) => {
                    const videoId = getYouTubeId(video.url);

                    return (
                      <div
                        key={video.name}
                        className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                      >
                        <div className="w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-gray-800 sm:w-48">
                          {videoId ? (
                            <a
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={"Watch " + video.name + " discussion"}
                            >
                              <img
                                src={
                                  "https://img.youtube.com/vi/" +
                                  videoId +
                                  "/hqdefault.jpg"
                                }
                                alt={
                                  video.name +
                                  " question paper and answer key discussion thumbnail"
                                }
                                className="aspect-video w-full object-cover"
                              />
                            </a>
                          ) : (
                            <div className="flex aspect-video items-center justify-center text-4xl">
                              {video.icon}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 items-center justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">
                              {video.icon} {video.name}
                            </h4>
                            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                              Question Paper &amp; Answer Key Discussion
                            </p>
                          </div>

                          {videoId ? (
                            <a
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 rounded-lg bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 sm:text-sm"
                            >
                              Watch Video ↗️
                            </a>
                          ) : (
                            <span className="shrink-0 text-xs font-semibold text-slate-400">
                              Add Video Link
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
              <h2 className="font-bold text-amber-900 dark:text-amber-300">
                Important Note
              </h2>
              <p className="mt-2 text-sm leading-7 text-amber-900 dark:text-amber-200">
                The question papers and answer keys displayed on this page are
                provided for educational and revision purposes. Students should
                refer to the relevant official examination information when
                preparing for their examinations.
              </p>
            </section>

            <div className="text-center">
              <Link
                href="/"
                className="inline-flex rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Balanced Height with Left Column) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-2xl bg-gray-900 p-6 text-center text-white shadow-sm dark:bg-black">
              <div className="mb-2 text-3xl">▶️</div>
              <h2 className="text-xl font-bold">
                Subscribe to Exam Focus Plus
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Visit our YouTube channel for question paper discussions, answer
                key explanations, educational videos and exam preparation
                resources for Kerala students.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Visit YouTube Channel ↗️
              </a>
            </section>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900 dark:border-gray-700 dark:text-white">
                📌 Improvement Exam Strategy
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-slate-700 dark:text-gray-300 sm:text-sm">
                <li>
                  First solve the improvement question paper on your own before
                  checking the answer key or video discussion.
                </li>
                <li>
                  Compare your steps against the answer key to spot where
                  marks are lost in derivations, numericals, or explanations.
                </li>
                <li>
                  Use the video discussions to understand alternate methods and
                  exam-hall presentation tips.
                </li>
                <li>
                  Check your regular revision schedule on the{" "}
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="font-semibold text-blue-700 underline dark:text-blue-400"
                  >
                    Plus One Time Table
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/plus-one-portions-26"
                    className="font-semibold text-blue-700 underline dark:text-blue-400"
                  >
                    Plus One Portions
                  </Link>
                  .
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900 dark:border-gray-700 dark:text-white">
                ❓ Frequently Asked Questions
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-slate-700 dark:text-gray-300 sm:text-sm">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Are separate Biology answer keys available?
                  </h3>
                  <p className="mt-0.5">
                    Yes, both Zoology Key and Botany Key PDFs are available under
                    Biology along with the question paper.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Where can I watch subject-wise solutions?
                  </h3>
                  <p className="mt-0.5">
                    Click Watch Video next to Botany, Zoology, Mathematics,
                    English, or Physics to open the YouTube discussion.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900 dark:border-gray-700 dark:text-white">
                🎓 Plus One Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-400">
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus One Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-christmas-timetable-2026"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus One Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus One Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus One Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900 dark:border-gray-700 dark:text-white">
                📘 Plus Two Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-400">
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus Two Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-science-christmas-timetable-2026"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus Two Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus Two Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → Plus Two Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <h2 className="border-b border-slate-200 pb-2.5 text-base font-extrabold text-slate-900 dark:border-gray-700 dark:text-white">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700 dark:text-blue-400">
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-portions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → SSLC Christmas Exam Portions 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-slate-50 px-3 py-2 hover:bg-blue-50 hover:underline dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    → SSLC Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/30">
              <h2 className="border-b border-emerald-200 pb-2.5 text-base font-extrabold text-emerald-950 dark:border-emerald-800 dark:text-emerald-200">
                🏆 Improvement Marks &amp; Double Pass Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-4 text-xs leading-6 text-emerald-950 dark:text-emerald-100 sm:text-sm">
                <li>
                  <strong>Best-of-Two Score Rule:</strong> Generally, the higher
                  mark between the regular Plus One exam and the improvement
                  exam is retained, so your score does not drop if you attempt
                  improvement.
                </li>
                <li>
                  <strong>Subject Limit &amp; Combined Total:</strong> Regular
                  candidates typically get to improve up to three subjects, and
                  Plus One marks combine with Plus Two for the final Higher
                  Secondary total.
                </li>
                <li>
                  <strong>Target High-Gain Subjects:</strong> Pick the subjects
                  where you lost easy marks in numericals, formulas, or
                  structured answers and practise past papers thoroughly.
                </li>
                <li>
                  <strong>Verify Official Rules:</strong> Always double-check
                  subject-specific eligibility, re-evaluation/scrutiny dates,
                  and final mark carry-forward rules with your school or
                  official DHSE notifications.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}