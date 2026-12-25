import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Physics Chapter 2 Lenses Notes, Important Questions and Answers | Kerala Syllabus",
  description:
    "Study SSLC Physics Chapter 2 Lenses with important questions and answers, convex and concave lenses, image formation, lens equation, magnification, power of lens, compound microscope and refracting telescope.",
  keywords: [
    "SSLC Physics Chapter 2",
    "Lenses Class 10 Physics",
    "SSLC Physics Lenses Notes",
    "Kerala Syllabus Class 10 Physics",
    "Convex Lens and Concave Lens",
    "Lens Equation Questions and Answers",
    "SSLC Physics Important Questions",
    "SSLC Physics Chapter 2 Question Answers",
    "Power of Lens",
    "Magnification",
    "Compound Microscope",
    "Refracting Telescope",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/physics/chapter-2",
  },
  openGraph: {
    title: "SSLC Physics Chapter 2 – Lenses | Exam Focus Plus",
    description:
      "Important questions and answers, notes and study materials for SSLC Physics Chapter 2 Lenses.",
    url: "https://examfocusplus.in/sslc/physics/chapter-2",
    siteName: "Exam Focus Plus",
    type: "article",
  },
};

type QA = {
  q: string;
  a: string;
};

const oneMark: QA[] = [
  {
    q: "Which type of lens is thicker at the middle and thinner at the edges?",
    a: "Convex lens.",
  },
  {
    q: "Which type of lens is thinner at the middle and thicker at the edges?",
    a: "Concave lens.",
  },
  {
    q: "Which lens converges parallel rays of light?",
    a: "Convex lens.",
  },
  {
    q: "Which lens diverges parallel rays of light?",
    a: "Concave lens.",
  },
  {
    q: "What is the midpoint of a lens called?",
    a: "Optic centre.",
  },
  {
    q: "What is the imaginary line passing through the centres of curvature and optic centre called?",
    a: "Optic axis.",
  },
  {
    q: "What is the area of a lens through which light passes called?",
    a: "Aperture.",
  },
  {
    q: "What is the distance between the optic centre and principal focus called?",
    a: "Focal length.",
  },
  {
    q: "How many principal foci does a lens have?",
    a: "A lens has two principal foci, one on each side.",
  },
  {
    q: "What is the nature of the principal focus of a convex lens?",
    a: "Real.",
  },
  {
    q: "What is the nature of the principal focus of a concave lens?",
    a: "Virtual.",
  },
  {
    q: "Which lens is used as a magnifying glass?",
    a: "Convex lens.",
  },
  {
    q: "Which type of image can be obtained on a screen?",
    a: "Real image.",
  },
  {
    q: "Which type of image cannot be obtained on a screen?",
    a: "Virtual image.",
  },
  {
    q: "What is the SI unit of power of a lens?",
    a: "Dioptre (D).",
  },
];

