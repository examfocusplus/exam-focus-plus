import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Class 6 Christmas Exam Portions 2026 | Syllabus, Chapters & Study Guide | Exam Focus Plus",
  description:
    "Complete Class 6 Christmas Exam Portions 2026 guide for Kerala syllabus students. Check subject-wise chapters, exam focus areas, preparation tips, timetable, previous year question papers and answer key videos.",
  keywords: [
    "Class 6 Christmas Exam Portions 2026",
    "Class 6 Christmas Exam Time Table 2026",
    "Class 6 Christmas Exam Question Paper 2025",
    "Class 6 portions Kerala",
    "Class 6 Christmas Exam",
    "Class 6 exam preparation",
    "Class 6 question papers",
    "Kerala syllabus Class 6",
    "SCERT Kerala Class 6 syllabus",
    "Exam Focus Plus",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/class-6-portions-26",
  },
  openGraph: {
    title: "Class 6 Christmas Exam Portions 2026 | Exam Focus Plus",
    description:
      "Class 6 Christmas exam portions, subject-wise chapter breakdowns, revision strategy, timetable and video classes for Kerala syllabus students.",
    url: "https://examfocusplus.in/class-6-portions-26",
    type: "website",
  },
};

interface SubjectPortionItem {
  id: string;
  subject: string;
  badge: string;
  overview: string;
  chapters: {
    title: string;
    topics: string;
    focus: string;
  }[];
  studyTips: string[];
  resources: {
    label: string;
    href: string;
    external?: boolean;
  }[];
}

