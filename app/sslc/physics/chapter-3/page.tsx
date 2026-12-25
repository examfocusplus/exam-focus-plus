import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Physics Chapter 3 The World of Colours and Vision Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Physics Chapter 3 The World of Colours and Vision. Get important questions and answers, dispersion, rainbow, electromagnetic spectrum, scattering, Tyndall effect, eye defects and revision notes for Kerala Syllabus Class 10.",
  keywords: [
    "SSLC Physics Chapter 3",
    "The World of Colours and Vision",
    "SSLC Physics Chapter 3 Questions and Answers",
    "Kerala Syllabus Class 10 Physics",
    "Dispersion of Light",
    "Electromagnetic Spectrum",
    "Scattering of Light",
    "Tyndall Effect",
    "Myopia and Hypermetropia",
    "SSLC Physics Notes",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/physics/chapter-3",
  },
  openGraph: {
    title:
      "SSLC Physics Chapter 3 The World of Colours and Vision Notes & Questions Answers",
    description:
      "Study Chapter 3 – The World of Colours and Vision with important questions, answers and revision materials for Kerala SSLC Physics.",
    url: "https://examfocusplus.in/sslc/physics/chapter-3",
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
    q: "What is the orderly arrangement of component colours in white light called?",
    a: "It is called the spectrum.",
  },
  {
    q: "Name the seven colours in the spectrum of sunlight.",
    a: "Violet, Indigo, Blue, Green, Yellow, Orange and Red (VIBGYOR).",
  },
  {
    q: "Which colour undergoes the maximum deviation through a glass prism?",
    a: "Violet.",
  },
  {
    q: "Which colour undergoes the minimum deviation through a glass prism?",
    a: "Red.",
  },
  {
    q: "Which colour has the shortest wavelength in visible light?",
    a: "Violet.",
  },
  {
    q: "Which colour has the longest wavelength in visible light?",
    a: "Red.",
  },
  {
    q: "What is dispersion of light?",
    a: "Dispersion is the phenomenon of splitting up of composite light into its component colours.",
  },
  {
    q: "What are the primary colours of light?",
    a: "Red, Green and Blue (RGB).",
  },
  {
    q: "What is the secondary colour formed by mixing red and green light?",
    a: "Yellow.",
  },
  {
    q: "What is the secondary colour formed by mixing green and blue light?",
    a: "Cyan.",
  },
  {
    q: "What is the secondary colour formed by mixing red and blue light?",
    a: "Magenta.",
  },
  {
    q: "What is persistence of vision?",
    a: "The visual experience of an object remains in the eye for about 1/16 of a second even after the object is removed from the field of vision. This is called persistence of vision.",
  },
  {
    q: "What is the normal near point of a healthy human eye?",
    a: "25 cm.",
  },
  {
    q: "Which lens is used to correct myopia?",
    a: "A concave lens of suitable power.",
  },
  {
    q: "Which lens is used to correct hypermetropia?",
    a: "A convex lens of suitable power.",
  },
];