const twoMarks: QA[] = [
  {
    q: "Write two characteristics of a convex lens.",
    a: "1. It is thicker at the middle and thinner at the edges.\n2. It converges parallel rays of light.",
  },
  {
    q: "Write two characteristics of a concave lens.",
    a: "1. It is thinner at the middle and thicker at the edges.\n2. It diverges parallel rays of light.",
  },
  {
    q: "What is a lens?",
    a: "A lens is a transparent medium in which each refracting surface is part of a sphere.",
  },
  {
    q: "What are centres of curvature?",
    a: "Each refracting surface of a lens is part of a sphere. The centres of these spheres are called the centres of curvature.",
  },
  {
    q: "What is the optic centre of a lens?",
    a: "The midpoint of a lens is called its optic centre (O).",
  },
  {
    q: "What is meant by aperture?",
    a: "The area of a lens through which light passes is called its aperture.",
  },
  {
    q: "How can a convex lens be distinguished from a concave lens by observing letters through them?",
    a: "When a lens is moved sideways while observing letters, the letters appear to move in the opposite direction through a convex lens. This observation can be used to distinguish the lenses.",
  },
  {
    q: "Why is the principal focus of a convex lens considered real?",
    a: "Light rays parallel to the optic axis pass through the principal focus after refraction through a convex lens. Therefore, its principal focus is real.",
  },
  {
    q: "Why is the principal focus of a concave lens considered virtual?",
    a: "The refracted rays from a concave lens diverge and appear to originate from a point on the same side of the lens. Hence, its principal focus is virtual.",
  },
  {
    q: "What is focal length?",
    a: "The distance from the optic centre of a lens to its principal focus is called focal length (f).",
  },
  {
    q: "What is the difference between real and virtual images?",
    a: "A real image can be obtained on a screen. A virtual image cannot be obtained on a screen and can only be seen by looking through the optical system.",
  },
  {
    q: "How can the approximate focal length of a convex lens be found?",
    a: "Form the image of a distant object, such as a tree or building, on a screen using a convex lens. The distance between the lens and the screen when a clear image is obtained gives the approximate focal length.",
  },
];

const threeMarks: QA[] = [
  {
    q: "Explain the terms optic centre, optic axis and centres of curvature.",
    a: "Optic centre: The midpoint of a lens is called the optic centre (O).\n\nCentres of curvature: The centres of the spheres of which the refracting surfaces of a lens form parts are called centres of curvature.\n\nOptic axis: The imaginary line passing through the centres of curvature and the optic centre of a lens is called the optic axis.",
  },
  {
    q: "State the three rules of Cartesian sign convention used in lenses.",
    a: "1. All distances are measured from the optic centre of the lens.\n2. Distances measured in the same direction as the incident ray are positive. Distances measured in the opposite direction are negative.\n3. Distances measured above the optic axis are positive and those measured below it are negative.",
  },
  {
    q: "Write the characteristics of the image formed by a convex lens when the object is placed beyond 2F.",
    a: "Position: Between F and 2F on the other side of the lens.\n\nCharacteristics: Diminished, inverted and real.",
  },
  {
    q: "Write the characteristics of the image formed by a convex lens when the object is placed at 2F.",
    a: "Position: At 2F on the other side of the lens.\n\nCharacteristics: Same size as the object, inverted and real.",
  },
  {
    q: "Write the characteristics of the image formed by a convex lens when the object is placed between F and 2F.",
    a: "Position: Beyond 2F on the other side of the lens.\n\nCharacteristics: Magnified, inverted and real.",
  },
  {
    q: "What happens when an object is placed at the principal focus of a convex lens?",
    a: "The refracted rays become parallel to one another and do not converge at a finite distance. The image is formed at infinity.",
  },
  {
    q: "Write the characteristics of the image formed by a convex lens when the object is placed between F and the lens.",
    a: "Position: On the same side of the lens as the object.\n\nCharacteristics: Magnified, erect and virtual.",
  },
  {
    q: "Why does a concave lens always form a virtual image?",
    a: "A concave lens diverges the rays of light. The refracted rays do not actually meet; they only appear to originate from a point on the same side of the lens. Therefore, the image is always virtual.",
  },
  {
    q: "Write the characteristics of the image formed by a concave lens.",
    a: "The image is always formed between the principal focus and the optic centre on the same side as the object. It is virtual, erect and diminished.",
  },
  {
    q: "What is magnification? Write its equations.",
    a: "Magnification is the ratio of the height of the image to the height of the object.\n\nm = Height of image / Height of object\n\nm = hi / ho\n\nIt can also be expressed as:\n\nm = v / u",
  },
];

