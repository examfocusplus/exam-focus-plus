import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Exam Focus Plus",
  description:
    "Learn about Exam Focus Plus, an educational platform providing Kerala school students with exam timetables, portions, question papers and study resources.",
  alternates: {
    canonical: "https://examfocusplus.in/about",
  },
  openGraph: {
    title: "About Us | Exam Focus Plus",
    description:
      "Learn about Exam Focus Plus and our educational resources for Kerala school students.",
    url: "https://examfocusplus.in/about",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-4xl">

        <section className="mb-5 rounded-xl bg-gradient-to-r from-indigo-950 to-blue-800 p-5 text-white shadow-md sm:p-7">
          <p className="mb-2 text-sm font-semibold tracking-wide text-blue-200">
            EXAM FOCUS PLUS
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            About Us
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100">
            Welcome to Exam Focus Plus, an educational platform created
            to help Kerala school students access useful examination
            resources and study materials in one place.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            Who We Are
          </h2>

          <p className="text-sm leading-6 text-gray-700">
            Exam Focus Plus is an educational website focused on supporting
            school students in their academic preparation. Our aim is to
            make useful study resources easier to find and access. We
            organise educational materials by class and subject so that
            students can find the information they need without difficulty.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            What We Offer
          </h2>

          <p className="mb-3 text-sm leading-6 text-gray-700">
            Exam Focus Plus provides educational resources for students
            following the Kerala school syllabus, including:
          </p>

          <ul className="list-inside list-disc space-y-2 text-sm leading-6 text-gray-700">
            <li>School examination timetables and exam updates.</li>
            <li>Subject-wise examination portions and weightage.</li>
            <li>Previous year question papers and PDF materials.</li>
            <li>Study resources for different school classes.</li>
            <li>Educational videos and subject-wise learning support.</li>
            <li>Examination preparation tips and useful learning materials.</li>
          </ul>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            Our Mission
          </h2>

          <p className="text-sm leading-6 text-gray-700">
            Our mission is to make educational resources accessible and
            convenient for students. We aim to help learners organise
            their studies, understand examination requirements and prepare
            for their exams with greater confidence.
          </p>
        </section>

        <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">
            Our YouTube Channel
          </h2>

          <p className="text-sm leading-6 text-gray-700">
            Exam Focus Plus also shares educational videos and learning
            resources through its YouTube channel. Students can explore
            subject-related videos and additional exam preparation content.
          </p>

          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-950"
          >
            ▶️ Visit Our YouTube Channel
          </a>
        </section>

        <section className="mb-4 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <h2 className="mb-2 text-lg font-bold text-blue-950">
            Our Commitment
          </h2>

          <p className="text-sm leading-6 text-blue-900">
            We aim to keep our website organised and useful for students.
            We make efforts to provide clear information and accessible
            learning resources. Students are encouraged to verify important
            examination announcements with the respective official sources.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <h2 className="text-lg font-bold text-gray-900">
            Thank You for Visiting!
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Thank you for choosing Exam Focus Plus as part of your
            learning journey. We appreciate your support.
          </p>

          <a
            href="/"
            className="mt-3 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Visit Homepage →
          </a>
        </section>

      </div>
    </main>
  );
}