const twoMark: QA[] = [
  {
    q: "Why does a light ray deviate towards the base of a prism?",
    a: "When a light ray enters and leaves a prism, it undergoes refraction at the two refracting faces. Due to these refractions, the ray deviates towards the base of the prism.",
  },
  {
    q: "Why does violet deviate more than red in a glass prism?",
    a: "Violet has a shorter wavelength than red. The refractive index of glass is greater for violet light, so it undergoes greater deviation than red.",
  },
  {
    q: "What is composite light? Give an example.",
    a: "Light composed of different colours is called composite light. Sunlight is an example of composite light.",
  },
  {
    q: "How is a rainbow formed?",
    a: "When sunlight enters water droplets, it undergoes refraction and dispersion. The light is internally reflected inside the droplets and refracted again while emerging. These processes together produce a rainbow.",
  },
  {
    q: "What is recombination of colours?",
    a: "The process of combining the component colours of dispersed light to produce white light is called recombination of colours.",
  },
  {
    q: "What are complementary colours? Give an example.",
    a: "A secondary colour and the primary colour absent in it are called complementary colours. Yellow and blue are an example.",
  },
  {
    q: "What is the difference between primary colours of light and primary dyes?",
    a: "The primary colours of light are red, green and blue (RGB). The primary dyes are cyan, magenta and yellow (CMY).",
  },
  {
    q: "What is the power of accommodation of the eye?",
    a: "The ability of the eye to change the curvature and focal length of its lens to form a clear image on the retina for objects at different distances is called the power of accommodation.",
  },
  {
    q: "What is myopia? How is it corrected?",
    a: "Myopia or short-sightedness is the defect in which nearby objects are seen clearly but distant objects are not. It is corrected using a concave lens of suitable power.",
  },
  {
    q: "What is hypermetropia? How is it corrected?",
    a: "Hypermetropia or long-sightedness is the defect in which distant objects are seen clearly but nearby objects are not. It is corrected using a convex lens of suitable power.",
  },
  {
    q: "What is presbyopia?",
    a: "Presbyopia is an age-related defect of vision caused by the reduced efficiency of ciliary muscles and the resulting decrease in the power of accommodation.",
  },
  {
    q: "What is light pollution?",
    a: "The excessive and unwanted use of artificial light that adversely affects the natural environment is called light pollution.",
  },
];

const threeMark: QA[] = [
  {
    q: "Explain the dispersion of sunlight through a glass prism.",
    a: "When a narrow beam of sunlight passes obliquely through a glass prism, it undergoes refraction at both refracting faces. Different colours have different wavelengths and refractive indices in glass. Hence, they undergo different deviations and separate into seven colours. This phenomenon is called dispersion.",
  },
  {
    q: "Write the colours of the spectrum in the order of increasing deviation.",
    a: "Red, Orange, Yellow, Green, Blue, Indigo and Violet.",
  },
  {
    q: "Explain the formation of a rainbow.",
    a: "A rainbow is formed due to the combined effect of refraction, dispersion and internal reflection of sunlight in water droplets. Sunlight is refracted and dispersed when it enters a droplet, internally reflected inside it and refracted again while emerging. A rainbow is seen in the direction opposite to the Sun.",
  },
  {
    q: "What are the primary and secondary colours of light? Explain with examples.",
    a: "Red, green and blue are the primary colours of light. By mixing two primary colours, secondary colours are obtained. Red + Green = Yellow, Green + Blue = Cyan, and Red + Blue = Magenta. Mixing all three primary colours in equal intensity produces white light.",
  },
  {
    q: "Explain the electromagnetic spectrum.",
    a: "The orderly distribution of electromagnetic radiations according to wavelength or frequency is called the electromagnetic spectrum. It includes radio waves, microwaves, infrared radiation, visible light, ultraviolet radiation, X-rays and gamma rays.",
  },
  {
    q: "How does a Newton's colour disc appear when rotated rapidly? Why?",
    a: "When Newton's colour disc is rotated rapidly, it appears almost white. Due to persistence of vision, the visual experiences of the seven colours overlap before the image of each colour disappears from the eye.",
  },
  {
    q: "Explain the difference between myopia and hypermetropia.",
    a: "In myopia, nearby objects are seen clearly but distant objects are not. The image of a distant object is formed in front of the retina. It is corrected using a concave lens. In hypermetropia, distant objects are seen clearly but nearby objects are not. The image of a nearby object is formed behind the retina. It is corrected using a convex lens.",
  },
  {
    q: "What happens when ciliary muscles contract while viewing a nearby object?",
    a: "When ciliary muscles contract, the curvature of the eye lens increases. Its focal length decreases and its power increases. This helps to focus the image of a nearby object on the retina.",
  },
  {
    q: "Why does the sky appear blue?",
    a: "When sunlight passes through the atmosphere, it is scattered by tiny particles. Colours with shorter wavelengths, such as violet, indigo and blue, undergo more scattering. The scattered blue light reaches our eyes from different directions, making the sky appear blue.",
  },
  {
    q: "What is the Tyndall effect?",
    a: "When light passes through a colloidal liquid or suspension, its particles scatter the light and make the path of the beam visible. This phenomenon is called the Tyndall effect.",
  },
];

