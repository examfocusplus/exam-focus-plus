import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 6 Christmas Exam Portions 2026 | Exam Focus Plus",
  description:
    "Check Class 6 Christmas Exam Portions 2026, timetable, previous year question papers and subject-wise video classes at Exam Focus Plus.",
  keywords: [
    "Class 6 Christmas Exam Portions 2026",
    "Class 6 Christmas Exam Time Table 2026",
    "Class 6 Christmas Exam Question Paper 2025",
    "Class 6 portions Kerala",
    "Class 6 Christmas Exam",
    "Class 6 exam preparation",
    "Class 6 question papers",
    "Kerala syllabus Class 6",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-6-portions-26",
  },
  openGraph: {
    title: "Class 6 Christmas Exam Portions 2026",
    description:
      "Class 6 Christmas exam portions, preparation resources and video classes for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-6-portions-26",
    type: "website",
  },
};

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
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-6">

        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            Class 6 Christmas Exam Portions 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            Prepare for the Class 6 Christmas Examination 2026 with
            proper revision and regular practice. Review your
            classroom lessons, understand important concepts and
            practise questions from different subjects. Use the
            study resources and video discussions available on
            Exam Focus Plus to support your preparation.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Preparation
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Follow a daily study schedule and revise every subject.
            Read your textbooks, practise questions and use previous
            year papers to prepare for the examination.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-2 text-2xl">📅</div>

          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Time Table 2026
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Check the examination dates and afternoon sessions
            to plan your revision before each subject.
          </p>

          <Link
            href="/class-6-christmas-timetable-26"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Class 6 Time Table
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-2 text-2xl">📝</div>

          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Previous Year Question Papers
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Practise previous year Christmas exam papers to
            understand question patterns and improve your
            answering skills.
          </p>

          <Link
            href="/class-6-previous-year-questions-26"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Class 6 Question Papers
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-2 text-2xl">🎥</div>

          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Answer Key Discussion 2025
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Watch subject-wise answer key discussions for the
            Class 6 Christmas Examination 2025.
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

        <section className="rounded-2xl border border-red-100 bg-white p-5 text-center shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-800">
            Subscribe to Exam Focus Plus
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Get educational videos, answer key discussions and
            examination updates through our YouTube channel.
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
                <h3 className="font-bold text-blue-700">
                  {item.name}
                </h3>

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