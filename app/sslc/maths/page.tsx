import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSLC Mathematics Chapters, Notes & Study Materials | Exam Focus Plus",
  description:
    "SSLC Mathematics chapter-wise notes, English and Malayalam Medium study materials, textbook PDFs, important equations, formulas, questions and answers for Kerala State Syllabus Class 10.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths",
  },
};

const chapters = [
  {
    number: "01",
    title: "Arithmetic Sequences",
    malayalam: "സമാന്തരശ്രേണികൾ",
    part: "Part 1",
    icon: "🔢",
    topics: [
      "Number patterns",
      "Arithmetic sequences",
      "Common difference",
      "Algebraic expressions",
      "Sum of terms",
    ],
    formula: "xₙ = a + (n − 1)d",
    href: "/sslc/maths/chapter-1",
    mmHref: "/sslc/maths/chapter-1-mm",
  },
  {
    number: "02",
    title: "Circles and Angles",
    malayalam: "വൃത്തങ്ങളും കോണുകളും",
    part: "Part 1",
    icon: "⭕",
    topics: [
      "Angles in a circle",
      "Central and inscribed angles",
      "Cyclic quadrilaterals",
      "Tangents to circles",
      "Circle theorems",
    ],
    formula: "Angle at centre = 2 × Angle at circumference",
    href: "/sslc/maths/chapter-2",
    mmHref: "/sslc/maths/chapter-2-mm",
  },
  {
    number: "03",
    title: "Arithmetic Sequences and Algebra",
    malayalam: "സമാന്തരശ്രേണിയും ബീജഗണിതവും",
    part: "Part 1",
    icon: "📐",
    topics: [
      "Algebraic form of sequences",
      "General terms",
      "Expressions and equations",
      "Sum of arithmetic sequences",
      "Algebraic relationships",
    ],
    formula: "xₙ = an + b",
    href: "/sslc/maths/chapter-3",
    mmHref: "/sslc/maths/chapter-3-mm",
  },
  {
    number: "04",
    title: "Mathematics of Chance",
    malayalam: "സാധ്യതകളുടെ ഗണിതം",
    part: "Part 1",
    icon: "🎲",
    topics: [
      "Random experiments",
      "Possible outcomes",
      "Events",
      "Probability",
      "Equally likely outcomes",
    ],
    formula: "P(E) = n(E) / n(S)",
    href: "/sslc/maths/chapter-4",
    mmHref: "/sslc/maths/chapter-4-mm",
  },
];

const subjects = [
  { name: "Physics", href: "/sslc/physics" },
  { name: "Chemistry", href: "/sslc/chemistry" },
  { name: "Biology", href: "/sslc/biology" },
  { name: "Mathematics", href: "/sslc/maths" },
  { name: "Geography", href: "/sslc/geography" },
  { name: "History", href: "/sslc/history" },
];

