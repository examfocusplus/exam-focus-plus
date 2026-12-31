import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Second Term Exam Question Papers & Answer Keys 2026 | Kerala Syllabus",
  description:
    "Download Kerala SSLC Second Term Christmas Exam 2026 question papers and answer keys for Classes 10, 9, 8, 7, 6 and 5. Subject-wise PDF question papers, answer keys, exam timetable, portions and previous year question papers.",
  keywords: [
    "SSLC Second Term Exam 2026",
    "sslc christmas exam question paper 2026",
    "sslc christmas exam answer key 2026",
    "sslc maths christmas exam answer key 2026",
    "sslc physics christmas exam answer key 2026",
    "sslc chemistry christmas exam answer key 2026",
    "sslc biology christmas exam answer key 2026",
    "sslc social christmas exam answer key 2026",
    "sslc hindi christmas exam answer key 2026",
    "sslc english christmas exam answer key 2026",
    "sslc malayalam 1 christmas exam answer key 2026",
    "sslc malayalam 2 christmas exam answer key 2026",
    "SSLC Christmas Exam 2026",
    "SSLC Christmas Exam Question Papers",
    "SSLC Christmas Exam Answer Key 2026",
    "Kerala SSLC Question Papers",
    "SSLC Second Term Question Paper",
    "SSLC Second Term Answer Key",
    "Kerala State Syllabus Question Papers",
    "SSLC Exam Time Table 2026",
    "SSLC Exam Portions 2026",
    "SSLC Previous Year Question Papers 2025",
    "SSLC Study Materials",
    "Christmas Exam Answer Key Kerala",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/second-term-exam-2026",
  },
  openGraph: {
    title:
      "SSLC Second Term Exam Question Papers & Answer Keys 2026",
    description:
      "Class-wise and subject-wise Kerala Christmas Exam 2026 question papers and answer keys.",
    url: "https://examfocusplus.in/sslc/second-term-exam-2026",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const pdfFolder = "/pdf/xmas-questions-26/";

const subjects = [
  {
    id: "malayalam1",
    name: "Malayalam I",
    malayalam: "മലയാളം I",
    icon: "📘",
    description: "Malayalam First Language",
  },
  {
    id: "malayalam2",
    name: "Malayalam II",
    malayalam: "മലയാളം II",
    icon: "📗",
    description: "Malayalam Second Language",
  },
  {
    id: "hindi",
    name: "Hindi",
    malayalam: "ഹിന്ദി",
    icon: "📕",
    description: "Hindi Language",
  },
  {
    id: "english",
    name: "English",
    malayalam: "ഇംഗ്ലീഷ്",
    icon: "📙",
    description: "English Language",
  },
  {
    id: "biology",
    name: "Biology",
    malayalam: "ജീവശാസ്ത്രം",
    icon: "🧬",
    description: "Biology Question Paper",
  },
  {
    id: "chemistry",
    name: "Chemistry",
    malayalam: "രസതന്ത്രം",
    icon: "⚗️",
    description: "Chemistry Question Paper",
  },
  {
    id: "physics",
    name: "Physics",
    malayalam: "ഭൗതികശാസ്ത്രം",
    icon: "⚡",
    description: "Physics Question Paper",
  },
  {
    id: "social",
    name: "Social Science",
    malayalam: "സാമൂഹ്യശാസ്ത്രം",
    icon: "🌍",
    description: "Social Science Question Paper",
  },
];

const classDetails = [
  {
    number: 10,
    label: "Class 10",
    malayalam: "പത്താം ക്ലാസ്",
    description:
      "SSLC Second Term Christmas Examination 2026 question papers and answer keys.",
    examLabel: "SSLC Examination",
    badge: "SSLC",
    buttonText: "Class 10 Study Materials",
    buttonLink: "/sslc",
  },
  {
    number: 9,
    label: "Class 9",
    malayalam: "ഒമ്പതാം ക്ലാസ്",
    description:
      "Class 9 Second Term Christmas Examination 2026 subject-wise question papers and answer keys.",
    examLabel: "Class 9 Examination",
    badge: "Class 9",
    buttonText: "Class 9 Study Materials",
    buttonLink: "/class-9",
  },
  {
    number: 8,
    label: "Class 8",
    malayalam: "എട്ടാം ക്ലാസ്",
    description:
      "Class 8 Second Term Christmas Examination 2026 subject-wise question papers and answer keys.",
    examLabel: "Class 8 Examination",
    badge: "Class 8",
    buttonText: "Class 8 Study Materials",
    buttonLink: "/class-8",
  },
  {
    number: 7,
    label: "Class 7",
    malayalam: "ഏഴാം ക്ലാസ്",
    description:
      "Class 7 Second Term Christmas Examination 2026 subject-wise question papers and answer keys.",
    examLabel: "Class 7 Examination",
    badge: "Class 7",
    buttonText: "Class 7 Study Materials",
    buttonLink: "/class-7",
  },
  {
    number: 6,
    label: "Class 6",
    malayalam: "ആറാം ക്ലാസ്",
    description:
      "Class 6 Second Term Christmas Examination 2026 subject-wise question papers and answer keys.",
    examLabel: "Class 6 Examination",
    badge: "Class 6",
    buttonText: "Class 6 Study Materials",
    buttonLink: "/class-6",
  },
  {
    number: 5,
    label: "Class 5",
    malayalam: "അഞ്ചാം ക്ലാസ്",
    description:
      "Class 5 Second Term Christmas Examination 2026 subject-wise question papers and answer keys.",
    examLabel: "Class 5 Examination",
    badge: "Class 5",
    buttonText: "Class 5 Study Materials",
    buttonLink: "/class-5",
  },
];

const sslcSubjects = [
  {
    name: "Physics",
    malayalam: "ഭൗതികശാസ്ത്രം",
    href: "/sslc/physics",
    icon: "⚡",
    description: "Physics notes, chapter-wise questions and answers.",
  },
  {
    name: "Chemistry",
    malayalam: "രസതന്ത്രം",
    href: "/sslc/chemistry",
    icon: "⚗️",
    description: "Chemistry notes, important questions and equations.",
  },
  {
    name: "Biology",
    malayalam: "ജീവശാസ്ത്രം",
    href: "/sslc/biology",
    icon: "🧬",
    description: "Biology chapter notes and question answers.",
  },
  {
    name: "Mathematics",
    malayalam: "ഗണിതശാസ്ത്രം",
    href: "/sslc/maths",
    icon: "📐",
    description: "Mathematics formulas, problems and solutions.",
  },
  {
    name: "Geography",
    malayalam: "ഭൂമിശാസ്ത്രം",
    href: "/sslc/geography",
    icon: "🌍",
    description: "Geography chapter notes and study materials.",
  },
  {
    name: "History",
    malayalam: "ചരിത്രം",
    href: "/sslc/history",
    icon: "🏛️",
    description: "History notes and important question answers.",
  },
];

const quickLinks = [
  {
    title: "Christmas Exam Time Table 2026",
    malayalam: "ക്രിസ്മസ് പരീക്ഷ ടൈംടേബിൾ",
    href: "/sslc-christmas-timetable-26",
    icon: "📅",
    description: "Check the SSLC Christmas examination timetable.",
  },
  {
    title: "SSLC Portions 2026",
    malayalam: "എസ്എസ്എൽസി പരീക്ഷാ പാഠഭാഗങ്ങൾ",
    href: "/sslc-portions-26",
    icon: "📚",
    description: "View the subject-wise SSLC examination portions.",
  },
  {
    title: "Previous Year Question Papers 2025",
    malayalam: "2025 മുൻവർഷ ചോദ്യപേപ്പറുകൾ",
    href: "/sslc-previous-year-questions-26",
    icon: "📝",
    description: "Practise with previous year SSLC question papers.",
  },
];

const classStudyLinks = [
  {
    number: 9,
    title: "Class 9",
    malayalam: "ഒമ്പതാം ക്ലാസ്",
    href: "/class-9",
    icon: "🎓",
    description: "Class 9 notes, question papers and study resources.",
  },
  {
    number: 8,
    title: "Class 8",
    malayalam: "എട്ടാം ക്ലാസ്",
    href: "/class-8",
    icon: "📖",
    description: "Class 8 learning materials and exam preparation.",
  },
  {
    number: 7,
    title: "Class 7",
    malayalam: "ഏഴാം ക്ലാസ്",
    href: "/class-7",
    icon: "✏️",
    description: "Class 7 study materials and examination resources.",
  },
  {
    number: 6,
    title: "Class 6",
    malayalam: "ആറാം ക്ലാസ്",
    href: "/class-6",
    icon: "📒",
    description: "Class 6 subject-wise learning resources.",
  },
  {
    number: 5,
    title: "Class 5",
    malayalam: "അഞ്ചാം ക്ലാസ്",
    href: "/class-5",
    icon: "📘",
    description: "Class 5 study materials and exam resources.",
  },
];

const relatedLinks = [
  {
    title: "SSLC Study Materials",
    href: "/sslc",
    description: "Explore SSLC subject-wise study materials.",
  },
  {
    title: "SSLC Physics",
    href: "/sslc/physics",
    description: "Physics chapter-wise notes and questions.",
  },
  {
    title: "SSLC Chemistry",
    href: "/sslc/chemistry",
    description: "Chemistry chapter-wise notes and questions.",
  },
  {
    title: "SSLC Biology",
    href: "/sslc/biology",
    description: "Biology chapter-wise notes and questions.",
  },
  {
    title: "SSLC Mathematics",
    href: "/sslc/maths",
    description: "Mathematics notes and practice problems.",
  },
  {
    title: "SSLC Geography",
    href: "/sslc/geography",
    description: "Geography study materials.",
  },
  {
    title: "SSLC History",
    href: "/sslc/history",
    description: "History study materials.",
  },
  {
    title: "Latest Updates",
    href: "/latest-updates",
    description: "Latest Kerala school exam updates.",
  },
  {
    title: "Video Classes",
    href: "/video-classes",
    description: "Watch educational video lessons.",
  },
];

function getPdfName(
  subject: string,
  classNumber: number,
  answer: boolean
) {
  return (
    "xmas-" +
    subject +
    "-" +
    classNumber +
    (answer ? "-key" : "") +
    ".pdf"
  );
}

function PdfButton({
  href,
  label,
  type,
}: {
  href: string;
  label: string;
  type: "question" | "answer";
}) {
  const isQuestion = type === "question";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "flex min-h-[43px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-center text-sm font-semibold transition duration-200 " +
        (isQuestion
          ? "border border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400 hover:bg-blue-100"
          : "border border-green-200 bg-green-50 text-green-700 hover:border-green-400 hover:bg-green-100")
      }
    >
      <span>{isQuestion ? "📄" : "✅"}</span>
      <span>{label}</span>
    </a>
  );
}

