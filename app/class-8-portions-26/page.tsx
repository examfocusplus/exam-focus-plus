import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class 8 Christmas Exam Portions 2026 PDF | Kerala",
  description:
    "Download Kerala Class 8 Christmas Exam Portions 2026 subject-wise PDF files. Access Malayalam, English, Mathematics, Hindi, Chemistry, Biology, Physics and Social Science study materials.",
  keywords: [
    "Class 8 Christmas Exam Portions 2026",
    "Class 8 Christmas Exam Portions PDF",
    "Kerala Class 8 Portions",
    "8th Standard Christmas Exam Portions",
    "Class 8 Subject Wise Portions",
    "Class 8 Study Materials Kerala",
    "Class 8 Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-8-portions-26",
  },
  openGraph: {
    title: "Class 8 Christmas Exam Portions 2026",
    description:
      "Download subject-wise Kerala Class 8 Christmas Exam Portions 2026 PDF.",
    url: "https://examfocusplus.in/class-8-portions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const subjects = [
  { name: "Malayalam", file: "malayalam-8.pdf", icon: "📖" },
  { name: "English", file: "english-8.pdf", icon: "📝" },
  { name: "Mathematics", file: "maths-8.pdf", icon: "📐" },
  { name: "Hindi", file: "hindi-8.pdf", icon: "📚" },
  { name: "Chemistry", file: "chemistry-8.pdf", icon: "🧪" },
  { name: "Biology", file: "biology-8.pdf", icon: "🧬" },
  { name: "Physics", file: "physics-8.pdf", icon: "⚛️" },
  { name: "Social Science", file: "social-8.pdf", icon: "🌍" },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 9", href: "/class-9" },
  { name: "SSLC", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const videoId = "fD1BY9YGZII";
const videoLink = "https://youtu.be/fD1BY9YGZII?si=3_RAzHB-RdSb8pX0";

export default function Class8PortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">

        <section className="mb-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-9">
          <div className="mb-3 text-3xl">📚</div>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            CLASS 8 CHRISTMAS EXAM PORTIONS 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
            Prepare for the Kerala Class 8 Christmas Examination 2026
            with subject-wise portions and study materials. This page
            provides easy access to PDF files for Malayalam, English,
            Mathematics, Hindi, Chemistry, Biology, Physics and Social
            Science. Students can refer to the individual subject PDFs
            to identify the topics included in the examination and
            organise their preparation. These resources are arranged
            in one place to make studying easier and more convenient.
            Each document can be opened online or downloaded for
            offline reading and revision. Use the subject-wise portions
            to plan your study schedule and revise the relevant topics
            before the Christmas examination.
          </p>
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
              📘 Class 8 Subject-wise Portions
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Select your subject to view or download the Christmas Exam 2026 PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const pdfPath = "/pdf/portions/" + subject.file;

              return (
                <article
                  key={subject.file}
                  className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-3xl">{subject.icon}</span>

                    <div>
                      <h3 className="text-lg font-bold text-blue-950">
                        {subject.name}
                      </h3>
                      <p className="text-xs text-blue-700">
                        Class 8 | Christmas Exam 2026
                      </p>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-6 text-slate-700">
                    Class 8 {subject.name} Christmas Exam 2026 portions.
                    Access the subject-wise study topics in PDF format.
                  </p>

                  <div className="flex gap-2">
                    <a
                      href={pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      👁️ View PDF
                    </a>

                    <a
                      href={pdfPath}
                      download
                      className="flex-1 rounded-lg border border-blue-700 bg-white px-3 py-2.5 text-center text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      ⬇️ Download
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <h2 className="text-lg font-bold text-blue-950">
            📌 How to Use Class 8 Portions
          </h2>
          <p className="mt-2 text-sm leading-7 text-blue-900">
            Download the subject-wise portions and check the topics
            included for the Christmas examination. Organise your
            revision according to each subject and use the portions
            as a guide while preparing your study schedule. Keep the
            PDF files available for quick reference during revision.
          </p>
        </section>

        <section className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-blue-950">
            <span>🎥</span>
            Class 8 Christmas Exam Portions Video
          </h2>

          <p className="mb-4 text-sm leading-6 text-blue-900">
            Watch the video for additional guidance on Class 8 Christmas
            examination portions.
          </p>

          <a
            href={videoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full max-w-xs"
          >
            <div className="relative overflow-hidden rounded-lg border border-blue-200 shadow-sm">
              <img
                src={"https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg"}
                alt="Class 8 Christmas Exam Portions Video"
                className="aspect-video w-full object-cover transition group-hover:opacity-90"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-11 w-16 items-center justify-center rounded-xl bg-red-600 text-2xl text-white shadow-lg">
                  ▶️
                </span>
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-blue-900">
              ▶️ Watch Portions Video on YouTube
            </p>
          </a>
        </section>

        <section className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="/class-8-christmas-timetable-26"
            className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
          >
            <div className="text-2xl">📅</div>
            <h2 className="mt-2 font-bold text-blue-950">
              Class 8 Exam Time Table
            </h2>
            <p className="mt-1 text-sm text-blue-800">
              Check the subject-wise examination dates and sessions.
            </p>
            <span className="mt-3 inline-block text-sm font-bold text-blue-700">
              View Time Table →
            </span>
          </a>

          <a
            href="/class-8-previous-year-questions-26"
            className="rounded-xl border border-blue-200 bg-blue-50 p-5 transition hover:bg-blue-100"
          >
            <div className="text-2xl">📝</div>
            <h2 className="mt-2 font-bold text-blue-950">
              Class 8 Question Papers
            </h2>
            <p className="mt-1 text-sm text-blue-800">
              Practise using previous year question papers.
            </p>
            <span className="mt-3 inline-block text-sm font-bold text-blue-700">
              View Question Papers →
            </span>
          </a>
        </section>

        <section className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">▶️</span>
            <div>
              <h2 className="font-bold text-red-950">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-1 text-sm leading-6 text-red-800">
                Subscribe to Exam Focus Plus for educational videos,
                exam updates and useful learning resources.
              </p>
            </div>
          </div>

          <a
            href="https://youtube.com/@examfocusplus-hg7hb?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
          >
            ▶️ Subscribe to YouTube Channel
          </a>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Other Classes
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {otherClasses.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>

        <div className="mt-8 text-center">
          <a
            href="/class-8"
            className="inline-block rounded-lg border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-50"
          >
            ← Back to Class 8
          </a>
        </div>

      </div>
    </main>
  );
}