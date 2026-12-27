import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Maths Chapter 3 Arithmetic Sequences and Algebra Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Kerala Syllabus Mathematics Part 1 Chapter 3 Arithmetic Sequences and Algebra. Learn algebraic forms, nth terms, sums of arithmetic sequences, sum of natural numbers, odd numbers, even numbers and important questions with answers.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-3",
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
      q: "What is the algebraic form of a sequence?",
      a: "The representation of the relation between the positions and the terms of a sequence using algebra is called the algebraic form of the sequence.",
    },
    {
      q: "Write the algebraic form of the sequence 2, 4, 6, ...",
      a: "The term at every position is twice the position number. Therefore, the algebraic form is xₙ = 2n.",
    },
    {
      q: "Write the algebraic form of the sequence 1, 3, 5, ...",
      a: "The term at every position is one less than twice the position number. Therefore, xₙ = 2n − 1.",
    },
    {
      q: "What does n represent in the algebraic form of a sequence?",
      a: "The letter n represents the position number of a term in the sequence.",
    },
    {
      q: "Write the general algebraic form of an arithmetic sequence.",
      a: "The general algebraic form of an arithmetic sequence is xₙ = an + b, where a and b are specific numbers.",
    },
    {
      q: "What is the algebraic form of the sequence 12, 23, 34, ...?",
      a: "Common difference = 11.\nxₙ = 12 + (n − 1) × 11\n= 12 + 11n − 11\n= 11n + 1.\nTherefore, xₙ = 11n + 1.",
    },
    {
      q: "Write the algebraic form of the sequence 3, 10, 17, ...",
      a: "Common difference = 7.\nxₙ = 3 + (n − 1) × 7\n= 3 + 7n − 7\n= 7n − 4.",
    },
    {
      q: "Write the formula for the sum of the first n natural numbers.",
      a: "1 + 2 + 3 + ... + n = n(n + 1) ÷ 2.",
    },
    {
      q: "What is the sum of the first n even natural numbers?",
      a: "2 + 4 + 6 + ... + 2n = n(n + 1).",
    },
    {
      q: "What is the sum of the first n odd natural numbers?",
      a: "1 + 3 + 5 + ... + (2n − 1) = n².",
    },
    {
      q: "What is the algebraic form of the sum of the first n terms of an arithmetic sequence?",
      a: "The algebraic form is pn² + qn, where p and q are specific numbers.",
    },
    {
      q: "Write the formula for the sum of the first n terms of an arithmetic sequence.",
      a: "Sₙ = n/2 × (First term + Last term).",
    },
  ],

  two: [
    {
      q: "Find the algebraic form of the arithmetic sequence 1, 6, 11, 16, ...",
      a: "First term = 1.\nCommon difference = 5.\nxₙ = 1 + (n − 1) × 5\n= 1 + 5n − 5\n= 5n − 4.\nTherefore, xₙ = 5n − 4.",
    },
    {
      q: "Find the algebraic form of the arithmetic sequence 2, 7, 12, 17, ...",
      a: "First term = 2.\nCommon difference = 5.\nxₙ = 2 + (n − 1) × 5\n= 2 + 5n − 5\n= 5n − 3.",
    },
    {
      q: "Find the algebraic form of the arithmetic sequence 19, 28, 37, ...",
      a: "First term = 19.\nCommon difference = 9.\nxₙ = 19 + (n − 1) × 9\n= 19 + 9n − 9\n= 9n + 10.",
    },
    {
      q: "Find the algebraic form of the arithmetic sequence 12, 23, 34, ...",
      a: "First term = 12.\nCommon difference = 11.\nxₙ = 12 + (n − 1) × 11\n= 11n + 1.",
    },
    {
      q: "Find the 10th term of the sequence 12, 23, 34, ... using its algebraic form.",
      a: "Algebraic form: xₙ = 11n + 1.\nFor n = 10,\nx₁₀ = 11 × 10 + 1\n= 110 + 1\n= 111.",
    },
    {
      q: "Find the algebraic form of an arithmetic sequence whose first term is 5 and 10th term is 23.",
      a: "First term = 5.\n10th term = 23.\nCommon difference = (23 − 5) ÷ 9 = 2.\nxₙ = 5 + (n − 1) × 2\n= 2n + 3.",
    },
    {
      q: "Find the sum of the first 10 natural numbers.",
      a: "S₁₀ = 10 × 11 ÷ 2\n= 110 ÷ 2\n= 55.",
    },
    {
      q: "Find the sum of the first 10 even natural numbers.",
      a: "S₁₀ = 10 × 11\n= 110.",
    },
    {
      q: "Find the sum of the first 10 odd natural numbers.",
      a: "The sum of the first n odd numbers is n².\nS₁₀ = 10² = 100.",
    },
    {
      q: "Find the sum of the first 20 terms of the arithmetic sequence 5, 8, 11, ...",
      a: "First term = 5.\nCommon difference = 3.\n20th term = 5 + 19 × 3 = 62.\nS₂₀ = 20/2 × (5 + 62)\n= 10 × 67\n= 670.",
    },
  ],

  three: [
    {
      q: "Find the algebraic form of the arithmetic sequence 21, 32, 43, 54, ...",
      a: "First term = 21.\nCommon difference = 11.\nxₙ = 21 + (n − 1) × 11\n= 21 + 11n − 11\n= 11n + 10.",
    },
    {
      q: "Find the algebraic form of an arithmetic sequence whose 1st term is 5 and 7th term is 23.",
      a: "First term = 5.\n7th term = 23.\nCommon difference = (23 − 5) ÷ 6 = 3.\nxₙ = 5 + (n − 1) × 3\n= 5 + 3n − 3\n= 3n + 2.",
    },
    {
      q: "Find the algebraic form of an arithmetic sequence whose 5th term is 10 and 10th term is 5.",
      a: "Position difference = 10 − 5 = 5.\nTerm difference = 5 − 10 = −5.\nCommon difference = −5 ÷ 5 = −1.\nFirst term = 10 − 4 × (−1) = 14.\nxₙ = 14 + (n − 1) × (−1)\n= 15 − n.",
    },
    {
      q: "Find the algebraic form of an arithmetic sequence whose 8th term is 2 and 12th term is 8.",
      a: "Position difference = 12 − 8 = 4.\nTerm difference = 8 − 2 = 6.\nCommon difference = 6 ÷ 4 = 3/2.\nFirst term = 2 − 7 × 3/2\n= 2 − 21/2\n= −17/2.\nxₙ = −17/2 + (n − 1) × 3/2\n= (3n − 20)/2.",
    },
    {
      q: "Find the sum of the first 25 terms of the arithmetic sequence 12, 23, 34, ...",
      a: "First term = 12.\nCommon difference = 11.\n25th term = 12 + 24 × 11 = 276.\nS₂₅ = 25/2 × (12 + 276)\n= 25/2 × 288\n= 25 × 144\n= 3600.",
    },
    {
      q: "Find the sum of the first 25 terms of the arithmetic sequence 19, 28, 37, ...",
      a: "First term = 19.\nCommon difference = 9.\n25th term = 19 + 24 × 9 = 235.\nS₂₅ = 25/2 × (19 + 235)\n= 25/2 × 254\n= 25 × 127\n= 3175.",
    },
    {
      q: "Find the sum of the first n terms of the arithmetic sequence whose nth term is 3n + 2.",
      a: "The nth term is xₙ = 3n + 2.\nFirst term = 3 × 1 + 2 = 5.\nLast term = 3n + 2.\nSₙ = n/2 × (5 + 3n + 2)\n= n/2 × (3n + 7)\n= (3n² + 7n)/2.",
    },
    {
      q: "Find the sum of the first n terms of the arithmetic sequence whose nth term is 3n − 2.",
      a: "The nth term is xₙ = 3n − 2.\nFirst term = 1.\nLast term = 3n − 2.\nSₙ = n/2 × (1 + 3n − 2)\n= n/2 × (3n − 1)\n= (3n² − n)/2.",
    },
    {
      q: "Find the sum of the first 100 terms of the sequence 1, 4, 7, ...",
      a: "First term = 1.\nCommon difference = 3.\n100th term = 1 + 99 × 3 = 298.\nS₁₀₀ = 100/2 × (1 + 298)\n= 50 × 299\n= 14950.",
    },
    {
      q: "Find the sum of the first n terms of the sequence 4, 10, 16, ...",
      a: "First term = 4.\nCommon difference = 6.\nNth term = 4 + (n − 1) × 6 = 6n − 2.\nSₙ = n/2 × (4 + 6n − 2)\n= n/2 × (6n + 2)\n= 3n² + n.",
    },
  ],

  four: [
    {
      q: "Prove that the sum of the first n odd natural numbers is n².",
      a: "The nth odd number is xₙ = 2n − 1.\nThe first n odd numbers are 1, 3, 5, ..., 2n − 1.\nSₙ = 1 + 3 + 5 + ... + (2n − 1)\n= (1 + 2 + ... + n) × 2 − n\n= 2 × [n(n + 1)/2] − n\n= n(n + 1) − n\n= n².\nTherefore, the sum of the first n odd numbers is n².",
    },
    {
      q: "Find the sum of the first n terms of an arithmetic sequence whose nth term is an + b.",
      a: "The nth term is xₙ = an + b.\nFirst term = a + b.\nThe terms are a + b, 2a + b, 3a + b, ..., na + b.\nSₙ = (a + 2a + ... + na) + (b + b + ... + b)\n= a(1 + 2 + ... + n) + nb\n= a × [n(n + 1)/2] + nb.\nTherefore, Sₙ = an(n + 1)/2 + nb.",
    },
    {
      q: "Find the sum of the first 25 terms of the arithmetic sequence 15, 21, 27, ...",
      a: "First term = 15.\nCommon difference = 6.\n25th term = 15 + 24 × 6 = 159.\nS₂₅ = 25/2 × (15 + 159)\n= 25/2 × 174\n= 25 × 87\n= 2175.",
    },
    {
      q: "Find the sum of all multiples of 9 among three-digit numbers.",
      a: "The first three-digit multiple of 9 is 108.\nThe last three-digit multiple of 9 is 999.\nCommon difference = 9.\nNumber of terms = (999 − 108) ÷ 9 + 1\n= 99 + 1 = 100.\nSum = 100/2 × (108 + 999)\n= 50 × 1107\n= 55350.",
    },
    {
      q: "Find the sum of the first 20 numbers obtained by multiplying natural numbers by 5 and adding 1.",
      a: "The sequence is 6, 11, 16, 21, ...\nFirst term = 6.\nCommon difference = 5.\n20th term = 6 + 19 × 5 = 101.\nS₂₀ = 20/2 × (6 + 101)\n= 10 × 107\n= 1070.",
    },
    {
      q: "The sum of the first n terms of an arithmetic sequence is 3n² + n. Find the first three terms.",
      a: "Sₙ = 3n² + n.\nFirst term = S₁ = 3 × 1² + 1 = 4.\nSum of first two terms = S₂ = 3 × 2² + 2 = 14.\nSecond term = S₂ − S₁ = 14 − 4 = 10.\nS₃ = 3 × 3² + 3 = 30.\nThird term = S₃ − S₂ = 30 − 14 = 16.\nThe first three terms are 4, 10, 16.",
    },
    {
      q: "Find the sum of the first 25 terms of 7, 13, 19, ...",
      a: "First term = 7.\nCommon difference = 6.\n25th term = 7 + 24 × 6 = 151.\nS₂₅ = 25/2 × (7 + 151)\n= 25/2 × 158\n= 25 × 79\n= 1975.",
    },
  ],

  five: [
    {
      q: "The 10th term of an arithmetic sequence is 50 and the 21st term is 75. Find the sum of the first 30 terms.",
      a: "10th term = 50.\n21st term = 75.\nPosition difference = 21 − 10 = 11.\nTerm difference = 75 − 50 = 25.\nCommon difference = 25/11.\nFirst term = 50 − 9 × 25/11\n= 550/11 − 225/11\n= 325/11.\n30th term = 50 + 20 × 25/11\n= 550/11 + 500/11\n= 1050/11.\nS₃₀ = 30/2 × (325/11 + 1050/11)\n= 15 × 1375/11\n= 20625/11.",
    },
    {
      q: "Prove that the arithmetic sequence with first term 1/3 and common difference 1/6 contains all natural numbers.",
      a: "The nth term is xₙ = 1/3 + (n − 1) × 1/6.\n= 2/6 + (n − 1)/6\n= (n + 1)/6.\nFor any natural number k, take n = 6k − 1.\nThen xₙ = (6k − 1 + 1)/6\n= 6k/6\n= k.\nTherefore, every natural number occurs as a term of this sequence.",
    },
    {
      q: "Prove that the arithmetic sequence with first term 1/3 and common difference 2/3 contains all odd numbers but no even numbers.",
      a: "The nth term is xₙ = 1/3 + (n − 1) × 2/3.\n= (1 + 2n − 2)/3\n= (2n − 1)/3.\nFor n = 3k + 2, xₙ = [2(3k + 2) − 1]/3\n= (6k + 3)/3\n= 2k + 1.\nThus every odd natural number occurs in the sequence.\nSince 2n − 1 is always odd, the numerator cannot give an even integer after division by 3 in the required term positions. Therefore, no even natural number is a term.",
    },
    {
      q: "Prove that in the arithmetic sequence 4, 7, 10, ... the squares of all terms are also terms of the sequence.",
      a: "The nth term is xₙ = 4 + (n − 1) × 3\n= 3n + 1.\nThe square of the nth term is (3n + 1)².\n= 9n² + 6n + 1\n= 3(3n² + 2n) + 1.\nThis is of the form 3k + 1, where k is a natural number.\nTherefore, the square of every term is also a term of the sequence.",
    },
    {
      q: "Prove that the arithmetic sequence 5, 8, 11, ... does not contain any perfect square.",
      a: "The nth term is xₙ = 5 + (n − 1) × 3\n= 3n + 2.\nThe terms leave remainder 2 when divided by 3.\nBut a perfect square leaves remainder 0 or 1 when divided by 3.\nTherefore, no term of the sequence can be a perfect square.",
    },
    {
      q: "Find the sum of the first n terms of the arithmetic sequence 4, 10, 16, ... and identify the algebraic form of the sum.",
      a: "First term = 4.\nCommon difference = 6.\nNth term = 4 + (n − 1) × 6 = 6n − 2.\nSₙ = n/2 × (4 + 6n − 2)\n= n/2 × (6n + 2)\n= 3n² + n.\nTherefore, the algebraic form of the sum is 3n² + n.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "Algebraic Forms of Sequences",
    items: [
      "Even numbers: xₙ = 2n",
      "Odd numbers: xₙ = 2n − 1",
      "General arithmetic sequence: xₙ = an + b",
      "Nth term: xₙ = f + (n − 1)d",
      "General form: f + (n − 1)d = dn + (f − d)",
    ],
  },
  {
    title: "Finding a Term",
    items: [
      "Nth term = First term + (n − 1) × Common difference",
      "xₙ = f + (n − 1)d",
      "Position change = n − 1",
      "Term change = (n − 1)d",
      "Common difference = (Term difference) ÷ (Position difference)",
    ],
  },
  {
    title: "Sum of Natural Numbers",
    items: [
      "1 + 2 + 3 + ... + n = n(n + 1)/2",
      "Sum of first 10 natural numbers = 55",
      "Sum of first 100 natural numbers = 5050",
      "Sum = Half the product of the last number and the next number",
    ],
  },
  {
    title: "Sums of Even and Odd Numbers",
    items: [
      "2 + 4 + 6 + ... + 2n = n(n + 1)",
      "3 + 6 + 9 + ... + 3n = 3n(n + 1)/2",
      "1 + 3 + 5 + ... + (2n − 1) = n²",
      "Sum of first n odd numbers = n²",
    ],
  },
  {
    title: "Sum of an Arithmetic Sequence",
    items: [
      "Sₙ = n/2 × (First term + Last term)",
      "Sₙ = n/2 × (a + l)",
      "If xₙ = an + b, then Sₙ = an(n + 1)/2 + nb",
      "Sₙ = 1/2 × n × (an + a + 2b)",
      "General algebraic form of sum: pn² + qn",
    ],
  },
  {
    title: "Sum of Squares",
    items: [
      "(x + 1)² = x² + 2x + 1",
      "(x + 1)³ = x³ + 3x² + 3x + 1",
      "(x + 1)³ − x³ = 3x² + 3x + 1",
      "1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1)/6",
    ],
  },
];

