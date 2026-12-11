import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 6 Onam Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check the Kerala Class 6 Onam Exam Time Table 2026 with exam dates, subjects, FN and AN sessions, timetable PDF, study portions and previous year question papers.",
  keywords: [
    "Class 6 Onam Exam Time Table 2026",
    "6th Standard Onam Exam Kerala",
    "Class 6 Onam Exam PDF",
    "Kerala Class 6 Study Materials",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam/class-6",
  },
  openGraph: {
    title: "Class 6 Onam Exam Time Table 2026",
    description:
      "Kerala Class 6 Onam examination schedule, PDF and useful study resources.",
    url: "https://examfocusplus.in/onam-exam/class-6",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const timetable = [
  {
    date: "13/08/2026",
    day: "Thursday",
    subject: "Malayalam 2",
    session: "FN",
  },
  {
    date: "13/08/2026",
    day: "Thursday",
    subject: "Malayalam 1 / Sanskrit / Arabic / Urdu",
    session: "AN",
  },
  {
    date: "14/08/2026",
    day: "Friday",
    subject: "Hindi",
    session: "AN",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Social Science",
    session: "FN",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Arts",
    session: "AN",
  },
  {
    date: "18/08/2026",
    day: "Tuesday",
    subject: "Mathematics",
    session: "FN",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "English",
    session: "AN",
  },
  {
    date: "20/08/2026",
    day: "Thursday",
    subject: "Science",
    session: "FN",
  },
];

const resources = [
  {
    title: "Class 6 Christmas Exam Time Table 2026",
    description:
      "Check the Christmas examination schedule for Class 6, including subject-wise dates and examination sessions.",
    href: "/class-6-christmas-timetable-26",
    icon: "📅",
  },
  {
    title: "Class 6 Christmas Exam Portions 2026",
    description:
      "Find subject-wise Christmas exam portions to understand the lessons included in the examination and organise your revision.",
    href: "/class-6-portions-26",
    icon: "📚",
  },
  {
    title: "Class 6 Christmas Exam Previous Year Question Papers",
    description:
      "Practise with previous Christmas examination question papers to become familiar with question patterns and improve preparation.",
    href: "/class-6-previous-year-questions-26",
    icon: "📝",
  },
];

const otherOnamClasses = [
  { name: "Class 5", href: "/onam-exam/class-5" },
  { name: "Class 7", href: "/onam-exam/class-7" },
  { name: "Class 8", href: "/onam-exam/class-8" },
  { name: "Class 9", href: "/onam-exam/class-9" },
  { name: "Class 10", href: "/onam-exam/class-10" },
];

export default function Class6OnamExam() {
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
          <span className="text-gray-900">Class 6</span>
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
                Class 6 Onam Exam Time Table 2026 Kerala
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
                The Kerala Class 6 Onam Examination 2026 is part of the academic
                year&apos;s first-term assessment, conducted during the month of
                August. It gives students an opportunity to review what they have
                learned during the opening months of the school year. The
                examination includes languages, Mathematics, Social Science,
                Science and Arts. This page brings together the Class 6 Onam exam
                timetable, subject dates and examination sessions in one place.
                Students and parents can also use the related study resources to
                plan revision and prepare for upcoming examinations. The
                timetable is presented in an easy-to-read format for quick
                reference.
              </p>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Class 6 Onam Exam Time Table 2026
                </h2>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Check the examination dates, subjects and FN or AN sessions
                  below. Students should verify their examination session and
                  prepare according to the published schedule.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full table-fixed text-left">
                    <thead className="bg-blue-700 text-white">
                      <tr>
                        <th className="w-[25%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Date
                        </th>
                        <th className="w-[23%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Day
                        </th>
                        <th className="w-[34%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Subject
                        </th>
                        <th className="w-[18%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                          Session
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
                          <td className="px-2 py-3 sm:px-4">
                            <span className="inline-block rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700">
                              {item.session}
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
                Class 6 Onam Examination Schedule – August 2026
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                The Class 6 Onam examination schedule begins on 13 August 2026
                and concludes on 20 August 2026. Malayalam 2 and the first
                language options are scheduled on the opening day in different
                sessions. Hindi follows on 14 August. After the weekend, students
                have Social Science in the morning and Arts in the afternoon on
                17 August. Mathematics is scheduled for 18 August, English for
                19 August and Science for 20 August. The timetable includes
                examinations in both Forenoon (FN) and Afternoon (AN) sessions.
                Students should check the session column carefully, especially
                when more than one subject is listed on the same date.
              </p>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Download Class 6 Onam Exam Time Table PDF
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Use the PDF version of the Class 6 Onam examination timetable
                for offline reference. Students can view or download the schedule
                and keep it available while planning their study sessions.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/pdf/class-6-onam-timetable-26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  View PDF
                </a>

                <a
                  href="/pdf/class-6-onam-timetable-26.pdf"
                  download
                  className="rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Download PDF
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Class 6 Christmas Exam Materials and Related Resources
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Preparing for school examinations involves more than checking
                the timetable. Students can benefit from reviewing the Christmas
                exam portions, practising different types of questions and
                keeping track of upcoming examination dates. The resources below
                are organised to help Class 6 students find relevant Christmas
                exam materials without searching through unrelated pages. The
                Christmas timetable can help with exam planning, while the
                Christmas portions page gives students a subject-wise reference
                for revision. Christmas previous year question papers can be used
                for practice and to understand how questions are presented. Open
                the relevant resource to explore the available materials and use
                them alongside regular classroom learning.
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
                Find the Onam examination timetable and related information for
                other classes through the links below.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {otherOnamClasses.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-green-100 bg-green-50 p-4 shadow-sm">
              <h2 className="font-bold text-green-900">
                Preparation Tip for Class 6 Students
              </h2>
              <p className="mt-2 text-sm leading-7 text-green-800">
                Make a simple revision plan using the examination dates. Give
                enough time to each subject, revise textbook lessons regularly
                and practise questions after completing each topic. Check the FN
                and AN sessions before the examination day.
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

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Class 6 Online Study Support
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Along with the examination schedule, students can use online
                learning support to revise classroom topics and understand
                important lessons. Exam Focus Plus shares educational videos and
                examination-related updates through its YouTube channel.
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

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ⏰ Class 6 Session &amp; Day Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  <strong>Same-Day Sessions:</strong> Aug 13 has Malayalam 2
                  (FN) &amp; First Language options (AN), and Aug 17 has Social
                  Science (FN) &amp; Arts (AN)—double-check your session.
                </li>
                <li>
                  <strong>Afternoon Papers:</strong> Hindi (Aug 14) and English
                  (Aug 19) are in the AN session, so pace your morning
                  revision calmly.
                </li>
                <li>
                  Practise sums, diagrams, and short answers after every
                  chapter.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ Class 6 Quick FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    When does the Class 6 Onam exam start and end?
                  </h3>
                  <p className="mt-0.5">
                    It runs from 13 August 2026 to 20 August 2026 across FN and
                    AN sessions.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Where can I find Class 6 Christmas portions and past papers?
                  </h3>
                  <p className="mt-0.5">
                    Use the Class 6 Christmas Exam Materials cards or the resource
                    links below.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 Other Classes Onam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {otherOnamClasses.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.name} Onam Exam
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🎓 Main Exam Sections
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC (Class 10)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-one"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus One (Class 11)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/plus-two"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → Plus Two (Class 12)
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}