const subjectPortions: SubjectPortionItem[] = [
  {
    id: "malayalam-1",
    subject: "Malayalam I (Padavali)",
    badge: "Language · Prose & Poetry",
    overview:
      "Malayalam I evaluates comprehension, literary appreciation, language usage, and creative writing based on stories, poems, and essays taught up to the Christmas evaluation.",
    chapters: [
      {
        title: "Christmas Term Prose & Narrative Units",
        topics:
          "Character traits, central theme, contextual meaning, and incident sequencing",
        focus: "Short answers, character sketches, and incident-based questions",
      },
      {
        title: "Christmas Term Poetry & Lyrical Units",
        topics:
          "Poetic imagery, emotional tone, rhythm, and real-life message of the poem",
        focus: "Aswadana Kurippu (appreciation note) and line-meaning questions",
      },
      {
        title: "Grammar & Discourse Activities",
        topics:
          "Synonyms/antonyms, tense/word forms, diary entry, letter, and notice/description",
        focus: "Clear structure, accurate vocabulary, and relevant examples",
      },
    ],
    studyTips: [
      "Read each poem aloud twice to catch imagery and emotional tone before writing an appreciation note.",
      "Prepare key word banks from every chapter so vocabulary questions become quick marks.",
      "Practise writing structured short responses instead of copying long textbook sentences blindly.",
    ],
    resources: [
      {
        label: "Malayalam 1 Video",
        href: "https://youtu.be/8-JnPX6NB6c",
        external: true,
      },
      {
        label: "Class 6 PYQs",
        href: "/class-6-previous-year-questions-26",
      },
    ],
  },
  {
    id: "malayalam-2",
    subject: "Malayalam II (Keralapadavali)",
    badge: "Language · Composition & Usage",
    overview:
      "Malayalam II strengthens reading depth, expressive writing, and functional grammar so students can communicate ideas clearly and accurately in examinations.",
    chapters: [
      {
        title: "Second Term Reading & Comprehension Passages",
        topics:
          "Main idea extraction, inference questions, and contextual word meanings",
        focus: "Accurate, concise answers directly tied to the passage",
      },
      {
        title: "Functional Grammar & Sentence Structure",
        topics:
          "Word formation, prefixes/suffixes, sentence transformation, and usage rules",
        focus: "Zero spelling slips and clear grammatical agreement",
      },
      {
        title: "Creative & Functional Writing",
        topics:
          "Speech/announcement points, informal/formal notes, and situational dialogues",
        focus: "Appropriate tone, logical flow, and complete points",
      },
    ],
    studyTips: [
      "Revise grammar rules alongside examples from the textbook rather than memorizing definitions alone.",
      "Keep a separate notebook page for common spelling errors in Malayalam.",
      "Time your writing practice so you finish every question with 10 minutes left for review.",
    ],
    resources: [
      {
        label: "Malayalam 2 Video",
        href: "https://youtu.be/uhztqJ6MWTU",
        external: true,
      },
      {
        label: "Class 6 Time Table",
        href: "/class-6-christmas-timetable-26",
      },
    ],
  },
  {
    id: "english",
    subject: "English",
    badge: "Core Language · Skills & Grammar",
    overview:
      "Class 6 English tests reading comprehension, vocabulary in context, grammar accuracy, and written discourses such as diary entries, conversations, and short paragraphs.",
    chapters: [
      {
        title: "Christmas Syllabus Units & Stories",
        topics:
          "Plot events, speaker viewpoints, character reactions, and theme summary",
        focus: "Inference questions and event-based short answers",
      },
      {
        title: "Poems & Poetic Devices",
        topics:
          "Central message, imagery, rhyming/sound patterns, and personal response",
        focus: "Explaining lines in simple, grammatically correct English",
      },
      {
        title: "Grammar & Written Discourses",
        topics:
          "Tenses, prepositions, conjunctions, diary entry, letter, profile, and dialogue",
        focus: "Correct tense consistency and proper discourse layout",
      },
    ],
    studyTips: [
      "Underline new words while reading chapters and note their part of speech and meaning.",
      "Practise writing 5–8 sentence diary entries and short paragraphs cleanly.",
      "Check singular/plural verbs and past/present tense consistency during final revision.",
    ],
    resources: [
      {
        label: "Class 6 Question Papers",
        href: "/class-6-previous-year-questions-26",
      },
      {
        label: "Class 6 Hub",
        href: "/class-6",
      },
    ],
  },
  {
    id: "hindi",
    subject: "Hindi",
    badge: "Language · Reading & Expression",
    overview:
      "Hindi focuses on familiarizing students with stories, poems, script accuracy, everyday vocabulary, and simple sentence/paragraph construction for the Christmas exam.",
    chapters: [
      {
        title: "Christmas Term Lessons & Stories",
        topics:
          "Key events, character actions, moral takeaway, and question-answer sets",
        focus: "Simple, accurate answers in clear Hindi sentences",
      },
      {
        title: "Poems & Recitation Themes",
        topics:
          "Core idea, nature/everyday themes, and meaning of key stanzas",
        focus: "Summary points and word meanings",
      },
      {
        title: "Vyakaran (Grammar & Vocabulary)",
        topics:
          "Vilom (opposites), Paryayvachi/meanings, Ling/Vachan, and sentence formation",
        focus: "Matra (vowel sign) accuracy and neat Devanagari handwriting",
      },
    ],
    studyTips: [
      "Pay close attention to matras and halant marks so words keep their exact meaning.",
      "Practice framing short, grammatically sound Hindi sentences from daily life.",
      "Revise all textbook exercise questions and glossary lists chapter by chapter.",
    ],
    resources: [
      {
        label: "Hindi Video",
        href: "https://youtu.be/leYkAEU1a8k",
        external: true,
      },
      {
        label: "Class 6 PYQs",
        href: "/class-6-previous-year-questions-26",
      },
    ],
  },
  {
    id: "mathematics",
    subject: "Mathematics",
    badge: "Problem Solving · Concepts",
    overview:
      "Mathematics rewards regular hands-on practice. Focus on understanding why a method works, showing neat steps, and solving both direct and word-based questions.",
    chapters: [
      {
        title: "Number Concepts, Fractions & Decimals",
        topics:
          "Place value, operations, equivalent fractions, decimal conversions, and comparisons",
        focus: "Step-by-step calculation accuracy and real-life word problems",
      },
      {
        title: "Basic Geometry, Angles & Shapes",
        topics:
          "Lines, angles, polygons, symmetry, perimeter, and basic spatial reasoning",
        focus: "Neat figures, labels, and correct unit notation",
      },
      {
        title: "Measurement, Patterns & Data Handling",
        topics:
          "Length, weight, capacity, time/money applications, number patterns, and simple charts",
        focus: "Unit conversion before calculation and reading data carefully",
      },
    ],
    studyTips: [
      "Solve textbook examples and exercise sums on paper without looking at the solution first.",
      "Always write units (cm, m, kg, L, etc.) in final answers and intermediate steps where needed.",
      "Re-work mistakes from earlier class tests so you do not repeat the same logic slip.",
    ],
    resources: [
      {
        label: "Maths Video",
        href: "https://youtu.be/Y32VrYBLcdo",
        external: true,
      },
      {
        label: "Class 6 PYQs",
        href: "/class-6-previous-year-questions-26",
      },
    ],
  },
  {
    id: "basic-science",
    subject: "Basic Science",
    badge: "Observation · Inquiry & Concepts",
    overview:
      "Basic Science builds scientific curiosity through everyday observations, classroom experiments, classification, and cause-and-effect explanations.",
    chapters: [
      {
        title: "Living World, Plants & Habitats",
        topics:
          "Plant parts/functions, adaptations, life processes, and interaction with surroundings",
        focus: "Clear comparisons, examples, and reason-based answers",
      },
      {
        title: "Matter, Changes & Everyday Materials",
        topics:
          "States/properties of materials, mixtures/separation, and physical observations",
        focus: "Experiment observations, conclusions, and real-world applications",
      },
      {
        title: "Force, Motion, Light & Energy Basics",
        topics:
          "Everyday pushes/pulls, light/shadows, sound/heat awareness, and safe usage",
        focus: "Explaining 'why' and 'how' using scientific terms accurately",
      },
    ],
    studyTips: [
      "For every activity in the chapter, remember three things: Aim, Observation, and Conclusion.",
      "Use bullet points or clear sentences when comparing two properties or phenomena.",
      "Connect science concepts to daily surroundings so answers sound natural and clear.",
    ],
    resources: [
      {
        label: "Science Video",
        href: "https://youtu.be/wKj81c0puww",
        external: true,
      },
      {
        label: "Class 6 PYQs",
        href: "/class-6-previous-year-questions-26",
      },
    ],
  },
  {
    id: "social-science",
    subject: "Social Science",
    badge: "History · Geography & Civics",
    overview:
      "Social Science helps students understand human society, historical developments, geography, and civic responsibilities through structured notes and map/visual awareness.",
    chapters: [
      {
        title: "Historical Milestones & Early Societies",
        topics:
          "Chronology, key developments, livelihood, culture, and sources of history",
        focus: "Cause-and-effect points, timelines, and short structured answers",
      },
      {
        title: "Earth, Landforms, Maps & Environment",
        topics:
          "Directions, scales/symbols, landforms, climate/weather basics, and resource care",
        focus: "Map/diagram reading and connecting geography to human life",
      },
      {
        title: "Community, Rules & Civic Life",
        topics:
          "Local institutions, cooperation, diversity, and responsible citizenship habits",
        focus: "Practical examples and clear civic explanations",
      },
    ],
    studyTips: [
      "Create concise bullet summaries for each sub-topic instead of reading long paragraphs repeatedly.",
      "Practice reading maps, charts, and timelines carefully so visual questions are easy.",
      "Link historical or geographical facts with real examples to write complete answers.",
    ],
    resources: [
      {
        label: "Class 6 Time Table",
        href: "/class-6-christmas-timetable-26",
      },
      {
        label: "Class 6 PYQs",
        href: "/class-6-previous-year-questions-26",
      },
    ],
  },
  {
    id: "it-and-activities",
    subject: "ICT & Continuous Evaluation",
    badge: "Practical Skills · School Activities",
    overview:
      "Alongside written exams, school-level practical activities, projects, and ICT skills play an important role in overall academic confidence and term performance.",
    chapters: [
      {
        title: "Basic Computer & Digital Tools",
        topics:
          "File handling, typing/text formatting, presentation basics, and safe internet habits",
        focus: "Practical steps and knowing tool functions",
      },
      {
        title: "Assignments, Charts & Lab/Project Work",
        topics:
          "Neatness, accurate data, own-word explanations, and timely submission",
        focus: "Completing internal/activity tasks ahead of the exam rush",
      },
    ],
    studyTips: [
      "Finish pending school practicals or project write-ups early so Christmas exam days stay free.",
      "Keep notes organized by subject folder or notebook section for stress-free revision.",
    ],
    resources: [
      {
        label: "Class 6 Hub",
        href: "/class-6",
      },
      {
        label: "All Classes",
        href: "/class-6-portions-26#other-classes",
      },
    ],
  },
];