const topics = [
  "Algebraic Form of a Sequence",
  "Position and Term Relations",
  "Algebraic Forms of Even and Odd Numbers",
  "Finding the Nth Term",
  "General Form of an Arithmetic Sequence",
  "The Form xₙ = an + b",
  "Finding the Fixed Numbers a and b",
  "Understanding Arithmetic Sequence Rules",
  "Sum of Natural Numbers",
  "Sum of Consecutive Natural Numbers",
  "Sum of Even Numbers",
  "Sum of Multiples of a Number",
  "Sum of Odd Numbers",
  "Sum of the First n Terms",
  "Sum of an Arithmetic Sequence",
  "Finding Terms from a Given Sum",
  "Sum of Squares",
  "Applications of Algebraic Identities",
];

const concepts = [
  "The algebraic form of a sequence expresses the relation between the position and the term.",
  "The position number of a term is represented by n.",
  "The algebraic form of any arithmetic sequence is xₙ = an + b.",
  "In an arithmetic sequence, the coefficient of n in the algebraic form is the common difference.",
  "The sum of the first n natural numbers is n(n + 1)/2.",
  "The sum of the first n even numbers is n(n + 1).",
  "The sum of the first n odd numbers is n².",
  "The sum of the first n terms of an arithmetic sequence is n/2 multiplied by the sum of the first and last terms.",
  "The algebraic form of the sum of an arithmetic sequence is pn² + qn.",
  "The sum of the first n squares is n(n + 1)(2n + 1)/6.",
];

