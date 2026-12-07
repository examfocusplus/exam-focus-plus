import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Christmas Exam Portions 2026 PDF – Class 10 All Subjects | Exam Focus Plus",
  description:
    "Download Kerala SSLC Christmas Exam 2026 portions PDF for Malayalam, English, Hindi, Maths, Physics, Chemistry, Biology and Social Science.",
  keywords: [
    "SSLC Christmas Exam 2026",
    "SSLC Christmas Exam Portions 2026",
    "SSLC Portions PDF",
    "Class 10 Christmas Exam Portions",
    "Kerala SSLC Portions",
    "SSLC Malayalam Portions",
    "SSLC English Portions",
    "SSLC Hindi Portions",
    "SSLC Maths Portions",
    "SSLC Physics Portions",
    "SSLC Chemistry Portions",
    "SSLC Biology Portions",
    "SSLC Social Science Portions",
    "Class 10 Study Materials",
    "Kerala Class 10 Exam Preparation",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "/sslc-portions-26",
  },
  openGraph: {
    title: "SSLC Christmas Exam Portions 2026 PDF",
    description:
      "Download SSLC Class 10 Christmas examination portions PDFs for all available subjects.",
    url: "https://examfocusplus.in/sslc-portions-26",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

const subjects = [
  { name: "Malayalam", file: "malayalam-10.pdf", icon: "📖" },
  { name: "English", file: "english-10.pdf", icon: "🔤" },
  { name: "Hindi", file: "hindi-10.pdf", icon: "📝" },
  { name: "Mathematics", file: "maths-10.pdf", icon: "📐" },
  { name: "Chemistry", file: "chemistry-10.pdf", icon: "🧪" },
  { name: "Physics", file: "physics-10.pdf", icon: "⚛️" },
  { name: "Biology", file: "biology-10.pdf", icon: "🧬" },
  { name: "Social Science", file: "social-10.pdf", icon: "🌍" },
];

const otherClasses = [
  { name: "Class 5", href: "/class-5" },
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

const lowerAndHighSchoolClasses = [
  { name: "Class 9 Resources", href: "/class-9" },
  { name: "Class 8 Resources", href: "/class-8" },
  { name: "Class 7 Resources", href: "/class-7" },
  { name: "Class 6 Resources", href: "/class-6" },
  { name: "Class 5 Resources", href: "/class-5" },
];

export default function SSLCPortionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 sm:text-sm">
          <Link href="/" className="text-green-800 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="text-green-800 hover:underline">
            SSLC
          </Link>
          <span>/</span>
          <span className="text-gray-900">
            SSLC Christmas Exam Portions 2026
          </span>
        </nav>

        {/* 2-Column Layout: Left Main Content + Balanced Right Sidebar */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN CONTENT (8 Columns) */}
          <div className="space-y-6 lg:col-span-8">
            <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 px-5 py-8 text-center text-white shadow-lg sm:px-10 sm:py-10">
              <div className="mb-2 text-4xl">🎄</div>

              <p className="mb-2 text-xs font-bold tracking-widest text-green-200">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-extrabold sm:text-3xl">
                SSLC Christmas Exam Portions 2026
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-green-100">
                Get subject-wise Kerala SSLC Class 10 Christmas Exam 2026
                portions in PDF format. Find the available study materials
                for all major subjects in one place and use them to plan
                your examination preparation.
              </p>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 text-center">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Subject-wise Portions PDF
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Choose a subject to view or download its portions.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => {
                  const pdfPath = "/pdf/portions/" + subject.file;

                  return (
                    <div
                      key={subject.name}
                      className="flex flex-col rounded-2xl border border-green-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50">
                          <span className="text-2xl">{subject.icon}</span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-gray-900">
                            {subject.name}
                          </h3>
                          <p className="mt-1 text-xs text-gray-500">
                            SSLC Class 10
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <a
                          href={pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 rounded-lg bg-green-700 px-2 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                        >
                          <span>👁️</span>
                          View PDF
                        </a>

                        <a
                          href={pdfPath}
                          download={subject.file}
                          className="flex items-center justify-center gap-1.5 rounded-lg border border-green-700 bg-white px-2 py-2.5 text-sm font-bold text-green-800 transition hover:bg-green-50"
                        >
                          <span>⬇️</span>
                          Download
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-green-200 bg-green-50 p-4 shadow-sm sm:p-5">
              <div className="flex items-start gap-3">
                <span className="text-xl">ℹ️</span>
                <div>
                  <h2 className="font-bold text-gray-900">
                    How to Use SSLC Portions
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-gray-700">
                    Select your subject and open the PDF to check the
                    examination portions. You can also download the file
                    and keep it available for offline study. Prepare each
                    subject according to the portions provided.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-center text-lg font-bold text-gray-900">
                Explore More SSLC Resources
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link
                  href="/sslc-christmas-timetable-26"
                  className="rounded-xl border border-green-200 bg-green-50 p-3 text-center text-sm font-semibold text-green-900 transition hover:bg-green-100"
                >
                  🎄 SSLC Christmas Exam Time Table
                </Link>

                <Link
                  href="/sslc-previous-year-questions-26"
                  className="rounded-xl border border-green-200 bg-green-50 p-3 text-center text-sm font-semibold text-green-900 transition hover:bg-green-100"
                >
                  📄 SSLC Previous Year Question Papers
                </Link>

                <Link
                  href="/onam-exam/class-10"
                  className="rounded-xl border border-green-200 bg-green-50 p-3 text-center text-sm font-semibold text-green-900 transition hover:bg-green-100 sm:col-span-2"
                >
                  🌿 SSLC Onam Exam Resources
                </Link>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-center text-lg font-bold text-gray-900">
                Other Classes
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-center text-sm leading-6 text-gray-600">
                Explore examination timetables, portions and question
                papers for other Kerala school classes.
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {otherClasses.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="rounded-lg border border-red-800 bg-white px-4 py-2 text-sm font-semibold text-red-900 transition hover:bg-red-50"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap justify-center gap-3 pb-2">
              <Link
                href="/sslc"
                className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                ← Back to SSLC
              </Link>

              <Link
                href="/"
                className="rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Home
              </Link>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 Columns - Matches Left Column Height) */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="overflow-hidden rounded-2xl bg-red-600 p-5 text-center text-white shadow-sm sm:p-6">
              <div className="text-3xl">▶️</div>
              <h2 className="mt-2 text-lg font-extrabold">
                Learn with Exam Focus Plus
              </h2>
              <p className="mt-2 text-sm leading-6 text-red-50">
                Watch educational videos, exam preparation classes and
                useful learning content on our YouTube channel.
              </p>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb?si=M_23Nski_PyNmtjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                Visit YouTube Channel →
              </a>
            </section>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📌 SSLC Portion Study Tips
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-gray-700 sm:text-sm">
                <li>
                  Tick off completed chapters from each subject PDF and match
                  them with the{" "}
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="font-semibold text-green-800 underline"
                  >
                    SSLC Christmas Time Table
                  </Link>
                  .
                </li>
                <li>
                  Prioritise Social Science map/dates, Maths steps &amp;
                  theorems, Science formulas/diagrams, and language writing
                  formats.
                </li>
                <li>
                  Practise chapter-end and past questions from{" "}
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="font-semibold text-green-800 underline"
                  >
                    SSLC Previous Year Papers
                  </Link>{" "}
                  after finishing each unit.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-sm">
              <h2 className="border-b border-sky-200 pb-2.5 text-base font-extrabold text-sky-950">
                🎓 Higher Secondary &amp; Stream Note
              </h2>
              <p className="mt-2.5 text-xs leading-6 text-sky-950 sm:text-sm">
                Building clear SSLC concepts across Science, Humanities,
                Social Science, and Languages helps you pick the right Higher
                Secondary stream (Science, Humanities, Commerce, or VHSE) with
                confidence.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                ❓ SSLC Portions FAQs
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-6 text-gray-700 sm:text-sm">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Which subjects are included on this page?
                  </h3>
                  <p className="mt-0.5">
                    Malayalam, English, Hindi, Mathematics, Chemistry, Physics,
                    Biology, and Social Science PDFs are provided.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    How can I save portions for offline study?
                  </h3>
                  <p className="mt-0.5">
                    Click Download on any subject card to save the PDF file
                    directly to your device.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                🏫 SSLC Exam Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                <li>
                  <Link
                    href="/sslc"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Main Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-christmas-timetable-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Christmas Time Table 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sslc-previous-year-questions-26"
                    className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                  >
                    → SSLC Previous Year Question Papers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="border-b border-gray-200 pb-2.5 text-base font-extrabold text-gray-900">
                📖 Class 9 to Class 5 Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium text-blue-700">
                {lowerAndHighSchoolClasses.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="block rounded-lg bg-gray-50 px-3 py-2 hover:bg-blue-50 hover:underline"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}