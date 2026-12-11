import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Time Table 2026 Kerala | Exam Focus Plus",
  description:
    "Check Kerala Class 5 Christmas Exam Time Table 2026. Get the examination schedule, Christmas exam portions, previous year question papers, Onam resources, and video classes.",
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

interface ExamRow {
  date: string;
  day: string;
  subject: string;
  session: "FN" | "AN";
}

interface VideoItem {
  subject: string;
  url: string;
  id: string;
}

interface UsefulLinkItem {
  title: string;
  subtitle: string;
  href: string;
  tag: string;
  external?: boolean;
}

interface ClassResourceGroup {
  className: string;
  portionsHref: string;
  timetableHref: string;
  questionsHref: string;
}

const exams: ExamRow[] = [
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

const videos: VideoItem[] = [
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

const class5ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 5 Christmas Exam Portions 2026",
    subtitle: "Subject-wise Christmas exam syllabus and chapter list for Class 5.",
    href: "/class-5-portions-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Exam Time Table 2026",
    subtitle: "Check exam dates and session schedule for Class 5 Christmas exam.",
    href: "/class-5-christmas-timetable-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Previous Year Questions",
    subtitle: "Practise Class 5 Christmas exam previous year question papers.",
    href: "/class-5-previous-year-questions-26",
    tag: "Class 5 · Christmas",
  },
];

const class6ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 6 Christmas Exam Portions 2026",
    subtitle: "Complete Class 6 Christmas exam syllabus and subject portions.",
    href: "/class-6-portions-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Exam Time Table 2026",
    subtitle: "Check Class 6 Christmas examination dates and afternoon sessions.",
    href: "/class-6-christmas-timetable-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Previous Year Questions",
    subtitle: "Practise Class 6 Christmas exam previous year question papers.",
    href: "/class-6-previous-year-questions-26",
    tag: "Class 6 · Christmas",
  },
];

const onamAndYoutubeLinks: UsefulLinkItem[] = [
  {
    title: "Class 5 Onam Exam Portions & Notes",
    subtitle: "First term / Onam exam portions and revision notes for Class 5.",
    href: "/class-5-onam-portions",
    tag: "Onam Exam",
  },
  {
    title: "Class 5 Onam Exam Question Papers",
    subtitle: "Previous year Onam examination question papers for practice.",
    href: "/class-5-onam-question-papers",
    tag: "Onam Exam",
  },
  {
    title: "Onam Exam Resources Hub (All Classes)",
    subtitle: "Browse Onam exam portions, question papers and answer keys.",
    href: "/onam-exam",
    tag: "Onam Exam",
  },
  {
    title: "Exam Focus Plus YouTube Channel",
    subtitle: "Watch answer key discussions, lessons and exam updates on YouTube.",
    href: "https://youtube.com/@examfocusplus-hg7hb",
    tag: "YouTube",
    external: true,
  },
];

const classesWithThreeLinks: ClassResourceGroup[] = [
  {
    className: "Class 5",
    portionsHref: "/class-5-portions-26",
    timetableHref: "/class-5-christmas-timetable-26",
    questionsHref: "/class-5-previous-year-questions-26",
  },
  {
    className: "Class 6",
    portionsHref: "/class-6-portions-26",
    timetableHref: "/class-6-christmas-timetable-26",
    questionsHref: "/class-6-previous-year-questions-26",
  },
  {
    className: "Class 7",
    portionsHref: "/class-7-portions-26",
    timetableHref: "/class-7-christmas-timetable-26",
    questionsHref: "/class-7-previous-year-questions-26",
  },
  {
    className: "Class 8",
    portionsHref: "/class-8-portions-26",
    timetableHref: "/class-8-christmas-timetable-26",
    questionsHref: "/class-8-previous-year-questions-26",
  },
  {
    className: "Class 9",
    portionsHref: "/class-9-portions-26",
    timetableHref: "/class-9-christmas-timetable-26",
    questionsHref: "/class-9-previous-year-questions-26",
  },
  {
    className: "Class 10 (SSLC)",
    portionsHref: "/sslc-portions-26",
    timetableHref: "/sslc-christmas-timetable-26",
    questionsHref: "/sslc-previous-year-questions-26",
  },
  {
    className: "Plus One",
    portionsHref: "/plus-one-portions-26",
    timetableHref: "/plus-one-christmas-timetable-2026",
    questionsHref: "/plus-one-previous-year-questions-26",
  },
  {
    className: "Plus Two",
    portionsHref: "/plus-two-portions-26",
    timetableHref: "/plus-two-science-christmas-timetable-2026",
    questionsHref: "/plus-two-previous-year-questions-26",
  },
];

