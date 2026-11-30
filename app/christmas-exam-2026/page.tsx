import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CHRISTMAS EXAM 2026 | CLASS 5-12 | Timetable, Portions & Study Materials | Exam Focus Plus",
  description:
    "Get Kerala Christmas Exam 2026 updates for Classes 5 to 12. Explore class-wise exam resources, Christmas exam timetable, syllabus portions, previous year question papers and video classes for Kerala syllabus students.",
  keywords: [
    "Kerala Christmas Exam 2026",
    "Christmas Exam Time Table 2026 Kerala",
    "christmas exam question paper 2026",
    "christmas exam question paper 2025",
    "Kerala Christmas Exam Portions 2026",
    "Christmas Exam Study Materials Kerala",
    "Class 5 Christmas Exam 2026",
    "Class 6 Christmas Exam 2026",
    "Class 7 Christmas Exam 2026",
    "Class 8 Christmas Exam 2026",
    "Class 9 Christmas Exam 2026",
    "SSLC Christmas Exam 2026",
    "Plus One Christmas Exam 2026",
    "Plus Two Christmas Exam 2026",
    "Kerala Previous Year Question Papers",
    "Christmas Exam Video Classes",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/christmas-exam-2026",
  },
};

const classes = [
  { name: "Class 5", icon: "📘", href: "/class-5", description: "Study resources and exam updates for Class 5 students." },
  { name: "Class 6", icon: "📗", href: "/class-6", description: "Class 6 Christmas exam information and learning resources." },
  { name: "Class 7", icon: "📙", href: "/class-7", description: "Prepare for the Class 7 Christmas examination." },
  { name: "Class 8", icon: "📚", href: "/class-8", description: "Find useful study materials and exam updates for Class 8." },
  { name: "Class 9", icon: "✏️", href: "/class-9", description: "Explore Class 9 exam resources and preparation materials." },
  { name: "SSLC - Class 10", icon: "🎓", href: "/sslc", description: "Access SSLC Christmas exam resources and study support." },
  { name: "Plus One - Class 11", icon: "📝", href: "/plus-one", description: "Find Plus One exam resources and subject-wise materials." },
  { name: "Plus Two - Class 12", icon: "📖", href: "/plus-two", description: "Explore Plus Two study resources and exam updates." },
];

const resources = [
  {
    icon: "📅",
    title: "Christmas Exam Timetable",
    description: "Check available examination schedules and plan your preparation according to the exam dates.",
    href: "/sslc-christmas-timetable-26",
  },
  {
    icon: "📋",
    title: "Syllabus & Portions",
    description: "Review the available subject-wise portions and identify the chapters to study for the examination.",
    href: "/plus-two-portions-26",
  },
  {
    icon: "📝",
    title: "Previous Year Question Papers",
    description: "Practise with previous examination question papers to understand question patterns and improve preparation.",
    href: "/sslc-previous-year-questions-26",
  },
  {
    icon: "🎥",
    title: "Video Classes",
    description: "Learn through educational video lessons and subject discussions available on our YouTube channel.",
    href: "/video-classes",
  },
];

export default function ChristmasExamPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <section className="mb-10 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
          Exam Focus Plus
        </p>

        <h1 className="mb-5 text-3xl font-extrabold leading-tight text-gray-900 dark:text-white sm:text-4xl">
          Kerala Christmas Exam 2026
        </h1>

        <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-300">
          Welcome to the Kerala Christmas Exam 2026 study resource page.
          Students studying in Classes 5 to 12 can explore examination updates,
          class-wise study materials, syllabus portions, timetables and
          previous year question papers. This page brings together useful
          learning resources to help students organise their Christmas
          examination preparation. Select your class to find the available
          information and study materials. Check this page regularly for
          updates and use the provided resources to revise important topics,
          practise questions and prepare confidently for your examinations.
        </p>
      </section>

      <section className="mb-10 rounded-2xl border border-green-200 bg-green-50 p-6 dark:border-green-900 dark:bg-green-950/30">
        <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
          Christmas Exam 2026 – Class-wise Updates
        </h2>
        <p className="leading-8 text-gray-700 dark:text-gray-300">
          The Christmas examination is an important opportunity for students
          to review the lessons covered during the academic year. Preparing
          early with the correct syllabus portions, examination timetable and
          previous year question papers can make revision more organised.
          Exam Focus Plus provides separate class-wise pages for Kerala
          syllabus students. Visit your class page to explore the resources
          currently available. Timetable and study material information will
          be updated as it becomes available.
        </p>
      </section>

      <section className="mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Select Your Class
          </h2>
          <p className="mt-2 leading-7 text-gray-600 dark:text-gray-400">
            Choose your class to access Christmas examination updates and
            related study resources.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {classes.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-500 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-2xl dark:bg-green-950">
                {item.icon}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-bold text-gray-900 dark:text-white">
                  {item.name}
                </span>
                <span className="mt-1 block text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {item.description}
                </span>
              </span>

              <span className="text-lg font-semibold text-green-700 transition group-hover:translate-x-1 dark:text-green-400">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
          Christmas Exam Study Resources
        </h2>
        <p className="mb-6 leading-7 text-gray-600 dark:text-gray-400">
          Make use of these learning resources to support your examination
          preparation. Availability may vary by class.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {resources.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-green-500 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-2xl dark:bg-gray-800">
                {item.icon}
              </div>
              <h3 className="mb-2 font-bold text-gray-900 group-hover:text-green-700 dark:text-white dark:group-hover:text-green-400">
                {item.title}
              </h3>
              <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-green-700 dark:text-green-400">
                Explore Resource →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10 rounded-2xl bg-gray-900 p-7 text-center text-white dark:bg-black">
        <div className="mb-3 text-4xl">🎥</div>
        <h2 className="mb-3 text-2xl font-bold">
          Christmas Exam Video Classes
        </h2>
        <p className="mx-auto mb-5 max-w-2xl leading-7 text-gray-300">
          Watch educational video classes, subject explanations and exam
          preparation discussions through the Exam Focus Plus YouTube
          channel. These video lessons can help students revise topics,
          understand important concepts and prepare for their examinations.
          Visit our Video Classes page to explore available lessons.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/video-classes"
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Explore Video Classes
          </Link>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-gray-900"
          >
            Visit YouTube Channel ↗️
          </a>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
          Prepare for Kerala Christmas Examination 2026
        </h2>
        <p className="leading-8 text-gray-600 dark:text-gray-300">
          A good preparation plan starts with understanding the syllabus and
          dividing the available study time effectively. Students can refer
          to the examination timetable, revise the prescribed portions,
          practise previous year question papers and use video lessons for
          additional learning support. Parents and teachers can also use
          these resources to guide students during revision. Keep visiting
          Exam Focus Plus for class-wise Christmas examination updates,
          study materials and educational resources for Kerala syllabus
          students.
        </p>
      </section>
    </main>
  );
}