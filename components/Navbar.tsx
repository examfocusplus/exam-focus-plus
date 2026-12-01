"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const menuItems = [
  { title: "Home", href: "/" },
  { title: "Latest Updates", href: "/latest-updates" },
  { title: "Onam Exam", href: "/onam-exam" },
  { title: "Christmas Exam", href: "/christmas-exam-2026" },
  { title: "Improvement Exam", href: "/plus-one-improvement-26" },
  { title: "Video Classes", href: "/video-classes" },
  { title: "SSLC", href: "/sslc" },
  { title: "Plus One", href: "/plus-one" },
  { title: "Plus Two", href: "/plus-two" },
];

const searchItems = [
  { title: "Home", href: "/", keywords: "homepage exam focus plus" },
  { title: "Latest Updates", href: "/latest-updates", keywords: "latest news updates notifications" },

  { title: "Class 5 Main Page", href: "/class-5", keywords: "class 5 fifth standard" },
  { title: "Class 5 Christmas Time Table", href: "/class-5-christmas-timetable-26", keywords: "class 5 timetable exam date schedule christmas" },
  { title: "Class 5 Christmas Portions", href: "/class-5-portions-26", keywords: "class 5 portions syllabus pdf" },
  { title: "Class 5 Previous Year Question Papers", href: "/class-5-previous-year-questions-26", keywords: "class 5 question paper previous year questions pdf" },

  { title: "Class 6 Main Page", href: "/class-6", keywords: "class 6 sixth standard" },
  { title: "Class 6 Christmas Time Table", href: "/class-6-christmas-timetable-26", keywords: "class 6 timetable exam date schedule christmas" },
  { title: "Class 6 Christmas Portions", href: "/class-6-portions-26", keywords: "class 6 portions syllabus pdf" },
  { title: "Class 6 Previous Year Question Papers", href: "/class-6-previous-year-questions-26", keywords: "class 6 question paper previous year questions pdf" },

  { title: "Class 7 Main Page", href: "/class-7", keywords: "class 7 seventh standard" },
  { title: "Class 7 Christmas Time Table", href: "/class-7-christmas-timetable-26", keywords: "class 7 timetable exam date schedule christmas" },
  { title: "Class 7 Christmas Portions", href: "/class-7-portions-26", keywords: "class 7 portions syllabus pdf" },
  { title: "Class 7 Previous Year Question Papers", href: "/class-7-previous-year-questions-26", keywords: "class 7 question paper previous year questions pdf" },

  { title: "Class 8 Main Page", href: "/class-8", keywords: "class 8 eighth standard" },
  { title: "Class 8 Christmas Time Table", href: "/class-8-christmas-timetable-26", keywords: "class 8 timetable exam date schedule christmas" },
  { title: "Class 8 Christmas Portions", href: "/class-8-portions-26", keywords: "class 8 portions syllabus pdf" },
  { title: "Class 8 Previous Year Question Papers", href: "/class-8-previous-year-questions-26", keywords: "class 8 question paper previous year questions pdf" },

  { title: "Class 9 Main Page", href: "/class-9", keywords: "class 9 ninth standard" },
  { title: "Class 9 Christmas Time Table", href: "/class-9-christmas-timetable-26", keywords: "class 9 timetable exam date schedule christmas" },
  { title: "Class 9 Christmas Portions", href: "/class-9-portions-26", keywords: "class 9 portions syllabus pdf" },
  { title: "Class 9 Previous Year Question Papers", href: "/class-9-previous-year-questions-26", keywords: "class 9 question paper previous year questions pdf" },

  { title: "SSLC Main Page", href: "/sslc", keywords: "sslc class 10 tenth standard" },
  { title: "SSLC Christmas Time Table", href: "/sslc-christmas-timetable-26", keywords: "sslc class 10 timetable exam date schedule christmas" },
  { title: "SSLC Christmas Portions", href: "/sslc-portions-26", keywords: "sslc class 10 portions syllabus pdf" },
  { title: "SSLC Previous Year Question Papers", href: "/sslc-previous-year-questions-26", keywords: "sslc class 10 question paper previous year questions pdf" },
  { title: "SSLC Onam Exam", href: "/onam-exam/class-10", keywords: "sslc class 10 onam exam" },

  { title: "Plus One Main Page", href: "/plus-one", keywords: "plus one plusone class 11 higher secondary" },
  { title: "Plus One Christmas Time Table", href: "/plus-one-christmas-timetable-2026", keywords: "plus one class 11 timetable exam date schedule christmas" },
  { title: "Plus One Christmas Portions", href: "/plus-one-portions-26", keywords: "plus one class 11 portions syllabus pdf" },
  { title: "Plus One Previous Year Question Papers", href: "/plus-one-previous-year-questions-26", keywords: "plus one class 11 question paper previous year questions pdf" },
  { title: "Plus One Improvement Exam", href: "/plus-one-improvement-26", keywords: "plus one improvement exam supplementary" },
  { title: "Plus One Onam Exam", href: "/onam-exam/plus-one", keywords: "plus one onam exam class 11" },

  { title: "Plus Two Main Page", href: "/plus-two", keywords: "plus two plustwo class 12 higher secondary" },
  { title: "Plus Two Christmas Time Table", href: "/plus-two-science-christmas-timetable-2026", keywords: "plus two class 12 timetable exam date schedule christmas" },
  { title: "Plus Two Christmas Portions", href: "/plus-two-portions-26", keywords: "plus two class 12 portions syllabus pdf weightage" },
  { title: "Plus Two Previous Year Question Papers", href: "/plus-two-previous-year-questions-26", keywords: "plus two class 12 question paper previous year questions pdf" },

  { title: "Christmas Exam", href: "/christmas-exam-2026", keywords: "christmas exam 2026" },
  { title: "Onam Exam", href: "/onam-exam", keywords: "onam exam resources" },
  { title: "Video Classes", href: "/video-classes", keywords: "youtube videos lessons study classes" },
  { title: "About Us", href: "/about", keywords: "about exam focus plus" },
  { title: "Contact Us", href: "/contact", keywords: "contact email support" },
  { title: "Privacy Policy", href: "/privacy-policy", keywords: "privacy policy cookies" },
  { title: "Disclaimer", href: "/disclaimer", keywords: "disclaimer information" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("examfocus-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleDarkMode() {
    const newMode = !darkMode;

    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    localStorage.setItem("examfocus-theme", newMode ? "dark" : "light");
  }

  const searchWords = search.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const filteredItems =
    searchWords.length > 0
      ? searchItems.filter((item) => {
          const searchableText =
            (item.title + " " + item.keywords + " " + item.href).toLowerCase();

          return searchWords.every((word) => searchableText.includes(word));
        })
      : [];

  function closeAll() {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearch("");
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-950">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
          </button>

          <Link
            href="/"
            onClick={closeAll}
            className="text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-400 sm:text-2xl"
          >
            EXAM FOCUS PLUS
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle night mode"
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMenuOpen(false);
              }}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-800 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
            >
              🔍
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 cursor-default bg-black/10"
            />

            <div className="absolute left-4 top-full z-50 mt-2 w-[280px] max-w-[calc(100vw-32px)] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Explore Exam Focus Plus
                </p>
              </div>

              <nav className="max-h-[70vh] overflow-y-auto py-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="flex items-center justify-between border-b border-gray-100 px-4 py-3 text-sm font-semibold text-gray-800 transition hover:bg-blue-50 hover:text-blue-700 last:border-b-0 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                  >
                    <span>{item.title}</span>
                    <span className="text-lg text-gray-400">›</span>
                  </Link>
                ))}
              </nav>

              <div className="border-t border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-950">
                <a
                  href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  <span>▶️</span>
                  Visit Our YouTube Channel
                </a>
              </div>
            </div>
          </>
        )}

        {searchOpen && (
          <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-950">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-50 px-4 dark:border-gray-700 dark:bg-gray-900">
                <span>🔍</span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search classes, timetable, portions, question papers..."
                  className="w-full bg-transparent py-3 text-sm text-gray-900 outline-none placeholder:text-gray-500 dark:text-white"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setSearch("");
                    setSearchOpen(false);
                  }}
                  className="text-xl text-gray-500"
                  aria-label="Close search"
                >
                  ×
                </button>
              </div>

              {search.trim() !== "" && (
                <div className="mt-3 max-h-80 space-y-1 overflow-y-auto">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-800 hover:bg-blue-50 dark:text-gray-200 dark:hover:bg-gray-800"
                      >
                        {item.title} →
                      </Link>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                      No matching pages found.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}