export default function Class5TimetablePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 text-slate-800 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Class 5 / Christmas Exam Time Table 2026 */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/class-5" className="text-blue-700 hover:underline">
            Class 5
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">
            Christmas Exam Time Table 2026
          </span>
        </nav>

        {/* Main 2-Column Split Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* HERO SECTION */}
            <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-100 sm:text-sm">
                Exam Focus Plus
              </p>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                CLASS 5 CHRISTMAS EXAM TIME TABLE 2026
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
                The Kerala Class 5 Christmas Examination 2026 is scheduled
                from 8 December to 17 December 2026. Students have a
                10-calendar-day examination period to complete their Christmas
                assessments. It is a good idea to begin preparing early rather
                than waiting until the examination dates are near. Check the
                available subject-wise portions, revise textbook lessons and
                practise previous year question papers regularly. A simple study
                timetable can help students organise their revision and give
                attention to every subject. Use the resources available on Exam
                Focus Plus to support your Christmas examination preparation.
              </p>
            </section>

            {/* EXAM TIMETABLE */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="mb-4 text-xl font-bold text-slate-800 sm:text-2xl">
                📅 Class 5 Christmas Examination Schedule
              </h2>

              <div className="overflow-hidden rounded-xl border border-slate-200">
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
                        key={exam.date + "-" + exam.subject + "-" + exam.session}
                        className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                      >
                        <td className="border-b border-slate-200 px-2 py-3 text-xs text-slate-700 sm:px-4 sm:text-sm">
                          {exam.date}
                        </td>

                        <td className="border-b border-slate-200 px-1 py-3 text-xs text-slate-700 sm:px-4 sm:text-sm">
                          {exam.day}
                        </td>

                        <td className="break-words border-b border-slate-200 px-1 py-3 text-xs font-semibold text-slate-800 sm:px-4 sm:text-sm">
                          {exam.subject}
                        </td>

                        <td className="border-b border-slate-200 px-1 py-3 text-center">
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

              <div className="mt-4 rounded-lg bg-blue-50 p-4">
                <p className="text-xs leading-6 text-blue-800 sm:text-sm">
                  <strong>Note:</strong> FN means Forenoon and AN means
                  Afternoon. Students should confirm the examination schedule
                  with their respective schools.
                </p>
              </div>
            </section>

            {/* TIMETABLE PDF */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📄</span>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                    Class 5 Christmas Exam Time Table PDF
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    View and download the examination schedule
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Keep a copy of the Class 5 Christmas examination timetable for
                easy reference during your preparation. Students and parents can
                view the schedule online or download the PDF to check the
                examination dates whenever required.
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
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

            {/* PORTIONS & QUESTION PAPERS CARDS (2-Column Grid inside Left Column) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">📝</span>
                    <h2 className="text-lg font-bold text-slate-800">
                      Class 5 Christmas Exam Portions 2026
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    Knowing the portions before starting revision can help Class 5
                    students prepare in an organised way for the Christmas
                    examination. Go through prescribed lessons and topics for
                    each subject and revise difficult lessons regularly.
                  </p>
                </div>

                <Link
                  href="/class-5-portions-26"
                  className="mt-4 inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >
                  View Class 5 Exam Portions
                  <span>→</span>
                </Link>
              </section>

              <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">✏️</span>
                    <h2 className="text-lg font-bold text-slate-800">
                      Class 5 Previous Year Question Papers
                    </h2>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    Practising previous year question papers helps Class 5
                    students become familiar with examination questions, improve
                    writing speed, manage time, and revise mistakes.
                  </p>
                </div>

                <Link
                  href="/class-5-previous-year-questions-26"
                  className="mt-4 inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >
                  View Class 5 Question Papers
                  <span>→</span>
                </Link>
              </section>
            </div>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Class 5 &amp; Class 6 Christmas Exam Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Quick links for Class 5 and Class 6 Christmas exam portions,
                time table, and previous year question papers.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 5 Christmas Links
                  </h3>
                  {class5ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 6 Christmas Links
                  </h3>
                  {class6ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Onam Exam Hub & YouTube Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Onam Exam Hub &amp; YouTube Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Access Onam exam resources across classes and visit the Exam Focus
                Plus YouTube channel.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  href="/onam-exam"
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold text-blue-600">
                    ONAM EXAM HUB
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Onam Exam Resources Hub (All Classes)
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Explore all Onam exam study resources and updates across
                    classes.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                    Open Page →
                  </span>
                </Link>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-red-200 bg-red-50/50 p-3.5 transition hover:border-red-400 hover:bg-red-50"
                >
                  <span className="text-[11px] font-semibold text-red-600">
                    YOUTUBE CHANNEL
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Exam Focus Plus YouTube Channel
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Watch video classes, answer keys, and exam preparation
                    sessions.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-red-600">
                    Open YouTube ↗️
                  </span>
                </a>
              </div>
            </section>

            {/* YouTube Channel Banner */}
            <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-3xl">
                  ▶️
                </div>

                <div className="flex-grow">
                  <h2 className="text-xl font-bold text-slate-900">
                    Learn More with Exam Focus Plus
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    Visit the Exam Focus Plus YouTube channel for subject-wise
                    video lessons, examination discussions, answer key
                    explanations and useful learning resources. Students can
                    watch video discussions to understand questions, revise
                    important concepts and clear their doubts. Subscribe to our
                    channel to stay connected with new educational videos and
                    examination updates for Kerala syllabus students.
                  </p>

                  <Link
                    href="https://youtube.com/@examfocusplus-hg7hb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
                  >
                    Subscribe on YouTube →
                  </Link>
                </div>
              </div>
            </section>

            {/* VIDEO CLASSES */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                  🎥 Class 5 Christmas Exam Video Classes
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Watch the Class 5 Christmas examination answer key
                  discussions and subject-wise video lessons. These videos can
                  help students review questions, understand answers and revise
                  important topics after practising the examination papers.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {videos.map((video) => (
                  <a
                    key={video.id}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-video overflow-hidden bg-slate-100">
                      <img
                        src={
                          "https://img.youtube.com/vi/" +
                          video.id +
                          "/hqdefault.jpg"
                        }
                        alt={"Class 5 " + video.subject + " Christmas exam video"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-lg text-white shadow-lg">
                          ▶️
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5">
                      <h3 className="text-sm font-bold text-slate-800">
                        Class 5 {video.subject}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-red-600 sm:text-sm">
                        Watch Video →
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-red-50 p-5 text-center">
                <h3 className="text-lg font-bold text-slate-800">
                  More Learning Videos
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Visit the Exam Focus Plus YouTube channel for more examination
                  discussions, answer keys and educational videos for Kerala
                  syllabus students.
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

            {/* PREPARATION TIPS */}
            <section className="rounded-2xl border border-green-200 bg-green-50 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-green-900 sm:text-xl">
                💡 Preparation Tips for Class 5 Students
              </h2>

              <p className="mt-3 text-sm leading-7 text-green-800">
                Start your revision early and follow a simple daily study
                routine. Read each lesson carefully, practise textbook activities
                and solve previous year question papers. Spend more time on
                topics that you find difficult and revise completed lessons
                regularly. Take short breaks between study sessions and get enough
                rest before examination days. Consistent preparation can help you
                approach the Christmas examination with confidence.
              </p>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, subject-wise classes and exam
                preparation tips on our YouTube channel.
              </p>
              <a
                href="https://youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-900"
              >
                <span>▶</span>
                <span>Visit YouTube Channel</span>
              </a>
            </section>

            {classesWithThreeLinks.map((cls) => (
              <section
                key={cls.className}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <h2 className="text-sm font-bold text-slate-900">
                  {cls.className} Resources
                </h2>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
                  <Link
                    href={cls.portionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    1. {cls.className} Portions →
                  </Link>
                  <Link
                    href={cls.timetableHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    2. {cls.className} Time Table →
                  </Link>
                  <Link
                    href={cls.questionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    3. {cls.className} Question Papers →
                  </Link>
                </div>
              </section>
            ))}
          </aside>
        </div>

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