const longQuestions: QA[] = [
  {
    q: "Explain the formation of a spectrum when sunlight passes through a glass prism. Why do different colours undergo different deviations?",
    a: "Sunlight is composite light containing different colours. When a narrow beam of sunlight passes obliquely through a glass prism, it undergoes refraction at both refracting faces. The different colours have different wavelengths and refractive indices in glass. Therefore, they undergo different deviations and separate into a spectrum. Violet undergoes maximum deviation because of its shorter wavelength, while red undergoes minimum deviation because of its longer wavelength. The order is Violet, Indigo, Blue, Green, Yellow, Orange and Red.",
  },
  {
    q: "Explain the scattering of light and the blue colour of the sky.",
    a: "Scattering is the irregular and partial directional deviation of light when it encounters particles in a medium. Shorter wavelengths undergo greater scattering than longer wavelengths when light encounters very small particles. In the atmosphere, violet, indigo and blue light undergo greater scattering. The scattered blue light reaches our eyes from different directions, so the sky appears blue.",
  },
  {
    q: "Why does the Sun appear red, orange or yellow during sunrise and sunset?",
    a: "During sunrise and sunset, sunlight travels a longer distance through the atmosphere before reaching the Earth. Shorter wavelength colours such as blue and violet undergo greater scattering and are scattered away from the direct path. Red, orange and yellow undergo comparatively less scattering and reach our eyes more prominently. Hence, the Sun appears reddish, orange or yellow.",
  },
  {
    q: "Explain the working of the human eye and the power of accommodation.",
    a: "Light entering the eye is refracted mainly by the cornea and eye lens. The lens forms a real and inverted image on the retina. The retina contains light-sensitive cells that convert light into nerve impulses, which are carried to the brain through the optic nerve. The ciliary muscles change the curvature and focal length of the eye lens so that clear images of objects at different distances are formed on the retina. This ability is called the power of accommodation.",
  },
  {
    q: "Explain myopia, hypermetropia and presbyopia with their corrections.",
    a: "Myopia is short-sightedness. A person can see nearby objects clearly but not distant objects. The image of a distant object forms in front of the retina. It is corrected using a concave lens. Hypermetropia is long-sightedness. A person can see distant objects clearly but not nearby objects. The image of a nearby object forms behind the retina. It is corrected using a convex lens. Presbyopia is an age-related defect caused by reduced efficiency of the ciliary muscles and reduced power of accommodation. Suitable corrective lenses are used depending on the person's vision requirement.",
  },
  {
    q: "Differentiate between colours of light and colours of dyes.",
    a: "The primary colours of light are red, green and blue (RGB). Mixing these colours in suitable proportions produces other colours. Red and green produce yellow, green and blue produce cyan, and red and blue produce magenta. Combining all three in equal intensity produces white light. In the case of dyes, cyan, magenta and yellow (CMY) are the primary colours. Their combinations absorb different components of white light. Black dye is also used in printing.",
  },
  {
    q: "Explain how transparent filters transmit different colours of light.",
    a: "A transparent coloured filter transmits light of its own colour and may also transmit the component colours that form it. A red filter transmits red light and absorbs most other colours. A yellow filter transmits red and green components of white light. A magenta filter transmits red and blue components. The colours that are not transmitted are absorbed by the filter.",
  },
  {
    q: "What are the effects of light pollution? Write any four points.",
    a: "Light pollution is the excessive and unwanted use of artificial light. Its effects include: 1. It makes astronomical observations difficult by brightening the night sky. 2. It can mislead migratory birds. 3. It affects the natural activities of nocturnal animals. 4. It can adversely affect human health. 5. It can cause difficulty during night driving.",
  },
];

