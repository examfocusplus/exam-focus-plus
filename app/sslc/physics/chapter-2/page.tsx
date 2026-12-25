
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
      <div className="mb-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-extrabold text-slate-800 dark:bg-gray-800 dark:text-gray-100">
        {title}
      </div>

      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        {subtitle}
      </p>

      <div className="space-y-2">
        {questions.map((item, index) => (
          <details
            key={item.q}
            className="group rounded-xl border border-slate-200 bg-white dark:border-gray-700 dark:bg-gray-900"
          >
            <summary className="flex cursor-pointer list-none items-start gap-3 p-3.5 text-sm font-semibold text-slate-800 dark:text-gray-100">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-xs font-extrabold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                {index + 1}
              </span>

              <span className="flex-1 leading-6">
                {item.q}
              </span>

              <span className="shrink-0 text-blue-600 transition group-open:rotate-180 dark:text-blue-400">
                ▼
              </span>
            </summary>

            <div className="border-t border-slate-100 px-4 py-3 text-sm leading-7 text-slate-700 dark:border-gray-800 dark:text-gray-300">
              <span className="font-extrabold text-blue-700 dark:text-blue-300">
                Answer:
              </span>{" "}
              <span className="whitespace-pre-line">{item.a}</span>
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
    <main className="min-h-screen bg-slate-50 px-3 py-5 text-slate-800 dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-7">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="text-blue-700 hover:text-blue-900 dark:text-blue-300">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="text-blue-700 hover:text-blue-900 dark:text-blue-300">
            SSLC
          </Link>
          <span>/</span>
          <Link href="/sslc/physics" className="text-blue-700 hover:text-blue-900 dark:text-blue-300">
            Physics
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-gray-200">Chapter 2 – Lenses</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-800 to-indigo-700 px-5 py-8 text-white shadow-lg sm:px-9 sm:py-10">
              <div className="absolute -right-3 -top-5 text-8xl opacity-10 sm:text-9xl">
                🔍
              </div>

              <div className="relative">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold tracking-widest text-blue-100">
                  SSLC PHYSICS · CLASS 10
                </span>

                <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
                  Chapter 2 – Lenses
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                  Study SSLC Physics Chapter 2 – Lenses with important questions and answers, explanations, lens equations, numerical problems and revision materials for Kerala State Syllabus Class 10 students.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                    {totalQuestions} Important Questions
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                    English & Malayalam
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                    Kerala State Syllabus
                  </span>
                </div>
              </div>
            </section>

            {/* Textbook PDF */}
            <section
              id="textbook"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                SCERT Class 10 Textbook
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Lenses – Physics Textbook PDF
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                View or download the Standard 10 Physics textbook in English and Malayalam medium.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl dark:bg-gray-900">
                      📘
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 dark:text-white">
                        English Medium
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-gray-400">
                        Physics Part 1
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300"
                    >
                      View PDF
                    </a>
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                      Download
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl dark:bg-gray-900">
                      📗
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 dark:text-white">
                        Malayalam Medium
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-gray-400">
                        Physics Part 1
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300"
                    >
                      View PDF
                    </a>
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-800"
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
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Chapter-wise Study Material
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Lenses – Important Questions and Answers
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                Important questions from SSLC Physics Chapter 2 – Lenses. Select each question to view its answer. Questions are arranged according to marks and numerical problems.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <a
                  href="#one-mark"
                  className="rounded-xl bg-blue-50 p-3 text-center transition hover:bg-blue-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                    {oneMark.length}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-gray-300">
                    1 Mark
                  </p>
                </a>

                <a
                  href="#two-marks"
                  className="rounded-xl bg-blue-50 p-3 text-center transition hover:bg-blue-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                    {twoMarks.length}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-gray-300">
                    2 Marks
                  </p>
                </a>

                <a
                  href="#three-marks"
                  className="rounded-xl bg-blue-50 p-3 text-center transition hover:bg-blue-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                    {threeMarks.length}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-gray-300">
                    3 Marks
                  </p>
                </a>

                <a
                  href="#four-five-marks"
                  className="rounded-xl bg-blue-50 p-3 text-center transition hover:bg-blue-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                    {fourFiveMarks.length}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-gray-300">
                    4 / 5 Marks
                  </p>
                </a>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <a
                  href="#numericals"
                  className="rounded-xl bg-blue-50 p-3 text-center transition hover:bg-blue-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                    {numericals.length}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-gray-300">
                    Numericals
                  </p>
                </a>
              </div>

              <div className="mt-5 space-y-4">
                <QuestionSection
                  id="one-mark"
                  title="1 Mark Questions"
                  subtitle="Very short answer questions"
                  questions={oneMark}
                />

                <QuestionSection
                  id="two-marks"
                  title="2 Marks Questions"
                  subtitle="Short answer questions"
                  questions={twoMarks}
                />

                <QuestionSection
                  id="three-marks"
                  title="3 Marks Questions"
                  subtitle="Short descriptive questions"
                  questions={threeMarks}
                />

                <QuestionSection
                  id="four-five-marks"
                  title="4 / 5 Marks Questions"
                  subtitle="Detailed answer questions"
                  questions={fourFiveMarks}
                />

                <QuestionSection
                  id="numericals"
                  title="Numerical Problems"
                  subtitle="Important problems based on lens equation, magnification and power"
                  questions={numericals}
                />
              </div>
            </section>

            {/* Chapter Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                About SSLC Physics Chapter 2 – Lenses
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                Lenses are transparent optical devices that refract light. In this chapter, you will learn about convex and concave lenses, their characteristics, principal focus, focal length and image formation. The chapter also explains the lens equation, magnification, power of lenses and the working of optical instruments such as compound microscopes and refracting telescopes.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                Understanding the different positions of an object and the nature of images formed by lenses is important for SSLC Physics examinations. Practise the ray diagrams, lens equation and numerical problems for better preparation.
              </p>

              <h3 className="mt-5 text-base font-extrabold text-slate-900 dark:text-white">
                Important Topics
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 dark:border-gray-700 dark:bg-gray-800 dark:text-blue-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </section>

            {/* Quick Revision */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Last Minute Revision
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Important Formulae
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-4 dark:bg-gray-800">
                  <p className="text-sm font-bold text-slate-700 dark:text-gray-200">
                    Lens Equation
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-blue-800 dark:text-blue-300">
                    1/f = 1/v − 1/u
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4 dark:bg-gray-800">
                  <p className="text-sm font-bold text-slate-700 dark:text-gray-200">
                    Magnification
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-blue-800 dark:text-blue-300">
                    m = hi/ho = v/u
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4 dark:bg-gray-800">
                  <p className="text-sm font-bold text-slate-700 dark:text-gray-200">
                    Power of Lens
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-blue-800 dark:text-blue-300">
                    P = 1/f
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-gray-400">
                    Focal length must be expressed in metres. SI unit: dioptre (D).
                  </p>
                </div>
              </div>
            </section>

            {/* Chapter Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/sslc/physics/chapter-1"
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                ← Previous Chapter: Sound Waves
              </Link>

              <Link
                href="/sslc/physics"
                className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                All Physics Chapters →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Chapter Resources */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Chapter Resources
              </h2>

              <div className="mt-4 space-y-2">
                <a
                  href="#textbook"
                  className="block rounded-lg bg-blue-50 px-3 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:bg-gray-800 dark:text-blue-300 dark:hover:bg-gray-700"
                >
                  Textbook PDF →
                </a>

                <a
                  href="#important-questions"
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Important Questions & Answers →
                </a>

                <a
                  href="#numericals"
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Numerical Problems →
                </a>

                <a
                  href="#important-questions"
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Chapter Revision →
                </a>
              </div>
            </div>

            {/* Other SSLC Subjects */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Other SSLC Subjects
              </h2>

              <div className="mt-4 space-y-1">
                {subjects.map((subject) => (
                  <Link
                    key={subject.name}
                    href={subject.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-800 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
                  >
                    {subject.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Physics Chapters */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                SSLC Physics Chapters
              </h2>

              <div className="mt-4 space-y-1">
                <Link
                  href="/sslc/physics/chapter-1"
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Chapter 1 – Sound Waves
                </Link>

                <div className="rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-extrabold text-blue-800 dark:bg-gray-800 dark:text-blue-300">
                  Chapter 2 – Lenses
                </div>

                <Link
                  href="/sslc/physics"
                  className="mt-2 block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  View All Physics Resources →
                </Link>
              </div>
            </div>

            {/* Exam Focus Plus */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 p-5 text-white shadow-sm">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold tracking-wider text-blue-100">
                EXAM FOCUS PLUS
              </span>

              <h2 className="mt-4 text-xl font-extrabold leading-snug">
                Prepare Better. Score Higher.
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Access Kerala syllabus study materials, important questions, question papers and video classes.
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
      </div>

      {/* Footer */}
      <footer className="mt-6 border-t border-slate-200 dark:border-gray-800">
        <div className="mx-auto max-w-6xl px-3 py-6 text-center sm:px-6">
          <p className="text-xs leading-6 text-slate-500 dark:text-gray-400">
            Exam Focus Plus – Kerala SSLC Physics Chapter 2 Lenses study materials, important questions and answers for Standard 10 students.
          </p>
        </div>
      </footer>
    </main>
  );
}