const examPreparationPlan = [
  {
    phase: "Phase 1: Syllabus & Portion Mapping",
    timeline: "2–3 Weeks Before Exam",
    action:
      "List every chapter included up to the Christmas term with your teacher's confirmation. Mark chapters you know well versus chapters needing extra practice.",
  },
  {
    phase: "Phase 2: Concept Clarity & Notes",
    timeline: "Up to 1 Week Before Exam",
    action:
      "Go through textbook lessons, definitions, formulas, and activities. Write short summary points and practice numerical/language exercises daily.",
  },
  {
    phase: "Phase 3: PYQs & Answer Key Review",
    timeline: "Last 4–5 Days",
    action:
      "Solve previous year Christmas exam papers and watch answer key discussions to understand question phrasing, mark distribution, and time management.",
  },
  {
    phase: "Phase 4: Light Revision & Rest",
    timeline: "Night Before & Exam Morning",
    action:
      "Revise short notes, formulas, and key points only. Avoid starting brand-new tough topics late at night and get proper sleep before the exam.",
  },
];

const videos = [
  { subject: "Malayalam 1", href: "https://youtu.be/8-JnPX6NB6c" },
  { subject: "Malayalam 2", href: "https://youtu.be/uhztqJ6MWTU" },
  { subject: "Hindi", href: "https://youtu.be/leYkAEU1a8k" },
  { subject: "Maths", href: "https://youtu.be/Y32VrYBLcdo" },
  { subject: "Science", href: "https://youtu.be/wKj81c0puww" },
];

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : "";
}

