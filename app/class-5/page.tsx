import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam 2026 | Time Table, Portions & Question Papers",
  description:
    "Find Class 5 Christmas Exam 2026 resources for Kerala syllabus students. Check the Christmas exam timetable, subject-wise portions, previous year question papers and study resources for other classes at Exam Focus Plus.",
  keywords: [
    "Class 5 Christmas Exam 2026",
    "Class 5 Christmas Exam Time Table 2026",
    "Class 5 Christmas Exam Portions 2026",
    "Class 5 Christmas Exam Question Papers 2025",
    "Class 5 Previous Year Question Papers",
    "Class 5 Kerala Syllabus",
    "Kerala Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5",
  },
  openGraph: {
    title: "Class 5 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 5 Christmas exam timetable, portions, previous year question papers and study resources for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-5",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table",
    description:
      "Check the Class 5 Christmas Exam Time Table 2026 with subject-wise examination dates and sessions. Students can use the timetable to organise their study schedule, plan revision and prepare for each examination. The schedule includes Forenoon (FN) and Afternoon (AN) sessions.",
    icon: "📅",
    button: "View Time Table",
    link: "/class-5-christmas-timetable-26",
  },
  {
    title: "Christmas Exam Portions",
    description:
      "Explore Class 5 Christmas Exam Portions 2026 and find useful information for subject-wise exam preparation. Revise textbook lessons, practise important questions and follow a regular study plan. Proper revision and time management can help students prepare confidently for the examination.",
    icon: "📚",
    button: "View Portions",
    link: "/class-5-portions-26",
  },
  {
    title: "Previous Year Question Papers",
    description:
      "Access Class 5 Christmas Exam Question Papers 2025 for Malayalam 1, Malayalam 2, Hindi, English, Mathematics, Social Science and Science. English Medium and Malayalam Medium question papers are available for selected subjects. Practise previous papers to understand question patterns and improve exam preparation.",
    icon: "📝",
    button: "View Question Papers",
    link: "/class-5-previous-year-questions-26",
  },
];

const classes = [
  {
    name: "Class 5",
    description:
      "Find Christmas exam timetable, portions and previous year question papers for Class 5 students.",
    link: "/class-5",
    icon: "📘",
  },
  {
    name: "Class 6",
    description:
      "Explore Class 6 examination updates, study materials and resources to support your exam preparation.",
    link: "/class-6",
    icon: "📗",
  },
  {
    name: "Class 7",
    description:
      "Access Class 7 study resources and examination materials for regular revision and better preparation.",
    link: "/class-7",
    icon: "📙",
  },
  {
    name: "Class 8",
    description:
      "Find useful Class 8 examination resources, learning materials and revision support in one place.",
    link: "/class-8",
    icon: "📕",
  },
  {
    name: "Class 9",
    description:
      "Explore Class 9 study materials and examination resources to organise your learning and revision.",
    link: "/class-9",
    icon: "📒",
  },
  {
    name: "Class 10 (SSLC)",
    description:
      "Access SSLC examination resources, study materials and revision support for Class 10 students.",
    link: "/sslc",
    icon: "🎓",
  },
  {
    name: "Plus One",
    description:
      "Explore Plus One study materials, examination updates and subject-wise resources for higher secondary students.",
    link: "/plus-one",
    icon: "📖",
  },
  {
    name: "Plus Two",
    description:
      "Find Plus Two examination resources and study materials to support higher secondary exam preparation.",
    link: "/plus-two",
    icon: "📚",
  },
];

export default function Class5Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Introduction */}
        <div className="mb-10 text-center">
          <p className="mb-3 font-semibold text-blue-600">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Class 5 Christmas Exam 2026
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600">
            Welcome to the Class 5 Christmas Exam section of Exam Focus
            Plus. This page is designed to help Kerala syllabus Class 5
            students and parents find useful examination information
            and study resources in one place. Students can access the
            Christmas Exam Time Table 2026, subject-wise examination
            portions and previous year Christmas exam question papers.
            The timetable provides subject-wise examination dates and
            sessions to help students plan their revision. The portions
            page offers useful information to organise subject-wise
            preparation. Students can also practise previous year
            question papers from different subjects, including available
            English Medium and Malayalam Medium papers. Regular revision,
            textbook reading and question paper practice can help
            students improve their understanding, time management and
            confidence. These resources are designed to be accessible
            on mobile phones, tablets and computers. Explore the
            sections below to find the Class 5 Christmas examination
            resources you need.
          </p>
        </div>

        {/* Class 5 Exam Resources */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            Class 5 Christmas Exam Resources
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 text-4xl" aria-hidden="true">
                  {section.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {section.title}
                </h3>

                <p className="mt-3 flex-grow leading-7 text-gray-600">
                  {section.description}
                </p>

                <Link
                  href={section.link}
                  className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {section.button} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Other Classes */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Explore Resources for Other Classes
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
              Exam Focus Plus brings together examination-related
              resources for students from Class 5 to Plus Two. Select
              your class to explore available timetables, portions,
              question papers and other study materials. These pages
              are organised to help students and parents find relevant
              academic resources more easily.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {classes.map((item) => (
              <div
                key={item.name}
                className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 text-3xl" aria-hidden="true">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {item.name}
                </h3>

                <p className="mt-2 flex-grow text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  className="mt-5 inline-flex w-fit items-center justify-center rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  Explore {item.name} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* YouTube Channel */}
        <section className="mt-12 rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mb-3 text-4xl" aria-hidden="true">
            ▶️
          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Subscribe to Exam Focus Plus on YouTube
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-600">
            Visit the Exam Focus Plus YouTube channel for educational
            videos, subject discussions, examination-related content
            and useful learning support. Students can watch available
            video lessons and question paper discussions to revise
            important topics and strengthen their understanding.
            Subscribe to the channel to stay updated when new
            educational videos are published.
          </p>

          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            <span aria-hidden="true">▶️</span>
            Subscribe on YouTube
          </a>
        </section>

      </div>
    </main>
  );
}