function SectionHeading({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle?: string;
  icon?: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        {icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
            {icon}
          </span>
        )}
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500" />
    </div>
  );
}

function SidebarCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description?: string;
  href: string;
  icon?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      {icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg">
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold text-slate-800 transition group-hover:text-blue-700">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {description}
          </p>
        )}
      </div>
      <span className="pt-1 text-sm text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
        →
      </span>
    </Link>
  );
}

function ClassNavigation() {
  return (
    <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-700">
        Jump to Class
      </h2>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {classDetails.map((item) => (
          <a
            key={item.number}
            href={"#class-" + item.number}
            className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-3 text-center text-sm font-bold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100"
          >
            Class {item.number}
          </a>
        ))}
      </div>
    </div>
  );
}

function ClassPaperSection({
  classNumber,
  label,
  malayalam,
  description,
  examLabel,
  badge,
  buttonText,
  buttonLink,
}: {
  classNumber: number;
  label: string;
  malayalam: string;
  description: string;
  examLabel: string;
  badge: string;
  buttonText: string;
  buttonLink: string;
}) {
  const isSSLC = classNumber === 10;

  return (
    <section
      id={"class-" + classNumber}
      className="mb-10 scroll-mt-24"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex w-full flex-col justify-between gap-3 rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 p-4 text-white sm:flex-row sm:items-center sm:p-5 lg:max-w-2xl">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold">
                {badge}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                Second Term Exam 2026
              </span>
            </div>

            <h2 className="text-xl font-extrabold leading-tight sm:text-2xl">
              {label} Question Papers & Answer Keys
            </h2>

            <p className="mt-1 text-xs font-medium text-blue-100 sm:text-sm">
              {malayalam}
            </p>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-blue-100 sm:text-sm sm:leading-6">
              {description}
            </p>
          </div>

          <Link
            href={buttonLink}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white px-3 py-2.5 text-xs font-bold text-blue-800 shadow-sm transition hover:bg-blue-50 sm:px-4 sm:text-sm"
          >
            {buttonText}
            <span>→</span>
          </Link>
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-slate-800">
                Subject-wise PDF Downloads
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {examLabel} · Christmas Examination 2026
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {subjects.length} Subjects
            </span>
          </div>

          <div className="space-y-3">
            {subjects.map((subject) => {
              const questionPdf =
                pdfFolder +
                getPdfName(subject.id, classNumber, false);

              const answerPdf =
                pdfFolder +
                getPdfName(subject.id, classNumber, true);

              return (
                <div
                  key={subject.id}
                  className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(250px,0.9fr)] sm:items-center sm:p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl shadow-sm">
                      {subject.icon}
                    </span>

                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-800">
                        {subject.name}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {subject.malayalam}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {subject.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <PdfButton
                      href={questionPdf}
                      label="Question Paper"
                      type="question"
                    />

                    <PdfButton
                      href={answerPdf}
                      label="Answer Key"
                      type="answer"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <span className="text-xl">💡</span>
              <div>
                <h4 className="text-sm font-bold text-amber-900">
                  Exam Preparation Tip
                </h4>
                <p className="mt-1 text-xs leading-6 text-amber-800">
                  Download the question papers and practise answering
                  the questions within the examination time. After
                  completing the paper, use the answer key to review
                  your answers and identify topics that need more
                  preparation.
                </p>
              </div>
            </div>
          </div>

          {isSSLC && (
            <div className="mt-7 border-t border-slate-200 pt-6">
              <SectionHeading
                title="More SSLC Exam Resources"
                subtitle="Important links for Class 10 Christmas examination preparation."
                icon="🎯"
              />

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {quickLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-slate-800 group-hover:text-blue-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                      Explore Resource <span>→</span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Prepare for the SSLC Christmas Examination
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Make use of the examination timetable, prescribed
                  portions and previous year question papers along
                  with the latest Second Term question papers.
                  Practising different question patterns can help
                  improve time management and confidence.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-800"
                  >
                    View Time Table
                  </Link>
                  <Link
                    href="/sslc-portions-26"
                    className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    View SSLC Portions
                  </Link>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    Previous Year Papers
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StudyClassSection({
  number,
  title,
  malayalam,
  href,
  icon,
  description,
}: {
  number: number;
  title: string;
  malayalam: string;
  href: string;
  icon: string;
  description: string;
}) {
  return (
    <div
      id={"related-class-" + number}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
          {icon}
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Class {number}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-extrabold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-sm font-medium text-slate-500">
        {malayalam}
      </p>

      <p className="mt-3 min-h-[48px] text-sm leading-6 text-slate-600">
        {description}
      </p>

      <Link
        href={href}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:from-indigo-700 hover:to-blue-700"
      >
        Explore Class {number}
        <span>→</span>
      </Link>
    </div>
  );
}

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group rounded-xl border border-slate-200 bg-white p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-800">
        <span>{question}</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-7 text-slate-600">
        {answer}
      </p>
    </details>
  );
}

export default function SecondTermExamPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="transition hover:text-blue-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="transition hover:text-blue-700">
            SSLC
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">
            Second Term Exam 2026
          </span>
        </nav>

        <div className="mb-7 w-full max-w-2xl overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-700 px-5 py-5 text-white shadow-lg sm:px-7 sm:py-7">
          <div className="max-w-4xl">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-white">
                KERALA STATE SYLLABUS
              </span>
              <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold text-white">
                CHRISTMAS EXAM 2026
              </span>
            </div>

            <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              SSLC SECOND TERM EXAM QUESTION PAPERS & ANSWER KEYS 2026
            </h1>

            <p className="mt-3 max-w-3xl text-sm font-medium leading-6 text-blue-100 sm:text-base sm:leading-7">
              Download subject-wise Christmas examination question
              papers and answer keys for Kerala State Syllabus
              Classes 10, 9, 8, 7, 6 and 5.
            </p>

            <p className="mt-2 text-xs leading-5 text-blue-100 sm:text-sm sm:leading-6">
              എസ്എസ്എൽസി ഉൾപ്പെടെയുള്ള 5 മുതൽ 10 വരെയുള്ള ക്ലാസുകളിലെ
              രണ്ടാം പാദവാർഷിക പരീക്ഷാ ചോദ്യപേപ്പറുകളും ഉത്തരസൂചികകളും
              ഇവിടെ ലഭ്യമാണ്.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="#class-10"
                className="rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-blue-950 shadow transition hover:bg-blue-50"
              >
                SSLC Question Papers
              </a>

              <a
                href="#all-classes"
                className="rounded-lg border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                All Classes
              </a>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div className="rounded-lg border border-white/20 bg-white/10 p-2.5 sm:p-3">
                <p className="text-xl font-extrabold sm:text-2xl">6</p>
                <p className="mt-1 text-[11px] text-blue-100 sm:text-xs">
                  Classes
                </p>
              </div>
              <div className="rounded-lg border border-white/20 bg-white/10 p-2.5 sm:p-3">
                <p className="text-xl font-extrabold sm:text-2xl">8</p>
                <p className="mt-1 text-[11px] text-blue-100 sm:text-xs">
                  Subjects
                </p>
              </div>
              <div className="rounded-lg border border-white/20 bg-white/10 p-2.5 sm:p-3">
                <p className="text-xl font-extrabold sm:text-2xl">PDF</p>
                <p className="mt-1 text-[11px] text-blue-100 sm:text-xs">
                  Question Papers
                </p>
              </div>
              <div className="rounded-lg border border-white/20 bg-white/10 p-2.5 sm:p-3">
                <p className="text-xl font-extrabold sm:text-2xl">PDF</p>
                <p className="mt-1 text-[11px] text-blue-100 sm:text-xs">
                  Answer Keys
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                title="Second Term Christmas Exam 2026"
                subtitle="Class-wise and subject-wise examination resources."
                icon="📝"
              />

              <p className="text-sm leading-7 text-slate-600">
                Exam Focus Plus provides Second Term Christmas Exam
                2026 question papers and answer keys for students
                following the Kerala State Syllabus. Students can
                select their class and download the available
                subject-wise PDF files for examination practice.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                The question paper section is organised class-wise.
                Each subject has separate options for downloading
                the question paper and its answer key. Use these
                resources to practise, revise important topics and
                evaluate your preparation.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-4">
                  <span className="text-2xl">📄</span>
                  <h3 className="mt-2 text-sm font-bold text-blue-900">
                    Question Papers
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-blue-800">
                    Subject-wise PDF question papers.
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-4">
                  <span className="text-2xl">✅</span>
                  <h3 className="mt-2 text-sm font-bold text-green-900">
                    Answer Keys
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-green-800">
                    Check and evaluate your answers.
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4">
                  <span className="text-2xl">🎯</span>
                  <h3 className="mt-2 text-sm font-bold text-indigo-900">
                    Exam Preparation
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-indigo-800">
                    Practise and improve exam readiness.
                  </p>
                </div>
              </div>
            </section>

            <ClassNavigation />

            <div className="mb-8" id="class-10-section">
              <SectionHeading
                title="SSLC Class 10 Question Papers & Answer Keys"
                subtitle="Second Term Christmas Examination 2026 – Class 10."
                icon="🎓"
              />

              <p className="mb-5 text-sm leading-7 text-slate-600">
                Download SSLC Class 10 subject-wise Second Term
                Christmas Exam question papers and answer keys.
                The section includes language subjects, science
                subjects and Social Science.
              </p>
            </div>

            {classDetails.map((item) => (
              <ClassPaperSection
                key={item.number}
                classNumber={item.number}
                label={item.label}
                malayalam={item.malayalam}
                description={item.description}
                examLabel={item.examLabel}
                badge={item.badge}
                buttonText={item.buttonText}
                buttonLink={item.buttonLink}
              />
            ))}

            <section
              id="all-classes"
              className="mb-10 scroll-mt-24"
            >
              <SectionHeading
                title="Related Study Materials – Classes 5 to 9"
                subtitle="Explore class-wise learning resources on Exam Focus Plus."
                icon="📚"
              />

              <p className="mb-5 text-sm leading-7 text-slate-600">
                Apart from the Second Term examination question
                papers, students can explore the dedicated class
                pages for additional study materials, examination
                resources and subject-wise learning content.
                Select your class below to visit its study
                materials page.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {classStudyLinks.map((item) => (
                  <StudyClassSection
                    key={item.number}
                    number={item.number}
                    title={item.title}
                    malayalam={item.malayalam}
                    href={item.href}
                    icon={item.icon}
                    description={item.description}
                  />
                ))}
              </div>
            </section>

            <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                title="How to Use Question Papers and Answer Keys"
                subtitle="A simple method to make your exam practice effective."
                icon="💡"
              />

              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-extrabold text-blue-700">
                    1
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Select Your Class
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Choose the appropriate class section from
                      the page and locate your required subject.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-extrabold text-blue-700">
                    2
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Download the Question Paper
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Open the question paper PDF and try to
                      complete it without referring to your notes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-extrabold text-blue-700">
                    3
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Follow the Examination Time
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Set a timer and practise answering the
                      questions within the prescribed examination
                      duration.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-extrabold text-blue-700">
                    4
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Check Your Answers
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      After completing the paper, open the
                      corresponding answer key and compare your
                      answers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-extrabold text-blue-700">
                    5
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Revise Difficult Topics
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Identify the questions you could not answer
                      correctly and revise the related textbook
                      topics.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                title="SSLC Subject-wise Study Materials"
                subtitle="Chapter-wise notes and question answers for Class 10."
                icon="📖"
              />

              <p className="mb-5 text-sm leading-7 text-slate-600">
                Use the subject-wise SSLC study material pages
                to revise textbook chapters, important concepts,
                formulas and question answers before the
                examination.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {sslcSubjects.map((subject) => (
                  <SidebarCard
                    key={subject.href}
                    title={subject.name + " – " + subject.malayalam}
                    description={subject.description}
                    href={subject.href}
                    icon={subject.icon}
                  />
                ))}
              </div>
            </section>

            <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                title="Frequently Asked Questions"
                subtitle="Information about Second Term Exam question papers."
                icon="❓"
              />

              <div className="space-y-3">
                <FaqItem
                  question="Where can I download SSLC Second Term Exam 2026 question papers?"
                  answer="Go to the Class 10 section on this page. Select the subject and click the Question Paper option to open its PDF."
                />

                <FaqItem
                  question="Are answer keys available along with question papers?"
                  answer="Separate Answer Key options are provided for each subject. Use the corresponding answer key to review your answers after completing the question paper."
                />

                <FaqItem
                  question="Which classes are included on this page?"
                  answer="This page includes Second Term Christmas Exam question paper sections for Classes 10, 9, 8, 7, 6 and 5."
                />

                <FaqItem
                  question="How can I prepare for the SSLC Christmas examination?"
                  answer="Practise the available question papers, revise the prescribed portions, check the examination timetable and review your answers using the answer keys."
                />

                <FaqItem
                  question="Where can I find SSLC chapter-wise notes?"
                  answer="Visit the Physics, Chemistry, Biology, Mathematics, Geography and History study material pages linked in the SSLC Subject-wise Study Materials section."
                />

                <FaqItem
                  question="Can I access Class 5 to Class 9 study materials?"
                  answer="Yes. The Related Study Materials section contains links to the Class 5, Class 6, Class 7, Class 8 and Class 9 pages."
                />

                <FaqItem
                  question="How should I use the previous year question papers?"
                  answer="Try answering previous year question papers under examination conditions. Review your answers and revise the topics where you need improvement."
                />

                <FaqItem
                  question="Where can I check the SSLC Christmas Exam timetable?"
                  answer="Use the Christmas Exam Time Table 2026 link provided below the Class 10 question paper and answer key section."
                />
              </div>
            </section>

            <section className="mb-10 overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
                      ▶️
                    </div>
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900">
                        Exam Focus Plus – YouTube
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        Watch educational videos, exam updates,
                        question paper discussions and answer
                        key explanations.
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://www.youtube.com/@examfocusplus-hg7hb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                  >
                    <span>▶</span>
                    Subscribe on YouTube
                  </a>
                </div>
              </div>
            </section>
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionHeading
                title="On This Page"
                subtitle="Quick navigation."
                icon="🧭"
              />

              <div className="space-y-2">
                {classDetails.map((item) => (
                  <a
                    key={item.number}
                    href={"#class-" + item.number}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    <span>
                      {item.label} Question Papers
                    </span>
                    <span>→</span>
                  </a>
                ))}

                <a
                  href="#all-classes"
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <span>Related Class Materials</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionHeading
                title="SSLC Subject Pages"
                subtitle="Chapter-wise notes and study materials."
                icon="📚"
              />

              <div className="space-y-3">
                {sslcSubjects.map((subject) => (
                  <SidebarCard
                    key={subject.href}
                    title={subject.name}
                    description={subject.description}
                    href={subject.href}
                    icon={subject.icon}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionHeading
                title="Important SSLC Links"
                subtitle="More examination resources."
                icon="🔗"
              />

              <div className="space-y-3">
                {quickLinks.map((item) => (
                  <SidebarCard
                    key={item.href}
                    title={item.title}
                    description={item.description}
                    href={item.href}
                    icon={item.icon}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionHeading
                title="Other Class Materials"
                subtitle="Explore resources for Classes 5–9."
                icon="🎒"
              />

              <div className="grid grid-cols-2 gap-2">
                {classStudyLinks.map((item) => (
                  <Link
                    key={item.number}
                    href={item.href}
                    className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-center transition hover:border-blue-400 hover:bg-blue-100"
                  >
                    <span className="block text-lg">
                      {item.icon}
                    </span>
                    <span className="mt-1 block text-sm font-bold text-blue-800">
                      Class {item.number}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionHeading
                title="Related Pages"
                subtitle="Explore more on Exam Focus Plus."
                icon="📌"
              />

              <div className="space-y-3">
                {relatedLinks.map((item) => (
                  <SidebarCard
                    key={item.href}
                    title={item.title}
                    description={item.description}
                    href={item.href}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-800 via-blue-700 to-blue-600 p-5 text-white shadow-md">
              <span className="text-3xl">🎯</span>
              <h2 className="mt-3 text-lg font-extrabold">
                Prepare. Practise. Succeed.
              </h2>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                Make a study plan, practise question papers
                regularly and revise every subject before
                your examination.
              </p>
              <Link
                href="/sslc"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 transition hover:bg-blue-50"
              >
                Explore SSLC Materials
                <span>→</span>
              </Link>
            </div>
          </aside>
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeading
            title="More Learning Resources"
            subtitle="Continue your preparation with Exam Focus Plus."
            icon="🌟"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/sslc"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="text-2xl">🎓</span>
              <h3 className="mt-3 font-bold text-slate-800">
                SSLC Study Materials
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Explore SSLC subjects and chapters.
              </p>
            </Link>

            <Link
              href="/latest-updates"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="text-2xl">🔔</span>
              <h3 className="mt-3 font-bold text-slate-800">
                Latest Updates
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Get the latest school and exam updates.
              </p>
            </Link>

            <Link
              href="/video-classes"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="text-2xl">🎬</span>
              <h3 className="mt-3 font-bold text-slate-800">
                Video Classes
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Learn through educational video lessons.
              </p>
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="text-2xl">🏠</span>
              <h3 className="mt-3 font-bold text-slate-800">
                Exam Focus Plus Home
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Return to the homepage and explore resources.
              </p>
            </Link>
          </div>
        </section>

        <footer className="mt-10 border-t border-slate-200 py-7 text-center">
          <p className="text-sm font-bold text-slate-700">
            Exam Focus Plus
          </p>
          <p className="mt-2 text-xs leading-6 text-slate-500">
            Kerala State Syllabus Study Materials, Question Papers
            and Examination Updates.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-blue-700">
              Home
            </Link>
            <Link
              href="/latest-updates"
              className="hover:text-blue-700"
            >
              Latest Updates
            </Link>
            <Link href="/sslc" className="hover:text-blue-700">
              SSLC
            </Link>
            <Link
              href="/video-classes"
              className="hover:text-blue-700"
            >
              Video Classes
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            © {new Date().getFullYear()} Exam Focus Plus. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}