const revision = [
  "Identify the first term and common difference before finding the algebraic form.",
  "Use xₙ = f + (n − 1)d to find the nth term.",
  "Simplify the expression to obtain the form xₙ = an + b.",
  "Substitute the required position number to find a particular term.",
  "Use n(n + 1)/2 to calculate the sum of the first n natural numbers.",
  "Use n(n + 1) to calculate the sum of the first n even numbers.",
  "Use n² to calculate the sum of the first n odd numbers.",
  "Use Sₙ = n/2 × (First term + Last term) to find the sum of an arithmetic sequence.",
  "When the sum formula is given, subtract consecutive partial sums to find individual terms.",
  "Remember that the sum of the first n terms of an arithmetic sequence has the form pn² + qn.",
];

const workedExamples = [
  {
    title: "Finding the Algebraic Form",
    question: "Find the algebraic form of 12, 23, 34, ...",
    steps: [
      "First term = 12",
      "Common difference = 23 − 12 = 11",
      "Nth term = 12 + (n − 1) × 11",
      "= 12 + 11n − 11",
      "= 11n + 1",
    ],
    answer: "The algebraic form is xₙ = 11n + 1.",
  },
  {
    title: "Finding a Term Using Algebraic Form",
    question: "Find the 10th term of 12, 23, 34, ...",
    steps: [
      "Algebraic form: xₙ = 11n + 1",
      "Substitute n = 10",
      "x₁₀ = 11 × 10 + 1",
      "= 110 + 1",
    ],
    answer: "The 10th term is 111.",
  },
  {
    title: "Finding the Sum of Natural Numbers",
    question: "Find the sum of the first 100 natural numbers.",
    steps: [
      "Formula: Sₙ = n(n + 1)/2",
      "Here n = 100",
      "S₁₀₀ = 100 × 101/2",
      "= 10100/2",
    ],
    answer: "The sum is 5050.",
  },
  {
    title: "Finding the Sum of an Arithmetic Sequence",
    question: "Find the sum of the first 100 terms of 1, 4, 7, ...",
    steps: [
      "First term = 1",
      "Common difference = 3",
      "100th term = 1 + 99 × 3 = 298",
      "S₁₀₀ = 100/2 × (1 + 298)",
      "= 50 × 299",
    ],
    answer: "The sum is 14950.",
  },
  {
    title: "Finding the Sum of Odd Numbers",
    question: "Find the sum of the first 20 odd natural numbers.",
    steps: [
      "Formula: Sₙ = n²",
      "Here n = 20",
      "S₂₀ = 20²",
      "= 20 × 20",
    ],
    answer: "The sum is 400.",
  },
];