const applicationQuestions: QA[] = [
  {
    q: "A person can read a book clearly but cannot see the writing on a distant blackboard. Identify the defect and suggest a correction.",
    a: "The person has myopia. It can be corrected using a concave lens of suitable power.",
  },
  {
    q: "A person can see distant objects clearly but finds it difficult to read a book held close to the eyes. Identify the defect and its correction.",
    a: "The person has hypermetropia. It can be corrected using a convex lens of suitable power.",
  },
  {
    q: "A prism splits white light into seven colours. Which colour deviates most and which colour deviates least?",
    a: "Violet deviates most and red deviates least.",
  },
  {
    q: "Why is a rainbow always seen in the direction opposite to the Sun?",
    a: "The water droplets producing the rainbow must be in the part of the sky opposite to the Sun so that the refracted, dispersed and internally reflected light from the droplets reaches the observer's eyes.",
  },
  {
    q: "A red flower is viewed under green light. What colour will it appear? Why?",
    a: "It appears dark because a red flower mainly reflects red light and absorbs most other colours. Green light falling on it does not provide red light to reflect.",
  },
];

const formulas = [
  {
    name: "Speed of electromagnetic radiation in vacuum",
    formula: "3 × 10⁸ m/s",
  },
  {
    name: "Normal near point of a healthy eye",
    formula: "25 cm",
  },
  {
    name: "Persistence of vision",
    formula: "1/16 second",
  },
];

const quickFacts = [
  "A prism deviates light towards its base.",
  "Violet has the shortest wavelength and maximum deviation.",
  "Red has the longest wavelength and minimum deviation.",
  "The spectrum of sunlight contains seven visible colours.",
  "Dispersion is the splitting of composite light into component colours.",
  "A rainbow is formed by refraction, dispersion and internal reflection.",
  "Red, Green and Blue are the primary colours of light.",
  "Cyan, Magenta and Yellow are the primary dyes.",
  "The normal near point of a healthy eye is 25 cm.",
  "Myopia is corrected using a concave lens.",
  "Hypermetropia is corrected using a convex lens.",
  "The sky appears blue due to scattering of shorter wavelength light.",
];

const definitions = [
  {
    term: "Spectrum",
    desc: "The orderly arrangement of component colours in white light.",
  },
  {
    term: "Dispersion",
    desc: "The splitting up of composite light into its component colours.",
  },
  {
    term: "Recombination",
    desc: "The combination of dispersed component colours to produce white light.",
  },
  {
    term: "Electromagnetic Spectrum",
    desc: "The orderly distribution of electromagnetic radiations.",
  },
  {
    term: "Persistence of Vision",
    desc: "The visual experience of an object persists for about 1/16 of a second after it is removed from the field of vision.",
  },
  {
    term: "Scattering",
    desc: "The irregular and partial directional deviation of light when it encounters particles in a medium.",
  },
  {
    term: "Tyndall Effect",
    desc: "The scattering of light by particles in a colloidal liquid or suspension, making the path of light visible.",
  },
  {
    term: "Power of Accommodation",
    desc: "The ability of the eye to adjust the focal length of its lens to see objects at different distances clearly.",
  },
  {
    term: "Near Point",
    desc: "The nearest point at which an object can be seen clearly.",
  },
  {
    term: "Far Point",
    desc: "The farthest point at which an object can be seen clearly. For a normal eye, it is considered infinity.",
  },
];

const spectrum = [
  "Gamma rays",
  "X-rays",
  "Ultraviolet rays",
  "Visible light",
  "Infrared rays",
  "Microwaves",
  "Radio waves",
];

const colourCombinations = [
  ["Red + Green", "Yellow"],
  ["Green + Blue", "Cyan"],
  ["Red + Blue", "Magenta"],
  ["Red + Green + Blue", "White"],
];

const complementaryColours = [
  ["Yellow", "Blue"],
  ["Magenta", "Green"],
  ["Cyan", "Red"],
];

const differences = [
  ["Short-sightedness", "Long-sightedness"],
  ["Nearby objects are seen clearly", "Distant objects are seen clearly"],
  ["Distant objects are not seen clearly", "Nearby objects are not seen clearly"],
  ["Image forms in front of the retina", "Image forms behind the retina"],
  ["Corrected using a concave lens", "Corrected using a convex lens"],
];