const faqs = [
  {
    q: "How can I confirm exact chapter numbers for my school's Class 6 Christmas Exam 2026?",
    a: "Check your subject teacher's portion circular and classroom teaching progress, as exact lesson coverage up to the Christmas term can vary slightly by school schedule.",
  },
  {
    q: "Why should I practice Class 6 previous year Christmas question papers?",
    a: "Previous year papers show recurring question formats, difficulty level, and how much detail is expected in short and long answers within the exam duration.",
  },
  {
    q: "How should I split study time between Maths, Science, and Languages?",
    a: "Dedicate daily practice to Mathematics and problem-solving subjects while alternating language reading/writing and Social Science/Basic Science revision so no subject is neglected.",
  },
  {
    q: "Where can I find the exam schedule and other class materials on Exam Focus Plus?",
    a: "Use the Class 6 Time Table and Class 6 Previous Year Question Papers links on this page, or browse Class 5 through Plus Two from the class directory below.",
  },
];

const classes = [
  {
    name: "Class 5",
    href: "/class-5",
    description: "Timetable, portions and question papers.",
  },
  {
    name: "Class 6",
    href: "/class-6",
    description: "Class 6 examination resources.",
  },
  {
    name: "Class 7",
    href: "/class-7",
    description: "Study materials and exam resources.",
  },
  {
    name: "Class 8",
    href: "/class-8",
    description: "Timetable, portions and question papers.",
  },
  {
    name: "Class 9",
    href: "/class-9",
    description: "Examination preparation materials.",
  },
  {
    name: "Class 10 (SSLC)",
    href: "/sslc",
    description: "SSLC study resources and exam updates.",
  },
  {
    name: "Plus One",
    href: "/plus-one",
    description: "Higher Secondary First Year resources.",
  },
  {
    name: "Plus Two",
    href: "/plus-two",
    description: "Higher Secondary Second Year resources.",
  },
];

