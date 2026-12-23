
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSLC Physics Chapters & Study Materials | Exam Focus Plus",
  description:
    "Kerala SSLC Physics chapter-wise study materials, textbook resources, important questions and answers for Class 10 students.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/physics",
  },
};

const chapters = [
  {
    number: "01",
    title: "Sound Waves",
    description:
      "Learn about oscillations, wave motion, characteristics of sound waves, reflection of sound, echo, resonance and ultrasonic waves.",
    href: "/sslc/physics/chapter-1",
  },
];

export default function PhysicsPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-br from-indigo-700 via-blue-700 to-blue-500 px-5 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus / SSLC / Physics
          </p>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            SSLC Physics Study Materials
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-50 sm:text-base">
            Kerala State Syllabus Class 10 Physics chapter-wise study
            materials, textbook resources and important questions and answers
            for SSLC students.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
            <span className="rounded-full bg-white/15 px-4 py-2">
              Class 10
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              Kerala Syllabus
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              Chapter-wise Learning
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Physics Chapters
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Select a chapter to access textbook resources and study materials.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {chapters.map((chapter) => (
            <Link
              key={chapter.number}
              href={chapter.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-extrabold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {chapter.number}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    Chapter {Number(chapter.number)}: {chapter.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {chapter.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-400">
                    Explore Chapter
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900/50 dark:bg-blue-950/30">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Learn Physics Chapter by Chapter
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Explore chapter explanations, textbook resources and important
            questions to strengthen your understanding of SSLC Physics.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/sslc"
            className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            ← Back to SSLC Resources
          </Link>
        </div>
      </section>
    </main>
  );
}
