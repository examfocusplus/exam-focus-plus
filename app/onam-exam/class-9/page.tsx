import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 9 Onam Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check the Kerala Class 9 Onam Exam Time Table 2026. Download the PDF schedule and find useful study materials, subject-wise portions and previous year question papers for exam preparation.",
  keywords: [
    "Class 9 Onam Exam Time Table 2026",
    "class 9 onam exam question paper 2026",
    "class 9 onam exam answer key 2026",
    "Kerala Class 9 Exam Timetable",
    "Class 9 Onam Exam PDF",
    "Class 9 Portions",
    "Class 9 Previous Year Question Papers",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam/class-9",
  },
  openGraph: {
    title: "Class 9 Onam Exam Time Table 2026 Kerala",
    description:
      "Download the Class 9 Onam Exam Time Table 2026 PDF and explore study resources for exam preparation.",
    url: "https://examfocusplus.in/onam-exam/class-9",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function Class9TimeTable() {
  const timetable = [
    {
      date: "13/08/2026",
      day: "Thursday",
      subject: "MALAYALAM 1",
      time: "10:00 AM - 11:45 AM",
    },
    {
      date: "13/08/2026",
      day: "Thursday",
      subject: "PHYSICS",
      time: "1:30 PM - 3:15 PM",
    },
    {
      date: "14/08/2026",
      day: "Friday",
      subject: "HINDI",
      time: "10:00 AM - 11:45 AM",
    },
    {
      date: "14/08/2026",
      day: "Friday",
      subject: "MALAYALAM 2",
      time: "2:00 PM - 3:45 PM",
    },
    {
      date: "17/08/2026",
      day: "Monday",
      subject: "ENGLISH",
      time: "10:00 AM - 12:45 PM",
    },
    {
      date: "17/08/2026",
      day: "Monday",
      subject: "ARTS",
      time: "1:30 PM - 3:30 PM",
    },
    {
      date: "18/08/2026",
      day: "Tuesday",
      subject: "MATHS",
      time: "10:00 AM - 12:45 PM",
    },
    {
      date: "19/08/2026",
      day: "Wednesday",
      subject: "SOCIAL",
      time: "10:00 AM - 12:45 PM",
    },
    {
      date: "20/08/2026",
      day: "Thursday",
      subject: "CHEMISTRY",
      time: "10:00 AM - 11:45 AM",
    },
    {
      date: "20/08/2026",
      day: "Thursday",
      subject: "BIOLOGY",
      time: "1:30 PM - 3:15 PM",
    },
  ];

  const relatedResources = [
    {
      icon: "✏️",
      title: "Class 9 Christmas Exam Time Table 2026",
      description:
        "Check the Class 9 Christmas examination schedule and plan your preparation in advance.",
      link: "/class-9-christmas-timetable-26",
      button: "View Time Table",
    },
    {
      icon: "🖊️",
      title: "Class 9 Christmas Exam Subject-wise Portions",
      description:
        "Visit the Class 9 Christmas exam portions page to access separate subject-wise PDF files and identify the lessons included for the examination.",
      link: "/class-9-portions-26",
      button: "View Portions",
    },
    {
      icon: "📝",
      title: "Class 9 Christmas Exam Previous Year Question Papers",
      description:
        "Practise with previous Christmas examination question papers to understand question patterns, improve writing speed and prepare for the examination.",
      link: "/class-9-previous-year-questions-26",
      button: "View Question Papers",
    },
  ];

  const otherClasses = [
    { name: "Class 5", link: "/onam-exam/class-5" },
    { name: "Class 6", link: "/onam-exam/class-6" },
    { name: "Class 7", link: "/onam-exam/class-7" },
    { name: "Class 8", link: "/onam-exam/class-8" },
    { name: "Class 10", link: "/onam-exam/class-10" },
  ];

  const classEightChristmasLinks = [
    {
      label: "Class 8 Christmas Exam Time Table 2026",
      href: "/class-8-christmas-timetable-26",
    },
    {
      label: "Class 8 Christmas Exam Portions 2026",
      href: "/class-8-portions-26",
    },
    {
      label: "Class 8 Christmas Exam Previous Year Question Papers",
      href: "/class-8-previous-year-questions-26",
    },
  ];

  const classNineChristmasLinks = [
    {
      label: "Class 9 Christmas Exam Time Table 2026",
      href: "/class-9-christmas-timetable-26",
    },
    {
      label: "Class 9 Christmas Exam Portions 2026",
      href: "/class-9-portions-26",
    },
    {
      label: "Class 9 Christmas Exam Previous Year Question Papers",
      href: "/class-9-previous-year-questions-26",
    },
  ];

  const sslcChristmasLinks = [
    {
      label: "SSLC Christmas Exam Time Table 2026",
      href: "/sslc-christmas-timetable-26",
    },
    {
      label: "SSLC Christmas Exam Portions 2026",
      href: "/sslc-portions-26",
    },
    {
      label: "SSLC Christmas Exam Previous Year Question Papers",
      href: "/sslc-previous-year-questions-26",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/onam-exam" className="text-blue-700 hover:underline">
            Onam Exam 2026
          </Link>
          <span>/</span>
          <span className="text-gray-900">Class 9</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <header className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
              <p className="mb-2 text-xs font-semibold tracking-widest text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold sm:text-4xl">
                Class 9 Onam Exam Time Table 2026 Kerala
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                Students preparing for the Class 9 Onam examination can use this
                page to check the examination schedule and organise their studies.
                The first-term examination is an opportunity to review important
                concepts from different subjects and identify areas that need
                more attention. Along with the timetable, students can explore
                subject-wise portions and previous year question papers available
                on Exam Focus Plus. These resources can help students understand
                the syllabus, practise written answers and prepare systematically
                for their examinations.
              </p>
            </header>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Class 9 Onam Exam Time Table 2026
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
                The Class 9 Onam examination is scheduled from 13 August 2026
                to 20 August 2026. The examinations are conducted over several
                days, giving students a clear schedule to follow. Start preparing
                early instead of waiting until the examination dates are near.
                Check the subject-wise portions to understand which lessons to
                study and use previous year question papers for additional
                practice. Regular revision and solving questions can help you
                become more confident before each examination.
              </p>

              <div className="overflow-hidden rounded-xl border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full table-fixed text-left">
                    <thead className="bg-blue-700 text-white">
                      <tr>
                        <th className="w-[25%] px-3 py-4 text-xs font-semibold sm:px-5 sm:text-sm">
                          Date
                        </th>
                        <th className="w-[20%] px-2 py-4 text-xs font-semibold sm:px-4 sm:text-sm">
                          Day
                        </th>
                        <th className="w-[25%] px-2 py-4 text-xs font-semibold sm:px-4 sm:text-sm">
                          Subject
                        </th>
                        <th className="w-[30%] px-2 py-4 text-xs font-semibold sm:px-4 sm:text-sm">
                          Time
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {timetable.map((exam, index) => (
                        <tr
                          key={exam.date + exam.subject}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-blue-50/60"
                          }
                        >
                          <td className="break-words px-3 py-4 text-xs text-gray-700 sm:px-5 sm:text-sm">
                            {exam.date}
                          </td>
                          <td className="break-words px-2 py-4 text-xs text-gray-700 sm:px-4 sm:text-sm">
                            {exam.day}
                          </td>
                          <td className="break-words px-2 py-4 text-xs font-semibold text-gray-800 sm:px-4 sm:text-sm">
                            {exam.subject}
                          </td>
                          <td className="break-words px-2 py-4 text-xs text-gray-700 sm:px-4 sm:text-sm">
                            {exam.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-xl font-bold text-gray-900">
                Download Class 9 Onam Exam Time Table PDF
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600">
                Keep a copy of the examination timetable for quick reference
                while preparing for your exams. You can download the PDF and
                save it on your mobile phone or computer. Referring to the
                schedule regularly will help you organise revision and
                remember the examination dates.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/pdf/class-9-onam-timetable-26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  View Time Table PDF
                </a>

                <a
                  href="/pdf/class-9-onam-timetable-26.pdf"
                  download
                  className="inline-flex items-center justify-center rounded-lg border border-blue-700 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Download PDF
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Related Class 9 Christmas Exam Materials
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600">
                Good preparation involves more than checking the examination
                dates. Students should know the lessons included in each subject
                and practise answering different types of questions. The
                following Christmas exam resources provide access to the Class 9
                Christmas timetable, portions and previous year question papers.
                Use them alongside your school notes to plan revision and
                improve your understanding of each subject.
              </p>

              <div className="grid gap-4 md:grid-cols-3">
                {relatedResources.map((resource) => (
                  <div
                    key={resource.title}
                    className="flex flex-col rounded-xl border border-gray-200 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-3 text-3xl" aria-hidden="true">
                      {resource.icon}
                    </div>

                    <h3 className="mb-2 text-base font-bold text-gray-900">
                      {resource.title}
                    </h3>

                    <p className="mb-4 flex-1 text-sm leading-6 text-gray-600">
                      {resource.description}
                    </p>

                    <Link
                      href={resource.link}
                      className="inline-flex w-fit rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                      {resource.button}
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">
                Onam Exam Time Table for Other Classes
              </h2>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 text-center text-sm font-bold text-blue-800 shadow-sm transition hover:border-blue-400 hover:bg-blue-100"
                  >
                    {item.name}
                    <span className="mt-1 block text-xs font-medium text-blue-600">
                      View Time Table
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-green-200 bg-green-50 p-5 shadow-sm">
              <h2 className="mb-2 text-lg font-bold text-green-900">
                Preparation Tip for Class 9 Students
              </h2>

              <p className="text-sm leading-7 text-green-800">
                Make a simple study plan based on the examination schedule.
                Complete the portions one subject at a time, revise important
                topics and practise writing answers within the given time.
                Regular preparation can make your examination days more
                comfortable and confident.
              </p>
            </section>

            <div className="text-center">
              <Link
                href="/onam-exam"
                className="inline-flex items-center justify-center rounded-lg bg-gray-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                ← Back to Onam Exam Time Tables
              </Link>
            </div>

            <footer className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - 8th, 9th & SSLC Christmas Links, Tips & FAQ) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm sm:p-6">
              <h2 className="mb-2 text-lg font-bold text-gray-900">
                Class 9 Online Study Resources
              </h2>

              <p className="mb-4 text-sm leading-6 text-gray-600">
                In addition to the examination timetable, students can make use
                of online learning resources for their Class 9 studies. Exam
                Focus Plus shares educational videos and learning materials
                through its YouTube channel.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Visit YouTube Channel →
              </a>
            </section>

            {/* 8th Class Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 8th Class Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {classEightChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 9th Class Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 9th Class Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {classNineChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SSLC Christmas Exam 3 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 SSLC Christmas Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {sslcChristmasLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Study & Exam Tips */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 Class 9 Exam Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Foundation for SSLC:</strong> Class 9 concepts in
                  Maths, Physics, Chemistry, Biology, Social Science, and
                  Languages feed directly into SSLC.
                </li>
                <li>
                  <strong>Two-Exam Days:</strong> Aug 13 (Malayalam 1 &amp;
                  Physics), Aug 14 (Hindi &amp; Malayalam 2), Aug 17 (English
                  &amp; Arts), and Aug 20 (Chemistry &amp; Biology) have two
                  sittings—check exact start/end times.
                </li>
                <li>
                  Practise step-by-step numericals, derivations, and diagrams
                  regularly.
                </li>
              </ul>
            </div>

            {/* FAQ */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Class 9 Quick FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    What are the dates for the Class 9 Onam exam?
                  </h3>
                  <p className="mt-0.5">
                    13 August 2026 to 20 August 2026 with subject-specific
                    morning and afternoon timings.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Where can I open 8th, 9th, and SSLC Christmas exam pages?
                  </h3>
                  <p className="mt-0.5">
                    Use the dedicated Christmas exam link cards right above in
                    the sidebar.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}