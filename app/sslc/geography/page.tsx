
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSLC Geography Chapters, Notes & Study Materials | Exam Focus Plus",
  description:
    "Kerala SSLC Class 10 Geography study materials, chapter-wise English and Malayalam medium notes, textbook PDFs, important questions, maps, diagrams and revision resources.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/geography",
  },
};

const chapters = [
  {
    number: 1,
    title: "Weather and Climate",
    malayalam: "ദിനാന്തരീക്ഷസ്ഥിതിയും കാലാവസ്ഥയും",
    part: "Part 1",
    topics:
      "Weather, climate, atmospheric conditions, temperature, rainfall, humidity and climatic elements.",
    icon: "🌦️",
  },
  {
    number: 2,
    title: "Climatic Regions and Climate Change",
    malayalam: "കാലാവസ്ഥാമേഖലകളും കാലാവസ്ഥാമാറ്റവും",
    part: "Part 1",
    topics:
      "Climatic regions, climate classification, global climate patterns and climate change.",
    icon: "🌍",
  },
  {
    number: 3,
    title: "From The Rainy Forests to The Land of Permafrost",
    malayalam: "മഴക്കാടുകളിൽ നിന്ന് മഞ്ഞുരുകാത്ത നാട്ടിലേക്ക്",
    part: "Part 1",
    topics:
      "Rainforests, tundra, permafrost, natural vegetation, climate and regional characteristics.",
    icon: "🌳",
  },
  {
    number: 4,
    title: "Consumer: Rights and Protection",
    malayalam: "ഉപഭോക്താവ്: അവകാശങ്ങളും സംരക്ഷണവും",
    part: "Part 1",
    topics:
      "Consumer rights, consumer responsibilities, protection mechanisms and consumer awareness.",
    icon: "⚖️",
  },
];