const numberPatterns = [
  {
    title: "Even Numbers",
    sequence: "2, 4, 6, 8, 10, ...",
    description: "The term at every position is twice the position number. Algebraic form: xₙ = 2n.",
  },
  {
    title: "Odd Numbers",
    sequence: "1, 3, 5, 7, 9, ...",
    description: "The term at every position is one less than twice the position number. Algebraic form: xₙ = 2n − 1.",
  },
  {
    title: "Arithmetic Sequence",
    sequence: "12, 23, 34, 45, ...",
    description: "The common difference is 11. Algebraic form: xₙ = 11n + 1.",
  },
  {
    title: "Multiples of 3",
    sequence: "3, 6, 9, 12, 15, ...",
    description: "Each term is obtained by multiplying the position number by 3.",
  },
  {
    title: "Consecutive Natural Numbers",
    sequence: "1, 2, 3, 4, 5, ...",
    description: "The sum of the first n natural numbers is n(n + 1)/2.",
  },
  {
    title: "Square Numbers",
    sequence: "1, 4, 9, 16, 25, ...",
    description: "These are the squares of natural numbers.",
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

export default function MathsChapterThreePage() {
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
            Chapter 3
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
                  Arithmetic Sequences and Algebra
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  Learn algebraic forms of sequences, nth terms, sums of
                  natural numbers, sums of arithmetic sequences and important
                  mathematical identities.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Chapter 3",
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
                description="Download the SCERT Class 10 Mathematics Part 1 textbook."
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
                    SCERT Kerala · Class 10 · Mathematics Part 1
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
                title="Understanding Arithmetic Sequences and Algebra"
                description="Algebra helps us describe the rule of a sequence and find the term at any position."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A number sequence is an arrangement of numbers according to
                  a definite rule. Each number has a particular position in
                  the sequence. The number in the first position is the first
                  term, the number in the second position is the second term,
                  and so on.
                </p>

                <p>
                  We can use algebra to describe the relation between the
                  position of a term and its value. Instead of writing a
                  different letter for every term, we use one letter together
                  with the position number.
                </p>

                <p>
                  In this chapter, we study how to express arithmetic
                  sequences algebraically, find terms directly from their
                  positions and calculate the sums of consecutive terms.
                </p>
              </div>
            </ContentCard>

            {/* Algebraic Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="Algebraic Form"
                title="Expressing a Sequence Using Algebra"
                description="The position number can be used to describe the value of each term."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider the sequence of even numbers 2, 4, 6, ... . The
                  term at every position is twice the number giving the
                  position.
                </p>

                <p>
                  Similarly, in the sequence of odd numbers 1, 3, 5, ...,
                  the term at every position is one less than twice the
                  position number.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Even Numbers
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-950 dark:text-indigo-200">
                    2, 4, 6, 8, ...
                  </p>

                  <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-300">
                    Algebraic form: xₙ = 2n
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                    Odd Numbers
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-blue-950 dark:text-blue-200">
                    1, 3, 5, 7, ...
                  </p>

                  <p className="mt-2 text-sm text-blue-800 dark:text-blue-300">
                    Algebraic form: xₙ = 2n − 1
                  </p>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full min-w-[420px] text-center text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        Position
                      </th>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        Even Number (2n)
                      </th>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        Odd Number (2n − 1)
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {[
                      ["1", "2", "1"],
                      ["2", "4", "3"],
                      ["3", "6", "5"],
                      ["4", "8", "7"],
                      ["5", "10", "9"],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((value, index) => (
                          <td
                            key={index}
                            className="p-3 text-slate-700 dark:text-slate-300"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ContentCard>

            {/* General Notation */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sequence Notation"
                title="Using Letters to Represent Terms"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  To represent the terms of a sequence, we use a single
                  letter together with the position number. For example,
                  x₁ represents the first term, x₂ represents the second
                  term and x₃ represents the third term.
                </p>

                <p>
                  Different letters can be used to represent different
                  sequences. The relation between the position number and
                  the corresponding term is called the algebraic form of
                  the sequence.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Even Number Sequence
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    xₙ = 2n
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Odd Number Sequence
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    yₙ = 2n − 1
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Finding Nth Term */}
            <ContentCard>
              <SectionTitle
                eyebrow="Finding Any Term"
                title="Algebraic Form of an Arithmetic Sequence"
                description="We can find a term at any position without calculating all the previous terms."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider the arithmetic sequence 12, 23, 34, ... . Its
                  first term is 12 and its common difference is 11. To find
                  the 10th term, we add nine common differences to the first
                  term.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  "First term = 12",
                  "Common difference = 11",
                  "Change in position = 10 − 1 = 9",
                  "10th term = 12 + (9 × 11)",
                  "10th term = 12 + 99 = 111",
                ].map((item, index) => (
                  <NumberedItem key={index} number={index + 1}>
                    {item}
                  </NumberedItem>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Nth Term
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  xₙ = 12 + (n − 1) × 11
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  xₙ = 11n + 1
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    First Term
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₁ = 11 × 1 + 1 = 12
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Second Term
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₂ = 11 × 2 + 1 = 23
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Third Term
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₃ = 11 × 3 + 1 = 34
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* General Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="General Forms"
                title="The General Algebraic Form"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider an arithmetic sequence whose first term is f and
                  common difference is d. The nth term is obtained by adding
                  (n − 1) times the common difference to the first term.
                </p>

                <p>
                  Therefore, the nth term is f + (n − 1)d. On simplifying,
                  we get dn + (f − d). This shows that the nth term is
                  obtained by multiplying n by a fixed number and adding
                  another fixed number.
                </p>

                <p>
                  Thus, the algebraic form of every arithmetic sequence
                  can be written as xₙ = an + b, where a and b are specific
                  numbers.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  General Formula
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  xₙ = an + b
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  a is the common difference of the arithmetic sequence.
                </NumberedItem>

                <NumberedItem number={2}>
                  b is the fixed number added to the product of a and n.
                </NumberedItem>

                <NumberedItem number={3}>
                  The first term is a + b.
                </NumberedItem>

                <NumberedItem number={4}>
                  The terms are a + b, 2a + b, 3a + b, ...
                </NumberedItem>
              </div>
            </ContentCard>

            {/* Fraction Sequence */}
            <ContentCard>
              <SectionTitle
                eyebrow="Applying the General Form"
                title="Finding the Algebraic Form of Fraction Sequences"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The general form can also be used for arithmetic sequences
                  containing fractions. Consider the sequence starting with
                  1/2 and repeatedly adding 1/3.
                </p>

                <p>
                  The first term is 1/2 and the common difference is 1/3.
                  Therefore, the nth term is obtained by adding (n − 1)
                  times 1/3 to 1/2.
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  xₙ = 1/2 + (n − 1) × 1/3
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1/2 + (n − 1)/3
                </p>

                <p className="mt-2 text-sm font-bold text-indigo-800 dark:text-indigo-300">
                  = (2n + 1)/6
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Observation
                </p>

                <p className="mt-2 text-sm leading-6 text-indigo-950 dark:text-indigo-200">
                  The algebraic form helps us study the properties of all
                  terms in a sequence without writing every term separately.
                </p>
              </div>
            </ContentCard>

            {/* Language of the Law */}
            <ContentCard>
              <SectionTitle
                eyebrow="The Language of the Law"
                title="Can Every Sequence Be Described Algebraically?"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  To find the terms of a sequence, we need a rule for
                  forming them. Some sequences can be described using
                  algebraic formulas.
                </p>

                <p>
                  However, not all sequences have a known algebraic formula
                  for directly finding the term at any position. For example,
                  no algebraic formula is known for directly calculating
                  the nth prime number.
                </p>

                <p>
                  Similarly, the digits in the decimal representation of π
                  form a sequence, but there is no simple algebraic formula
                  to directly find the digit at any specified position.
                </p>

                <p>
                  In such cases, the rule for forming the terms can be
                  described using ordinary language.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    Prime Numbers
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    2, 3, 5, 7, 11, 13, ...
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    Decimal Digits of π
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    3, 1, 4, 1, 5, 9, ...
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Number Patterns */}
            <ContentCard>
              <SectionTitle
                eyebrow="Number Patterns"
                title="Important Sequences and Their Rules"
                description="Different sequences can be described using algebraic expressions."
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

            {/* Sum Introduction */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sums"
                title="Finding the Sum of Consecutive Numbers"
                description="A suitable arrangement can help us find sums without adding every number separately."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider the sum of the first ten natural numbers:
                  1 + 2 + 3 + ... + 10. We can add the numbers in the
                  forward order and then in the reverse order.
                </p>

                <p>
                  When the corresponding numbers are added, every pair
                  gives 11. There are ten such pairs. Therefore, twice
                  the required sum is 10 × 11 = 110.
                </p>

                <p>
                  The required sum is half of 110, which is 55.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Forward Order
                  </p>

                  <p className="mt-2 overflow-x-auto text-sm font-semibold text-indigo-800 dark:text-indigo-300">
                    1 + 2 + 3 + ... + 9 + 10
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Reverse Order
                  </p>

                  <p className="mt-2 overflow-x-auto text-sm font-semibold text-indigo-800 dark:text-indigo-300">
                    10 + 9 + 8 + ... + 2 + 1
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Calculation
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    2S = 10 × 11 = 110
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    S = 110 ÷ 2 = 55
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Gauss Story */}
            <ContentCard>
              <SectionTitle
                eyebrow="A Math Tale"
                title="Gauss and the Sum of Natural Numbers"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A famous mathematical story tells how the mathematician
                  Gauss found the sum of all natural numbers from 1 to 100
                  when he was a young school student.
                </p>

                <p>
                  He paired the first and last numbers: 1 + 100 = 101.
                  The next pair was 2 + 99 = 101. In the same way, every
                  pair gave 101.
                </p>

                <p>
                  There are 50 pairs, each with a sum of 101. Therefore,
                  the total is 50 × 101 = 5050.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <p className="text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-400">
                  Gauss's Calculation
                </p>

                <p className="mt-2 text-lg font-extrabold text-amber-950 dark:text-amber-200">
                  50 × 101 = 5050
                </p>

                <p className="mt-2 text-sm text-amber-900 dark:text-amber-300">
                  Sum of the natural numbers from 1 to 100.
                </p>
              </div>
            </ContentCard>

            {/* Sum of Natural Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="Important Formula"
                title="Sum of the First n Natural Numbers"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The same method can be used to find the sum of any number
                  of consecutive natural numbers starting from 1.
                </p>

                <p>
                  If the last number is n, the first and last numbers add
                  up to n + 1. The same sum is obtained for every pair
                  when the numbers are arranged in reverse order.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Formula
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1 + 2 + 3 + ... + n = n(n + 1)/2
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    First 10 Natural Numbers
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                    10 × 11 ÷ 2 = 55
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    First 100 Natural Numbers
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                    100 × 101 ÷ 2 = 5050
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sum of Even Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sum of Even Numbers"
                title="Finding the Sum of the First n Even Numbers"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The first n even numbers are 2, 4, 6, ..., 2n. Each
                  number is twice the corresponding natural number.
                </p>

                <p>
                  Therefore, their sum is twice the sum of the first n
                  natural numbers.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Formula
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  2 + 4 + 6 + ... + 2n = n(n + 1)
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Example – First 50 Even Numbers
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  2 + 4 + 6 + ... + 100
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 50 × 51
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = 2550
                </p>
              </div>
            </ContentCard>

            {/* Sum of Multiples */}
            <ContentCard>
              <SectionTitle
                eyebrow="Multiples"
                title="Sum of Multiples of a Number"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The first n multiples of 3 are 3, 6, 9, ..., 3n.
                  Each term is three times the corresponding natural number.
                </p>

                <p>
                  Therefore, the sum of these multiples is three times
                  the sum of the first n natural numbers.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Sum of Multiples of 3
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  3 + 6 + 9 + ... + 3n
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  = 3n(n + 1)/2
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Multiples of 4
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    4n(n + 1)/2
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Multiples of 5
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    5n(n + 1)/2
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sum of Odd Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sum of Odd Numbers"
                title="Finding the Sum of the First n Odd Numbers"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The odd number at the nth position is 2n − 1. Therefore,
                  the first n odd numbers are 1, 3, 5, ..., 2n − 1.
                </p>

                <p>
                  Adding these terms gives twice the sum of the first n
                  natural numbers minus n.
                </p>

                <p>
                  Using the formula for the sum of natural numbers, we get
                  n(n + 1) − n, which simplifies to n².
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Formula
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1 + 3 + 5 + ... + (2n − 1) = n²
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["First 1", "1² = 1"],
                  ["First 2", "2² = 4"],
                  ["First 3", "3² = 9"],
                  ["First 4", "4² = 16"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/70"
                  >
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {label}
                    </p>

                    <p className="mt-2 text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Sum General Arithmetic */}
            <ContentCard>
              <SectionTitle
                eyebrow="General Arithmetic Sequence"
                title="Sum of the First n Terms"
                description="The sum formula can be derived from the general algebraic form of an arithmetic sequence."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The algebraic form of any arithmetic sequence is
                  xₙ = an + b. By substituting n = 1, 2, 3, ... we get
                  the terms a + b, 2a + b, 3a + b, and so on.
                </p>

                <p>
                  Adding the first n terms gives the sum of the first n
                  natural numbers multiplied by a, together with n copies
                  of b.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    General Algebraic Form
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    xₙ = an + b
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Sum of the First n Terms
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    Sₙ = a(1 + 2 + ... + n) + nb
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    Final Formula
                  </p>

                  <p className="mt-2 text-center text-lg font-black text-indigo-950 dark:text-indigo-200">
                    Sₙ = an(n + 1)/2 + nb
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Another Sum Formula */}
            <ContentCard>
              <SectionTitle
                eyebrow="Another Method"
                title="Sum Using the First and Last Terms"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The sum formula can also be expressed using the first
                  term and the nth term of an arithmetic sequence.
                </p>

                <p>
                  The sum of consecutive terms is half the product of
                  the number of terms and the sum of the first and last
                  terms.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Formula
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  Sₙ = n/2 × (x₁ + xₙ)
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Example
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Find the sum of the first 100 terms of 1, 4, 7, ...
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  100th term = 1 + 99 × 3 = 298
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  S₁₀₀ = 100/2 × (1 + 298)
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  S₁₀₀ = 14950
                </p>
              </div>
            </ContentCard>

            {/* Sum Algebraic Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="Algebraic Form of a Sum"
                title="The General Form pn² + qn"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The sum of the first n terms of an arithmetic sequence
                  is an expression involving n² and n. It can be written
                  in the general form pn² + qn, where p and q are specific
                  numbers associated with the sequence.
                </p>

                <p>
                  For example, the algebraic form of the sequence
                  3, 10, 17, ... is 7n − 4. Its sum can be found using
                  the arithmetic sequence sum formula.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  General Sum Form
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  Sₙ = pn² + qn
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Example – 3, 10, 17, ...
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  Nth term = 7n − 4
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  Sₙ = 1/2 × 7n(n + 1) − 4n
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1/2 × (7n² + 7n − 8n)
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = (7n² − n)/2
                </p>
              </div>
            </ContentCard>

            {/* Finding Sequence from Sum */}
            <ContentCard>
              <SectionTitle
                eyebrow="Reverse Calculation"
                title="Finding the Sequence from Its Sum"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Sometimes the sum of the first n terms of an arithmetic
                  sequence is given, and we need to find the sequence.
                  We can calculate the first term by substituting n = 1
                  in the sum expression.
                </p>

                <p>
                  The second term can be found by subtracting the first
                  term from the sum of the first two terms. The same
                  method can be continued to find further terms.
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Given Sum
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  Sₙ = 3n² + n
                </p>

                <div className="mt-4 space-y-3">
                  <NumberedItem number={1}>
                    First term = S₁ = 3 × 1² + 1 = 4.
                  </NumberedItem>

                  <NumberedItem number={2}>
                    Sum of first two terms = S₂ = 3 × 2² + 2 = 14.
                  </NumberedItem>

                  <NumberedItem number={3}>
                    Second term = S₂ − S₁ = 14 − 4 = 10.
                  </NumberedItem>

                  <NumberedItem number={4}>
                    Sum of first three terms = S₃ = 3 × 3² + 3 = 30.
                  </NumberedItem>

                  <NumberedItem number={5}>
                    Third term = S₃ − S₂ = 30 − 14 = 16.
                  </NumberedItem>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Result
                </p>

                <p className="mt-2 text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                  Sequence: 4, 10, 16, ...
                </p>

                <p className="mt-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  Algebraic form: xₙ = 6n − 2
                </p>
              </div>
            </ContentCard>

            {/* Sum of Squares */}
            <ContentCard>
              <SectionTitle
                eyebrow="Sum of Squares"
                title="Finding the Sum of the First n Square Numbers"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  We can use algebraic identities to find the sum of the
                  squares of natural numbers. One useful identity is
                  (x + 1)³ = x³ + 3x² + 3x + 1.
                </p>

                <p>
                  Subtracting x³ from both sides gives an expression
                  containing x². Substituting consecutive natural numbers
                  and adding the resulting equations helps us find the
                  sum of squares.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Algebraic Identity
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    (x + 1)³ = x³ + 3x² + 3x + 1
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Subtracting x³
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    (x + 1)³ − x³ = 3x² + 3x + 1
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Sum of Squares Formula
                </p>

                <p className="mt-3 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1² + 2² + ... + n²
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  = n(n + 1)(2n + 1)/6
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Example – First 5 Squares
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  1² + 2² + 3² + 4² + 5²
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1 + 4 + 9 + 16 + 25
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = 55
                </p>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="Step-by-Step Learning"
                title="Worked Examples"
                description="Study the calculation steps used to solve problems from this chapter."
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

            {/* Applications */}
            <ContentCard>
              <SectionTitle
                eyebrow="Mathematical Applications"
                title="Using Algebraic Forms to Study Sequences"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The algebraic form of a sequence gives information about
                  all its terms. It can be used to check whether a number
                  occurs in a sequence and to study special properties of
                  the terms.
                </p>

                <p>
                  For example, if the terms are expressed using a formula
                  containing a fixed denominator, we can study whether
                  the resulting terms can be natural numbers.
                </p>

                <p>
                  Similarly, divisibility and remainders can help prove
                  whether a sequence contains certain types of numbers,
                  such as odd numbers, even numbers or perfect squares.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Checking a Number
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    Substitute the required number for xₙ and solve for n.
                    If n is a natural number, the number belongs to the
                    sequence.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Checking Divisibility
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    Study the algebraic expression and its remainder when
                    divided by a particular number.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* GeoGebra and Python */}
            <ContentCard>
              <SectionTitle
                eyebrow="Technology in Mathematics"
                title="Using GeoGebra and Python for Sums"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  GeoGebra can be used to create a sequence and calculate
                  the sum of its terms. The Sequence command creates a
                  list of terms, and the sum command calculates their
                  total.
                </p>

                <p>
                  Python can also calculate the sum of a sequence using
                  its sum function. For example, the sum of the first
                  100 square numbers can be calculated using a simple
                  expression.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-300">
                    GeoGebra
                  </p>

                  <p className="mt-3 overflow-x-auto font-mono text-xs leading-6">
                    L = Sequence(n², n, 1, 10)
                  </p>

                  <p className="mt-2 overflow-x-auto font-mono text-xs leading-6">
                    sum(L)
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    Creates the first ten square numbers and calculates
                    their sum.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-300">
                    Python
                  </p>

                  <p className="mt-3 overflow-x-auto font-mono text-xs leading-6">
                    sum(x**2 for x in range(1,101))
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    Calculates the sum of the first 100 square numbers.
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
                  A sequence is an arrangement of numbers according to a
                  definite rule. The relation between the position and the
                  term can be represented algebraically using a letter and
                  its position number.
                </p>

                <p>
                  The algebraic form of an arithmetic sequence is xₙ = an + b.
                  The nth term can also be written as the first term plus
                  (n − 1) times the common difference.
                </p>

                <p>
                  The sum of the first n natural numbers is n(n + 1)/2.
                  The sum of the first n even numbers is n(n + 1), and the
                  sum of the first n odd numbers is n².
                </p>

                <p>
                  The sum of the first n terms of an arithmetic sequence
                  is half the product of the number of terms and the sum
                  of the first and last terms. Its algebraic form is
                  pn² + qn.
                </p>

                <p>
                  Algebraic identities can also be used to find the sum
                  of square numbers. These formulas help us solve problems
                  without adding every term separately.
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
                description="Revise these important formulas and ideas before practising the questions."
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
                {[1, 2, 3, 4, 5].map((chapter) => (
                  <Link
                    key={chapter}
                    href={"/sslc/maths/chapter-" + chapter}
                    className={
                      chapter === 3
                        ? "rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                        : "rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                    }
                  >
                    <span
                      className={
                        chapter === 3
                          ? "block text-xs text-indigo-600 dark:text-indigo-400"
                          : "block text-xs text-slate-500 dark:text-slate-400"
                      }
                    >
                      Chapter {chapter}
                    </span>

                    <span
                      className={
                        chapter === 3
                          ? "mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200"
                          : "mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200"
                      }
                    >
                      {chapter === 1
                        ? "Arithmetic Sequences"
                        : chapter === 3
                          ? "Arithmetic Sequences and Algebra"
                          : "View Chapter"}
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
                  ["Chapter", "3"],
                  ["Chapter Name", "Arithmetic Sequences and Algebra"],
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
                Important algebraic forms, equations and sum formulas
                from this chapter.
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
                  ["Chapter 2", "Circles and Angles", "/sslc/maths/chapter-2"],
                  ["Chapter 3", "Arithmetic Sequences and Algebra", "/sslc/maths/chapter-3"],
                  ["Chapter 4", "Mathematics of Chance", "/sslc/maths/chapter-4"],
                  ["Chapter 5", "Second Degree Equations", "/sslc/maths/chapter-5"],
                  ["Chapter 6", "Trigonometry", "/sslc/maths/chapter-6"],
                  ["Chapter 7", "Coordinates", "/sslc/maths/chapter-7"],
                ].map(([number, name, href], index) => (
                  <Link
                    key={number}
                    href={href}
                    className={
                      index === 2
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
                          index === 2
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
                  Practise deriving the algebraic form before finding the
                  nth term. Memorise the formulas for natural numbers,
                  even numbers and odd numbers. Also practise both methods
                  of finding the sum of an arithmetic sequence.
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