const fourFiveMarks: QA[] = [
  {
    q: "Explain image formation by a convex lens when the object is placed at different positions.",
    a: "1. Object beyond 2F: Image between F and 2F on the other side. Diminished, inverted and real.\n\n2. Object at 2F: Image at 2F on the other side. Same size, inverted and real.\n\n3. Object between F and 2F: Image beyond 2F on the other side. Magnified, inverted and real.\n\n4. Object at F: Image at infinity.\n\n5. Object between F and the lens: Image on the same side of the object. Magnified, erect and virtual.",
  },
  {
    q: "Explain the image formation by a concave lens.",
    a: "A concave lens diverges the rays of light. When an object is placed in front of a concave lens, the refracted rays appear to originate from a point between the principal focus and the optic centre on the same side of the object.\n\nThe image formed is always virtual, erect and diminished. It cannot be obtained on a screen.",
  },
  {
    q: "Explain the working of a compound microscope.",
    a: "A compound microscope consists mainly of two convex lenses: the objective and the eyepiece.\n\nObjective: It is placed close to the object. The object is placed between F and 2F of the objective. It forms a large, real and inverted image beyond 2F.\n\nEyepiece: The image formed by the objective acts as the object for the eyepiece. The eyepiece produces a magnified, virtual image which is observed through it.\n\nThe objective has a shorter focal length than the eyepiece.",
  },
  {
    q: "Explain the working of a refracting telescope.",
    a: "A refracting telescope consists of two convex lenses called the objective and eyepiece.\n\nThe objective has a large aperture and a greater focal length. It forms a small, real and inverted image of a distant object.\n\nThis image acts as the object for the eyepiece. The eyepiece has a smaller focal length and aperture. It produces a magnified virtual image that can be viewed through the eyepiece.",
  },
  {
    q: "What are the rules of Cartesian sign convention? Explain the lens equation.",
    a: "Cartesian sign convention:\n\n1. All distances are measured from the optic centre.\n2. Distances measured in the direction of the incident ray are positive; distances measured in the opposite direction are negative.\n3. Distances above the optic axis are positive and distances below it are negative.\n\nLens equation:\n\n1/f = 1/v - 1/u\n\nwhere f is the focal length, u is the distance to the object and v is the distance to the image.\n\nIt can also be written as:\n\nf = uv / (u - v)",
  },
];

const numericals: QA[] = [
  {
    q: "An object is placed at a distance of 90 cm from a lens. Its image is formed at a distance of 30 cm on the other side. Calculate the focal length.",
    a: "Given:\nu = -90 cm\nv = +30 cm\n\nLens equation:\nf = uv / (u - v)\n\nf = (-90 × 30) / (-90 - 30)\n\nf = -2700 / -120\n\nf = +22.5 cm\n\nThe focal length is +22.5 cm. Since the focal length is positive, the lens is a convex lens.",
  },
  {
    q: "An object of height 2 cm is placed at a distance of 12 cm from a convex lens. The focal length of the lens is 6 cm. Find the position and characteristics of the image.",
    a: "Given:\nu = -12 cm\nf = +6 cm\nho = 2 cm\n\nLens equation:\n1/f = 1/v - 1/u\n\n1/6 = 1/v - 1/(-12)\n\n1/6 = 1/v + 1/12\n\n1/v = 1/6 - 1/12 = 1/12\n\nv = +12 cm\n\nThe image is formed 12 cm on the other side of the lens. Since the object is at 2F, the image is real, inverted and of the same size.",
  },
  {
    q: "A concave lens has a focal length of 20 cm. An object is placed 30 cm in front of it. Calculate the distance to the image.",
    a: "Given:\nf = -20 cm\nu = -30 cm\n\nLens equation:\n1/f = 1/v - 1/u\n\n-1/20 = 1/v - 1/(-30)\n\n-1/20 = 1/v + 1/30\n\n1/v = -1/20 - 1/30\n\n1/v = -5/60\n\nv = -12 cm\n\nThe image is formed 12 cm from the lens on the same side as the object.",
  },
  {
    q: "Calculate the magnification when u = -90 cm and v = +30 cm. State the nature of the image.",
    a: "Magnification:\nm = v / u\n\nm = 30 / -90\n\nm = -1/3\n\nThe magnification is -1/3. Since its magnitude is less than one, the image is diminished. The negative sign indicates that the image is inverted. The image is real.",
  },
  {
    q: "A lens has a focal length of -25 cm. Calculate its power and identify the lens.",
    a: "Given:\nf = -25 cm = -0.25 m\n\nPower of lens:\nP = 1/f\n\nP = 1 / -0.25\n\nP = -4 D\n\nThe power is -4 dioptres. Since the power is negative, the lens is a concave lens.",
  },
];

