import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Maths Chapter 1 Arithmetic Sequences Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Kerala Syllabus Mathematics Part 1 Chapter 1 Arithmetic Sequences. Learn number patterns, arithmetic sequences, common difference, positions, terms and important questions with answers.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-1",
  },
};

type Question = {
  q: string;
  a: string;
};

type FormulaGroup = {
  title: string;
  items: string[];
};

const questions: Record<string, Question[]> = {
  one: [
    {
      q: "What is a number sequence?",
      a: "A collection of numbers arranged in definite positions such as first, second, third and so on according to a rule is called a number sequence.",
    },
    {
      q: "What are the terms of a sequence?",
      a: "The numbers or objects in a sequence are called its terms.",
    },
    {
      q: "What is an arithmetic sequence?",
      a: "A sequence starting with a number and proceeding by adding the same number repeatedly is called an arithmetic sequence.",
    },
    {
      q: "What is the common difference of an arithmetic sequence?",
      a: "The number obtained by subtracting the previous term from any term is called the common difference.",
    },
    {
      q: "Find the common difference of 2, 4, 6, 8, ...",
      a: "4 − 2 = 2. The common difference is 2.",
    },
    {
      q: "Find the common difference of 10, 13, 16, 19, ...",
      a: "13 − 10 = 3. The common difference is 3.",
    },
    {
      q: "Find the common difference of 10, 7, 4, 1, ...",
      a: "7 − 10 = −3. The common difference is −3.",
    },
    {
      q: "Is 1, 4, 7, 10, ... an arithmetic sequence?",
      a: "Yes. The difference between consecutive terms is always 3.",
    },
    {
      q: "What is the common difference of 360, 360, 360, ...?",
      a: "The common difference is 0.",
    },
    {
      q: "Write the first three odd natural numbers.",
      a: "1, 3, 5.",
    },
    {
      q: "Write the first three even natural numbers.",
      a: "2, 4, 6.",
    },
    {
      q: "What is the common difference of 95, 90, 85, ...?",
      a: "90 − 95 = −5. The common difference is −5.",
    },
  ],

  two: [
    {
      q: "Write the sequence of natural numbers which leave remainder 1 on division by 3. Find its common difference.",
      a: "The sequence is 1, 4, 7, 10, 13, ...\nCommon difference = 4 − 1 = 3.",
    },
    {
      q: "Write the sequence of natural numbers which leave remainder 2 on division by 3.",
      a: "2, 5, 8, 11, 14, ...",
    },
    {
      q: "Check whether 2, 3, 5, 6, ... is an arithmetic sequence.",
      a: "3 − 2 = 1 and 5 − 3 = 2. Since the differences are not equal, it is not an arithmetic sequence.",
    },
    {
      q: "Find the common difference of 1/2, 1, 3/2, 2, ...",
      a: "1 − 1/2 = 1/2. The common difference is 1/2.",
    },
    {
      q: "Find the first five terms of an arithmetic sequence starting at 10 and adding 3 each time.",
      a: "10, 13, 16, 19, 22.",
    },
    {
      q: "Find the first five terms of an arithmetic sequence starting at 10 and subtracting 3 each time.",
      a: "10, 7, 4, 1, −2.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 45 and the 5th term is 56. Find the common difference.",
      a: "Common difference = 56 − 45 = 11.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 65 and the 5th term is 54. Find the common difference.",
      a: "Common difference = 54 − 65 = −11.",
    },
    {
      q: "Find the 10th term of 19, 28, 37, ...",
      a: "Common difference = 9.\n10th term = 19 + 9 × 9 = 100.",
    },
    {
      q: "Find the 10th term of 91, 82, 73, ...",
      a: "Common difference = −9.\n10th term = 91 + 9 × (−9) = 10.",
    },
  ],

  three: [
    {
      q: "The 3rd term of an arithmetic sequence is 37 and the 7th term is 73. Find the first five terms.",
      a: "Position difference = 7 − 3 = 4.\nTerm difference = 73 − 37 = 36.\nCommon difference = 36 ÷ 4 = 9.\nFirst term = 37 − 2 × 9 = 19.\nThe first five terms are 19, 28, 37, 46, 55.",
    },
    {
      q: "The 3rd term of an arithmetic sequence is 12 and the 7th term is 32. Find the 15th term.",
      a: "Position difference = 7 − 3 = 4.\nTerm difference = 32 − 12 = 20.\nCommon difference = 20 ÷ 4 = 5.\n15th term = 32 + (15 − 7) × 5 = 72.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 81 and the 6th term is 71. Find the 20th term.",
      a: "Position difference = 6 − 4 = 2.\nTerm difference = 71 − 81 = −10.\nCommon difference = −10 ÷ 2 = −5.\n20th term = 71 + (20 − 6) × (−5) = 1.",
    },
    {
      q: "Find the first term of an arithmetic sequence whose 4th term is 45 and common difference is 11.",
      a: "First term = 45 − 3 × 11 = 12.",
    },
    {
      q: "The 10th term of an arithmetic sequence is 46 and the 11th term is 51. Find its first term and first five terms.",
      a: "Common difference = 51 − 46 = 5.\nFirst term = 46 − 9 × 5 = 1.\nFirst five terms: 1, 6, 11, 16, 21.",
    },
    {
      q: "Is 1000 a term of the arithmetic sequence 19, 28, 37, ...? If so, find its position.",
      a: "Common difference = 9.\n1000 − 19 = 981.\n981 ÷ 9 = 109.\nPosition = 109 + 1 = 110.\nTherefore, 1000 is the 110th term.",
    },
    {
      q: "Check whether 101 is a term of the arithmetic sequence 13, 24, 35, ...",
      a: "Common difference = 11.\n101 − 13 = 88.\n88 ÷ 11 = 8.\nTherefore, 101 is the 9th term.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 8. Find the sum of the 3rd and 5th terms.",
      a: "In an arithmetic sequence, the sum of the terms immediately before and after a term is twice that term.\nSum = 2 × 8 = 16.",
    },
  ],

  four: [
    {
      q: "The 3rd term of an arithmetic sequence is 15 and the 8th term is 35. Find its 13th and 23rd terms.",
      a: "Position difference = 8 − 3 = 5.\nTerm difference = 35 − 15 = 20.\nCommon difference = 20 ÷ 5 = 4.\n13th term = 35 + 5 × 4 = 55.\n23rd term = 35 + 15 × 4 = 95.",
    },
    {
      q: "The 5th term of an arithmetic sequence is 21 and the 9th term is 41. Find its first term and 3rd term.",
      a: "Position difference = 9 − 5 = 4.\nTerm difference = 41 − 21 = 20.\nCommon difference = 20 ÷ 4 = 5.\nFirst term = 21 − 4 × 5 = 1.\n3rd term = 1 + 2 × 5 = 11.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 61 and the 7th term is 31. Find its 10th term and first term.",
      a: "Position difference = 7 − 4 = 3.\nTerm difference = 31 − 61 = −30.\nCommon difference = −30 ÷ 3 = −10.\n10th term = 31 + 3 × (−10) = 1.\nFirst term = 61 − 3 × (−10) = 91.",
    },
    {
      q: "The 5th term of an arithmetic sequence is 10 and the 10th term is 5. Find its 15th and 25th terms.",
      a: "Position difference = 10 − 5 = 5.\nTerm difference = 5 − 10 = −5.\nCommon difference = −1.\n15th term = 5 + 5 × (−1) = 0.\n25th term = 5 + 15 × (−1) = −10.",
    },
    {
      q: "The 4th term of an arithmetic sequence is 8. Find the sum of the 2nd and 6th terms, and the sum of the 1st and 7th terms.",
      a: "The sum of two terms at equal distances before and after a term is twice the middle term.\n2nd + 6th = 2 × 8 = 16.\n1st + 7th = 2 × 8 = 16.",
    },
    {
      q: "The sum of the 7th and 8th terms of an arithmetic sequence is 50. Find the sum of the first 14 terms.",
      a: "In an arithmetic sequence, pairs of terms whose positions have the same sum have equal term sums.\n1st + 14th = 50, 2nd + 13th = 50, and so on.\nThere are 7 such pairs.\nSum of the first 14 terms = 7 × 50 = 350.",
    },
  ],

  five: [
    {
      q: "The first term of an arithmetic sequence is 10 and the sum of its first 5 terms is 250. Find the first five terms.",
      a: "The middle term of five consecutive terms is one-fifth of their sum.\n3rd term = 250 ÷ 5 = 50.\nThe 1st term is 10 and the 3rd term is 50.\nCommon difference = (50 − 10) ÷ 2 = 20.\nThe first five terms are 10, 30, 50, 70, 90.",
    },
    {
      q: "The sum of the first 3 terms of an arithmetic sequence is 30 and the sum of the first 7 terms is 140. Find the 2nd term, 4th term and first three terms.",
      a: "The middle term of three consecutive terms is one-third of their sum.\n2nd term = 30 ÷ 3 = 10.\nThe middle term of the first seven terms is the 4th term.\n4th term = 140 ÷ 7 = 20.\nCommon difference = (20 − 10) ÷ 2 = 5.\nFirst term = 10 − 5 = 5.\nFirst three terms: 5, 10, 15.",
    },
    {
      q: "The sum of the first five terms of an arithmetic sequence is 150 and the sum of the first ten terms is 550. Find the 3rd term, 8th term and first three terms.",
      a: "3rd term = 150 ÷ 5 = 30.\nThe sum of the 6th to 10th terms is 550 − 150 = 400.\n8th term = 400 ÷ 5 = 80.\nThe position difference between the 3rd and 8th terms is 5.\nCommon difference = (80 − 30) ÷ 5 = 10.\nFirst term = 30 − 2 × 10 = 10.\nFirst three terms: 10, 20, 30.",
    },
    {
      q: "The angles of a pentagon are in arithmetic sequence. If the smallest angle is 40°, find the other angles.",
      a: "The sum of the interior angles of a pentagon is 540°.\nLet the five angles be a, a + d, a + 2d, a + 3d, a + 4d.\nHere a = 40°.\n40 + (40 + d) + (40 + 2d) + (40 + 3d) + (40 + 4d) = 540.\n200 + 10d = 540.\n10d = 340, so d = 34°.\nThe angles are 40°, 74°, 108°, 142° and 176°.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "Arithmetic Sequence Basics",
    items: [
      "a, a + d, a + 2d, a + 3d, ...",
      "d = (Next term) − (Previous term)",
      "d = a₂ − a₁ = a₃ − a₂ = a₄ − a₃",
      "aₙ = a + (n − 1)d",
      "aₙ − aₘ = (n − m)d",
    ],
  },
  {
    title: "Finding a Term and Its Position",
    items: [
      "n = (aₙ − a) ÷ d + 1",
      "aₙ − a = (n − 1)d",
      "aₙ = aₘ + (n − m)d",
      "A number is a term when (Number − First term) is divisible by d.",
    ],
  },
  {
    title: "Relations Between Terms",
    items: [
      "aₙ₋₁ + aₙ₊₁ = 2aₙ",
      "aₙ₋ᵣ + aₙ₊ᵣ = 2aₙ",
      "Sum of three consecutive terms = 3 × Middle term",
      "Middle term = (Sum of three consecutive terms) ÷ 3",
      "Sum of an odd number of consecutive terms = Number of terms × Middle term",
    ],
  },
  {
    title: "Position and Term Changes",
    items: [
      "Term change = Position change × Common difference",
      "aₙ − aₘ = (n − m)d",
      "If p + q = r + s, then aₚ + aᵩ = aᵣ + aₛ",
    ],
  },
  {
    title: "Other Number Patterns in the Chapter",
    items: [
      "Natural numbers: 1, 2, 3, 4, ...",
      "Even numbers: 2, 4, 6, 8, ...",
      "Odd numbers: 1, 3, 5, 7, ...",
      "Natural number squares: 1, 4, 9, 16, ...",
      "Powers of 2: 2, 4, 8, 16, ...",
      "Squares: n²",
      "Powers of 2: 2ⁿ",
      "Natural numbers leaving remainder r on division by m: m × n + r",
    ],
  },
  {
    title: "Circle Division",
    items: [
      "Maximum number of parts = n(n − 1)(n − 2)(n − 3) ÷ 24 + n(n − 1) ÷ 2 + 1",
      "For 2, 3, 4, 5 points: 2, 4, 8, 16 parts",
      "For 6 points: maximum 31 parts",
    ],
  },
  {
    title: "Polygon Angle Relations",
    items: [
      "Sum of interior angles = (n − 2) × 180°",
      "Sum of exterior angles = 360°",
      "Each interior angle of a regular polygon = ((n − 2) × 180°) ÷ n",
      "Each exterior angle of a regular polygon = 360° ÷ n",
    ],
  },
];

const topics = [
  "Number Patterns and Number Sequences",
  "All Kinds of Sequences",
  "Circle Division",
  "Arithmetic Sequences",
  "Common Difference",
  "Sequence Rules",
  "Position and Term",
  "Changes in Position and Terms",
  "Finding a Term from Its Position",
  "Checking Whether a Number Is a Term",
  "Term Connections",
  "Sums of Consecutive Terms",
  "Relations Between Positions and Terms",
];

const concepts = [
  "A sequence is an ordered collection of terms formed according to a rule.",
  "An arithmetic sequence has the same difference between every pair of consecutive terms.",
  "The common difference may be positive, negative or zero.",
  "The term changes in proportion to the change in its position.",
  "The sum of two terms equally distant from a middle term is twice the middle term.",
  "The middle term of an odd number of consecutive terms is their average.",
];

const revision = [
  "Identify the first term and common difference.",
  "Subtract consecutive terms to check whether a sequence is arithmetic.",
  "Use the position difference to calculate the term difference.",
  "For a missing term, calculate the common difference first.",
  "To check whether a number belongs to a sequence, divide its difference from the first term by the common difference.",
  "In an arithmetic sequence, terms at positions with equal sums have equal term sums.",
];

const workedExamples = [
  {
    title: "Finding the Common Difference",
    question: "Find the common difference of 5, 9, 13, 17, ...",
    steps: [
      "First term = 5",
      "Second term = 9",
      "Common difference = 9 − 5",
      "Common difference = 4",
    ],
    answer: "The common difference is 4.",
  },
  {
    title: "Finding a Distant Term",
    question: "Find the 12th term of 3, 8, 13, 18, ...",
    steps: [
      "First term = 3",
      "Common difference = 8 − 3 = 5",
      "12th term = 3 + (12 − 1) × 5",
      "12th term = 3 + 55",
    ],
    answer: "The 12th term is 58.",
  },
  {
    title: "Finding the Position of a Term",
    question: "Find the position of 46 in 1, 6, 11, 16, ...",
    steps: [
      "First term = 1",
      "Common difference = 5",
      "46 − 1 = 45",
      "45 ÷ 5 = 9",
      "Position = 9 + 1",
    ],
    answer: "46 is the 10th term.",
  },
  {
    title: "Finding a Missing First Term",
    question: "The 6th term is 32 and the common difference is 4. Find the first term.",
    steps: [
      "6th term = 32",
      "Common difference = 4",
      "The 6th term is 5 common differences after the first term.",
      "First term = 32 − 5 × 4",
    ],
    answer: "The first term is 12.",
  },
];

const numberPatterns = [
  {
    title: "Natural Numbers",
    sequence: "1, 2, 3, 4, 5, ...",
    description: "Numbers used for counting form the natural number sequence.",
  },
  {
    title: "Even Numbers",
    sequence: "2, 4, 6, 8, 10, ...",
    description: "Each term is obtained by adding 2 to the previous term.",
  },
  {
    title: "Odd Numbers",
    sequence: "1, 3, 5, 7, 9, ...",
    description: "Each term is obtained by adding 2 to the previous term.",
  },
  {
    title: "Square Numbers",
    sequence: "1, 4, 9, 16, 25, ...",
    description: "These are the squares of natural numbers.",
  },
  {
    title: "Powers of 2",
    sequence: "2, 4, 8, 16, 32, ...",
    description: "Each term is obtained by multiplying the previous term by 2.",
  },
];

const markGroups = [
  { key: "one", label: "1 Mark", subtitle: "Very Short Answer" },
  { key: "two", label: "2 Marks", subtitle: "Short Answer" },
  { key: "three", label: "3 Marks", subtitle: "Short Essay" },
  { key: "four", label: "4 Marks", subtitle: "Essay" },
  { key: "five", label: "5 Marks", subtitle: "Long Answer" },
] as const;

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
        {eyebrow}
      </p>

      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      )}
    </div>
  );
}

function SidebarCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h3 className="mb-4 text-base font-extrabold text-slate-900 dark:text-white">
        {title}
      </h3>

      {children}
    </section>
  );
}

function ContentCard({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6"
    >
      {children}
    </section>
  );
}

function NumberedItem({
  number,
  children,
}: {
  number: number;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
        {number}
      </span>

      <div className="text-sm leading-6 text-slate-700 dark:text-slate-300">
        {children}
      </div>
    </div>
  );
}

export default function MathsChapterOnePage() {
  const totalQuestions = Object.values(questions).reduce(
    (total, group) => total + group.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
        >
          <Link href="/" className="transition hover:text-indigo-600">
            Home
          </Link>

          <span>/</span>

          <Link href="/sslc" className="transition hover:text-indigo-600">
            SSLC
          </Link>

          <span>/</span>

          <Link
            href="/sslc/maths"
            className="transition hover:text-indigo-600"
          >
            Mathematics
          </Link>

          <span>/</span>

          <span className="font-semibold text-indigo-700 dark:text-indigo-400">
            Chapter 1
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* LEFT MAIN CONTENT */}
          <div className="min-w-0 space-y-6 lg:col-span-8">

            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 to-blue-800 px-6 py-8 text-white shadow-xl sm:px-8 sm:py-10">
              <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute bottom-8 right-10 h-24 w-24 rounded-full border border-white/10" />

              <div className="relative z-10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">
                  Kerala State Syllabus · Class 10 Mathematics
                </p>

                <h1 className="text-3xl font-black leading-tight sm:text-4xl">
                  Arithmetic Sequences
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  Learn number patterns, common differences, positions, terms
                  and the important mathematical relations of arithmetic
                  sequences.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Chapter 1",
                    "English Medium",
                    totalQuestions + " Questions",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Textbook PDF */}
            <ContentCard>
              <SectionTitle
                eyebrow="Official SCERT Textbook"
                title="Mathematics Part 1 – Textbook PDF"
                description="Download the latest 2025 SCERT Class 10 Mathematics Part 1 textbook."
              />

              <a
                href="https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads2/tbookscmq/eng/10/3/Maths_1744351845529_383241126.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 transition hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/40 dark:hover:bg-indigo-950"
              >
                <div>
                  <p className="font-bold text-indigo-950 dark:text-indigo-200">
                    English Medium
                  </p>

                  <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">
                    SCERT Kerala · Class 10 · Mathematics Part 1 · 2025 Edition
                  </p>
                </div>

                <span className="shrink-0 rounded-lg bg-indigo-700 px-3 py-2 text-xs font-bold text-white">
                  View Textbook PDF
                </span>
              </a>
            </ContentCard>

            {/* Chapter Introduction */}
            <ContentCard>
              <SectionTitle
                eyebrow="Chapter Introduction"
                title="Understanding Number Sequences"
                description="A sequence is formed by arranging numbers according to a particular pattern or rule."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Numbers can be arranged in different ways to form patterns.
                  When numbers are written in a particular order according to
                  a definite rule, the arrangement is called a number sequence.
                </p>

                <p>
                  Each number in a sequence has a definite position. The
                  number in the first position is called the first term, the
                  number in the second position is called the second term,
                  and so on.
                </p>

                <p>
                  By observing the terms of a sequence, we can identify the
                  rule used to form it. We can also use the rule to find
                  further terms and study the relationship between their
                  positions and values.
                </p>
              </div>
            </ContentCard>

            {/* Number Patterns */}
            <ContentCard>
              <SectionTitle
                eyebrow="Number Patterns"
                title="Different Types of Number Sequences"
                description="Observe the patterns and identify how each sequence is formed."
              />

              <div className="space-y-3">
                {numberPatterns.map((pattern, index) => (
                  <div
                    key={pattern.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {index + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {pattern.title}
                        </h3>

                        <p className="mt-2 overflow-x-auto text-sm font-bold tracking-wide text-indigo-800 dark:text-indigo-300">
                          {pattern.sequence}
                        </p>

                        <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                          {pattern.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Arithmetic Sequence */}
            <ContentCard>
              <SectionTitle
                eyebrow="Arithmetic Sequences"
                title="What Is an Arithmetic Sequence?"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  An arithmetic sequence is a number sequence in which the
                  difference between any two consecutive terms is always
                  the same.
                </p>

                <p>
                  The same number is added to each term to obtain the next
                  term. When the common number is negative, the same negative
                  number is added repeatedly.
                </p>

                <p>
                  For example, in the sequence 2, 5, 8, 11, 14, ... the
                  difference between consecutive terms is always 3.
                  Therefore, it is an arithmetic sequence.
                </p>

                <p>
                  In the sequence 20, 16, 12, 8, ... the difference between
                  consecutive terms is −4. This is also an arithmetic
                  sequence.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                    Positive Difference
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                    2, 5, 8, 11, ...
                  </p>

                  <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
                    Common difference = 3
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                    Negative Difference
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-blue-900 dark:text-blue-200">
                    20, 16, 12, 8, ...
                  </p>

                  <p className="mt-1 text-xs text-blue-800 dark:text-blue-300">
                    Common difference = −4
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Common Difference */}
            <ContentCard>
              <SectionTitle
                eyebrow="Important Concept"
                title="Common Difference"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The difference obtained by subtracting a term from the
                  next term is called the common difference of an arithmetic
                  sequence.
                </p>

                <p>
                  To find the common difference, subtract the first term
                  from the second term. The same result must be obtained
                  when we subtract any term from the next term.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Formula
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  d = Next term − Previous term
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 1
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    4, 7, 10, 13, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Common difference = 7 − 4 = 3
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 2
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    15, 11, 7, 3, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Common difference = 11 − 15 = −4
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 3
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    8, 8, 8, 8, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Common difference = 8 − 8 = 0
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sequence Rule */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sequence Rule"
                title="Finding Terms Using a Rule"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  An arithmetic sequence can be written using its first term
                  and common difference. If the first term is a and the
                  common difference is d, the terms are:
                </p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="min-w-max text-center text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  a, a + d, a + 2d, a + 3d, ...
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  The first term is represented by a.
                </NumberedItem>

                <NumberedItem number={2}>
                  The second term is obtained by adding d to a.
                </NumberedItem>

                <NumberedItem number={3}>
                  The third term is obtained by adding 2d to a.
                </NumberedItem>

                <NumberedItem number={4}>
                  The fourth term is obtained by adding 3d to a.
                </NumberedItem>
              </div>
            </ContentCard>

            {/* Position and Term */}
            <ContentCard>
              <SectionTitle
                eyebrow="Position and Term"
                title="Relationship Between Position and Term"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Every term in a sequence has a position. The first term
                  occupies position 1, the second term occupies position 2,
                  and the third term occupies position 3.
                </p>

                <p>
                  In an arithmetic sequence, the difference between the
                  positions of two terms determines how many common
                  differences separate those terms.
                </p>

                <p>
                  If the positions of two terms differ by 5, the difference
                  between their values is 5 times the common difference.
                </p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Relation
                </p>

                <p className="mt-2 min-w-max text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  aₙ − aₘ = (n − m)d
                </p>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="Step-by-Step Learning"
                title="Worked Examples"
                description="Study the calculation steps used to solve arithmetic sequence problems."
              />

              <div className="space-y-4">
                {workedExamples.map((example, index) => (
                  <div
                    key={example.title}
                    className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <div className="bg-slate-50 p-4 dark:bg-slate-800/70">
                      <div className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                          {index + 1}
                        </span>

                        <div>
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                            {example.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                            {example.question}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                        Solution
                      </p>

                      {example.steps.map((step, stepIndex) => (
                        <p
                          key={stepIndex}
                          className="text-sm leading-6 text-slate-700 dark:text-slate-300"
                        >
                          {step}
                        </p>
                      ))}

                      <div className="mt-3 rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/30">
                        <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                          {example.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Term Relations */}
            <ContentCard>
              <SectionTitle
                eyebrow="Mathematical Relations"
                title="Relations Between Terms"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  In an arithmetic sequence, terms placed at equal distances
                  from a middle term have a useful relationship. The sum of
                  two such terms is equal to twice the middle term.
                </p>

                <p>
                  For example, consider the sequence 3, 7, 11, 15, 19.
                  The third term is 11. The first and fifth terms are
                  equally distant from the third term.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-center text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  3 + 19 = 2 × 11
                </p>

                <p className="mt-2 text-center text-xs text-indigo-700 dark:text-indigo-300">
                  Sum of the outer terms = Twice the middle term
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Three consecutive terms
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    The sum of three consecutive terms is three times the
                    middle term.
                  </p>

                  <p className="mt-2 font-bold text-indigo-800 dark:text-indigo-300">
                    a + (a + d) + (a + 2d) = 3(a + d)
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Terms at equal distances
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    The sum of terms equally distant from a middle term is
                    twice that middle term.
                  </p>

                  <p className="mt-2 font-bold text-indigo-800 dark:text-indigo-300">
                    aₙ₋ᵣ + aₙ₊ᵣ = 2aₙ
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sums of Terms */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sum of Terms"
                title="Sums of Consecutive Terms"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The terms of an arithmetic sequence have a special
                  relationship when their positions are considered in pairs.
                  If the sums of two pairs of positions are equal, the sums
                  of the corresponding terms are also equal.
                </p>

                <p>
                  For example, in an arithmetic sequence, the sum of the
                  first and tenth terms is equal to the sum of the second
                  and ninth terms.
                </p>

                <p>
                  This property can be used to find the sum of a group of
                  consecutive terms without calculating every term
                  separately.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Position Relation
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  If p + q = r + s
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  Then aₚ + aᵩ = aᵣ + aₛ
                </p>
              </div>
            </ContentCard>

            {/* Circle Division */}
            <ContentCard>
              <SectionTitle
                eyebrow="Number Patterns"
                title="Circle Division"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Circle division is another pattern-based activity in which
                  points are marked on a circle and connected using straight
                  lines. The number of regions formed depends on the
                  arrangement of the points and the lines drawn.
                </p>

                <p>
                  When points are joined in the required way, the number of
                  regions can be observed as a number pattern. The sequence
                  of values for the first few cases is useful for identifying
                  the pattern.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["2 Points", "2 Parts"],
                  ["3 Points", "4 Parts"],
                  ["4 Points", "8 Parts"],
                  ["5 Points", "16 Parts"],
                ].map(([points, parts]) => (
                  <div
                    key={points}
                    className="rounded-xl bg-indigo-50 p-3 text-center dark:bg-indigo-950/40"
                  >
                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      {points}
                    </p>

                    <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                      {parts}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  Important Observation
                </p>

                <p className="mt-2 text-sm leading-6 text-amber-900 dark:text-amber-300">
                  For six points in general position, the maximum number
                  of regions is 31.
                </p>
              </div>
            </ContentCard>

            {/* Polygon Angles */}
            <ContentCard>
              <SectionTitle
                eyebrow="Mathematical Application"
                title="Polygon Angle Relations"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The angles of polygons can also be studied using number
                  patterns. When the angles of a polygon are arranged in
                  arithmetic sequence, the common difference helps us
                  calculate the unknown angles.
                </p>

                <p>
                  The sum of the interior angles of a polygon depends on
                  the number of its sides. This relation can be used along
                  with the properties of arithmetic sequences to solve
                  problems involving polygon angles.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Interior Angle Sum
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    (n − 2) × 180°
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Exterior Angle Sum
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    360°
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Each Interior Angle of a Regular Polygon
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    ((n − 2) × 180°) ÷ n
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Each Exterior Angle of a Regular Polygon
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    360° ÷ n
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Questions and Answers */}
            <ContentCard id="important-questions">
              <SectionTitle
                eyebrow="Exam Preparation"
                title="Important Questions and Answers"
                description="Chapter-based questions arranged according to their mark categories."
              />

              <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {markGroups.map((group) => (
                  <a
                    key={group.key}
                    href={"#questions-" + group.key}
                    className="rounded-xl border border-indigo-100 bg-indigo-50 px-3 py-3 text-center transition hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/40"
                  >
                    <p className="text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
                      {group.label}
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {questions[group.key].length} Questions
                    </p>
                  </a>
                ))}
              </div>

              <div className="space-y-5">
                {markGroups.map((group) => (
                  <div
                    key={group.key}
                    id={"questions-" + group.key}
                    className="scroll-mt-24"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-700">
                      <div>
                        <h3 className="font-extrabold text-slate-900 dark:text-white">
                          {group.label} – {group.subtitle}
                        </h3>
                      </div>

                      <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {questions[group.key].length} Questions
                      </span>
                    </div>

                    <div className="space-y-2">
                      {questions[group.key].map((item, index) => (
                        <details
                          key={group.key + "-" + index}
                          className="group overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950"
                        >
                          <summary className="flex cursor-pointer list-none items-start gap-3 p-4 marker:content-none">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                              {index + 1}
                            </span>

                            <span className="flex-1 pt-0.5 text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100">
                              {item.q}
                            </span>

                            <span className="pt-1 text-indigo-600 transition group-open:rotate-180 dark:text-indigo-400">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                className="h-5 w-5"
                                aria-hidden="true"
                              >
                                <path
                                  d="m5 7.5 5 5 5-5"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </summary>

                          <div className="border-t border-slate-100 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-slate-900">
                            <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              Answer
                            </p>

                            <p className="whitespace-pre-line pl-10 text-sm leading-7 text-slate-700 dark:text-slate-300">
                              {item.a}
                            </p>
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Chapter Overview */}
            <ContentCard>
              <SectionTitle
                eyebrow="Chapter Summary"
                title="Chapter Overview"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A sequence is a collection of numbers arranged in a definite
                  order according to a rule. Natural numbers, even numbers,
                  odd numbers, squares of natural numbers and powers of 2 are
                  examples of number sequences.
                </p>

                <p>
                  An arithmetic sequence is a sequence in which the same
                  number is added to move from any term to the next term.
                  This fixed number is called the common difference. It can
                  be positive, negative or zero.
                </p>

                <p>
                  The relationship between the change in position and the
                  change in terms is proportional. If two terms and their
                  positions are known, we can calculate the common difference
                  and find other terms in the sequence.
                </p>

                <p>
                  Arithmetic sequences also have useful properties involving
                  consecutive terms, terms at equal distances from a middle
                  term, and sums of terms whose positions have equal sums.
                </p>
              </div>
            </ContentCard>

            {/* Important Concepts */}
            <ContentCard>
              <SectionTitle
                eyebrow="Key Points"
                title="Important Concepts to Remember"
              />

              <div className="space-y-3">
                {concepts.map((concept, index) => (
                  <NumberedItem key={index} number={index + 1}>
                    {concept}
                  </NumberedItem>
                ))}
              </div>
            </ContentCard>

            {/* Topics */}
            <ContentCard>
              <SectionTitle
                eyebrow="What You Will Learn"
                title="Chapter Topics"
              />

              <div className="grid gap-2 sm:grid-cols-2">
                {topics.map((topic, index) => (
                  <div key={topic}>
                    <NumberedItem number={index + 1}>
                      {topic}
                    </NumberedItem>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Quick Revision */}
            <ContentCard>
              <SectionTitle
                eyebrow="Before the Examination"
                title="Chapter Quick Revision"
                description="Revise these important points before practising the questions."
              />

              <div className="space-y-3">
                {revision.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      ✓
                    </span>

                    <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Chapter Navigation */}
            <ContentCard>
              <SectionTitle
                eyebrow="Mathematics Part 1"
                title="Chapter Navigation"
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Link
                  href="/sslc/maths/chapter-1"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                >
                  <span className="block text-xs text-indigo-600 dark:text-indigo-400">
                    Chapter 1
                  </span>

                  <span className="mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                    Arithmetic Sequences
                  </span>
                </Link>

                {[2, 3, 4, 5].map((chapter) => (
                  <Link
                    key={chapter}
                    href={"/sslc/maths/chapter-" + chapter}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                  >
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      Chapter {chapter}
                    </span>

                    <span className="mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200">
                      View Chapter
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4">
                <Link
                  href="/sslc/maths"
                  className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  View all SSLC Maths resources →
                </Link>
              </div>
            </ContentCard>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">

            {/* Chapter at a Glance */}
            <SidebarCard title="Chapter at a Glance">
              <div className="space-y-3">
                {[
                  ["Subject", "Mathematics"],
                  ["Textbook", "Part 1"],
                  ["Chapter", "1"],
                  ["Chapter Name", "Arithmetic Sequences"],
                  ["Medium", "English Medium"],
                  ["Question Categories", "1–5 Marks"],
                  ["Total Questions", String(totalQuestions)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2 last:border-0 last:pb-0 dark:border-slate-800"
                  >
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {label}
                    </span>

                    <span className="text-right text-xs font-bold text-slate-800 dark:text-slate-200">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </SidebarCard>

            {/* Important Concepts */}
            <SidebarCard title="Important Concepts">
              <ul className="space-y-3">
                {concepts.map((concept, index) => (
                  <li key={index} className="flex gap-2.5">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {index + 1}
                    </span>

                    <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">
                      {concept}
                    </p>
                  </li>
                ))}
              </ul>
            </SidebarCard>

            {/* Mathematics Reference */}
            <SidebarCard title="Mathematics Reference – Equations & Formulas">
              <p className="mb-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
                Important equations, mathematical relations and number
                patterns from this chapter.
              </p>

              <div className="space-y-4">
                {formulaGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="mb-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-extrabold text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-200">
                      {group.title}
                    </h4>

                    <div className="space-y-2">
                      {group.items.map((formula, index) => (
                        <div
                          key={index}
                          className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-800"
                        >
                          <p className="min-w-max text-xs font-semibold leading-5 text-slate-800 dark:text-slate-200">
                            {formula}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SidebarCard>

            {/* Quick Revision */}
            <SidebarCard title="Quick Revision">
              <ul className="space-y-3">
                {revision.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      ✓
                    </span>

                    <span className="text-xs leading-6 text-slate-600 dark:text-slate-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </SidebarCard>

            {/* All Chapters */}
            <SidebarCard title="Mathematics Part 1 – Chapters">
              <div className="space-y-2">
                {[
                  ["Chapter 1", "Arithmetic Sequences", "/sslc/maths/chapter-1"],
                  ["Chapter 2", "Chapter 2", "/sslc/maths/chapter-2"],
                  ["Chapter 3", "Chapter 3", "/sslc/maths/chapter-3"],
                  ["Chapter 4", "Chapter 4", "/sslc/maths/chapter-4"],
                  ["Chapter 5", "Chapter 5", "/sslc/maths/chapter-5"],
                ].map(([number, name, href], index) => (
                  <Link
                    key={number}
                    href={href}
                    className={
                      index === 0
                        ? "flex items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-3 dark:border-indigo-900 dark:bg-indigo-950/40"
                        : "flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                    }
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {number}
                      </p>

                      <p
                        className={
                          index === 0
                            ? "mt-1 text-xs font-extrabold text-indigo-900 dark:text-indigo-200"
                            : "mt-1 text-xs font-bold text-slate-700 dark:text-slate-200"
                        }
                      >
                        {name}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </SidebarCard>

            {/* Subject Resources */}
            <SidebarCard title="SSLC Subject Resources">
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["Mathematics", "/sslc/maths"],
                  ["Physics", "/sslc/physics"],
                  ["Chemistry", "/sslc/chemistry"],
                  ["Biology", "/sslc/biology"],
                  ["English", "/sslc/english"],
                  ["Social Science", "/sslc/social-science"],
                ].map(([name, href]) => (
                  <Link
                    key={name}
                    href={href}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-950"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </SidebarCard>

            {/* YouTube Promo */}
            <section className="overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm dark:border-red-900 dark:bg-slate-900">
              <div className="bg-red-50 p-5 dark:bg-red-950/30">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                  </svg>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Exam Focus Plus
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                  Watch SSLC study videos, exam preparation classes and
                  question paper discussions.
                </p>

                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-red-700"
                >
                  Visit YouTube Channel
                </a>
              </div>
            </section>

            {/* Study Tip */}
            <SidebarCard title="Study Tip">
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
                <p className="text-xs leading-6 text-amber-950 dark:text-amber-200">
                  Practise finding the common difference first. Then use the
                  difference in positions to calculate missing terms and
                  distant terms. Revise the term relations and solve different
                  types of arithmetic sequence problems.
                </p>
              </div>
            </SidebarCard>

          </aside>
        </div>

        {/* Full-width Footer */}
        <footer className="mt-8 border-t border-slate-200 pt-6 text-center dark:border-slate-800">
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
            Exam Focus Plus
          </p>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Kerala School Study Materials & Exam Preparation Resources
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <Link href="/" className="hover:underline">
              Home
            </Link>

            <Link href="/sslc" className="hover:underline">
              SSLC Resources
            </Link>

            <Link href="/sslc/maths" className="hover:underline">
              SSLC Mathematics
            </Link>

            <a
              href="https://www.youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              YouTube
            </a>
          </div>

          <p className="mt-4 text-[11px] text-slate-400">
            © {new Date().getFullYear()} Exam Focus Plus. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}