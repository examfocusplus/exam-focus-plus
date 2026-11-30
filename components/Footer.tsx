import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">

        <div className="grid gap-8 sm:grid-cols-2">

          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Exam Focus Plus
              </h2>
            </Link>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-300">
              Kerala Chapter Wise Revision Platform. Explore study materials,
              examination timetables, question papers, answer keys and
              educational resources for Kerala syllabus students.
            </p>

            <a
              href="https://youtube.com/@examfocusplus-hg7hb?si=kPU2Qwy-Ind0u4UI"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              <span>▶️</span>
              Visit YouTube Channel
            </a>
          </div>

          <div>
            <h3 className="text-lg font-bold">
              Important Links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 text-sm"
            >
              <Link
                href="/about"
                className="text-gray-300 transition hover:text-white"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="text-gray-300 transition hover:text-white"
              >
                Contact Us
              </Link>

              <Link
                href="/privacy-policy"
                className="text-gray-300 transition hover:text-white"
              >
    