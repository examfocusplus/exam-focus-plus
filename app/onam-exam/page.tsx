import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Onam Exam Time Table 2026 Kerala | Class 5 to 10",
  description:
    "Find the Kerala Onam Exam Time Table 2026 for Classes 5 to 10. Access class-wise examination schedules, study materials and useful resources to plan your exam preparation.",
  keywords: [
    "Onam Exam Time Table 2026 Kerala",
    "onam exam 2026",
    "Class 5 Onam Exam Time Table",
    "Class 6 Onam Exam Time Table",
    "Class 7 Onam Exam Time Table",
    "Class 8 Onam Exam Time Table",
    "Class 9 Onam Exam Time Table",
    "SSLC Onam Exam Time Table 2026",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam",
  },
  openGraph: {
    title: "Onam Exam 2026 | Class 5 to 10",
    description:
      "Check class-wise Kerala Onam Exam Timetables for Classes 5 to 10 and access useful study resources.",
    url: "https://examfocusplus.in/onam-exam",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function OnamExamPage() {
  const classes = [
    { name: "Class 5", link: "/onam-exam/class-5", icon: "📘" },
    { name: "Class 6", link: "/onam-exam/class-6", icon: "📗" },
    { name: "Class 7", link: "/onam-exam/class-7", icon: "📙" },
    { name: "Class 8", link: "/onam-exam/class-8", icon: "📕" },
    { name: "Class 9", link: "/onam-exam/class-9", icon: "📚" },
    { name: "Class 10", link: "/sslc-onam-exam-time-table-2026", icon: "🎓" },
  ];

  const relatedResources = [
    {
      icon: "📅",
      title: "Christmas Exam Time Tables",
      description:
        "Find class-wise Christmas examination timetables and check the schedules for different standards.",
      link: "/christmas-exam",
      button: "View Timetables",
    },
    {
      icon: "✏️",
      title: "Subject-wise Exam Portions",
      description:
        "Explore class-wise portions and subject-wise PDF materials to identify the lessons included in your examinations.",
      link: "/portions",
      button: "View Portions",
    },
    {
      icon: "📝",
      title: "Previous Year Question Papers",
      description:
        "Practise with previous year question papers to understand question patterns and improve your exam preparation.",
      link: "/previous-year-questions",
      button: "View Question Papers",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-8 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-100">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold sm:text-4xl">
            ONAM EXAM 2026 | CLASS 5-10
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
            Looking for the Kerala Onam Exam Time Table 2026? This page
            brings together examination schedules for students from
            Class 5 to Class 10 in one place. Select your class to view
            the corresponding timetable and find the examination
            schedule. Students can use the available study materials,
            subject-wise portions and previous year question papers
            to organise their preparation. Checking the timetable early
            helps you plan revision, divide study time between subjects
            and avoid last-minute preparation. Explore the class-wise
            pages below to find the information and resources you need
            for the 2026 Onam examinations.
          </p>
        </header>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
            Onam Exam Time Table 2026 – Select Your Class
          </h2>

          <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
            Choose your class below to access the Kerala Onam examination
            timetable for 2026. Each class has a separate page with its
            examination schedule and relevant study information. Select
            the correct standard to view the details.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="group rounded-xl border border-blue-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md"
              >
                <span className="mb-2 block text-3xl" aria-hidden="true">
                  {item.icon}
                </span>

                <span className="block text-base font-bold text-blue-800">
                  {item.name}
                </span>

                <span className="mt-1 block text-xs font-medium text-gray-500 group-hover:text-blue-700">
                  View Time Table
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-3 text-xl font-bold text-gray-900">
            Exam Focus Plus – Online Study Resources
          </h2>

          <p className="mb-4 text-sm leading-7 text-gray-600 sm:text-base">
            Exam Focus Plus supports school students through educational
            videos and online learning resources. Our YouTube channel
            shares study-related content to help students revise lessons,
            understand important concepts and practise for examinations.
            Students from Classes 5 to 10 can explore the available
            educational videos and use them alongside their textbooks
            and classroom notes. Visit the channel to find learning
            content and additional support for your studies.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Visit Exam Focus Plus YouTube Channel
          </a>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
            Related Study Resources
          </h2>

          <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
            Apart from the Onam examination timetable, students can
            explore other learning materials available on Exam Focus
            Plus. These resources include upcoming examination
            schedules, subject-wise portions and previous year
            question papers. Use the relevant pages to check syllabus
            details, practise questions and plan your studies throughout
            the academic year.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {relatedResources.map((resource) => (
              <div
                key={resource.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 text-3xl" aria-hidden="true">
                  {resource.icon}
                </div>

                <h3 className="mb-2 text-base font-bold text-gray-900">
                  {resource.title}
                </h3>

                <p className="mb-4 text-sm leading-6 text-gray-600">
                  {resource.description}
                </p>

                <Link
                  href={resource.link}
                  className="inline-flex rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  {resource.button}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-green-200 bg-green-50 p-5">
          <h2 className="mb-2 text-lg font-bold text-green-900">
            Plan Your Exam Preparation
          </h2>

          <p className="text-sm leading-7 text-green-800">
            Check your class timetable, review the portions and prepare
            a simple study schedule. Give enough time to every subject
            and practise answering questions regularly. Starting your
            revision early can help you prepare in a more organised way
            for the examinations.
          </p>
        </section>

        <footer className="border-t border-gray-200 py-5 text-center text-sm text-gray-500">
          © 2026 Exam Focus Plus. All Rights Reserved.
        </footer>

      </div>
    </main>
  );
}