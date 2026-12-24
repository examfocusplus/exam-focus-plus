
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
};

const oneMark = [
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

const twoMark = [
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

const threeMark = [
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

const longQuestions = [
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

const applicationQuestions = [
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

const chapters = [
  { title: "Chapter 1 – Sound Waves", href: "/sslc/physics/chapter-1" },
  { title: "Chapter 2 – Lenses", href: "/sslc/physics/chapter-2" },
  { title: "Chapter 3 – The World of Colours and Vision", href: "/sslc/physics/chapter-3" },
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
  subtitle,
  questions,
}: {
  title: string;
  subtitle: string;
  questions: { q: string; a: string }[];
}) {
  return (
    <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-blue-50 px-5 py-4">
        <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      <div className="divide-y divide-slate-100">
        {questions.map((item, index) => (
          <details key={index} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-start gap-3 font-semibold text-slate-800 marker:hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                {index + 1}
              </span>
              <span className="flex-1 pt-1 text-sm leading-6">{item.q}</span>
              <span className="mt-1 text-indigo-600 transition-transform group-open:rotate-180">
                ▼
              </span>
            </summary>
            <div className="ml-10 mt-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm leading-7 text-slate-700">
              <span className="mb-1 block font-bold text-indigo-700">
                Answer
              </span>
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function PhysicsChapter3Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-slate-500">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/sslc" className="hover:text-indigo-600">
            SSLC
          </Link>
          <span className="mx-2">/</span>
          <Link href="/sslc/physics" className="hover:text-indigo-600">
            Physics
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-indigo-700">Chapter 3</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 text-white">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
              Kerala SSLC Physics · Class 10
            </span>
            <h1 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              The World of Colours and Vision
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100 md:text-lg">
              Chapter 3 Notes, Important Questions and Answers, Textbook
              Resources and Quick Revision for Kerala State Syllabus SSLC
              Physics.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#important-questions"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Study Questions
              </a>
              <a
                href="#quick-revision"
                className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Quick Revision
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 lg:grid-cols-[minmax(0,1fr)_310px]">
        <article className="min-w-0">
          <section className="mb-8 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-7 w-1.5 rounded-full bg-indigo-600" />
              <h2 className="text-xl font-extrabold text-slate-900">
                About This Chapter
              </h2>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              In this chapter, we explore the nature of colours, dispersion of
              sunlight, formation of rainbows, electromagnetic radiation,
              scattering of light and the science of human vision. You will
              also learn about the structure and function of the eye, defects
              of vision and their corrections.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Dispersion and spectrum",
                "Rainbow and recombination",
                "Primary and secondary colours",
                "Scattering and Tyndall effect",
                "Eye and power of accommodation",
                "Myopia, hypermetropia and presbyopia",
              ].map((topic) => (
                <div
                  key={topic}
                  className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-800"
                >
                  <span className="text-indigo-500">✓</span>
                  {topic}
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                SSLC Physics Chapter 3 Textbook PDF
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Select your medium to access the Kerala State Syllabus Physics
                textbook.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white">
                  📘
                </div>
                <h3 className="font-extrabold text-slate-900">
                  English Medium
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Physics textbook – English
                </p>
                <a
                  href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-ENG.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                >
                  View / Download PDF
                </a>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
                  📗
                </div>
                <h3 className="font-extrabold text-slate-900">
                  Malayalam Medium
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Physics textbook – Malayalam
                </p>
                <a
                  href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-2-MAL.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  View / Download PDF
                </a>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Textbook links are provided for study reference. If a PDF link
              does not open, check the textbook source for the latest file.
            </p>
          </section>

          <section id="important-questions" className="scroll-mt-5">
            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Exam Preparation
              </span>
              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Important Questions and Answers
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Practise these chapter-based questions to revise important
                concepts for the SSLC Physics examination.
              </p>
            </div>

            <QuestionSection
              title="1 Mark Questions and Answers"
              subtitle="Definitions, basic concepts and direct questions"
              questions={oneMark}
            />

            <QuestionSection
              title="2 Mark Questions and Answers"
              subtitle="Short explanations and concept-based questions"
              questions={twoMark}
            />

            <QuestionSection
              title="3 Mark Questions and Answers"
              subtitle="Important explanations and application of concepts"
              questions={threeMark}
            />

            <QuestionSection
              title="4 & 5 Mark Questions and Answers"
              subtitle="Detailed answers for descriptive questions"
              questions={longQuestions}
            />

            <QuestionSection
              title="Application-Based Questions"
              subtitle="Apply the concepts in real-life situations"
              questions={applicationQuestions}
            />
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Important Concepts
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                Important Definitions
              </h2>
            </div>
            <div className="space-y-3">
              {[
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
              ].map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <h3 className="font-bold text-indigo-800">{item.term}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Electromagnetic Spectrum
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              The electromagnetic spectrum includes different types of
              electromagnetic radiations arranged according to wavelength.
              The order of increasing wavelength is:
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-100">
              <div className="min-w-[520px]">
                {[
                  "Gamma rays",
                  "X-rays",
                  "Ultraviolet rays",
                  "Visible light",
                  "Infrared rays",
                  "Microwaves",
                  "Radio waves",
                ].map((radiation, index) => (
                  <div
                    key={radiation}
                    className={
                      "flex items-center justify-between border-b border-indigo-100 px-4 py-3 last:border-0 " +
                      (index % 2 === 0 ? "bg-indigo-50/70" : "bg-white")
                    }
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      {index + 1}. {radiation}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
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
            <p className="mt-3 text-xs leading-5 text-slate-500">
              This list is arranged in increasing order of wavelength.
            </p>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Primary and Secondary Colours
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Red, green and blue are the primary colours of light. Combining
              two primary colours produces a secondary colour.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-indigo-700 text-white">
                    <th className="p-3">Combination</th>
                    <th className="p-3">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Red + Green", "Yellow"],
                    ["Green + Blue", "Cyan"],
                    ["Red + Blue", "Magenta"],
                    ["Red + Green + Blue", "White"],
                  ].map((item, index) => (
                    <tr
                      key={item[0]}
                      className={index % 2 === 0 ? "bg-indigo-50" : "bg-white"}
                    >
                      <td className="border-b border-slate-200 p-3 font-semibold">
                        {item[0]}
                      </td>
                      <td className="border-b border-slate-200 p-3 text-slate-700">
                        {item[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-6 font-bold text-slate-900">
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
                  {[
                    ["Yellow", "Blue"],
                    ["Magenta", "Green"],
                    ["Cyan", "Red"],
                  ].map((item, index) => (
                    <tr
                      key={item[0]}
                      className={index % 2 === 0 ? "bg-blue-50" : "bg-white"}
                    >
                      <td className="border-b border-slate-200 p-3 font-semibold">
                        {item[0]}
                      </td>
                      <td className="border-b border-slate-200 p-3">
                        {item[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="quick-revision"
            className="mb-8 scroll-mt-5 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-5 shadow-sm md:p-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Last Minute Preparation
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              Quick Revision – Chapter 3
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {quickFacts.map((fact, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-white bg-white/80 p-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-700">{fact}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Important Values to Remember
            </h2>
            <div className="mt-4 space-y-3">
              {formulas.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-2 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium text-slate-700">
                    {item.name}
                  </span>
                  <span className="rounded-lg bg-indigo-100 px-3 py-2 text-sm font-extrabold text-indigo-800">
                    {item.formula}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Important Differences
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-indigo-700 text-white">
                    <th className="p-3">Myopia</th>
                    <th className="p-3">Hypermetropia</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Short-sightedness",
                      "Long-sightedness",
                    ],
                    [
                      "Nearby objects are seen clearly",
                      "Distant objects are seen clearly",
                    ],
                    [
                      "Distant objects are not seen clearly",
                      "Nearby objects are not seen clearly",
                    ],
                    [
                      "Image forms in front of the retina",
                      "Image forms behind the retina",
                    ],
                    [
                      "Corrected using a concave lens",
                      "Corrected using a convex lens",
                    ],
                  ].map((item, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-indigo-50" : "bg-white"}
                    >
                      <td className="border-b border-slate-200 p-3">
                        {item[0]}
                      </td>
                      <td className="border-b border-slate-200 p-3">
                        {item[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-slate-100">
              {[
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
              ].map((item, index) => (
                <details key={index} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-800">
                    {item.q}
                    <span className="text-indigo-600 group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="mb-8 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Study Tips for This Chapter
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-2">
                <span className="font-bold text-indigo-600">✓</span>
                Learn the order of colours in the spectrum and their deviations.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-indigo-600">✓</span>
                Practise the formation of a rainbow and the path of light through a prism.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-indigo-600">✓</span>
                Memorise the primary colours, secondary colours and complementary colours.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-indigo-600">✓</span>
                Understand scattering, the Tyndall effect and the reasons for the colours of the sky and Sun.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-indigo-600">✓</span>
                Practise ray diagrams related to myopia and hypermetropia.
              </li>
            </ul>
          </section>

          <section className="mb-8 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl">
              ▶
            </div>
            <h2 className="mt-3 text-xl font-extrabold text-slate-900">
              Learn with Exam Focus Plus
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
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

          <nav className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/sslc/physics/chapter-2"
              className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="block text-xs font-semibold text-slate-400">
                Previous Chapter
              </span>
              <span className="mt-1 block font-bold text-indigo-800">
                ← Chapter 2 – Lenses
              </span>
            </Link>
            <Link
              href="/sslc/physics"
              className="rounded-xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="block text-xs font-semibold text-slate-400">
                Physics Resources
              </span>
              <span className="mt-1 block font-bold text-indigo-800">
                All Physics Chapters →
              </span>
            </Link>
          </nav>
        </article>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900">
              SSLC Physics Chapters
            </h2>
            <div className="mt-3 space-y-2">
              {chapters.map((chapter, index) => (
                <Link
                  key={chapter.title}
                  href={chapter.href}
                  className={
                    "block rounded-xl px-3 py-3 text-sm font-semibold transition " +
                    (index === 2
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700")
                  }
                >
                  {chapter.title}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900">
              SSLC Subject Resources
            </h2>
            <div className="mt-3 space-y-2">
              {subjects.map((subject) => (
                <Link
                  key={subject.title}
                  href={subject.href}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {subject.title}
                  <span className="text-indigo-500">→</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 p-5 text-white shadow-lg">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
              Exam Focus Plus
            </span>
            <h2 className="mt-3 text-xl font-extrabold">
              Prepare Better. Score Better.
            </h2>
            <p className="mt-2 text-sm leading-6 text-indigo-100">
              Find study materials, question papers, answer keys and exam
              updates for Kerala students.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-800 transition hover:bg-blue-50"
            >
              Explore Website →
            </Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              Chapter 3 – Key Topics
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
              {[
                "Refraction through a prism",
                "Dispersion of light",
                "Rainbow",
                "Recombination of colours",
                "Electromagnetic spectrum",
                "Primary and secondary colours",
                "Persistence of vision",
                "Scattering and Tyndall effect",
                "Eye defects and correction",
              ].map((topic) => (
                <li key={topic} className="flex gap-2">
                  <span className="text-indigo-500">•</span>
                  {topic}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-7 text-center text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:text-left">
          <p>
            © {new Date().getFullYear()} Exam Focus Plus. All Rights Reserved.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/" className="hover:text-indigo-600">
              Home
            </Link>
            <Link href="/sslc" className="hover:text-indigo-600">
              SSLC
            </Link>
            <Link href="/sslc/physics" className="hover:text-indigo-600">
              Physics
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
