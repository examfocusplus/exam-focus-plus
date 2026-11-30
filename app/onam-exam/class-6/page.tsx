import Link from "next/link";

export const metadata = {
  title: "Class 6 Onam Exam Time Table 2026 Kerala - PDF Download",
  description:
    "Check the Kerala Class 6 Onam Exam Time Table 2026 with subject-wise dates, FN and AN sessions, PDF download, study resources and exam preparation tips.",
  keywords: [
    "Class 6 Onam Exam Time Table 2026",
    "Kerala Class 6 Onam Exam",
    "Class 6 Exam Time Table Kerala",
    "Class 6 Onam Exam PDF",
    "Class 6 Study Materials",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/onam-exam/class-6",
  },
  openGraph: {
    title: "Class 6 Onam Exam Time Table 2026 Kerala",
    description:
      "View the Class 6 Kerala Onam examination schedule, download the timetable PDF and explore useful study resources.",
    url: "https://examfocusplus.in/onam-exam/class-6",
    type: "website",
  },
};

export default function Class6TimeTable() {
  const timetable = [
    {
      date: "13-08-2026",
      day: "Thursday",
      subject: "MALAYALAM 2",
      time: "FN",
    },
    {
      date: "13-08-2026",
      day: "Thursday",
      subject: "MALAYALAM 1 / SANSKRIT / ARABIC / URDU",
      time: "AN",
    },
    {
      date: "14-08-2026",
      day: "Friday",
      subject: "HINDI",
      time: "AN",
    },
    {
      date: "17-08-2026",
      day: "Monday",
      subject: "SOCIAL",
      time: "FN",
    },
    {
      date: "17-08-2026",
      day: "Monday",
      subject: "ARTS",
      time: "AN",
    },
    {
      date: "18-08-2026",
      day: "Tuesday",
      subject: "MATHS",
      time: "FN",
    },
    {
      date: "19-08-2026",
      day: "Wednesday",
      subject: "ENGLISH",
      time: "AN",
    },
    {
      date: "20-08-2026",
      day: "Thursday",
      subject: "SCIENCE",
      time: "FN",
    },
  ];

  const resources = [
    {
      title: "Class 6 Christmas Exam Time Table 2026",
      description:
        "Check the Class 6 Christmas examination schedule and find the subject-wise exam dates and other timetable information.",
      href: "/class-6-christmas-timetable-26",
    },
    {
      title: "Class 6 Portions 2026",
      description:
        "Explore the Class 6 subject-wise portions to understand the lessons included in the examination and organise your revision.",
      href: "/class-6-portions-26",
    },
    {
      title: "Class 6 Previous Year Question Papers",
      description:
        "Practise with previous examination question papers to understand question patterns, improve answer-writing skills and prepare with confidence.",
      href: "/class-6-previous-year-questions-26",
    },
  ];

  const otherClasses = [
    { name: "Class 5", href: "/onam-exam/class-5" },
    { name: "Class 7", href: "/onam-exam/class-7" },
    { name: "Class 8", href: "/onam-exam/class-8" },
    { name: "Class 9", href: "/onam-exam/class-9" },
    { name: "Class 10", href: "/onam-exam/class-10" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <header className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-3xl px-5 py-9 sm:px-10 sm:py-12 text-center shadow-lg mb-8">
          <p className="text-blue-100 font-semibold text-sm uppercase tracking-wider mb-3">
            Kerala School Examination 2026
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mb-5">
            Class 6 Onam Exam Time Table 2026 Kerala
          </h1>

          <p className="text-blue-50 text-base sm:text-lg leading-8 max-w-4xl mx-auto">
            Find the Class 6 Onam Exam Time Table 2026 for Kerala schools.
            This page provides the subject-wise examination schedule, exam
            dates, FN and AN sessions, and a downloadable timetable PDF.
            Students can also explore useful study resources, previous year
            question papers and other examination-related materials to support
            their academic preparation.
          </p>
        </header>

        {/* First Description */}
        <section className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About Kerala Class 6 Onam Examination 2026
          </h2>

          <div className="text-gray-700 leading-8 space-y-4">
            <p>
              The Class 6 Onam Examination 2026 is part of the school
              assessment schedule followed by students in Kerala. The
              examination timetable provided on this page covers the August
              2026 examination period, which takes place before the Onam
              vacation. It includes subjects from different areas of the
              Class 6 curriculum, giving students an opportunity to review
              their learning and understand how well they have followed
              their lessons during the academic term.
            </p>

            <p>
              The examination schedule includes Malayalam, Hindi, English,
              Social Science, Mathematics, Science, Arts and language
              options such as Sanskrit, Arabic and Urdu. Since different
              subjects are arranged across morning and afternoon sessions,
              students should check the schedule carefully while planning
              their revision. This page brings together the examination
              timetable, PDF download and useful academic links in one
              place. Students and parents can use these resources to keep
              track of the schedule, organise study time and prepare
              systematically for school examinations.
            </p>
          </div>
        </section>

        {/* Timetable */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="bg-gray-900 text-white px-5 py-5 sm:px-7">
            <h2 className="text-2xl font-bold">
              Class 6 Onam Exam Timetable 2026
            </h2>
            <p className="text-gray-300 mt-2 text-sm">
              Subject-wise examination dates and sessions
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {timetable.map((exam, index) => (
              <div
                key={exam.date + exam.subject}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 px-4 py-5 sm:px-7 hover:bg-gray-50 transition"
              >
                <div>
                  <p className="text-xs text-gray-500 mb-1">Exam Date</p>
                  <p className="font-bold text-gray-900">
                    {exam.date}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Day</p>
                  <p className="text-gray-800 font-medium">
                    {exam.day}
                  </p>
                </div>

                <div className="col-span-2 md:col-span-1">
                  <p className="text-xs text-gray-500 mb-1">Subject</p>
                  <p className="text-gray-900 font-semibold">
                    {exam.subject}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Session</p>
                  <span className="inline-block bg-blue-50 text-blue-800 font-bold text-sm px-3 py-1 rounded-full">
                    {exam.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 px-5 py-4 sm:px-7 text-sm text-gray-600">
            <p>
              <strong>FN:</strong> Forenoon (Morning Session)
              <span className="mx-3">|</span>
              <strong>AN:</strong> Afternoon Session
            </p>
          </div>
        </section>

        {/* Second Description */}
        <section className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Class 6 Onam Exam Dates and Examination Schedule
          </h2>

          <div className="text-gray-700 leading-8 space-y-4">
            <p>
              According to the timetable provided above, the Class 6 Onam
              Examination 2026 begins on 13 August 2026 and concludes on
              20 August 2026. The schedule covers eight calendar days,
              with examinations arranged on six different dates. The first
              day includes Malayalam 2 in the forenoon session, followed
              by Malayalam 1 or the respective second-language options
              in the afternoon. Hindi is scheduled for the afternoon
              session on 14 August.
            </p>

            <p>
              The next examinations are Social Science in the forenoon
              and Arts in the afternoon on 17 August, followed by
              Mathematics on 18 August. English is scheduled for the
              afternoon session on 19 August, while Science is the final
              examination on 20 August. Students should pay attention
              to the FN and AN timings because some dates have two
              separate examination sessions. Checking the date, subject
              and session together can help avoid confusion while
              preparing for each paper. Students are advised to follow
              the timetable carefully and confirm any school-level
              instructions before attending the examinations.
            </p>
          </div>
        </section>

        {/* PDF Download */}
        <section className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 text-center">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📄</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Download Class 6 Onam Exam Time Table PDF
          </h2>

          <p className="text-gray-600 leading-7 max-w-2xl mx-auto mb-6">
            Download the Class 6 Onam examination timetable in PDF format.
            Save a copy on your mobile phone or computer so that you can
            check the examination dates, subjects and sessions whenever
            required.
          </p>

          <a
            href="/pdf/class-6-onam-timetable.pdf"
            download
            className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Download Timetable PDF
          </a>
        </section>

        {/* YouTube Description */}
        <section className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Class 6 Online Learning Resources and YouTube Classes
          </h2>

          <p className="text-gray-700 leading-8 mb-5">
            Along with the examination timetable, students can make use
            of online learning resources to strengthen their understanding
            of different subjects. Watching educational explanations and
            revision lessons can help students revisit difficult topics,
            understand important concepts and revise lessons at their
            own pace. Exam Focus Plus provides educational updates and
            learning-related content for school students. Students can
            visit the channel to explore available study videos and
            educational resources that may support their classroom
            learning and examination preparation. Choose lessons according
            to your subjects and the topics you need to revise. Regular
            revision, textbook reading and practising questions are
            important parts of effective preparation.
          </p>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            Visit Exam Focus Plus YouTube Channel
          </a>
        </section>

        {/* Third Description */}
        <section className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Useful Study Materials for Class 6 Students
          </h2>

          <div className="text-gray-700 leading-8 space-y-4">
            <p>
              Preparing for school examinations involves more than simply
              checking the timetable. Students should understand the
              portions, revise important lessons and practise answering
              different types of questions. To make this process easier,
              Exam Focus Plus brings together useful academic resources
              for Class 6 students. These include examination schedules,
              subject-wise portions and previous year question papers.
              Each resource serves a different purpose in the learning
              process. Portions help students identify the lessons to
              concentrate on, while previous year question papers provide
              opportunities to practise questions and become familiar
              with examination formats.
            </p>

            <p>
              Students can also explore the Class 6 Christmas examination
              timetable to stay informed about other school examination
              updates. These resources can be used alongside regular
              textbook study, classroom notes and teacher guidance.
              Instead of studying without a plan, students can use the
              available materials to organise their revision subject
              by subject. Parents can also refer to these pages to help
              children keep their study materials organised. Explore
              the related links below to access the available Class 6
              learning resources and other examination information.
            </p>
          </div>
        </section>

        {/* Related Resources */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Class 6 Related Study Materials
          </h2>

          <p className="text-gray-600 leading-7 mb-6">
            Explore these Class 6 educational pages for more examination
            updates, syllabus information and practice materials.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:-translate-y-1 transition"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {resource.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {resource.description}
                </p>

                <span className="inline-block mt-5 text-blue-700 font-semibold text-sm">
                  Explore Resource →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Other Classes */}
        <section className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Onam Exam Time Tables for Other Classes
          </h2>

          <p className="text-gray-600 leading-7 mb-6">
            Looking for examination schedules for other school classes?
            Visit the following pages to explore the available Kerala
            Onam examination timetables for different standards.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {otherClasses.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-center bg-blue-50 text-blue-800 font-bold py-4 px-3 rounded-xl hover:bg-blue-700 hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Preparation Tips */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Preparation Tips for Class 6 Students
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-7">
            <li>
              Read the prescribed textbook lessons and revise important topics regularly.
            </li>
            <li>
              Prepare a simple study timetable based on the examination dates.
            </li>
            <li>
              Practise questions from different subjects to improve confidence.
            </li>
            <li>
              Give extra attention to subjects and lessons that you find difficult.
            </li>
            <li>
              Keep your textbooks, notes and other study materials organised.
            </li>
            <li>
              Check the examination session and date before each paper.
            </li>
          </ul>
        </section>

        {/* Back Link */}
        <div className="text-center py-5">
          <Link
            href="/onam-exam"
            className="inline-block text-blue-700 font-semibold hover:text-blue-900 transition"
          >
            ← Back to Onam Exam
          </Link>
        </div>

      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-8 border-t border-gray-200 pt-6">
        <p>
          © 2026 Exam Focus Plus. Educational resources for Kerala school students.
        </p>
      </footer>
    </main>
  );
}