export default function Class6PortionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Section */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 p-6 text-white shadow-lg sm:p-10">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-100">
            Exam Focus Plus · Kerala Syllabus Study Portal
          </p>

          <h1 className="text-2xl font-bold leading-tight sm:text-4xl">
            Class 6 Christmas Exam Portions 2026
          </h1>

          <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
            Prepare for the Class 6 Christmas Examination 2026 with a clear
            subject-wise portion breakdown, chapter focus areas, study
            strategy, exam timetable, previous year question papers, and
            answer key video discussions on Exam Focus Plus.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#subject-portions"
              className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
            >
              Browse Portions ↓
            </a>
            <Link
              href="/class-6-christmas-timetable-26"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Exam Time Table
            </Link>
            <Link
              href="/class-6-previous-year-questions-26"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Previous Year Questions
            </Link>
          </div>
        </section>

        {/* Quick Subject Jump Bar */}
        <section
          aria-label="Quick subject jump links"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Quick Jump by Subject
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {subjectPortions.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
              >
                {item.subject}
              </a>
            ))}
          </div>
        </section>

        {/* Overview & Exam Guide */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Class 6 Christmas Exam 2026 Overview &amp; Portion Guide
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            The Christmas Examination (Second Term / Mid-Year Evaluation) checks
            how well Class 6 students have understood concepts covered from the
            beginning of the academic year through the term syllabus. Rather than
            memorizing lines at the last minute, students who review textbook
            activities, practise writing answers clearly, and solve past papers
            perform with much greater confidence.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Use the subject-wise cards below to map out key topics, high-value
            question types, and practical revision habits for each subject.
            Always cross-check exact chapter numbers with your school teacher's
            portion list.
          </p>
        </section>

        {/* 2-Column Subject-Wise Portions Grid */}
        <section
          id="subject-portions"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Syllabus &amp; Chapter Focus
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                Subject-Wise Christmas Exam Portions 2026
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500">
              2-Column Study View (Desktop) · Single Column (Mobile)
            </span>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Each subject card highlights core syllabus areas, what examiners
            look for, quick study tips, and direct links to helpful videos or
            question papers.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {subjectPortions.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.subject}
                    </h3>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    {item.overview}
                  </p>

                  <div className="mt-4 space-y-3">
                    {item.chapters.map((ch) => (
                      <div
                        key={ch.title}
                        className="rounded-xl border border-slate-200/80 bg-white p-3.5"
                      >
                        <h4 className="text-sm font-bold text-slate-800">
                          {ch.title}
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          <strong className="font-semibold text-slate-700">
                            Key Topics:
                          </strong>{" "}
                          {ch.topics}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-blue-700">
                          <strong className="font-semibold">Exam Focus:</strong>{" "}
                          {ch.focus}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-xl bg-amber-50/80 p-3.5 border border-amber-200/70">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-amber-900">
                      Smart Preparation Tips
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-5 text-slate-700">
                      {item.studyTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3.5">
                  {item.resources.map((res) =>
                    res.external ? (
                      <a
                        key={res.label}
                        href={res.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        {res.label} ↗
                      </a>
                    ) : (
                      <Link
                        key={res.label}
                        href={res.href}
                        className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                      >
                        {res.label} →
                      </Link>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Step-by-Step Preparation Strategy */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Step-by-Step Christmas Exam Preparation Plan
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Break your revision into four simple stages so you stay calm and
            cover every portion without rushing.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {examPreparationPlan.map((step) => (
              <div
                key={step.phase}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {step.phase}
                  </h3>
                  <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
                    {step.timeline}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-6 text-slate-600 sm:text-sm">
                  {step.action}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Timetable & Question Papers Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-2 text-2xl">📅</div>

            <h2 className="text-xl font-bold text-slate-800">
              Class 6 Christmas Exam Time Table 2026
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Check the examination dates and session timings to plan your
              subject-wise revision schedule and avoid last-minute confusion.
            </p>

            <Link
              href="/class-6-christmas-timetable-26"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Class 6 Time Table
            </Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-2 text-2xl">📝</div>

            <h2 className="text-xl font-bold text-slate-800">
              Class 6 Previous Year Question Papers
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Practise previous year Christmas exam papers to understand
              question patterns, mark weightage, and answer presentation.
            </p>

            <Link
              href="/class-6-previous-year-questions-26"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Class 6 Question Papers
            </Link>
          </section>
        </div>

        {/* YouTube Answer Key Videos */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-2 text-2xl">🎥</div>

          <h2 className="text-xl font-bold text-slate-800">
            Class 6 Christmas Exam Answer Key Discussion 2025
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Watch subject-wise answer key discussions for the Class 6 Christmas
            Examination 2025 to see how questions are approached and answered.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {videos.map((video) => {
              const videoId = getYouTubeId(video.href);

              return (
                <a
                  key={video.subject}
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Watch Class 6 " + video.subject + " video"}
                  className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:border-blue-400 hover:shadow-md"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={
                        "https://img.youtube.com/vi/" +
                        videoId +
                        "/hqdefault.jpg"
                      }
                      alt={
                        "Class 6 " +
                        video.subject +
                        " Christmas exam answer key discussion"
                      }
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm text-white shadow-md">
                        ▶️
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 p-2 sm:p-3">
                    <h3 className="text-xs font-bold text-slate-800 sm:text-sm">
                      {video.subject}
                    </h3>

                    <span className="text-xs font-semibold text-red-600">
                      Watch ↗️
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Frequently Asked Questions (FAQs)
          </h2>
          <div className="mt-5 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-slate-200 bg-slate-50 p-4 open:bg-white"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-slate-900 sm:text-base">
                  <div className="flex items-center justify-between gap-3">
                    <span>{faq.q}</span>
                    <span className="text-blue-600 transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-2.5 text-xs leading-6 text-slate-600 sm:text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* YouTube Channel CTA */}
        <section className="rounded-2xl border border-red-100 bg-white p-5 text-center shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-800">
            Subscribe to Exam Focus Plus
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Get educational videos, answer key discussions and examination
            updates through our YouTube channel.
          </p>

          <a
            href="https://www.youtube.com/@examfocusplus-hg7hb"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Subscribe on YouTube
          </a>
        </section>

        {/* Other Classes Directory */}
        <section
          id="other-classes"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-slate-800">
            Explore Resources for Other Classes
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Browse examination resources for other classes.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {classes.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50 sm:p-4"
              >
                <h3 className="font-bold text-blue-700">{item.name}</h3>

                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {item.description}
                </p>

                <span className="mt-2 inline-block text-xs font-semibold text-blue-600">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/class-6"
            className="inline-flex items-center rounded-lg bg-gray-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
          >
            ← Back to Class 6
          </Link>
        </div>
      </div>
    </main>
  );
}