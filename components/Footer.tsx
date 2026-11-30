import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">
              Exam Focus Plus
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-gray-300">
              Kerala students can use Exam Focus Plus to access exam
              timetables, study materials, previous year question papers
              and video classes in one place.
            </p>

            <a
              href="https://youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-white transition hover:text-red-400"
            >
              Visit Our YouTube Channel →
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Link href="/about" className="text-gray-300 hover:text-white">
                About Us
              </Link>

              <Link href="/contact" className="text-gray-300 hover:text-white">
                Contact
              </Link>

              <Link href="/privacy-policy" className="text-gray-300 hover:text-white">
                Privacy Policy
              </Link>

              <Link href="/disclaimer" className="text-gray-300 hover:text-white">
                Disclaimer
              </Link>

              <Link href="/video-classes" className="text-gray-300 hover:text-white">
                Video Classes
              </Link>

              <Link href="/onam-exam" className="text-gray-300 hover:text-white">
                Onam Exam
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Exam Focus Plus. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}