const samagraUrl = "https://samagra.kite.kerala.gov.in/";

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-blue-600">
        {label}
      </p>
      <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-600">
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
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-900">
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function MathsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="hover:text-blue-700">
            SSLC
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Mathematics</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 to-blue-800 px-6 py-8 text-white shadow-lg sm:px-9 sm:py-10">
              <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-blue-400/10" />

              <div className="relative z-10">
                <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-200">
                  KERALA STATE SYLLABUS • CLASS 10
                </p>

                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  SSLC Mathematics
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                  Learn Mathematics with chapter-wise notes, important
                  equations, solved problems and exam-focused study materials.
                  Prepare confidently for your SSLC examination.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
                    4 Chapters
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
                    EM & MM Materials
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
                    Important Formulas
                  </span>
                </div>
              </div>
            </section>

            {/* Textbook */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="SCERT TEXTBOOK"
                title="SSLC Mathematics Textbook"
                description="Access the official Kerala State Syllabus Mathematics textbook through the Samagra portal."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                      📘
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        English Medium
                      </h3>
                      <p className="text-xs text-slate-500">EM Textbook</p>
                    </div>
                  </div>
                  <p className="mb-4 text-sm leading-6 text-slate-600">
                    Open the official Mathematics textbook for English Medium
                    students.
                  </p>
                  <a
                    href={samagraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    View Textbook ↗
                  </a>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-xl">
                      📗
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        Malayalam Medium
                      </h3>
                      <p className="text-xs text-slate-500">MM Textbook</p>
                    </div>
                  </div>
                  <p className="mb-4 text-sm leading-6 text-slate-600">
                    Open the official Mathematics textbook for Malayalam
                    Medium students.
                  </p>
                  <a
                    href={samagraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-800"
                  >
                    View Textbook ↗
                  </a>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Textbook availability and downloadable editions can be checked
                through the official Samagra portal.
              </p>
            </section>

            {/* Chapters */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="CHAPTER-WISE LEARNING"
                title="SSLC Mathematics Chapters"
                description="Select a chapter to access notes, important questions, answers and revision materials in English and Malayalam Medium."
              />

              <div className="space-y-4">
                {chapters.map((chapter) => (
                  <article
                    key={chapter.number}
                    className="rounded-2xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-md sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                        {chapter.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-blue-600">
                            CHAPTER {chapter.number}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                            {chapter.part}
                          </span>
                        </div>

                        <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-600">
                          {chapter.malayalam}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {chapter.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                      <Link
                        href={chapter.href}
                        className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
                      >
                        English Medium
                      </Link>
                      <Link
                        href={chapter.mmHref}
                        className="rounded-lg border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-800 transition hover:bg-blue-100"
                      >
                        Malayalam Medium
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Main Equations */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="FORMULA COLLECTION"
                title="Important Mathematics Equations"
                description="Revise the main equations and mathematical relationships from all four chapters."
              />

              <div className="space-y-4">
                {/* Chapter 1 */}
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                  <h3 className="mb-3 font-extrabold text-slate-900">
                    1. Arithmetic Sequences
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Common Difference
                      </p>
                      <p className="mt-2 text-lg font-bold text-blue-800">
                        d = x₂ − x₁
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        nth Term
                      </p>
                      <p className="mt-2 text-lg font-bold text-blue-800">
                        xₙ = a + (n − 1)d
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4 sm:col-span-2">
                      <p className="text-xs font-semibold text-slate-500">
                        Sum of First n Terms
                      </p>
                      <p className="mt-2 text-lg font-bold text-blue-800">
                        Sₙ = n/2 [2a + (n − 1)d]
                      </p>
                      <p className="mt-2 text-sm text-slate-500">
                        Here, a is the first term and d is the common
                        difference.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chapter 2 */}
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                  <h3 className="mb-3 font-extrabold text-slate-900">
                    2. Circles and Angles
                  </h3>

                  <div className="space-y-3">
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Angle at the Centre
                      </p>
                      <p className="mt-2 text-lg font-bold text-indigo-800">
                        ∠AOB = 2∠ACB
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        For the same arc AB, with C on the remaining
                        circumference.
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Opposite Angles of a Cyclic Quadrilateral
                      </p>
                      <p className="mt-2 text-lg font-bold text-indigo-800">
                        ∠A + ∠C = 180°
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Tangent and Radius
                      </p>
                      <p className="mt-2 text-lg font-bold text-indigo-800">
                        Radius ⟂ Tangent
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        The radius through the point of contact is
                        perpendicular to the tangent.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chapter 3 */}
                <div className="rounded-xl border border-cyan-100 bg-cyan-50/50 p-4">
                  <h3 className="mb-3 font-extrabold text-slate-900">
                    3. Arithmetic Sequences and Algebra
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Algebraic Form
                      </p>
                      <p className="mt-2 text-lg font-bold text-cyan-800">
                        xₙ = an + b
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Common Difference
                      </p>
                      <p className="mt-2 text-lg font-bold text-cyan-800">
                        d = a
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        For a sequence represented by xₙ = an + b.
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4 sm:col-span-2">
                      <p className="text-xs font-semibold text-slate-500">
                        Sum of First n Terms
                      </p>
                      <p className="mt-2 text-lg font-bold text-cyan-800">
                        Sₙ = n/2 (x₁ + xₙ)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chapter 4 */}
                <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-4">
                  <h3 className="mb-3 font-extrabold text-slate-900">
                    4. Mathematics of Chance
                  </h3>

                  <div className="space-y-3">
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Probability of an Event
                      </p>
                      <p className="mt-2 text-lg font-bold text-violet-800">
                        P(E) = n(E) / n(S)
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        When all outcomes are equally likely.
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Probability Range
                      </p>
                      <p className="mt-2 text-lg font-bold text-violet-800">
                        0 ≤ P(E) ≤ 1
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Complementary Event
                      </p>
                      <p className="mt-2 text-lg font-bold text-violet-800">
                        P(not E) = 1 − P(E)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                These are key revision relationships. Refer to the respective
                chapter lessons for the complete explanations, conditions and
                worked examples.
              </p>
            </section>

            {/* Important Study Areas */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="EXAM PREPARATION"
                title="Important Mathematics Study Areas"
                description="Focus on understanding concepts and practising different types of mathematical problems."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: "🔢",
                    title: "Number Patterns",
                    desc: "Identify patterns, find common differences and form general terms.",
                  },
                  {
                    icon: "⭕",
                    title: "Circle Theorems",
                    desc: "Understand angles, cyclic quadrilaterals and tangent properties.",
                  },
                  {
                    icon: "📐",
                    title: "Algebraic Problems",
                    desc: "Practise forming algebraic expressions and solving problems.",
                  },
                  {
                    icon: "🎲",
                    title: "Probability Problems",
                    desc: "Find possible outcomes and calculate probabilities of events.",
                  },
                  {
                    icon: "✏️",
                    title: "Step-by-Step Solutions",
                    desc: "Write clear mathematical steps and show necessary calculations.",
                  },
                  {
                    icon: "📖",
                    title: "Textbook Exercises",
                    desc: "Practise textbook examples and exercise questions regularly.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Revision */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="LAST-MINUTE PREPARATION"
                title="Mathematics Quick Revision"
                description="A few important points to remember while preparing for the examination."
              />

              <div className="space-y-3">
                {[
                  "Understand the relationship between consecutive terms in an arithmetic sequence.",
                  "Practise finding the nth term and sum of arithmetic sequences.",
                  "Learn circle theorems and use the correct angle relationships in problems.",
                  "Practise converting number patterns into algebraic expressions.",
                  "Understand the sample space and possible outcomes in probability problems.",
                  "Show all calculation steps clearly and check the final answer.",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg bg-slate-50 p-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-extrabold text-blue-700">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Study Strategy */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="STUDY PLAN"
                title="How to Prepare for SSLC Mathematics"
              />

              <div className="space-y-4">
                {[
                  {
                    title: "Understand the Concepts",
                    desc: "Read each chapter carefully and understand the mathematical ideas before memorising formulas.",
                  },
                  {
                    title: "Practise Every Day",
                    desc: "Solve textbook problems and practise different question patterns regularly.",
                  },
                  {
                    title: "Revise Equations",
                    desc: "Maintain a separate formula notebook and revise important equations frequently.",
                  },
                  {
                    title: "Solve Previous Questions",
                    desc: "Practise previous question papers to improve accuracy and time management.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-blue-700">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Resources */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="STUDY RESOURCES"
                title="SSLC Exam Preparation Resources"
                description="Explore additional resources to support your SSLC examination preparation."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "SSLC Question Papers",
                    desc: "Practise previous and model examination question papers.",
                    href: "/sslc/question-papers",
                    icon: "📝",
                  },
                  {
                    title: "Answer Keys",
                    desc: "Check answers and understand different solution methods.",
                    href: "/sslc/answer-keys",
                    icon: "✅",
                  },
                  {
                    title: "Video Classes",
                    desc: "Learn important concepts through video lessons.",
                    href: "/video-classes",
                    icon: "🎥",
                  },
                  {
                    title: "SSLC Study Materials",
                    desc: "Explore study materials and revision resources.",
                    href: "/sslc",
                    icon: "📚",
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <div className="mb-2 text-2xl">{item.icon}</div>
                    <h3 className="font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.desc}
                    </p>
                    <span className="mt-3 inline-block text-sm font-bold text-blue-700">
                      Explore Resources →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* YouTube */}
            <section className="rounded-2xl border-2 border-red-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-red-600">
                    EXAM FOCUS PLUS
                  </p>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Learn with Video Classes
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Watch educational videos, chapter explanations and
                    examination preparation lessons on our YouTube channel.
                  </p>
                </div>

                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  <span>▶</span>
                  Subscribe on YouTube
                </a>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Chapter Sidebar */}
            <SidebarCard title="Mathematics Chapters">
              <div className="space-y-3">
                {chapters.map((chapter) => (
                  <div
                    key={chapter.number}
                    className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                  >
                    <Link
                      href={chapter.href}
                      className="block text-sm font-bold leading-5 text-slate-800 transition hover:text-blue-700"
                    >
                      <span className="mr-2 text-blue-600">
                        {chapter.number}.
                      </span>
                      {chapter.title}
                    </Link>
                    <Link
                      href={chapter.mmHref}
                      className="mt-1 inline-block text-xs font-medium text-slate-500 hover:text-blue-700"
                    >
                      {chapter.malayalam}
                    </Link>
                    <div className="mt-2 flex gap-2">
                      <Link
                        href={chapter.href}
                        className="rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100"
                      >
                        EM
                      </Link>
                      <Link
                        href={chapter.mmHref}
                        className="rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100"
                      >
                        MM
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </SidebarCard>

            {/* Other Subjects */}
            <SidebarCard title="Other SSLC Subjects">
              <div className="space-y-2">
                {subjects
                  .filter((subject) => subject.name !== "Mathematics")
                  .map((subject) => (
                    <Link
                      key={subject.name}
                      href={subject.href}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      {subject.name}
                      <span>→</span>
                    </Link>
                  ))}
              </div>
            </SidebarCard>

            {/* Related Pages */}
            <SidebarCard title="Related SSLC Pages">
              <div className="space-y-3 text-sm">
                {[
                  {
                    name: "SSLC Study Materials",
                    href: "/sslc",
                  },
                  {
                    name: "SSLC Question Papers",
                    href: "/sslc/question-papers",
                  },
                  {
                    name: "SSLC Answer Keys",
                    href: "/sslc/answer-keys",
                  },
                  {
                    name: "SSLC Exam Updates",
                    href: "/latest-updates",
                  },
                  {
                    name: "Video Classes",
                    href: "/video-classes",
                  },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-between font-medium text-slate-700 hover:text-blue-700"
                  >
                    {item.name}
                    <span className="text-blue-600">↗</span>
                  </Link>
                ))}
              </div>
            </SidebarCard>

            {/* Official Resources */}
            <SidebarCard title="Official Study Resources">
              <div className="space-y-3">
                <a
                  href={samagraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 hover:bg-blue-50"
                >
                  <span className="text-xl">📚</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Samagra Portal
                    </p>
                    <p className="text-xs text-slate-500">
                      Official textbooks and resources
                    </p>
                  </div>
                </a>

                <a
                  href="https://scert.kerala.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 hover:bg-blue-50"
                >
                  <span className="text-xl">🏫</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Kerala SCERT
                    </p>
                    <p className="text-xs text-slate-500">
                      Curriculum and academic resources
                    </p>
                  </div>
                </a>
              </div>
            </SidebarCard>

            {/* YouTube Sidebar */}
            <SidebarCard title="Exam Focus Plus on YouTube">
              <div className="rounded-xl bg-red-50 p-4">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-xl text-white">
                  ▶
                </div>
                <h3 className="font-extrabold text-slate-900">
                  Learn. Practise. Succeed.
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Subscribe for educational videos, exam updates and study
                  materials.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                >
                  Visit YouTube Channel
                </a>
              </div>
            </SidebarCard>

            {/* Study Tip */}
            <SidebarCard title="Mathematics Study Tip">
              <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-4">
                <div className="mb-2 text-2xl">💡</div>
                <h3 className="font-extrabold text-slate-900">
                  Practise Makes Perfect
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Mathematics becomes easier through regular practice. Try to
                  solve problems independently, understand each step and
                  revise important equations every day.
                </p>
              </div>
            </SidebarCard>
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 py-6 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Exam Focus Plus – SSLC Mathematics Study Materials
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Your Exams. Your Preparation. Your Success.
          </p>
        </footer>
      </div>
    </main>
  );
}