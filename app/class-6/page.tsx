import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 6 Christmas Exam 2026 | Time Table, Portions & Question Papers",
  description:
    "Get Class 6 Christmas Exam 2026 resources for Kerala syllabus students. View the examination timetable, subject-wise portions, previous year question papers and video learning resources at Exam Focus Plus.",
  keywords: [
    "Class 6 Christmas Exam 2026",
    "Class 6 Christmas Exam Time Table 2026",
    "Class 6 Christmas Exam Portions 2026",
    "Class 6 Christmas Exam Question Papers 2025",
    "Class 6 Previous Year Question Papers",
    "Class 6 Kerala Syllabus",
    "Class 6 English Medium Question Papers",
    "Class 6 Malayalam Medium Question Papers",
    "Kerala Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-6",
  },
  openGraph: {
    title: "Class 6 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 6 Christmas exam timetable, portions, previous year question papers and study resources for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-6",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Class 6 Christmas Exam Time Table 2026 and find the examination schedule for all subjects. The timetable helps students and parents understand the examination dates and organise their preparation in advance. Students can plan their daily study routine, decide which subjects need more revision and avoid last-minute preparation. Refer to the timetable regularly and use the available study days effectively. Access the timetable page to view the examination schedule and download the PDF for future reference.",
    icon: "📅",
    button: "View Time Table",
    link: "/class-6-christmas-timetable-26",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Find the Class 6 Christmas Exam Portions 2026 and organise your subject-wise preparation according to the examination syllabus. Students can use the portions as a guide while revising textbook lessons and important concepts. Follow a regular study plan and give enough time to every subject. The portions page also provides useful preparation resources and subject-wise video discussions to support learning. Check the available portions, revise the lessons carefully and practise questions before the Christmas examination.",
    icon: "📚",
    button: "View Portions",
    link: "/class-6-portions-26",
  },
  {
    title: "Previous Year Question Papers 2025",
    description:
      "Practise Class 6 Christmas Exam Question Papers 2025 to understand examination question patterns and improve your preparation. Subject-wise question papers are provided for Malayalam 1, Malayalam 2, Hindi, English, Mathematics, Social Science and Science. Available English Medium and Malayalam Medium papers are organised for easy access. Students can view the PDF online or download it for offline practice. Try answering the questions within a time limit and revise difficult topics after checking your answers.",
    icon: "📝",
    button: "View Question Papers",
    link: "/class-6-previous-year-questions-26",
  },
];

const classes = [
  {
    name: "Class 5",
    description:
      "Find Class 5 Christmas exam timetable, portions and previous year question papers.",
    link: "/class-5",
    icon: "📘",
  },
  {
    name: "Class 6",
    description:
      "Explore Class 6 examination schedules, subject-wise portions and question papers.",
    link: "/class-6",
    icon: "📗",
  },
  {
    name: "Class 7",
    description:
      "Access Class 7 exam resources and study materials for effective preparation.",
    link: "/class-7",
    icon: "📙",
  },
  {
    name: "Class 8",
    description:
      "Check Class 8 examination resources, revision materials and question papers.",
    link: "/class-8",
    icon: "📕",
  },
  {
    name: "Class 9",
    description:
      "Find Class 9 exam resources to plan your studies and practise for examinations.",
    link: "/class-9",
    icon: "📒",
  },
  {
    name: "SSLC",
    description:
      "Explore SSLC examination timetables, portions and previous year question papers.",
    link: "/sslc",
    icon: "🎓",
  },
  {
    name: "Plus One",
    description:
      "Get Plus One examination resources, subject-wise study materials and question papers.",
    link: "/plus-one",
    icon: "📖",
  },
  {
    name: "Plus Two",
    description:
      "Access Plus Two exam resources and study materials for higher secondary students.",
    link: "/plus-two",
    icon: "📚",
  },
];

export default function Class6Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Main Introduction */}
        <section className="mb-12 text-center">
          <p className="mb-3 font-semibold tracking-wider text-blue-600">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Class 6 Christmas Exam 2026
          </h1>

          <p className="mx-auto mt-5 max-w-4xl text-sm leading-7 text-gray-600 sm:text-base">
            Welcome to the Class 6 Christmas Exam 2026 section of
            Exam Focus Plus, a learning resource platform for Kerala
            syllabus students. This page brings together important
            examination resources to help Class 6 students prepare
            for their Christmas examinations. Students and parents
            can find the Christmas Exam Time Table 2026, subject-wise
            examination portions and previous year question papers
            in one place. These resources are organised separately
            so students can easily find the information they need.
            The timetable helps students plan their revision according
            to the examination schedule, while the portions provide
            guidance for subject-wise preparation. Previous year
            question papers can be used to practise different types
            of questions and understand examination patterns. Students
            can also access available video discussions through our
            YouTube channel. Regular textbook reading, revision and
            question paper practice can help improve understanding,
            confidence and time management. Explore the resources
            below and make your Christmas examination preparation
            more organised and effective.
          </p>
        </section>

        {/* Main Resources */}
        <section className="mb-14">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            Class 6 Christmas Exam Resources
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 text-4xl">
                  {section.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {section.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-gray-600">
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

        {/* YouTube Channel */}
        <section className="mb-14 rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-red-50 text-4xl">
              ▶️
            </div>

            <div className="flex-grow">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Learn More with Exam Focus Plus
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Visit the Exam Focus Plus YouTube channel for subject-wise
                video lessons, examination discussions, answer key
                explanations and useful learning resources. Students
                can watch video discussions to understand questions,
                revise important concepts and clear their doubts.
                Subscribe to our channel to stay connected with new
                educational videos and examination updates for Kerala
                syllabus students.
              </p>

              <Link
                href="https://youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Subscribe on YouTube →
              </Link>
            </div>
          </div>
        </section>

        {/* Other Classes */}
        <section className="mb-12">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Explore Other Classes
          </h2>

          <p className="mb-6 text-sm leading-7 text-gray-600">
            Exam Focus Plus provides examination resources for students
            from Class 5 to Plus Two. Select your class below to explore
            available timetables, subject-wise portions, previous year
            question papers and other study materials.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="mb-3 text-3xl">
                  {item.icon}
                </div>

                <h3 className="font-bold text-gray-900">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <span className="mt-4 inline-block text-sm font-semibold text-blue-700">
                  Explore Class →
                </span>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}