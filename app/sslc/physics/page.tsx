
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSLC Physics Chapters & Study Materials | Exam Focus Plus",
  description:
    "Kerala SSLC Physics chapter-wise study materials, textbook resources, important questions and answers in English and Malayalam Medium for Class 10 students.",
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
    englishHref: "/sslc/physics/chapter-1",
    malayalamHref: "/sslc/physics/chapter-1-mm",
  },
  {
    number: "02",
    title: "Lenses",
    description:
      "Explore refraction through lenses, image formation, lens formula, magnification, power of lenses and numerical problems.",
    englishHref: "/sslc/physics/chapter-2",
    malayalamHref: "/sslc/physics/chapter-2-mm",
  },
  {
    number: "03",
    title: "The World of 3 Colours and Vision",
    description:
      "Study dispersion, spectrum, colours of light, scattering, human eye, vision defects and correction of vision.",
    englishHref: "/sslc/physics/chapter-3",
    malayalamHref: "/sslc/physics/chapter-3-mm",
  },
  {
    number: "04",
    title: "Magnetic Effect of Electric Current",
    description:
      "Understand magnetic fields, Oersted experiment, electromagnets, electric motors, Fleming's left hand rule and loudspeakers.",
    englishHref: "/sslc/physics/chapter-4",
    malayalamHref: "/sslc/physics/chapter-4-mm",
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
            for SSLC students in English and Malayalam Medium.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
            <span className="rounded-full bg-white/15 px-4 py-2">
              Class 10
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              Kerala Syllabus
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              4 Chapters
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              English & Malayalam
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
            Select your preferred medium to access chapter-wise textbook
            resources and study materials.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {chapters.map((chapter) => (
            <div
              key={chapter.number}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-extrabold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {chapter.number}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Chapter {Number(chapter.number)}: {chapter.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {chapter.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <Link
                      href={chapter.englishHref}
                      className="rounded-xl bg-blue-700 px-3 py-3 text-center text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
                    >
                      English Medium →
                    </Link>

                    <Link
                      href={chapter.malayalamHref}
                      className="rounded-xl bg-indigo-100 px-3 py-3 text-center text-xs font-bold text-indigo-800 transition hover:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900 sm:text-sm"
                    >
                      Malayalam Medium →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-900/50 dark:bg-blue-950/30">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Learn Physics Chapter by Chapter
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Explore chapter explanations, textbook resources, important
            questions and answers, and revision materials in your preferred
            medium to strengthen your understanding of SSLC Physics.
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
