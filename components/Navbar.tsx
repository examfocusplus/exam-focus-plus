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

  const filteredItems = menuItems.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  function closeAll() {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearch("");
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">

          <button
            onClick={() => {
              setMenuOpen(true);
              setSearchOpen(false);
            }}
            aria-label="Open menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
            <span className="h-0.5 w-6 rounded bg-gray-800 dark:bg-white"></span>
          </button>

          <Link
            href="/"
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

        {searchOpen && (
          <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-950">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-50 px-4 dark:border-gray-700 dark:bg-gray-900">
                <span>🔍</span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search pages and study resources..."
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
                <div className="mt-3 space-y-1">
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
                    <p className="px-4 py-3 text-sm text-gray-500">
                      No matching pages found.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black text-white">

          <div className="mx-auto flex min-h-full max-w-5xl flex-col px-6 py-6 sm:px-10">

            <div className="flex items-center justify-between border-b border-gray-800 pb-5">

              <Link
                href="/"
                onClick={closeAll}
                className="text-lg font-extrabold tracking-wide text-white"
              >
                EXAM FOCUS PLUS
              </Link>

              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-3xl text-white hover:bg-gray-800"
              >
                ×
              </button>

            </div>

            <div className="py-6">
              <a
                href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg border border-gray-700 px-4 py-3 text-sm font-semibold hover:bg-gray-900"
              >
                <span className="text-xl text-red-500">▶️</span>
                YouTube
              </a>
            </div>

            <nav className="flex-1">
              <div className="divide-y divide-gray-800">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="flex items-center justify-between py-4 text-lg font-semibold text-gray-100 transition hover:pl-2 hover:text-blue-400 sm:text-xl"
                  >
                    <span className="flex items-center gap-4">
                      <span className="w-7 text-sm text-gray-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.title}
                    </span>
                    <span className="text-gray-500">›</span>
                  </Link>
                ))}
              </div>
            </nav>

            <div className="mt-10 border-t border-gray-800 py-6 text-center text-xs text-gray-500">
              © 2026 Exam Focus Plus. All Rights Reserved.
            </div>

          </div>
        </div>
      )}
    </>
  );
}