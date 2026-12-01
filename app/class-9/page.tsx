import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 9 Christmas Exam 2026 | Time Table, Portions & Question Papers",
  description:
    "Find Class 9 Christmas Exam 2026 timetable, subject-wise portions and previous year question papers for Kerala students. View and download study materials at Exam Focus Plus.",
  keywords: [
    "Class 9 Christmas Exam 2026",
    "Class 9 Christmas Exam Question Paper 2026",
    "Class 9 Christmas Exam Question Paper 2025",
    "Class 9 Christmas Exam Time Table",
    "Class 9 Christmas Exam Portions",
    "Class 9 Question Papers 2025",
    "Kerala Class 9 Study Materials",
    "9th Standard Christmas Exam",
    "Class 9 Previous Year Question Papers",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-9",
  },
  openGraph: {
    title: "Class 9 Christmas Exam 2026 | Exam Focus Plus",
    description:
      "Find Class 9 Christmas exam timetable, portions and previous year question papers for Kerala students.",
    url: "https://examfocusplus.in/class-9",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const sections = [
  {
    title: "Christmas Exam Time Table 2026",
    description:
      "Check the Class 9 Christmas examination timetable for 2026 with subject-wise exam dates and FN/AN sessions. View the timetable and plan your examination preparation.",
    icon: "📅",
    link: "/class-9-christmas-timetable-26",
    button: "View Time Table",
  },
  {
    title: "Christmas Exam Portions 2026",
    description:
      "Access subject-wise Class 9 Christmas exam portions PDF. Study materials are available for Malayalam, Hindi, English, Mathematics, Biology, Chemistry, Physics, Geography and History.",
    icon: "📚",
    link: "/class-9-portions-26",
    button: "View Portions",
  },
  {
    title: "Christmas Exam Question Papers 2025",
    description:
      "Practise with Class 9 previous Christmas examination question papers. Access subject-wise question papers in English Medium and Malayalam Medium to improve your exam preparation.",
    icon: "📝",
    link: "/class-9-previous-year-questions-26",
    button: "View Question Papers",
  },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class9Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <section className="mb-10 rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-800 px-6 py-9 text-center shadow-lg sm:px-10 sm:py-12">
          <p className="mb-3 text-sm font-bold tracking-widest text-blue-200">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Class 9 Christmas Exam 2026
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-blue-100 sm:text-base">
            Welcome to the Class 9 Christmas Exam section of Exam Focus
            Plus. This page helps Kerala Class 9 students and parents
            access useful examination information and study materials
            in one place. Find the Christmas Exam Time Table 2026,
            subject-wise examination portions and previous year
            Christmas question papers. Students can check examination
            dates, identify the topics to study and practise previous
            question papers for better preparation. The resources are
            organised for easy access on mobile phones, tablets and
            computers. Visit the individual sections to view or
            download the available study materials.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            Class 9 Christmas Exam Resources
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col rounded-2xl border border-blue-200 bg-blue-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 text-4xl">
                  {section.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-950">
                  {section.title}
                </h3>

                <p className="mt-3 flex-grow leading-7 text-gray-700">
                  {section.description}
                </p>

                <Link
                  href={section.link}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-700 bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
                >
                  {section.button}
                  <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-2xl border border-red-200 bg-red-50 p-6 text-center sm:p-8">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-2xl font-bold text-white">
            ▶️
          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Learn with Exam Focus Plus
          </h2>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-700">
            Subscribe to our YouTube channel for exam preparation
            videos, question paper discussions, study tips and useful
            learning resources for Kerala school students.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
          >
            <span>▶️</span>
            Subscribe on YouTube
          </a>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Class 9 Study Resources
          </h2>

          <p className="mb-5 leading-7 text-gray-600">
            Explore the individual Class 9 resource pages to access
            examination schedules, subject-wise portions and previous
            year question papers. You can also visit other class
            sections on Exam Focus Plus to find study materials and
            examination updates for different standards.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {otherClasses.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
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