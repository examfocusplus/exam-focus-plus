import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Christmas Exam 2026 – Time Table, Portions & Question Papers | Exam Focus Plus",
  description:
    "Kerala SSLC Christmas Exam 2026 is expected to start on 8 December and continue until 17 December 2026. Get timetable updates, SSLC exam portions PDFs and previous year question papers at Exam Focus Plus.",
  keywords: [
    "SSLC Christmas Exam 2026",
    "SSLC Christmas Exam Time Table 2026",
    "Kerala SSLC Time Table 2026",
    "SSLC Exam Dates 2026",
    "Class 10 Christmas Exam 2026",
    "SSLC Christmas Exam Portions 2026",
    "Kerala SSLC Portions PDF",
    "SSLC Previous Year Question Papers",
    "SSLC Question Papers PDF",
    "Kerala Class 10 Study Materials",
    "SSLC Exam Preparation 2026",
    "SSLC Onam Exam",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/sslc",
  },
  openGraph: {
    title:
      "SSLC Christmas Exam 2026 – Time Table, Portions & Question Papers",
    description:
      "Kerala SSLC Christmas Exam 2026 is expected from 8 December to 17 December 2026. Explore SSLC portions, timetable updates and study resources.",
    url: "https://examfocusplus.in/sslc",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const resources = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Kerala SSLC Christmas Exam 2026 subject-wise timetable with examination dates and FN/AN sessions. View the complete schedule and download the timetable PDF to plan your revision.",
    icon: "📅",
    href: "/sslc-christmas-timetable-26",
    button: "View Time Table",
    status: "Time Table Available",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Find SSLC Class 10 subject-wise Christmas exam portions and available PDF study materials. Use the portions to identify the chapters included in the examination and organise your subject-wise preparation.",
    icon: "📚",
    href: "/sslc-portions-26",
    button: "View Portions",
    status: "Study Materials",
  },
  {
    title: "Previous Year Question Papers",
    description:
      "Practise with SSLC previous year Christmas examination question papers. Reviewing earlier papers helps students understand question patterns, practise important topics and improve their exam preparation.",
    icon: "📝",
    href: "/sslc-previous-year-questions-26",
    button: "View Question Papers",
    status: "Question Paper PDFs",
  },
  {
    title: "SSLC Onam Exam Resources",
    description:
      "Explore SSLC Onam examination study resources in one place. Visit the Class 10 Onam Exam section to access the available examination materials and preparation resources.",
    icon: "🌿",
    href: "/onam-exam/class-10",
    button: "View Onam Exam Resources",
    status: "Onam Exam",
  },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function SSLCPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <section className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 px-5 py-12 text-center text-white shadow-lg sm:px-10 sm:py-16">
          <div className="absolute -right-10 -top-12 text-8xl opacity-10 sm:text-9xl">
            🎄
          </div>

          <div className="relative">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-green-200">
              EXAM FOCUS PLUS
            </p>

            <div className="mb-4 text-5xl sm:text-6xl">
              🎄
            </div>

            <h1 className="text-3xl font-extrabold sm:text-5xl">
              SSLC Christmas Exam 2026
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-green-100 sm:text-base">
              Welcome to the SSLC study resources section of Exam Focus
              Plus. This page brings together useful examination
              information and learning materials for Kerala Class 10
              students. Find the Christmas Exam 2026 timetable,
              subject-wise portions and previous year question papers.
              Students can check their examination schedule, identify
              the chapters to revise and practise with available
              question papers. The resources are arranged in separate
              sections for easy access. You can also visit the SSLC
              Onam Exam section to explore its available study
              materials. Use these resources to organise your
              preparation and keep track of examination updates.
            </p>

            <div className="mt-7 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              Class 10 Study Resources
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              SSLC Christmas Exam Resources
            </h2>

            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Access the timetable, subject-wise portions and question
              papers to support your examination preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
                  <span className="text-3xl">{item.icon}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-700">
                  {item.description}
                </p>

                <div className="mt-5">
                  <span className="mb-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-800">
                    {item.status}
                  </span>

                  <Link
                    href={item.href}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                  >
                    {item.button}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-4xl">
              🌿
            </div>

            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-green-700">
                Additional Examination Resources
              </p>

              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                SSLC Onam Exam
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-700">
                Looking for SSLC Onam examination materials? Visit the
                separate Class 10 Onam Exam page to find the available
                study resources and examination-related information.
              </p>

              <Link
                href="/onam-exam/class-10"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Explore SSLC Onam Exam
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-3 text-3xl">📖</div>

          <h2 className="text-xl font-bold text-gray-900">
            Prepare Better for SSLC Examinations
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Start your preparation by checking the examination
            timetable and reviewing the subject-wise portions. Complete
            the chapters one by one and use previous year question
            papers for practice. Regular revision and solving sample
            questions can help you become familiar with different
            question patterns.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-2xl font-bold text-white">
            ▶️
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Learn with Exam Focus Plus
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-600">
            Explore exam preparation videos, question paper
            discussions, study tips and useful learning resources
            through the Exam Focus Plus YouTube channel.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            ▶️ Subscribe on YouTube
          </a>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Other Classes
          </h2>

          <p className="mb-5 text-sm leading-7 text-gray-600">
            Exam Focus Plus also provides examination resources for
            other Kerala school classes. Visit the relevant class page
            to explore available timetables, portions, question papers
            and other study materials for your examination preparation.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {otherClasses.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-green-200 bg-green-100 px-4 py-3 text-center text-sm font-bold text-green-900 shadow-sm transition hover:bg-green-200"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}