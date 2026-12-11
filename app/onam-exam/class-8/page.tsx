import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 8 Onam Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check Kerala Class 8 Onam Exam Time Table 2026 with exact subject-wise exam timings, timetable PDF, subject-wise portions PDFs and study resources.",
  keywords: [
    "Class 8 Onam Exam Time Table 2026",
    "8th Standard Onam Exam Kerala",
    "Class 8 Onam Exam PDF",
    "Class 8 Study Portions PDF",
    "Kerala Class 8 Study Materials",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam/class-8",
  },
  openGraph: {
    title: "Class 8 Onam Exam Time Table 2026",
    description:
      "Kerala Class 8 Onam examination dates, exact timings and study resources.",
    url: "https://examfocusplus.in/onam-exam/class-8",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const timetable = [
  {
    date: "13/08/2026",
    day: "Thursday",
    subject: "Malayalam 1",
    time: "1:30 PM - 3:15 PM",
  },
  {
    date: "14/08/2026",
    day: "Friday",
    subject: "English",
    time: "2:00 PM - 3:45 PM",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Science",
    time: "10:00 AM - 12:15 PM",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Hindi",
    time: "1:30 PM - 3:15 PM",
  },
  {
    date: "18/08/2026",
    day: "Tuesday",
    subject: "Mathematics",
    time: "1:30 PM - 3:45 PM",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "Social Science",
    time: "10:00 AM - 11:45 AM",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "Arts",
    time: "1:30 PM - 3:30 PM",
  },
  {
    date: "20/08/2026",
    day: "Thursday",
    subject: "Malayalam 2",
    time: "1:30 PM - 3:15 PM",
  },
];

const resources = [
  {
    title: "Class 8 Christmas Exam Time Table 2026",
    description:
      "Refer to the Class 8 Christmas examination schedule to keep track of upcoming subject dates and plan your preparation in advance.",
    href: "/class-8-christmas-timetable-26",
    icon: "📅",
  },
  {
    title: "Class 8 Christmas Exam Portions 2026",
    description:
      "Find the dedicated Class 8 Christmas exam portions page with separate PDF files for subjects. Open the relevant subject PDF to check the lessons included in the syllabus and prepare your revision plan accordingly.",
    href: "/class-8-portions-26",
    icon: "📚",
  },
  {
    title: "Class 8 Christmas Exam Previous Year Question Papers",
    description:
      "Use previous Christmas examination question papers for written practice. They can help students become familiar with question formats and review topics covered in earlier assessments.",
    href: "/class-8-previous-year-questions-26",
    icon: "📝",
  },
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

const classNineLinks = [
  {
    label: "Class 9 Onam Exam Time Table 2026",
    href: "/onam-exam/class-9",
  },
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

export default function Class8TimeTable() {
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
          <span className="text-gray-900">Class 8</span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-7 lg:col-span-8">
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
              <p className="text-xs font-semibold tracking-widest text-blue-100 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="mt-2 text-2xl font-bold sm:text-4xl">
                Class 8 Onam Exam Time Table 2026 Kerala
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                The Class 8 Onam Examination 2026 is scheduled during August,
                as part of the first-term academic assessment in Kerala schools.
                At this stage, students work with a wider range of concepts
                across languages, Mathematics, Science and Social Science.
                The examination provides an opportunity to review classroom
                learning and identify topics that need more attention. This
                page presents the Class 8 examination timetable with subject
                dates and exact timings. Students can also access the related
                study resources, including a dedicated portions page with
                separate subject-wise PDF files. These materials offer a
                convenient way to check syllabus details and organise revision
                before examinations.
              </p>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Class 8 Onam Exam Time Table 2026
                </h2>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  The following table lists each examination date along with
                  the subject and scheduled starting and ending times. Check
                  the timings carefully, especially on dates with two papers.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full table-fixed text-left">
                    <thead className="bg-blue-700 text-white">
                      <tr>
                        <th className="w-[23%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Date
                        </th>
                        <th className="w-[20%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Day
                        </th>
                        <th className="w-[27%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Subject
                        </th>
                        <th className="w-[30%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Exam Time
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {timetable.map((item, index) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="break-words px-2 py-3 text-xs text-gray-700 sm:px-4 sm:text-sm">
                            {item.date}
                          </td>

                          <td className="break-words px-2 py-3 text-xs text-gray-700 sm:px-4 sm:text-sm">
                            {item.day}
                          </td>

                          <td className="break-words px-2 py-3 text-xs font-medium text-gray-800 sm:px-4 sm:text-sm">
                            {item.subject}
                          </td>

                          <td className="break-words px-2 py-3 text-xs sm:px-4 sm:text-sm">
                            <span className="inline-block rounded-full bg-orange-100 px-2 py-1 font-semibold text-orange-700">
                              {item.time}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Class 8 Onam Exam Dates and Timings – August 2026
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                The Class 8 examination starts on 13 August 2026 with Malayalam
                1 from 1:30 PM to 3:15 PM. English follows on 14 August in the
                afternoon. On 17 August, Science is scheduled from 10:00 AM
                to 12:15 PM, followed by Hindi from 1:30 PM to 3:15 PM.
                Mathematics takes place on 18 August. The next day includes
                Social Science in the morning and Arts in the afternoon.
                The final paper, Malayalam 2, is scheduled for 20 August.
                Students should refer to the exact timings listed for each
                subject while planning their examination-day schedule.
              </p>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Download Class 8 Onam Exam Time Table PDF
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Keep the Class 8 examination schedule available for quick
                reference. You can open the timetable PDF online or download
                it to your device for offline use.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/pdf/class-8-onam-timetable-26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  View PDF
                </a>

                <a
                  href="/pdf/class-8-onam-timetable-26.pdf"
                  download
                  className="rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Download PDF
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Class 8 Christmas Exam Materials and Related Resources
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Students preparing for Class 8 Christmas examinations may need
                different materials at different stages of revision. The
                Christmas exam resources below bring together the Christmas
                examination schedule, subject-wise Christmas portions and
                Christmas question papers. The dedicated Christmas portions page
                is particularly useful because the subject materials are provided
                as separate PDF files. Students can select the relevant subject,
                open its portions PDF and check the lessons to be covered.
                This makes it easier to divide the syllabus into smaller
                revision tasks and track preparation subject by subject.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resources.map((resource) => (
                  <Link
                    key={resource.href}
                    href={resource.href}
                    className="group rounded-xl border border-gray-200 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-md"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                      {resource.icon}
                    </div>

                    <h3 className="text-base font-bold text-gray-900 transition group-hover:text-blue-700">
                      {resource.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {resource.description}
                    </p>

                    <span className="mt-4 inline-block text-sm font-semibold text-blue-700">
                      Explore Resource →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Onam Exam Time Table – Other Classes
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Access the Onam examination timetable pages for other classes
                using the links below.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                <Link
                  href="/onam-exam/class-5"
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Class 5
                </Link>

                <Link
                  href="/onam-exam/class-6"
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Class 6
                </Link>

                <Link
                  href="/onam-exam/class-7"
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Class 7
                </Link>

                <Link
                  href="/onam-exam/class-9"
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Class 9
                </Link>

                <Link
                  href="/onam-exam/class-10"
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Class 10
                </Link>
              </div>
            </section>

            <section className="rounded-xl border border-green-100 bg-green-50 p-4 shadow-sm">
              <h2 className="font-bold text-green-900">
                Preparation Tip for Class 8 Students
              </h2>

              <p className="mt-2 text-sm leading-7 text-green-800">
                Check the subject-wise portions before starting revision.
                Divide each subject into manageable topics, practise written
                answers and solve questions after completing each lesson.
                Keep the examination timings in mind when planning your
                preparation for the final days.
              </p>
            </section>

            <div className="text-center">
              <Link
                href="/onam-exam"
                className="inline-block rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                ← Back to Onam Exam
              </Link>
            </div>

            <footer className="border-t border-gray-200 pt-5 text-center">
              <p className="text-sm text-gray-500">
                © 2026 Exam Focus Plus. All Rights Reserved.
              </p>
            </footer>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Class 8 Christmas Links, Class 9 Links & Guidance) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Class 8 Online Study Support
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Students can combine textbook study with online explanations
                when revising difficult concepts. Exam Focus Plus shares
                educational videos and examination-related updates through
                its YouTube channel.
              </p>

              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Visit YouTube Channel →
              </a>
            </section>

            {/* Class 8 Christmas Exam Links (3 Links) */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎄 Class 8 Christmas Exam Links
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

            {/* Class 9 Links */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📘 Class 9 Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {classNineLinks.map((item) => (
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

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ⏰ Class 8 Timing &amp; Study Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Exact Timings:</strong> Aug 17 has Science (10:00 AM–
                  12:15 PM) &amp; Hindi (1:30 PM–3:15 PM), and Aug 19 has Social
                  Science (10:00 AM–11:45 AM) &amp; Arts (1:30 PM–3:30 PM).
                </li>
                <li>
                  Use separate subject-wise portions PDFs to break down
                  chapters step by step.
                </li>
                <li>
                  Practise writing full answers to build speed for high-school
                  classes ahead.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Class 8 Quick FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Do all Class 8 exams follow the same start/end time?
                  </h3>
                  <p className="mt-0.5">
                    No, timings vary by subject and session—check the Exam Time
                    column in the table above.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Where can I access Class 8 Christmas and Class 9 pages?
                  </h3>
                  <p className="mt-0.5">
                    Use the Class 8 Christmas Exam Links and Class 9 Exam Links
                    cards right here in the sidebar.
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