const faqs: QA[] = [
  {
    q: "What is the title of SSLC Physics Chapter 3?",
    a: "The World of Colours and Vision.",
  },
  {
    q: "Which colour has the maximum wavelength?",
    a: "Red.",
  },
  {
    q: "Which type of lens is used to correct short-sightedness?",
    a: "Concave lens.",
  },
  {
    q: "What causes the blue colour of the sky?",
    a: "Scattering of shorter wavelength components of sunlight by particles in the atmosphere.",
  },
  {
    q: "What is the normal far point of a healthy eye?",
    a: "Infinity.",
  },
];

const studyTips = [
  "Learn the order of colours in the spectrum and their deviations.",
  "Practise the formation of a rainbow and the path of light through a prism.",
  "Memorise the primary colours, secondary colours and complementary colours.",
  "Understand scattering, the Tyndall effect and the reasons for the colours of the sky and Sun.",
  "Practise ray diagrams related to myopia and hypermetropia.",
];

const topics = [
  "Dispersion and spectrum",
  "Rainbow and recombination",
  "Primary and secondary colours",
  "Scattering and Tyndall effect",
  "Eye and power of accommodation",
  "Myopia, hypermetropia and presbyopia",
];

const keyTopics = [
  "Refraction through a prism",
  "Dispersion of light",
  "Rainbow",
  "Recombination of colours",
  "Electromagnetic spectrum",
  "Primary and secondary colours",
  "Persistence of vision",
  "Scattering and Tyndall effect",
  "Eye defects and correction",
];

const chapters = [
  { title: "Chapter 1 – Sound Waves", href: "/sslc/physics/chapter-1" },
  { title: "Chapter 2 – Lenses", href: "/sslc/physics/chapter-2" },
  {
    title: "Chapter 3 – The World of Colours and Vision",
    href: "/sslc/physics/chapter-3",
  },
  { title: "Chapter 4 – Coming Soon", href: "/sslc/physics" },
  { title: "Chapter 5 – Coming Soon", href: "/sslc/physics" },
];

const subjects = [
  { title: "Physics", href: "/sslc/physics" },
  { title: "Chemistry", href: "/sslc/chemistry" },
  { title: "Biology", href: "/sslc/biology" },
  { title: "Mathematics", href: "/sslc/maths" },
  { title: "Social Science", href: "/sslc/social-science" },
  { title: "English", href: "/sslc/english" },
  { title: "Malayalam 1", href: "/sslc/malayalam-1" },
  { title: "Malayalam 2", href: "/sslc/malayalam-2" },
  { title: "Hindi", href: "/sslc/hindi" },
];

function QuestionSection({
  title,
  questions,
}: {
  title: string;
  questions: QA[];
}) {
  return (
    <section className="space-y-2">
      <h3 className="mb-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-extrabold text-slate-800 dark:bg-gray-800 dark:text-gray-100">
        {title}
      </h3>

      {questions.map((item, index) => (
        <details
          key={index}
          className="group rounded-xl border border-slate-200 bg-white dark:border-gray-700 dark:bg-gray-900"
        >
          <summary className="flex cursor-pointer list-none items-start gap-3 p-3.5 text-sm font-semibold text-slate-800 marker:hidden dark:text-gray-100">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
              {index + 1}
            </span>

            <span className="flex-1 leading-6">{item.q}</span>

            <span className="mt-1 shrink-0 text-xs text-blue-600 transition-transform group-open:rotate-180 dark:text-blue-400">
              ▼
            </span>
          </summary>

          <div className="border-t border-slate-100 px-4 py-3 text-sm leading-7 text-slate-600 dark:border-gray-800 dark:text-gray-300">
            <span className="font-bold text-blue-700 dark:text-blue-400">
              Answer:{" "}
            </span>
            {item.a}
          </div>
        </details>
      ))}
    </section>
  );
}