const subjects = [
  { name: "Physics", href: "/sslc/physics", icon: "⚡" },
  { name: "Chemistry", href: "/sslc/chemistry", icon: "🧪" },
  { name: "Biology", href: "/sslc/biology", icon: "🧬" },
  { name: "Mathematics", href: "/sslc/maths", icon: "📐" },
  { name: "Geography", href: "/sslc/geography", icon: "🌍", active: true },
  { name: "History", href: "/sslc/history", icon: "📜" },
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
      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-600">
        {label}
      </p>
      <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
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
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export default function GeographyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-indigo-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="hover:text-indigo-700">
            SSLC
          </Link>
          <span>/</span>
          <span className="font-semibold text-indigo-700">Geography</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 px-6 py-8 text-white shadow-lg sm:px-8 sm:py-10">
              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/5" />
              <div className="absolute -bottom-20 right-28 h-44 w-44 rounded-full bg-blue-400/10" />

              <div className="relative z-10">
                <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-100">
                  KERALA STATE SYLLABUS • CLASS 10
                </div>

                <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                  SSLC Geography Study Materials
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                  Complete chapter-wise Geography learning resources for
                  Kerala SSLC students. Explore textbook-based notes,
                  important questions, maps, diagrams and revision materials.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["English Medium", "Malayalam Medium", "4 Chapters"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </section>

            {/* Textbook PDFs */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Study Materials"
                title="SSLC Geography Textbook PDF"
                description="Access the official SCERT Standard X Geography textbook. Choose the required medium through the Samagra education portal."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    medium: "English Medium",
                    description: "Standard X Geography textbook",
                    button: "English PDF",
                    style:
                      "rounded-lg bg-indigo-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-indigo-800",
                  },
                  {
                    medium: "Malayalam Medium",
                    description: "പത്താം ക്ലാസ് ഭൂമിശാസ്ത്ര പാഠപുസ്തകം",
                    button: "Malayalam PDF",
                    style:
                      "rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-indigo-700 transition hover:bg-indigo-50",
                  },
                ].map((book) => (
                  <div
                    key={book.medium}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                        📘
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">
                          {book.medium}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {book.description}
                        </p>
                      </div>
                    </div>

                    <a
                      href={samagraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={book.style + " mt-4 block"}
                    >
                      {book.button}
                    </a>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Textbook links open the official Samagra portal. Select
                Standard 10, Geography and the required medium.
              </p>
            </section>

            {/* Chapter list */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Chapter-wise Learning"
                title="Geography Chapters – Class 10"
                description="Choose a chapter to access its notes, textbook-based explanations and exam preparation materials in English and Malayalam medium."
              />

              <div className="space-y-3">
                {chapters.map((chapter) => (
                  <article
                    key={chapter.number}
                    className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:shadow-sm"
                  >
                    <div className="flex gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl">
                        {chapter.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-indigo-600">
                            CHAPTER {chapter.number}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                            {chapter.part}
                          </span>
                        </div>

                        <h3 className="mt-1 font-bold leading-6 text-slate-900">
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-600">
                          {chapter.malayalam}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {chapter.topics}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <Link
                            href={"/sslc/geography/chapter-" + chapter.number}
                            className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-800"
                          >
                            English Medium
                          </Link>
                          <Link
                            href={
                              "/sslc/geography/chapter-" +
                              chapter.number +
                              "-mm"
                            }
                            className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                          >
                            Malayalam Medium
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Important areas */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Exam Preparation"
                title="Important Geography Study Areas"
                description="Focus on these important study areas while preparing each chapter for the SSLC examination."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: "🌦️",
                    title: "Weather and Climate",
                    description:
                      "Understand weather elements, atmospheric conditions and the difference between weather and climate.",
                  },
                  {
                    icon: "🌡️",
                    title: "Climatic Elements",
                    description:
                      "Revise temperature, rainfall, humidity and other important elements of climate.",
                  },
                  {
                    icon: "🌍",
                    title: "Climatic Regions",
                    description:
                      "Study the characteristics and distribution of different climatic regions.",
                  },
                  {
                    icon: "♻️",
                    title: "Climate Change",
                    description:
                      "Understand climate change, its causes, effects and environmental importance.",
                  },
                  {
                    icon: "🌳",
                    title: "Natural Vegetation",
                    description:
                      "Compare rainforest vegetation, tundra regions and their environmental conditions.",
                  },
                  {
                    icon: "⚖️",
                    title: "Consumer Awareness",
                    description:
                      "Revise consumer rights, responsibilities and consumer protection mechanisms.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Map and diagram practice */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Map and Diagram Practice"
                title="Geography Maps, Diagrams and Visual Learning"
                description="Visual learning helps you understand geographical features and remember important concepts."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: "🗺️",
                    title: "Map Reading",
                    description:
                      "Practise reading maps, identifying locations and understanding geographical distribution.",
                  },
                  {
                    icon: "🌍",
                    title: "World Regions",
                    description:
                      "Understand the location and characteristics of different climatic regions.",
                  },
                  {
                    icon: "🌧️",
                    title: "Climate Diagrams",
                    description:
                      "Study diagrams and representations related to rainfall and temperature.",
                  },
                  {
                    icon: "🌿",
                    title: "Vegetation Regions",
                    description:
                      "Compare the characteristics of different natural vegetation regions.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick revision */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Quick Revision"
                title="How to Prepare for SSLC Geography"
                description="Follow these simple study methods to improve your understanding and exam performance."
              />

              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "Read every textbook chapter carefully and understand the geographical concepts.",
                  "Learn important definitions and geographical terms.",
                  "Practise maps, diagrams and other visual representations regularly.",
                  "Compare the characteristics of different climatic regions.",
                  "Prepare short notes for important topics and revise them regularly.",
                  "Practise previous question papers and check your answers.",
                  "Study textbook activities, illustrations and examples.",
                  "Revise important points from both English and Malayalam medium materials.",
                ].map((tip, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {index + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Exam preparation strategy */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Study Strategy"
                title="Effective Geography Exam Preparation"
              />

              <div className="space-y-4">
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <h3 className="font-bold text-slate-900">
                    1. Understand the Concepts
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Focus on understanding geographical processes,
                    characteristics and relationships instead of memorising
                    every sentence.
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <h3 className="font-bold text-slate-900">
                    2. Prepare Short Notes
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Write concise notes for definitions, important concepts,
                    comparisons and key points from every chapter.
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <h3 className="font-bold text-slate-900">
                    3. Practise Visual Questions
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Give attention to maps, diagrams, illustrations and
                    textbook-based visual questions.
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <h3 className="font-bold text-slate-900">
                    4. Solve Model Questions
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Practise model examinations and previous question papers
                    to improve answer-writing skills.
                  </p>
                </div>
              </div>
            </section>

            {/* Related exam resources */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                label="Exam Resources"
                title="SSLC Exam Preparation Resources"
                description="Explore additional resources for effective SSLC examination preparation."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "SSLC Question Papers",
                    description: "Previous and model examination papers.",
                    href: "/sslc",
                    icon: "📄",
                  },
                  {
                    title: "Answer Keys",
                    description: "Check answers and evaluate your preparation.",
                    href: "/sslc",
                    icon: "✅",
                  },
                  {
                    title: "Video Classes",
                    description: "Learn concepts through video lessons.",
                    href: "https://www.youtube.com/@examfocusplus-hg7hb",
                    icon: "▶️",
                  },
                  {
                    title: "SSLC Study Materials",
                    description: "Explore resources for all SSLC subjects.",
                    href: "/sslc",
                    icon: "📚",
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span>
                      <span className="block font-bold text-slate-900">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-slate-500">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* YouTube */}
            <section className="overflow-hidden rounded-2xl border-2 border-red-200 bg-white shadow-sm">
              <div className="bg-red-50 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Exam Focus Plus
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  Learn Better. Score Higher.
                </h2>
              </div>
              <div className="p-5">
                <p className="text-sm leading-6 text-slate-600">
                  Watch educational videos, chapter explanations and exam
                  preparation lessons on our YouTube channel.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  ▶ Subscribe on YouTube
                </a>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            <SidebarCard title="Geography Chapters">
              <div className="space-y-2">
                {chapters.map((chapter) => (
                  <div
                    key={chapter.number}
                    className="rounded-lg border border-slate-100 p-3"
                  >
                    <Link
                      href={"/sslc/geography/chapter-" + chapter.number}
                      className="flex items-start gap-2 text-sm font-semibold text-slate-800 transition hover:text-indigo-700"
                    >
                      <span className="text-indigo-600">
                        {chapter.number}.
                      </span>
                      <span>{chapter.title}</span>
                    </Link>
                    <div className="mt-2 flex gap-3 pl-5 text-xs">
                      <Link
                        href={"/sslc/geography/chapter-" + chapter.number}
                        className="font-semibold text-indigo-600 hover:underline"
                      >
                        EM
                      </Link>
                      <Link
                        href={
                          "/sslc/geography/chapter-" +
                          chapter.number +
                          "-mm"
                        }
                        className="font-semibold text-indigo-600 hover:underline"
                      >
                        MM
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Other SSLC Subjects">
              <div className="space-y-2">
                {subjects
                  .filter((subject) => !subject.active)
                  .map((subject) => (
                    <Link
                      key={subject.name}
                      href={subject.href}
                      className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-3 transition hover:border-indigo-200 hover:bg-indigo-50"
                    >
                      <span className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                        <span className="text-xl">{subject.icon}</span>
                        {subject.name}
                      </span>
                      <span className="text-indigo-600">→</span>
                    </Link>
                  ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Related SSLC Pages">
              <div className="space-y-3 text-sm">
                {[
                  { title: "SSLC Study Materials", href: "/sslc" },
                  { title: "SSLC Exam Updates", href: "/latest-updates" },
                  { title: "Question Papers", href: "/sslc" },
                  { title: "Answer Keys", href: "/sslc" },
                  { title: "Video Classes", href: "/video-classes" },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-center justify-between font-medium text-slate-700 hover:text-indigo-700"
                  >
                    {item.title}
                    <span className="text-indigo-500">→</span>
                  </Link>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Official Study Resources">
              <p className="text-sm leading-6 text-slate-600">
                Access SCERT textbooks and digital learning resources through
                the official Samagra education portal.
              </p>
              <a
                href={samagraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-lg bg-indigo-700 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-indigo-800"
              >
                Visit Samagra Portal →
              </a>
            </SidebarCard>

            <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-red-600">
                Exam Focus Plus
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                Learn Better. Score Higher.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Watch SSLC lessons and exam preparation videos.
              </p>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-lg bg-red-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-red-700"
              >
                ▶ Subscribe on YouTube
              </a>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-bold text-amber-900">
                Geography Study Tip
              </h3>
              <p className="mt-2 text-sm leading-6 text-amber-900/80">
                Understand geographical concepts, practise maps and diagrams,
                and revise important terms regularly. Compare the features of
                different regions to remember them more easily.
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-10 border-t border-slate-200 py-7 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Exam Focus Plus
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Kerala State Syllabus Learning Portal
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Your Exams. Your Preparation. Your Success.
          </p>
        </footer>
      </div>
    </main>
  );
}