const subjects = [
  { name: "Chemistry", href: "/sslc/chemistry" },
  { name: "Biology", href: "/sslc/biology" },
  { name: "Mathematics", href: "/sslc/maths" },
  { name: "Social Science", href: "/sslc/social-science" },
  { name: "English", href: "/sslc/english" },
  { name: "Malayalam 1", href: "/sslc/malayalam-1" },
  { name: "Malayalam 2", href: "/sslc/malayalam-2" },
  { name: "Hindi", href: "/sslc/hindi" },
];

const topics = [
  "Convex Lens and Concave Lens",
  "Terms Related to Lenses",
  "Principal Focus and Focal Length",
  "Image Formation by Lenses",
  "Ray Diagrams",
  "Lens Equation",
  "Cartesian Sign Convention",
  "Magnification and Power",
  "Compound Microscope",
  "Refracting Telescope",
];

function QuestionSection({
  title,
  subtitle,
  questions,
  id,
}: {
  title: string;
  subtitle: string;
  questions: QA[];
  id: string;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          {questions.length} Questions
        </span>
      </div>

      <div className="space-y-3">
        {questions.map((item, index) => (
          <details
            key={item.q}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-700"
          >
            <summary className="flex cursor-pointer list-none items-start gap-3 p-4 sm:p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-extrabold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                {index + 1}
              </span>

              <span className="flex-1 pt-1 text-sm font-bold leading-6 text-slate-800 dark:text-slate-100 sm:text-base">
                {item.q}
              </span>

              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-open:rotate-180 dark:bg-slate-800 dark:text-slate-300">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 7.47a.75.75 0 011.06 0L10 11.19l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.53a.75.75 0 010-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </summary>

            <div className="border-t border-slate-100 bg-blue-50/50 px-4 py-4 dark:border-slate-700 dark:bg-blue-950/30 sm:px-5 sm:py-5">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Answer
              </p>
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300 sm:pl-11 sm:text-[15px]">
                {item.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function ChapterTwoPage() {
  const totalQuestions =
    oneMark.length +
    twoMarks.length +
    threeMarks.length +
    fourFiveMarks.length +
    numericals.length;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-100 sm:text-sm">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/sslc" className="transition hover:text-white">
              SSLC
            </Link>
            <span>/</span>
            <Link href="/sslc/physics" className="transition hover:text-white">
              Physics
            </Link>
            <span>/</span>
            <span className="text-white">Chapter 2</span>
          </nav>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-blue-200/30 bg-white/10 px-3 py-1 text-[11px] font-extrabold tracking-wider text-blue-100">
                KERALA STATE SYLLABUS • STANDARD 10
              </span>

              <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                SSLC Physics Chapter 2
                <span className="mt-1 block text-blue-200">Lenses</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                Study Chapter 2 – Lenses with important questions and answers,
                explanations, lens equations, numerical problems and revision
                materials for Kerala SSLC Physics.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#important-questions"
                  className="rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-blue-900 shadow-md transition hover:bg-blue-50"
                >
                  Important Questions
                </a>
                <a
                  href="#textbook"
                  className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Textbook PDF
                </a>
              </div>
            </div>

            <div className="grid w-full grid-cols-3 gap-2 sm:max-w-xs">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-center">
                <p className="text-2xl font-black text-white">
                  {totalQuestions}
                </p>
                <p className="mt-1 text-[10px] font-semibold text-blue-100 sm:text-xs">
                  Questions
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-center">
                <p className="text-2xl font-black text-white">5</p>
                <p className="mt-1 text-[10px] font-semibold text-blue-100 sm:text-xs">
                  Groups
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-center">
                <p className="text-2xl font-black text-white">10</p>
                <p className="mt-1 text-[10px] font-semibold text-blue-100 sm:text-xs">
                  Topics
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-8">
          {/* Chapter Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl dark:bg-blue-950">
                🔍
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  Physics • Chapter 2
                </p>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  About This Chapter
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Lenses are transparent optical devices that refract light. In
              this chapter, you will learn about convex and concave lenses,
              their characteristics, principal focus, focal length and image
              formation. The chapter also explains the lens equation,
              magnification, power of lenses and the working of optical
              instruments such as compound microscopes and refracting
              telescopes.
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {topics.map((topic, index) => (
                <div
                  key={topic}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {topic}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Textbook PDF */}
          <section
            id="textbook"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <div className="mb-5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Study Reference
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                SSLC Physics Textbook
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                View or download the complete Standard 10 Physics textbook.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-lg dark:bg-blue-900">
                    📘
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800 dark:text-white">
                      English Medium
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Physics Part 1
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-blue-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    View PDF
                  </a>
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300"
                  >
                    Download
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-lg dark:bg-indigo-900">
                    📗
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800 dark:text-white">
                      Malayalam Medium
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Physics Part 1
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-indigo-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-indigo-800"
                  >
                    View PDF
                  </a>
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                  >
                    Download
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Important Questions */}
          <section
            id="important-questions"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <div className="mb-6">
              <span className="rounded-full bg-red-50 px-3 py-1 text-[11px] font-extrabold tracking-wide text-red-600 dark:bg-red-950 dark:text-red-300">
                EXAM PREPARATION
              </span>
              <h2 className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                Chapter 2 – Important Questions and Answers
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Important questions from the chapter Lenses. Select each
                question to view its answer. Questions are arranged according
                to marks and numerical problems.
              </p>
            </div>

            <div className="mb-7 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                { label: "1 Mark", count: oneMark.length, href: "#one-mark" },
                { label: "2 Marks", count: twoMarks.length, href: "#two-marks" },
                {
                  label: "3 Marks",
                  count: threeMarks.length,
                  href: "#three-marks",
                },
                {
                  label: "4 / 5 Marks",
                  count: fourFiveMarks.length,
                  href: "#four-five-marks",
                },
                {
                  label: "Numericals",
                  count: numericals.length,
                  href: "#numericals",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-700 dark:hover:bg-blue-950/40"
                >
                  <p className="text-2xl font-black text-blue-700 dark:text-blue-300">
                    {item.count}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 sm:text-xs">
                    {item.label}
                  </p>
                </a>
              ))}
            </div>

            <div className="space-y-8">
              <QuestionSection
                id="one-mark"
                title="1 Mark Questions"
                subtitle="Very short answer questions"
                questions={oneMark}
              />

              <div className="border-t border-slate-100 dark:border-slate-800" />

              <QuestionSection
                id="two-marks"
                title="2 Marks Questions"
                subtitle="Short answer questions"
                questions={twoMarks}
              />

              <div className="border-t border-slate-100 dark:border-slate-800" />

              <QuestionSection
                id="three-marks"
                title="3 Marks Questions"
                subtitle="Short descriptive questions"
                questions={threeMarks}
              />

              <div className="border-t border-slate-100 dark:border-slate-800" />

              <QuestionSection
                id="four-five-marks"
                title="4 / 5 Marks Questions"
                subtitle="Detailed answer questions"
                questions={fourFiveMarks}
              />

              <div className="border-t border-slate-100 dark:border-slate-800" />

              <QuestionSection
                id="numericals"
                title="Numerical Problems"
                subtitle="Important problems based on lens equation, magnification and power"
                questions={numericals}
              />
            </div>
          </section>

          {/* Quick Revision */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl dark:bg-amber-950">
                📝
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Last Minute Revision
                </p>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Important Formulae
                </h2>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Lens Equation
                </p>
                <p className="mt-2 text-lg font-black text-blue-800 dark:text-blue-300">
                  1/f = 1/v − 1/u
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Magnification
                </p>
                <p className="mt-2 text-lg font-black text-blue-800 dark:text-blue-300">
                  m = hi/ho = v/u
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Power of Lens
                </p>
                <p className="mt-2 text-lg font-black text-blue-800 dark:text-blue-300">
                  P = 1/f
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Focal length must be expressed in metres. SI unit: dioptre
                  (D).
                </p>
              </div>
            </div>
          </section>

          {/* Chapter Navigation */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/sslc/physics/chapter-1"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-blue-950"
            >
              ← Previous Chapter: Sound Waves
            </Link>

            <Link
              href="/sslc/physics"
              className="rounded-xl bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
            >
              All Physics Chapters →
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Chapter Resources */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Chapter Resources
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Quick access to study materials
            </p>

            <div className="mt-4 space-y-2">
              <a
                href="#textbook"
                className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-950"
              >
                <span>Textbook PDF</span>
                <span>→</span>
              </a>

              <a
                href="#important-questions"
                className="flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-800 transition hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-950"
              >
                <span>Important Questions & Answers</span>
                <span>→</span>
              </a>

              <a
                href="#numericals"
                className="flex items-center justify-between rounded-xl bg-purple-50 px-4 py-3 text-sm font-bold text-purple-800 transition hover:bg-purple-100 dark:bg-purple-950/50 dark:text-purple-300 dark:hover:bg-purple-950"
              >
                <span>Numerical Problems</span>
                <span>→</span>
              </a>

              <a
                href="#important-questions"
                className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 transition hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950"
              >
                <span>Chapter Revision</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Other Subjects */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Other SSLC Subjects
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Explore subject-wise study materials
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {subjects.map((subject) => (
                <Link
                  key={subject.name}
                  href={subject.href}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-center text-xs font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:bg-blue-950"
                >
                  {subject.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Physics Chapters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              SSLC Physics Chapters
            </h2>

            <div className="mt-4 space-y-2">
              <Link
                href="/sslc/physics/chapter-1"
                className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 transition hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-950"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-black text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  01
                </span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Sound Waves
                </span>
              </Link>

              <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-950/50">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-black text-white">
                  02
                </span>
                <span className="text-sm font-extrabold text-blue-800 dark:text-blue-300">
                  Lenses
                </span>
                <span className="ml-auto text-[10px] font-bold text-blue-600 dark:text-blue-400">
                  Current
                </span>
              </div>
            </div>

            <Link
              href="/sslc/physics"
              className="mt-4 block text-center text-xs font-extrabold text-blue-700 hover:text-blue-900 dark:text-blue-300"
            >
              View All Physics Resources →
            </Link>
          </div>

          {/* Exam Focus Plus */}
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 p-5 text-white shadow-lg">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-wider text-blue-100">
              EXAM FOCUS PLUS
            </span>

            <h2 className="mt-4 text-xl font-black leading-snug">
              Prepare Better.
              <br />
              Score Higher.
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100">
              Access Kerala syllabus study materials, important questions,
              question papers and video classes.
            </p>

            <Link
              href="/"
              className="mt-5 block rounded-xl bg-white px-4 py-3 text-center text-sm font-extrabold text-blue-900 transition hover:bg-blue-50"
            >
              Explore Exam Focus Plus →
            </Link>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center sm:px-6 lg:px-8">
          <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
            Exam Focus Plus – Kerala SSLC Physics Chapter 2 Lenses study
            materials, important questions and answers for Standard 10
            students.
          </p>
        </div>
      </footer>
    </main>
  );
}