import Link from "next/link";

const subjects = [
  { name: "Mathematics", file: "maths-11.pdf" },
  { name: "Physics", file: "physics-11.pdf" },
  { name: "Chemistry", file: "chemistry-11.pdf" },
  { name: "Biology", file: "biology-11.pdf" },
  { name: "Computer Science", file: "computer-science-11.pdf" },
  { name: "English", file: "english-11.pdf" },
];

export const metadata = {
  title: "Plus One Christmas Exam Portions & Weightage 2026 | Exam Focus Plus",
  description:
    "Download Plus One Christmas Exam 2026 subject-wise portions and weightage PDFs for Mathematics, Physics, Chemistry, Biology, Computer Science and English.",
  keywords: [
    "Plus One Christmas Exam Portions 2026",
    "Plus One Christmas Exam Weightage",
    "Plus One Portions PDF",
    "Plus One Physics Portions",
    "Plus One Maths Portions",
    "Plus One Chemistry Portions",
    "Kerala Plus One Exam Portions",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/plus-one-portions-26",
  },
  openGraph: {
    title: "Plus One Christmas Exam Portions 2026 | Exam Focus Plus",
    description:
      "Subject-wise Plus One Christmas Exam portions and weightage PDFs for 2026.",
    url: "https://examfocusplus.in/plus-one-portions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function PlusOnePortionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-4 sm:px-4 sm:py-5">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 rounded-xl bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-4 py-5 text-center text-white shadow-sm">
          <div className="mb-1 text-3xl">🎄</div>
          <h1 className="text-xl font-bold sm:text-2xl">
            Plus One Christmas Exam Portions & Weightage 2026
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-5 text-green-50">
            Get the subject-wise Plus One Christmas Exam 2026 portions and
            weightage PDFs. Check the prescribed topics for each subject and
            use them to organise your revision and exam preparation.
          </p>
        </div>

        <section className="mb-4">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Plus One Christmas Exam Portions PDF 2026
          </h2>
          <p className="mb-3 text-sm leading-5 text-gray-600">
            Select a subject to view or download its portions and weightage.
            Check the topics carefully before starting your preparation.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const pdfPath = "/pdf/portions/" + subject.file;

              return (
                <div
                  key={subject.file}
                  className="rounded-lg border border-green-200 bg-white p-3 shadow-sm"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-lg">
                      📘
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      {subject.name}
                    </h3>
                  </div>

                  <p className="mb-3 text-xs text-gray-500">
                    Plus One Christmas Exam 2026
                  </p>

                  <div className="flex gap-2">
                    <a
                      href={pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-md bg-green-700 px-2 py-2 text-center text-xs font-semibold text-white hover:bg-green-800"
                    >
                      View PDF
                    </a>
                    <a
                      href={pdfPath}
                      download
                      className="flex-1 rounded-md border border-green-700 px-2 py-2 text-center text-xs font-semibold text-green-800 hover:bg-green-50"
                    >
                      Download
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-4 rounded-xl border border-green-200 bg-white p-3">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Plus One Christmas Exam Portions 2026
          </h2>
          <p className="mb-3 text-sm leading-5 text-gray-600">
            Watch the subject-wise portions explanation video to understand
            the topics included for the Plus One Christmas Examination 2026.
          </p>

          <a
            href="https://youtu.be/M0cfo4IIOhc?si=WNvmT_A3-uKkQNNf"
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-lg bg-gray-900">
              <img
                src="https://img.youtube.com/vi/M0cfo4IIOhc/hqdefault.jpg"
                alt="Plus One Christmas Exam Portions 2026 video"
                className="aspect-video w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <span className="flex h-12 w-16 items-center justify-center rounded-xl bg-red-900 text-2xl text-white shadow-lg transition group-hover:bg-red-950">
                  ▶️
                </span>
              </div>
            </div>
            <p className="mt-2 text-center text-sm font-semibold text-green-800">
              Watch Plus One Christmas Exam Portions 2026
            </p>
          </a>
        </section>

        <section className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3">
          <h2 className="mb-1 text-base font-bold text-green-950">
            Preparation Tip
          </h2>
          <p className="text-sm leading-5 text-green-900">
            Download the portions for each subject and prepare a revision
            schedule. Focus on the prescribed topics, practise important
            questions and revise regularly before the examination.
          </p>
        </section>

        <section className="mb-4">
          <h2 className="mb-1 text-lg font-bold text-gray-900">
            Related Plus One Exam Resources
          </h2>
          <p className="mb-3 text-sm leading-5 text-gray-600">
            Explore the Plus One Christmas exam timetable, previous question
            papers and other study resources on Exam Focus Plus.
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link
              href="/plus-one"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Plus One Main Page
            </Link>
            <Link
              href="/plus-one-christmas-timetable-2026"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Christmas Exam Time Table
            </Link>
            <Link
              href="/plus-one-previous-year-questions-26"
              className="rounded-lg border border-green-200 bg-white p-3 text-center text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Previous Year Question Papers
            </Link>
          </div>
        </section>

        <div className="mb-4 rounded-lg border border-red-900 bg-white p-3 text-center">
          <h2 className="mb-1 text-base font-bold text-gray-900">
            Exam Focus Plus YouTube Channel
          </h2>
          <p className="mb-3 text-sm text-gray-600">
            Watch more subject-wise video classes, exam preparation tips and
            study materials on our YouTube channel.
          </p>
          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-red-900 px-5 py-2 text-sm font-semibold text-white hover:bg-red-950"
          >
            ▶️ Visit YouTube Channel
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/plus-one"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white hover:bg-green-900"
          >
            Back to Plus One
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}