import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check Kerala Class 5 Christmas Exam Time Table 2026. Get the examination schedule, Christmas exam portions, previous year question papers and video classes.",
  keywords: [
    "Class 5 Christmas Exam Time Table 2026",
    "class 5 christmas exam time table 2026",
    "Class 5 Christmas Exam Portions 2026",
    "Class 5 Christmas Exam Question Papers",
    "Class 5 Christmas Exam Question Paper 2025",
    "Kerala Class 5 Christmas Exam 2026",
    "Class 5 Christmas Exam Preparation",
    "Class 5 Previous Year Question Papers",
    "Class 5 Christmas Exam Answer Key",
    "Kerala Syllabus Class 5",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5-christmas-timetable-26",
  },
  openGraph: {
    title: "Class 5 Christmas Exam Time Table 2026 | Kerala",
    description:
      "Class 5 Christmas examination timetable, portions, previous year question papers and video classes.",
    url: "https://examfocusplus.in/class-5-christmas-timetable-26",
    type: "website",
  },
};

const exams = [
  { date: "08/12/2026", day: "Tuesday", subject: "Language 1", session: "FN" },
  { date: "09/12/2026", day: "Wednesday", subject: "English", session: "FN" },
  { date: "10/12/2026", day: "Thursday", subject: "Social Science", session: "FN" },
  { date: "11/12/2026", day: "Friday", subject: "Chemistry", session: "FN" },
  { date: "14/12/2026", day: "Monday", subject: "Mathematics", session: "FN" },
  { date: "15/12/2026", day: "Tuesday", subject: "Physics", session: "FN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Biology", session: "FN" },
  { date: "16/12/2026", day: "Wednesday", subject: "Malayalam 2", session: "AN" },
  { date: "17/12/2026", day: "Thursday", subject: "Hindi", session: "FN" },
];

const videos = [
  {
    subject: "Malayalam 1",
    url: "https://youtu.be/KO4iF0Iqz1E",
    id: "KO4iF0Iqz1E",
  },
  {
    subject: "Malayalam 2",
    url: "https://youtu.be/bKKDNzhtsNE",
    id: "bKKDNzhtsNE",
  },
  {
    subject: "Hindi",
    url: "https://youtu.be/RWUsBWEEVws",
    id: "RWUsBWEEVws",
  },
  {
    subject: "Mathematics",
    url: "https://youtu.be/FoZrIJPa3mQ",
    id: "FoZrIJPa3mQ",
  },
  {
    subject: "Science",
    url: "https://youtu.be/vcdrXajvcsA",
    id: "vcdrXajvcsA",
  },
];

const relatedClasses = [
  { title: "Class 6", href: "/class-6" },
  { title: "Class 7", href: "/class-7" },
  { title: "Class 8", href: "/class-8" },
  { title: "Class 9", href: "/class-9" },
  { title: "Class 10 (SSLC)", href: "/sslc" },
  { title: "Plus One", href: "/plus-one" },
  { title: "Plus Two", href: "/plus-two" },
];