export default function PhysicsChapter3Page() {
  return (
    <main className="min-h-screen bg-slate-50 px-3 py-5 text-slate-800 dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-7">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-xs text-slate-500 dark:text-gray-400 sm:text-sm">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/sslc" className="hover:text-blue-700">
            SSLC
          </Link>
          <span className="mx-2">/</span>
          <Link href="/sslc/physics" className="hover:text-blue-700">
            Physics
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-blue-700 dark:text-blue-400">
            Chapter 3
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Chapter Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-800 to-indigo-700 px-5 py-8 text-white shadow-lg sm:px-9 sm:py-10">
              <div className="absolute -right-3 -top-5 text-8xl opacity-10 sm:text-9xl">
                🔊
              </div>

              <div className="relative">
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100">
                  SSLC PHYSICS · CLASS 10
                </span>

                <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
                  Chapter 3 – The World of Colours and Vision
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                  Study dispersion, spectrum, rainbow, electromagnetic
                  radiation, scattering and human vision with important
                  questions and answers for Kerala SSLC Physics.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                    50 Important Questions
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
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                SCERT Class 10 Textbook
              </span>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                The World of Colours and Vision – Physics Textbook PDF
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-gray-400">
                Select your medium to view or download the Kerala State
                Syllabus SSLC Physics textbook.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
                    📘
                  </div>

                  <h3 className="mt-3 font-extrabold text-slate-900 dark:text-white">
                    English Medium
                  </h3>

                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                    Physics textbook – English
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-ENG.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:border-gray-600 dark:bg-gray-900 dark:text-blue-300"
                    >
                      View PDF
                    </a>

                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-ENG.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                      Download
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
                    📗
                  </div>

                  <h3 className="mt-3 font-extrabold text-slate-900 dark:text-white">
                    Malayalam Medium
                  </h3>

                  <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                    Physics textbook – Malayalam
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-MAL.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-sm font-bold text-blue-800 transition hover:bg-blue-100 dark:border-gray-600 dark:bg-gray-900 dark:text-blue-300"
                    >
                      View PDF
                    </a>

                    <a
                      href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-MAL.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="rounded-lg bg-blue-700 px-3 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-400">
                Textbook links are provided for study reference. If a PDF link
                does not open, check the textbook source for the latest file.
              </p>
            </section>

            {/* Important Questions */}
            <section
              id="important-questions"
              className="scroll-mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                Chapter-wise Study Material
              </span>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                The World of Colours and Vision – Important Questions and
                Answers
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-gray-400">
                Practise these chapter-based questions and answers to revise
                important concepts for the SSLC Physics examination.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  { number: "15", label: "1 Mark" },
                  { number: "12", label: "2 Marks" },
                  { number: "10", label: "3 Marks" },
                  { number: "8", label: "4 / 5 Marks" },
                  { number: "5", label: "Application" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-blue-50 p-3 text-center dark:bg-gray-800"
                  >
                    <div className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">
                      {item.number}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600 dark:text-gray-400">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-5">
                <QuestionSection
                  title="1 Mark Questions and Answers"
                  questions={oneMark}
                />

                <QuestionSection
                  title="2 Mark Questions and Answers"
                  questions={twoMark}
                />

                <QuestionSection
                  title="3 Mark Questions and Answers"
                  questions={threeMark}
                />

                <QuestionSection
                  title="4 & 5 Mark Questions and Answers"
                  questions={longQuestions}
                />

                <QuestionSection
                  title="Application-Based Questions"
                  questions={applicationQuestions}
                />
              </div>
            </section>

            {/* Chapter Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                Chapter Overview
              </span>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                About SSLC Physics Chapter 3 – The World of Colours and Vision
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                In this chapter, we explore the nature of colours, dispersion
                of sunlight, formation of rainbows, electromagnetic radiation,
                scattering of light and the science of human vision. You will
                also learn about the structure and function of the eye, defects
                of vision and their corrections.
              </p>

              <h3 className="mt-5 text-sm font-extrabold text-slate-900 dark:text-white">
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

            {/* Important Definitions */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                Important Concepts
              </span>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                Important Definitions
              </h2>

              <div className="mt-4 space-y-3">
                {definitions.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-gray-700 dark:bg-gray-800"
                  >
                    <h3 className="font-bold text-blue-800 dark:text-blue-300">
                      {item.term}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-gray-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Electromagnetic Spectrum */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Electromagnetic Spectrum
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-300">
                The electromagnetic spectrum includes different types of
                electromagnetic radiations arranged according to wavelength.
                The order of increasing wavelength is:
              </p>

              <div className="mt-4 overflow-x-auto rounded-xl border border-blue-100 dark:border-gray-700">
                <div className="min-w-[520px]">
                  {spectrum.map((radiation, index) => (
                    <div
                      key={radiation}
                      className={
                        "flex items-center justify-between border-b border-blue-100 px-4 py-3 last:border-0 dark:border-gray-700 " +
                        (index % 2 === 0
                          ? "bg-blue-50/70 dark:bg-gray-800"
                          : "bg-white dark:bg-gray-900")
                      }
                    >
                      <span className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                        {index + 1}. {radiation}
                      </span>

                      <span className="text-xs font-medium text-slate-500 dark:text-gray-400">
                        {index === 0
                          ? "Shortest wavelength"
                          : index === 6
                            ? "Longest wavelength"
                            : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-gray-400">
                This list is arranged in increasing order of wavelength.
              </p>
            </section>

            {/* Primary and Secondary Colours */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Primary and Secondary Colours
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-gray-300">
                Red, green and blue are the primary colours of light. Combining
                two primary colours produces a secondary colour.
              </p>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[400px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="p-3">Combination</th>
                      <th className="p-3">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {colourCombinations.map((item, index) => (
                      <tr
                        key={item[0]}
                        className={
                          index % 2 === 0
                            ? "bg-blue-50 dark:bg-gray-800"
                            : "bg-white dark:bg-gray-900"
                        }
                      >
                        <td className="border-b border-slate-200 p-3 font-semibold dark:border-gray-700">
                          {item[0]}
                        </td>
                        <td className="border-b border-slate-200 p-3 text-slate-700 dark:border-gray-700 dark:text-gray-300">
                          {item[1]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-6 font-bold text-slate-900 dark:text-white">
                Complementary Colours
              </h3>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[400px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="p-3">Secondary Colour</th>
                      <th className="p-3">Complementary Colour</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complementaryColours.map((item, index) => (
                      <tr
                        key={item[0]}
                        className={
                          index % 2 === 0
                            ? "bg-blue-50 dark:bg-gray-800"
                            : "bg-white dark:bg-gray-900"
                        }
                      >
                        <td className="border-b border-slate-200 p-3 font-semibold dark:border-gray-700">
                          {item[0]}
                        </td>
                        <td className="border-b border-slate-200 p-3 dark:border-gray-700">
                          {item[1]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Quick Revision */}
            <section
              id="quick-revision"
              className="scroll-mt-5 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                Last Minute Preparation
              </span>

              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                Quick Revision – Chapter 3
              </h2>

              <div className="mt-4 space-y-2">
                {quickFacts.map((fact, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 dark:bg-gray-800"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                      {index + 1}
                    </span>

                    <p className="text-sm leading-6 text-slate-700 dark:text-gray-300">
                      {fact}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Important Values */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Important Values to Remember
              </h2>

              <div className="mt-4 space-y-3">
                {formulas.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between gap-2 rounded-xl bg-slate-50 p-4 dark:bg-gray-800 sm:flex-row sm:items-center"
                  >
                    <span className="text-sm font-medium text-slate-700 dark:text-gray-300">
                      {item.name}
                    </span>

                    <span className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-extrabold text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                      {item.formula}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Important Differences */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Important Differences
              </h2>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-blue-700 text-white">
                      <th className="p-3">Myopia</th>
                      <th className="p-3">Hypermetropia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {differences.map((item, index) => (
                      <tr
                        key={index}
                        className={
                          index % 2 === 0
                            ? "bg-blue-50 dark:bg-gray-800"
                            : "bg-white dark:bg-gray-900"
                        }
                      >
                        <td className="border-b border-slate-200 p-3 dark:border-gray-700">
                          {item[0]}
                        </td>
                        <td className="border-b border-slate-200 p-3 dark:border-gray-700">
                          {item[1]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>

              <div className="mt-4 space-y-2">
                {faqs.map((item, index) => (
                  <details
                    key={index}
                    className="group rounded-xl border border-slate-200 bg-white dark:border-gray-700 dark:bg-gray-900"
                  >
                    <summary className="flex cursor-pointer list-none items-start gap-3 p-3.5 text-sm font-semibold text-slate-800 dark:text-gray-100">
                      <span className="flex-1 leading-6">{item.q}</span>
                      <span className="mt-1 text-xs text-blue-600 transition-transform group-open:rotate-180 dark:text-blue-400">
                        ▼
                      </span>
                    </summary>

                    <div className="border-t border-slate-100 px-4 py-3 text-sm leading-7 text-slate-600 dark:border-gray-800 dark:text-gray-300">
                      <span className="font-bold text-blue-700 dark:text-blue-400">
                        Answer:{" "}
                      </span>
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Study Tips */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Study Tips for This Chapter
              </h2>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-gray-300">
                {studyTips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      ✓
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>

            {/* YouTube */}
            <section className="rounded-2xl border border-red-200 bg-white p-5 text-center shadow-sm dark:border-red-900 dark:bg-gray-900 sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl text-red-600 dark:bg-red-950">
                ▶
              </div>

              <h2 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
                Learn with Exam Focus Plus
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-gray-300">
                Watch SSLC study videos, chapter explanations and exam
                preparation resources on our YouTube channel.
              </p>

              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-xl border-2 border-red-500 px-6 py-3 text-sm font-extrabold text-red-600 transition hover:bg-red-600 hover:text-white"
              >
                Visit YouTube Channel
              </a>
            </section>

            {/* Chapter Navigation */}
            <nav className="flex flex-wrap gap-3">
              <Link
                href="/sslc/physics/chapter-2"
                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-blue-800 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300"
              >
                ← Chapter 2 – Lenses
              </Link>

              <Link
                href="/sslc/physics"
                className="flex-1 rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
              >
                All Physics Chapters →
              </Link>
            </nav>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Chapter Resources */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900 dark:border-gray-800 dark:text-white">
                Chapter Resources
              </h2>

              <div className="mt-3 space-y-2">
                <a
                  href="#important-questions"
                  className="block rounded-lg bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-100 dark:bg-gray-800 dark:text-blue-300"
                >
                  Important Questions and Answers
                </a>

                <a
                  href="#quick-revision"
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Quick Revision Notes
                </a>

                <a
                  href="#important-questions"
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Chapter-wise Questions
                </a>
              </div>
            </section>

            {/* Physics Chapters */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900 dark:border-gray-800 dark:text-white">
                SSLC Physics Chapters
              </h2>

              <div className="mt-3 space-y-2">
                {chapters.map((chapter, index) => (
                  <Link
                    key={chapter.title}
                    href={chapter.href}
                    className={
                      "block rounded-lg px-3 py-2.5 text-sm font-semibold transition " +
                      (index === 2
                        ? "bg-blue-700 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700")
                    }
                  >
                    {chapter.title}
                  </Link>
                ))}
              </div>
            </section>

            {/* Other Subjects */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900 dark:border-gray-800 dark:text-white">
                Other SSLC Subjects
              </h2>

              <div className="mt-3 space-y-2">
                {subjects.map((subject) => (
                  <Link
                    key={subject.title}
                    href={subject.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    {subject.title}
                    <span className="text-blue-600 dark:text-blue-400">→</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Key Topics */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Chapter 3 – Key Topics
              </h2>

              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-gray-300">
                {keyTopics.map((topic) => (
                  <li key={topic} className="flex gap-2">
                    <span className="text-blue-600 dark:text-blue-400">•</span>
                    {topic}
                  </li>
                ))}
              </ul>
            </section>

            {/* Exam Focus Plus Promo */}
            <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700 p-5 text-white shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                Exam Focus Plus
              </span>

              <h2 className="mt-3 text-xl font-extrabold">
                Prepare Better. Score Higher.
              </h2>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Find study materials, question papers, answer keys and exam
                updates for Kerala students.
              </p>

              <Link
                href="/"
                className="mt-5 inline-flex rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
              >
                Explore Website →
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}