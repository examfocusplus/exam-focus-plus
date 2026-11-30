import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 5 Christmas Exam Portions 2026 | Exam Focus Plus",
  description:
    "Explore Class 5 Christmas Exam Portions 2026 Kerala syllabus. Find study guidance, Christmas exam timetable, previous year question papers and video classes for Class 5 students.",
  keywords: [
    "Class 5 Christmas Exam Portions 2026",
    "Class 5 Christmas Exam Time Table 2026",
    "Class 5 Christmas Exam Question Papers",
    "Class 5 Kerala syllabus portions",
    "Class 5 Christmas examination",
    "Class 5 exam preparation",
    "Class 5 previous year question papers",
    "Kerala Christmas Exam 2026",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-5-portions-26",
  },
  openGraph: {
    title: "Class 5 Christmas Exam Portions 2026",
    description:
      "Class 5 Christmas exam study guidance, timetable, previous year question papers and video classes.",
    url: "https://examfocusplus.in/class-5-portions-26",
    type: "website",
  },
};

const videos = [
  {
    subject: "Malayalam 1",
    id: "KO4iF0Iqz1E",
  },
  {
    subject: "Malayalam 2",
    id: "bKKDNzhtsNE",
  },
  {
    subject: "Hindi",
    id: "RWUsBWEEVws",
  },
  {
    subject: "Mathematics",
    id: "FoZrIJPa3mQ",
  },
  {
    subject: "Science",
    id: "vcdrXajvcsA",
  },
];

const relatedClasses = [
  { name: "Class 6", href: "/class-6" },
  { name: "Class 7", href: "/class-7" },
  { name: "Class 8", href: "/class-8" },
  { name: "Class 9", href: "/class-9" },
  { name: "Class 10 (SSLC)", href: "/sslc" },
  { name: "Plus One", href: "/plus-one" },
  { name: "Plus Two", href: "/plus-two" },
];

export default function Class5PortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-6">

        {/* Hero Section */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            Class 5 Christmas Exam Portions 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            The Class 5 Christmas Examination is an opportunity for students
            to review the lessons they have learned during the academic year.
            Preparing with a clear understanding of the portions can make
            revision more organised and effective. Students are encouraged
            to read their textbooks, revisit classroom notes and practise
            exercises from each subject. Instead of studying everything
            at the last moment, divide the available time among subjects
            and revise regularly. A planned approach can help students
            become more familiar with their lessons and feel confident
            before the examination.
          </p>
        </section>

        {/* Preparation Guide */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Class 5 Christmas Exam Study Guide
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Begin your preparation by checking the lessons completed in
            each subject. Give priority to understanding the concepts
            rather than memorising answers. Read textbook activities,
            practise written exercises and make short notes of important
            points. Keep a separate revision schedule for subjects that
            require more attention. Regular practice and reviewing
            previously studied lessons can help students improve their
            learning and prepare systematically for the Christmas exam.
          </p>
        </section>

        {/* Timetable Section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">📅</span>
            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Christmas Exam Time Table 2026
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Knowing the examination schedule in advance helps students
            organise their revision and manage study time effectively.
            Check the Class 5 Christmas Exam Time Table 2026 to know the
            examination dates and plan your preparation subject by subject.
            Students can use the schedule along with their daily study
            routine to avoid last-minute preparation and give sufficient
            attention to every subject.
          </p>

          <Link
            href="/class-5-christmas-timetable-26"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            View Class 5 Exam Time Table
          </Link>
        </section>

        {/* Question Papers Section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">📝</span>
            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Previous Year Question Papers
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Practising previous year question papers is a useful way to
            understand how examination questions are presented. It gives
            students an opportunity to test their knowledge, practise
            writing answers and identify topics that need further revision.
            Try answering questions within a set time and review your
            responses after completing each paper. Regular practice can
            improve accuracy, writing skills and time management before
            the Class 5 Christmas Examination.
          </p>

          <Link
            href="/class-5-previous-year-questions-26"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
          >
            View Class 5 Question Papers
          </Link>
        </section>

        {/* Video Classes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">🎥</span>
            <h2 className="text-xl font-bold text-slate-800">
              Class 5 Christmas Exam Video Classes
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Watch subject-wise video classes to support your Christmas
            examination preparation. These video discussions can help
            students revisit important questions, understand answers
            and revise topics covered in their lessons. Use them along
            with your textbooks and classroom notes for a more complete
            revision experience.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {videos.map((video) => (
              <a
                key={video.id}
                href={"https://youtu.be/" + video.id}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative">
                  <img
                    src={"https://img.youtube.com/vi/" + video.id + "/hqdefault.jpg"}
                    alt={"Class 5 " + video.subject + " video class"}
                    className="aspect-video w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-4xl text-white transition group-hover:bg-black/35">
                    ▶️
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-base font-semibold text-slate-800">
                    Class 5 {video.subject}
                  </h3>
                  <p className="mt-1 text-sm text-blue-600">
                    Watch Video Class →
                  </p>
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 sm:w-auto"
          >
            ▶️ Visit Exam Focus Plus YouTube Channel
          </a>
        </section>

        {/* Related Classes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Christmas Exam Resources – Other Classes
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Explore examination resources for other classes through
            Exam Focus Plus. Students can find relevant study materials,
            examination updates and preparation resources for different
            levels of the Kerala syllabus.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {relatedClasses.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="text-center">
          <Link
            href="/class-5"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Class 5
          </Link>
        </div>

      </div>
    </main>
  );
}