import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 7 Onam Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check Kerala Class 7 Onam Exam Time Table 2026 with subject-wise exam dates, FN and AN sessions, timetable PDF and useful study resources.",
  keywords: [
    "Class 7 Onam Exam Time Table 2026",
    "7th Standard Onam Exam Kerala",
    "Class 7 Onam Exam PDF",
    "Kerala Class 7 Study Materials",
  ],
  alternates: {
    canonical: "/onam-exam/class-7",
  },
  openGraph: {
    title: "Class 7 Onam Exam Time Table 2026",
    description:
      "Kerala Class 7 Onam examination schedule, PDF and study resources.",
    url: "https://examfocusplus.in/onam-exam/class-7",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const timetable = [
  {
    date: "13/08/2026",
    day: "Thursday",
    subject: "Hindi",
    session: "AN",
  },
  {
    date: "14/08/2026",
    day: "Friday",
    subject: "Malayalam 1 / Sanskrit / Arabic / Urdu",
    session: "FN",
  },
  {
    date: "14/08/2026",
    day: "Friday",
    subject: "Malayalam 2",
    session: "AN",
  },
  {
    date: "17/08/2026",
    day: "Monday",
    subject: "Mathematics",
    session: "AN",
  },
  {
    date: "18/08/2026",
    day: "Tuesday",
    subject: "English",
    session: "AN",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "Science",
    session: "FN",
  },
  {
    date: "19/08/2026",
    day: "Wednesday",
    subject: "Arts",
    session: "AN",
  },
  {
    date: "20/08/2026",
    day: "Thursday",
    subject: "Social Science",
    session: "AN",
  },
];

const resources = [
  {
    title: "Class 7 Christmas Exam Time Table 2026",
    description:
      "Find the Class 7 Christmas examination schedule with subject-wise dates and sessions to plan ahead for the next school examination.",
    href: "/class-7-christmas-timetable-26",
    icon: "📅",
  },
  {
    title: "Class 7 Study Portions 2026",
    description:
      "Refer to subject-wise study portions to identify the lessons included in your syllabus and organise your revision topic by topic.",
    href: "/class-7-portions-26",
    icon: "📚",
  },
  {
    title: "Class 7 Previous Year Question Papers",
    description:
      "Practise with earlier examination question papers to understand question formats, revise important topics and improve your confidence.",
    href: "/class-7-previous-year-questions-26",
    icon: "📝",
  },
];

export default function Class7TimeTable() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <section className="mb-8 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-7 text-center text-white shadow-md sm:px-8 sm:py-8">
          <p className="text-sm font-semibold tracking-widest text-blue-100">
            EXAM FOCUS PLUS
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-4xl">
            Class 7 Onam Exam Time Table 2026 Kerala
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-blue-50 sm:text-base">
            The Kerala Class 7 Onam Examination 2026 is an important
            assessment conducted during the first term of the academic year.
            Scheduled in August, it helps students review their learning
            from the initial months of the school year. The examination
            covers languages, Mathematics, Science, Social Science and
            Arts. This page provides the Class 7 subject-wise examination
            timetable, dates and FN or AN session details in one convenient
            place. Students and parents can also find links to related
            learning materials, study portions and previous year question
            papers. These resources can support regular revision and help
            students organise their preparation around the examination
            schedule.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Class 7 Onam Exam Time Table 2026
          </h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">
            Check the examination dates, subjects and FN or AN sessions
            below. Students should confirm the session for each subject
            while planning their revision.
          </p>
        </section>

        <div className="mb-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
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

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
            Class 7 Onam Examination Schedule – August 2026
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            The Class 7 Onam examination begins on 13 August 2026 with Hindi
            in the afternoon session and ends on 20 August with Social
            Science. Malayalam 1 and other language options are scheduled
            for the morning of 14 August, followed by Malayalam 2 in the
            afternoon. Mathematics is on 17 August and English on 18 August.
            On 19 August, students have Science in the morning and Arts in
            the afternoon. The timetable includes both Forenoon (FN) and
            Afternoon (AN) sessions. Check each date and session carefully
            before preparing for the examinations.
          </p>
        </section>

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
            Download Class 7 Onam Exam Time Table PDF
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600">
            View or download the Class 7 Onam examination timetable in PDF
            format. Keep a copy for quick reference while preparing for
            each subject.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/pdf/class-7-onam-timetable-26.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              View PDF
            </a>

            <a
              href="/pdf/class-7-onam-timetable-26.pdf"
              download
              className="rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Download PDF
            </a>
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
            Class 7 Online Study Support
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600">
            Online learning videos can be useful when students need another
            explanation of a classroom topic or want to revise a lesson.
            Exam Focus Plus shares educational videos and examination-related
            updates through its YouTube channel. Students can visit the
            channel to explore available lessons and use suitable videos
            as additional support alongside their textbooks and classroom
            activities.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Visit YouTube Channel
          </a>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Class 7 Study Materials and Related Resources
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600">
            Good exam preparation includes regular revision and practice.
            Class 7 students can use the related resources below to find
            examination schedules, subject-wise portions and previous
            question papers. The portions page helps identify lessons for
            revision, while question papers offer an opportunity to practise
            answering different types of questions. The Christmas timetable
            is also useful for keeping track of the next examination period.
            Explore the resources that match your learning needs and use
            them along with your school notes and textbooks.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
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

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
            Onam Exam Time Table – Other Classes
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600">
            Find the Onam examination timetable and related information
            for other classes through the links below.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <Link href="/onam-exam/class-5" className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Class 5
            </Link>
            <Link href="/onam-exam/class-6" className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Class 6
            </Link>
            <Link href="/onam-exam/class-8" className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Class 8
            </Link>
            <Link href="/onam-exam/class-9" className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Class 9
            </Link>
            <Link href="/onam-exam/class-10" className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
              Class 10
            </Link>
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-green-100 bg-green-50 p-4">
          <h2 className="font-bold text-green-900">
            Preparation Tip for Class 7 Students
          </h2>
          <p className="mt-2 text-sm leading-7 text-green-800">
            Divide your revision time between languages, Mathematics and
            other subjects. Review textbook lessons regularly, practise
            written answers and check the FN or AN session before each
            examination day.
          </p>
        </section>

        <div className="mb-8 text-center">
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
    </main>
  );
}