export default function Class5TimetablePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* HERO SECTION */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-4xl">
            CLASS 5 CHRISTMAS EXAM TIME TABLE 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            The Kerala Class 5 Christmas Examination 2026 is scheduled
            from 8 December to 17 December 2026. Students have a
            10-calendar-day examination period to complete their
            Christmas assessments. It is a good idea to begin preparing
            early rather than waiting until the examination dates are
            near. Check the available subject-wise portions, revise
            textbook lessons and practise previous year question papers
            regularly. A simple study timetable can help students
            organise their revision and give attention to every subject.
            Use the resources available on Exam Focus Plus to support
            your Christmas examination preparation.
          </p>
        </section>

        {/* EXAM TIMETABLE */}
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-5 text-xl font-bold text-gray-800 sm:text-2xl">
            📅 Class 5 Christmas Examination Schedule
          </h2>

          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="w-[27%] px-2 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                    Date
                  </th>
                  <th className="w-[23%] px-1 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                    Day
                  </th>
                  <th className="w-[32%] px-1 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                    Subject
                  </th>
                  <th className="w-[18%] px-1 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                    Session
                  </th>
                </tr>
              </thead>

              <tbody>
                {exams.map((exam, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="border-b border-gray-200 px-2 py-3 text-xs text-gray-700 sm:px-4 sm:text-sm">
                      {exam.date}
                    </td>

                    <td className="border-b border-gray-200 px-1 py-3 text-xs text-gray-700 sm:px-4 sm:text-sm">
                      {exam.day}
                    </td>

                    <td className="break-words border-b border-gray-200 px-1 py-3 text-xs font-semibold text-gray-800 sm:px-4 sm:text-sm">
                      {exam.subject}
                    </td>

                    <td className="border-b border-gray-200 px-1 py-3 text-center">
                      <span
                        className={
                          exam.session === "FN"
                            ? "inline-block rounded-full bg-orange-100 px-2 py-1 text-xs font-bold text-orange-700"
                            : "inline-block rounded-full bg-purple-100 px-2 py-1 text-xs font-bold text-purple-700"
                        }
                      >
                        {exam.session}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 rounded-lg bg-blue-50 p-4">
            <p className="text-sm leading-6 text-blue-800">
              <strong>Note:</strong> FN means Forenoon and AN means
              Afternoon. Students should confirm the examination
              schedule with their respective schools.
            </p>
          </div>
        </section>

        {/* TIMETABLE PDF */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📄</span>
            <div>
              <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                Class 5 Christmas Exam Time Table PDF
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                View and download the examination schedule
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Keep a copy of the Class 5 Christmas examination timetable
            for easy reference during your preparation. Students and
            parents can view the schedule online or download the PDF
            to check the examination dates whenever required.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href="/pdf/christmas-exam-timetable/class-5-christmas-timetable-26.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Time Table PDF
            </a>

            <a
              href="/pdf/christmas-exam-timetable/class-5-christmas-timetable-26.pdf"
              download
              className="rounded-lg border border-blue-600 bg-white px-5 py-3 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Download PDF
            </a>
          </div>
        </section>

        {/* PORTIONS SECTION */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📝</span>
            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              Class 5 Christmas Exam Portions 2026
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Knowing the portions before starting revision can help
            Class 5 students prepare in an organised way for the
            Christmas examination. Students should go through the
            prescribed lessons and topics for each subject and make
            sure they understand the important concepts. Divide the
            available study time between subjects and revise difficult
            lessons more than once. Use the Class 5 Christmas Exam
            Portions page to check the available subject-wise study
            materials and refer to the portions while planning your
            daily preparation.
          </p>

          <Link
            href="/class-5-portions-26"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            View Class 5 Exam Portions
            <span>→</span>
          </Link>
        </section>

        {/* QUESTION PAPERS SECTION */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✏️</span>
            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              Class 5 Previous Year Question Papers
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Practising previous year question papers is a useful way
            for Class 5 students to become familiar with examination
            questions and improve their confidence. Try answering
            questions after completing the relevant textbook lessons.
            Practising within a fixed time can also help students
            improve their writing speed and understand how to manage
            examination time. After completing each paper, check the
            answers and revise the topics where mistakes were made.
            Visit the Class 5 Previous Year Question Papers page to
            access the available subject-wise question paper resources.
          </p>

          <Link
            href="/class-5-previous-year-questions-26"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            View Class 5 Question Papers
            <span>→</span>
          </Link>
        </section>

        {/* VIDEO CLASSES */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
                🎥 Class 5 Christmas Exam Video Classes
              </h2>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                Watch the Class 5 Christmas examination answer key
                discussions and subject-wise video lessons. These
                videos can help students review questions, understand
                answers and revise important topics after practising
                the examination papers.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-video overflow-hidden bg-gray-100">
                  <img
                    src={"https://img.youtube.com/vi/" + video.id + "/hqdefault.jpg"}
                    alt={"Class 5 " + video.subject + " Christmas exam video"}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl text-white shadow-lg">
                      ▶️
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-gray-800">
                    Class 5 {video.subject}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-red-600">
                    Watch Video →
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-red-50 p-5 text-center">
            <h3 className="text-lg font-bold text-gray-800">
              More Learning Videos
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Visit the Exam Focus Plus YouTube channel for more
              examination discussions, answer keys and educational
              videos for Kerala syllabus students.
            </p>

            <a
              href="https://youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              <span>▶️</span>
              Subscribe to YouTube Channel
            </a>
          </div>
        </section>

        {/* RELATED CLASSES */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
            📚 Related Class Christmas Exam Pages
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-600">
            Explore Christmas examination updates and study resources
            for other classes. Exam Focus Plus provides class-wise
            examination information and learning materials to help
            students prepare for their school examinations.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {relatedClasses.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-4 text-center text-sm font-bold text-blue-800 transition hover:border-blue-500 hover:bg-blue-100"
              >
                {item.title}
                <span className="ml-1">→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* PREPARATION TIPS */}
        <section className="rounded-2xl border border-green-200 bg-green-50 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-green-900 sm:text-xl">
            💡 Preparation Tips for Class 5 Students
          </h2>

          <p className="mt-3 text-sm leading-7 text-green-800">
            Start your revision early and follow a simple daily study
            routine. Read each lesson carefully, practise textbook
            activities and solve previous year question papers.
            Spend more time on topics that you find difficult and
            revise completed lessons regularly. Take short breaks
            between study sessions and get enough rest before
            examination days. Consistent preparation can help you
            approach the Christmas examination with confidence.
          </p>
        </section>

        {/* BACK LINK */}
        <div className="pb-4 text-center">
          <Link
            href="/class-5"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            ← Back to Class 5
          </Link>
        </div>

      </div>
    </main>
  );
}