import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Maths Chapter 4 Mathematics of Chance Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Kerala Syllabus Mathematics Part 1 Chapter 4 Mathematics of Chance. Learn probability, chance, geometrical probability, frequency, pairs and important questions with answers.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-4",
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
      q: "What is meant by chance?",
      a: "Chance describes the possibility of an event happening. It expresses how likely or unlikely an event is.",
    },
    {
      q: "What is probability?",
      a: "Probability is a numerical measure of the chance of an event occurring.",
    },
    {
      q: "What is the probability of an impossible event?",
      a: "The probability of an impossible event is 0.",
    },
    {
      q: "What is the probability of a certain event?",
      a: "The probability of a certain event is 1.",
    },
    {
      q: "Between which numbers does the probability of an event lie?",
      a: "The probability of an event lies between 0 and 1, including 0 and 1.",
    },
    {
      q: "How can probability be expressed as a percentage?",
      a: "Multiply the probability by 100 to express it as a percentage.",
    },
    {
      q: "What is geometrical probability?",
      a: "Probability calculated using geometrical measurements such as lengths, areas or volumes is called geometrical probability.",
    },
    {
      q: "What is meant by frequency?",
      a: "The number of times an event occurs in repeated trials is called its frequency.",
    },
    {
      q: "What is an experiment in probability?",
      a: "An activity performed to observe the occurrence of an uncertain event is called an experiment.",
    },
    {
      q: "What is the probability of getting an even number when a fair die is rolled?",
      a: "The even numbers are 2, 4 and 6. Probability = 3/6 = 1/2.",
    },
    {
      q: "What is the probability of getting a number greater than 4 when a fair die is rolled?",
      a: "The favourable numbers are 5 and 6. Probability = 2/6 = 1/3.",
    },
    {
      q: "What is the probability of getting a number less than 7 when a fair die is rolled?",
      a: "All six outcomes are favourable. Probability = 6/6 = 1.",
    },
  ],

  two: [
    {
      q: "A box contains 3 black beads and 2 white beads. What is the probability of selecting a black bead?",
      a: "Total beads = 3 + 2 = 5.\nNumber of black beads = 3.\nProbability of selecting a black bead = 3/5.",
    },
    {
      q: "A box contains 4 white beads and 6 black beads. Find the probability of selecting a white bead.",
      a: "Total beads = 4 + 6 = 10.\nNumber of white beads = 4.\nProbability = 4/10 = 2/5.",
    },
    {
      q: "Write the probability of an event that is equally likely to happen and not to happen.",
      a: "Probability = 1/2.",
    },
    {
      q: "Express 3/5 as a percentage.",
      a: "Percentage = (3/5) × 100 = 60%.",
    },
    {
      q: "Express 0.35 as a percentage.",
      a: "0.35 × 100 = 35%.",
    },
    {
      q: "Express 72% as a probability.",
      a: "72% = 72/100 = 0.72.",
    },
    {
      q: "Find the probability of selecting a factor of 1000 from the numbers 1 to 10, when each number is equally likely.",
      a: "The factors among the numbers 1 to 10 are 1, 2, 4, 5, 8 and 10.\nFavourable outcomes = 6.\nTotal outcomes = 10.\nProbability = 6/10 = 3/5.",
    },
    {
      q: "A fair die is rolled. Find the probability of getting a prime number.",
      a: "Prime numbers on a die are 2, 3 and 5.\nProbability = 3/6 = 1/2.",
    },
    {
      q: "A fair die is rolled. Find the probability of getting a number less than 3.",
      a: "Favourable outcomes are 1 and 2.\nProbability = 2/6 = 1/3.",
    },
    {
      q: "What is the relationship between the probability of an event and the probability of its opposite event?",
      a: "The sum of the probabilities of an event and its opposite event is 1.",
    },
  ],

  three: [
    {
      q: "A box contains 5 black beads and 3 white beads. One bead is selected at random. Find the probability of selecting each colour.",
      a: "Total beads = 5 + 3 = 8.\nProbability of selecting a black bead = 5/8.\nProbability of selecting a white bead = 3/8.\nTheir sum = 5/8 + 3/8 = 1.",
    },
    {
      q: "A fair die is rolled. Find the probability of getting (i) an odd number, (ii) a number greater than 3 and (iii) a number divisible by 3.",
      a: "Total outcomes = 6.\n(i) Odd numbers: 1, 3, 5.\nProbability = 3/6 = 1/2.\n(ii) Numbers greater than 3: 4, 5, 6.\nProbability = 3/6 = 1/2.\n(iii) Numbers divisible by 3: 3, 6.\nProbability = 2/6 = 1/3.",
    },
    {
      q: "The probability of an event is 0.4. Express it as a percentage and find the probability of its opposite event.",
      a: "Percentage = 0.4 × 100 = 40%.\nProbability of the opposite event = 1 − 0.4 = 0.6.",
    },
    {
      q: "A circular region is divided into two parts. Explain how the probability of choosing a point in one part can be calculated.",
      a: "When a point is chosen uniformly at random from the whole circular region, the probability of it lying in a particular part is:\nArea of the required part ÷ Total area of the circular region.",
    },
    {
      q: "A rectangular board is divided into two regions of areas 20 cm² and 30 cm². Find the probability of a randomly chosen point lying in the first region.",
      a: "Total area = 20 + 30 = 50 cm².\nRequired probability = 20/50 = 2/5.",
    },
    {
      q: "What is the Monte Carlo method?",
      a: "The Monte Carlo method is a method of estimating a quantity or probability by performing many random trials and using the observed frequency or proportion.",
    },
    {
      q: "Explain the relationship between probability and frequency.",
      a: "When an experiment is repeated many times under the same conditions, the relative frequency of an event generally approaches its probability.",
    },
    {
      q: "Two fair dice are rolled. List the possible sums when they are rolled together.",
      a: "The possible sums are 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 and 12.",
    },
  ],

  four: [
    {
      q: "Two fair dice are rolled together. Find the probability of getting a sum of 7.",
      a: "There are 36 equally likely ordered outcomes.\nThe outcomes giving a sum of 7 are:\n(1,6), (2,5), (3,4), (4,3), (5,2), (6,1).\nFavourable outcomes = 6.\nProbability = 6/36 = 1/6.",
    },
    {
      q: "Two fair dice are rolled together. Find the probability of getting a sum of 8.",
      a: "The outcomes giving a sum of 8 are:\n(2,6), (3,5), (4,4), (5,3), (6,2).\nFavourable outcomes = 5.\nTotal outcomes = 36.\nProbability = 5/36.",
    },
    {
      q: "Two fair dice are rolled together. Find the probability of getting a sum less than 5.",
      a: "The possible sums less than 5 are 2, 3 and 4.\nOutcomes:\nSum 2: (1,1)\nSum 3: (1,2), (2,1)\nSum 4: (1,3), (2,2), (3,1)\nFavourable outcomes = 6.\nProbability = 6/36 = 1/6.",
    },
    {
      q: "Two fair dice are rolled together. Find the probability of getting the same number on both dice.",
      a: "The favourable outcomes are (1,1), (2,2), (3,3), (4,4), (5,5) and (6,6).\nFavourable outcomes = 6.\nTotal outcomes = 36.\nProbability = 6/36 = 1/6.",
    },
    {
      q: "A box contains 4 red balls and 6 blue balls. One ball is transferred to another box. Explain how the probability of selecting a particular colour changes when the contents of the boxes change.",
      a: "The probability depends on the number of favourable objects and the total number of objects in the box.\nWhen an object is transferred, the number of objects of each colour and the total number in the boxes may change. The probability must therefore be recalculated using the new contents.",
    },
    {
      q: "Explain geometrical probability using area.",
      a: "Suppose a point is chosen uniformly at random from a plane region. The probability that it lies in a particular part of the region is calculated by dividing the area of that part by the total area.\nProbability = Area of favourable region ÷ Total area.",
    },
  ],

  five: [
    {
      q: "Two fair dice are rolled together. Find the number of ways to obtain each possible sum from 2 to 12.",
      a: "There are 36 equally likely ordered pairs.\n\nSum 2: (1,1) – 1 way.\nSum 3: (1,2), (2,1) – 2 ways.\nSum 4: 3 ways.\nSum 5: 4 ways.\nSum 6: 5 ways.\nSum 7: 6 ways.\nSum 8: 5 ways.\nSum 9: 4 ways.\nSum 10: 3 ways.\nSum 11: 2 ways.\nSum 12: (6,6) – 1 way.\n\nThe total number of ways is 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36.",
    },
    {
      q: "A basket contains 8 ripe mangoes and 12 unripe mangoes. One mango is selected at random. Find the probability of selecting a ripe mango and an unripe mango. Verify that their probabilities add up to 1.",
      a: "Total mangoes = 8 + 12 = 20.\n\nProbability of selecting a ripe mango = 8/20 = 2/5.\n\nProbability of selecting an unripe mango = 12/20 = 3/5.\n\nSum = 2/5 + 3/5 = 1.",
    },
    {
      q: "Explain how repeated random trials can be used to estimate probability using the Monte Carlo method.",
      a: "Perform the same random experiment a large number of times under identical conditions.\nCount the number of times the required event occurs.\nDivide the frequency of the event by the total number of trials.\nThe resulting relative frequency gives an estimate of the probability.\nAs the number of trials increases, the estimate generally becomes more reliable.",
    },
    {
      q: "Explain how probability can be used to measure uncertainty.",
      a: "Probability gives a numerical measure of the likelihood of an uncertain event.\nAn event with probability 0 is impossible, while an event with probability 1 is certain.\nValues closer to 1 indicate events that are more likely to occur, while values closer to 0 indicate events that are less likely to occur.\nThus, probability helps compare and measure uncertainty.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "Probability Basics",
    items: [
      "0 ≤ P(E) ≤ 1",
      "P(Impossible event) = 0",
      "P(Certain event) = 1",
      "P(E) = Favourable outcomes ÷ Total equally likely outcomes",
      "P(Not E) = 1 − P(E)",
      "P(E) + P(Not E) = 1",
    ],
  },
  {
    title: "Percentage and Decimal",
    items: [
      "Percentage = Probability × 100",
      "Probability = Percentage ÷ 100",
      "Decimal probability = Percentage ÷ 100",
      "50% = 0.5 = 1/2",
      "25% = 0.25 = 1/4",
      "75% = 0.75 = 3/4",
    ],
  },
  {
    title: "Geometrical Probability",
    items: [
      "Probability = Area of favourable region ÷ Total area",
      "Probability = Length of favourable interval ÷ Total length",
      "Probability = Volume of favourable region ÷ Total volume",
    ],
  },
  {
    title: "Frequency and Monte Carlo Method",
    items: [
      "Relative frequency = Frequency of event ÷ Total number of trials",
      "Estimated probability ≈ Relative frequency",
      "Probability is estimated by repeating random trials.",
    ],
  },
  {
    title: "Pairs and Dice",
    items: [
      "Number of outcomes when two dice are rolled = 6 × 6 = 36",
      "Possible sums of two dice: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12",
      "P(Sum 7) = 6/36 = 1/6",
      "P(Sum 2) = 1/36",
      "P(Sum 12) = 1/36",
    ],
  },
  {
    title: "Probability as a Measure of Chance",
    items: [
      "Probability 0: Impossible event",
      "Probability 1: Certain event",
      "Probability 1/2: Equal chance of happening and not happening",
      "A probability closer to 1 indicates a more likely event.",
      "A probability closer to 0 indicates a less likely event.",
    ],
  },
];

const topics = [
  "Chances as Numbers",
  "Probability and Numerical Values",
  "Black and White Beads",
  "Transfer of Objects Between Boxes",
  "Factors of 1000",
  "Probability as Decimals",
  "Probability as Percentages",
  "Geometrical Probability",
  "Probability Using Area",
  "Monte Carlo Method",
  "Random Experiments",
  "Pairs and Possible Outcomes",
  "Galileo's Dice Problem",
  "Sums of Two Dice",
  "Selecting Objects from Two Boxes",
  "More About Pairs",
  "Probability and Frequency",
  "Relative Frequency",
  "Measuring Uncertainty",
  "Ripe and Unripe Mangoes",
  "Probability in Everyday Situations",
];

const concepts = [
  "Probability is a numerical measure of the chance of an event occurring.",
  "The probability of an event is always between 0 and 1.",
  "An impossible event has probability 0.",
  "A certain event has probability 1.",
  "The probabilities of an event and its opposite event add up to 1.",
  "Probability can be expressed as a fraction, decimal or percentage.",
  "Geometrical probability can be calculated using area, length or volume.",
  "The Monte Carlo method estimates probability through repeated random trials.",
  "Relative frequency is the frequency of an event divided by the total number of trials.",
  "The relative frequency of an event generally approaches its probability as the number of trials increases.",
  "When two dice are rolled, there are 36 equally likely ordered pairs.",
  "Probability helps us compare and measure uncertainty.",
];

const revision = [
  "Identify the total number of possible outcomes.",
  "Count the outcomes favourable to the required event.",
  "For equally likely outcomes, divide favourable outcomes by total outcomes.",
  "Remember that probability cannot be less than 0 or greater than 1.",
  "Convert a probability into a percentage by multiplying by 100.",
  "Use the area ratio when solving geometrical probability problems.",
  "In repeated experiments, calculate relative frequency using the number of trials.",
  "For two dice, consider ordered pairs rather than only the possible sums.",
  "The probabilities of an event and its opposite event add up to 1.",
];

const workedExamples = [
  {
    title: "Finding Probability from Objects",
    question:
      "A bag contains 6 red balls and 4 blue balls. Find the probability of selecting a red ball.",
    steps: [
      "Number of red balls = 6",
      "Total number of balls = 6 + 4 = 10",
      "Probability = Favourable outcomes ÷ Total outcomes",
      "Probability = 6/10",
    ],
    answer: "The probability of selecting a red ball is 3/5.",
  },
  {
    title: "Converting Probability into Percentage",
    question: "Express the probability 3/4 as a percentage.",
    steps: [
      "Probability = 3/4",
      "Percentage = Probability × 100",
      "Percentage = (3/4) × 100",
    ],
    answer: "The probability as a percentage is 75%.",
  },
  {
    title: "Finding Probability Using Area",
    question:
      "A region has a total area of 80 cm². A smaller part has an area of 20 cm². Find the probability of a randomly selected point lying in the smaller part.",
    steps: [
      "Area of the smaller part = 20 cm²",
      "Total area = 80 cm²",
      "Probability = Area of smaller part ÷ Total area",
      "Probability = 20/80",
    ],
    answer: "The probability is 1/4.",
  },
  {
    title: "Finding Probability with Two Dice",
    question: "Two fair dice are rolled. Find the probability of getting a sum of 7.",
    steps: [
      "Total ordered outcomes = 6 × 6 = 36",
      "Favourable pairs = (1,6), (2,5), (3,4), (4,3), (5,2), (6,1)",
      "Number of favourable outcomes = 6",
      "Probability = 6/36",
    ],
    answer: "The probability of getting a sum of 7 is 1/6.",
  },
];

const chanceExamples = [
  {
    title: "Impossible Event",
    probability: "0",
    description:
      "An event that cannot happen has probability 0.",
  },
  {
    title: "Equal Chance",
    probability: "1/2",
    description:
      "An event and its opposite have equal chances of occurring.",
  },
  {
    title: "Certain Event",
    probability: "1",
    description:
      "An event that is sure to happen has probability 1.",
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

export default function MathsChapterFourPage() {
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
            Chapter 4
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
                  Mathematics of Chance
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  Learn probability, chance, geometrical probability,
                  random experiments, pairs, frequency and the mathematical
                  methods used to measure uncertainty.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Chapter 4",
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
                title="Understanding Mathematics of Chance"
                description="Probability helps us describe and measure the likelihood of uncertain events."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Many events in everyday life are uncertain. We may not know
                  whether a particular outcome will occur, but we can study
                  how likely it is to happen.
                </p>

                <p>
                  Probability gives a numerical value to the chance of an
                  event. It helps us compare different possibilities and
                  understand uncertainty mathematically.
                </p>

                <p>
                  The chapter explores probability through objects such as
                  beads and mangoes, number selection, dice, geometrical
                  regions and repeated random experiments.
                </p>
              </div>
            </ContentCard>

            {/* Chances as Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="Chances as Numbers"
                title="Expressing Chance Numerically"
                description="The likelihood of an event can be represented using numbers between 0 and 1."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Probability is a way of expressing chance using numbers.
                  An event that cannot happen has probability 0, while an
                  event that is certain to happen has probability 1.
                </p>

                <p>
                  When an event has a probability closer to 1, it is more
                  likely to happen. When its probability is closer to 0,
                  it is less likely to happen.
                </p>

                <p>
                  A probability can be written as a fraction, decimal
                  or percentage.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {chanceExamples.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                      {item.title}
                    </p>

                    <p className="mt-2 text-2xl font-black text-indigo-950 dark:text-indigo-200">
                      {item.probability}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Probability */}
            <ContentCard>
              <SectionTitle
                eyebrow="Important Concept"
                title="Probability of an Event"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  When all possible outcomes of an experiment are equally
                  likely, the probability of an event can be found by
                  comparing the number of favourable outcomes with the
                  total number of possible outcomes.
                </p>

                <p>
                  The favourable outcomes are those that satisfy the
                  condition given in the question. The total outcomes
                  include every possible result of the experiment.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Probability Formula
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  P(E) = Favourable outcomes ÷ Total equally likely outcomes
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 1
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    A fair die is rolled. Find the probability of getting 4.
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Favourable outcomes = 1. Total outcomes = 6.
                    Probability = 1/6.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 2
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    Find the probability of getting an odd number on a fair die.
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Odd numbers = 1, 3, 5. Probability = 3/6 = 1/2.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Beads */}
            <ContentCard>
              <SectionTitle
                eyebrow="Learning Through Objects"
                title="Black and White Beads"
                description="The contents of a box can be used to understand probability."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider a box containing black and white beads. When one
                  bead is selected at random, the colour obtained is
                  uncertain.
                </p>

                <p>
                  The probability of selecting a particular colour depends
                  on the number of beads of that colour and the total number
                  of beads in the box.
                </p>

                <p>
                  If the contents of a box change because beads are
                  transferred from one box to another, the probabilities
                  must be calculated using the new numbers of beads.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Black Beads
                  </p>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Count the black beads to find the favourable outcomes
                    when selecting a black bead.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    White Beads
                  </p>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Count the white beads to find the favourable outcomes
                    when selecting a white bead.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Relation
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  P(Black) + P(White) = 1
                </p>
              </div>
            </ContentCard>

            {/* Factors of 1000 */}
            <ContentCard>
              <SectionTitle
                eyebrow="Numbers and Probability"
                title="Factors of 1000"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Probability can also be studied through number selection.
                  Suppose a number is selected from a given collection of
                  numbers. The probability of selecting a factor of 1000
                  depends on how many of the available numbers are factors
                  of 1000.
                </p>

                <p>
                  The factors of 1000 among the natural numbers from 1 to 10
                  are 1, 2, 4, 5, 8 and 10.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Example
                </p>

                <p className="mt-2 font-bold text-indigo-950 dark:text-indigo-200">
                  Probability of selecting a factor of 1000 from 1 to 10
                </p>

                <p className="mt-2 text-sm text-indigo-900 dark:text-indigo-300">
                  Favourable numbers = 6
                </p>

                <p className="mt-1 text-sm text-indigo-900 dark:text-indigo-300">
                  Total numbers = 10
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  Probability = 6/10 = 3/5
                </p>
              </div>
            </ContentCard>

            {/* Decimal and Percentage */}
            <ContentCard>
              <SectionTitle
                eyebrow="Representing Probability"
                title="Probability as Decimals and Percentages"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A probability expressed as a fraction can be converted
                  into a decimal by division. It can also be expressed
                  as a percentage by multiplying the probability by 100.
                </p>

                <p>
                  These different forms represent the same numerical
                  probability and can be used according to the situation.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  ["1/2", "0.5", "50%"],
                  ["1/4", "0.25", "25%"],
                  ["3/4", "0.75", "75%"],
                  ["1/5", "0.2", "20%"],
                ].map(([fraction, decimal, percentage]) => (
                  <div
                    key={fraction}
                    className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/70"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                        Fraction
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
                        {fraction}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                        Decimal
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
                        {decimal}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                        Percentage
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
                        {percentage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Geometrical Probability */}
            <ContentCard>
              <SectionTitle
                eyebrow="Geometrical Probability"
                title="Probability Using Area"
                description="The area of a region can be used to measure the chance of a randomly selected point lying inside it."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Probability is not limited to selecting objects or
                  numbers. It can also be studied using geometrical figures.
                </p>

                <p>
                  Suppose a point is selected uniformly at random from a
                  larger region. The probability that the point lies in a
                  smaller part of that region is the ratio of the area of
                  the smaller part to the area of the whole region.
                </p>

                <p>
                  The same idea can be applied to lengths and volumes
                  when the random selection is made uniformly over a
                  line segment or a three-dimensional region.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Area Formula
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  Probability = Required area ÷ Total area
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Example
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Total area = 50 cm². Required area = 20 cm².
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  Probability = 20/50 = 2/5.
                </p>
              </div>
            </ContentCard>

            {/* Monte Carlo */}
            <ContentCard>
              <SectionTitle
                eyebrow="Random Experiments"
                title="Monte Carlo Method"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Some probabilities can be estimated by performing a
                  large number of random trials. This approach is known
                  as the Monte Carlo method.
                </p>

                <p>
                  The experiment is repeated under the same conditions.
                  The number of times the required event occurs is counted
                  and compared with the total number of trials.
                </p>

                <p>
                  The proportion obtained gives an estimate of the
                  probability. Increasing the number of trials generally
                  improves the reliability of the estimate.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  Perform the random experiment repeatedly.
                </NumberedItem>

                <NumberedItem number={2}>
                  Count the number of times the required event occurs.
                </NumberedItem>

                <NumberedItem number={3}>
                  Count the total number of trials.
                </NumberedItem>

                <NumberedItem number={4}>
                  Divide the frequency of the event by the total number
                  of trials.
                </NumberedItem>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Relative Frequency
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  Frequency ÷ Total number of trials
                </p>
              </div>
            </ContentCard>

            {/* Pairs */}
            <ContentCard>
              <SectionTitle
                eyebrow="Pairs and Outcomes"
                title="Pairs and Possible Results"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  When two objects or two dice are considered together,
                  each possible result can be represented as an ordered
                  pair. The first entry represents the result of the first
                  object and the second entry represents the result of
                  the second object.
                </p>

                <p>
                  The order of the entries matters when counting outcomes.
                  For example, (1, 2) and (2, 1) are different ordered
                  outcomes.
                </p>

                <p>
                  Listing all possible pairs helps us count the favourable
                  outcomes and calculate probabilities correctly.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Two Dice
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  6 × 6 = 36 ordered outcomes
                </p>
              </div>
            </ContentCard>

            {/* Galileo Dice */}
            <ContentCard>
              <SectionTitle
                eyebrow="Galileo's Dice Problem"
                title="Sums When Two Dice Are Rolled"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  When two dice are rolled together, the possible sums
                  range from 2 to 12. However, these sums do not all have
                  the same number of possible pairs.
                </p>

                <p>
                  The sum 2 can be obtained in only one way, while the
                  sum 7 can be obtained in six different ways. This is
                  why the possible sums are not equally likely.
                </p>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-2 bg-indigo-50 p-3 text-xs font-extrabold text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200">
                  <span>Sum</span>
                  <span className="text-right">Number of Pairs</span>
                </div>

                {[
                  ["2", "1"],
                  ["3", "2"],
                  ["4", "3"],
                  ["5", "4"],
                  ["6", "5"],
                  ["7", "6"],
                  ["8", "5"],
                  ["9", "4"],
                  ["10", "3"],
                  ["11", "2"],
                  ["12", "1"],
                ].map(([sum, count]) => (
                  <div
                    key={sum}
                    className="grid grid-cols-2 border-t border-slate-100 p-3 text-sm dark:border-slate-800"
                  >
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {sum}
                    </span>

                    <span className="text-right font-bold text-indigo-700 dark:text-indigo-300">
                      {count}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                <p className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                  Total number of ordered pairs = 36
                </p>

                <p className="mt-2 text-xs leading-6 text-indigo-800 dark:text-indigo-300">
                  The number of pairs increases up to the sum 7 and then
                  decreases symmetrically.
                </p>
              </div>
            </ContentCard>

            {/* Two Boxes */}
            <ContentCard>
              <SectionTitle
                eyebrow="Probability Activities"
                title="Selecting Objects from Two Boxes"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Problems involving two boxes can be studied by identifying
                  the possible choices from each box and representing them
                  as ordered pairs.
                </p>

                <p>
                  Each possible combination must be considered when
                  calculating the total number of outcomes. The required
                  condition determines which pairs are favourable.
                </p>

                <p>
                  This method is useful when objects are selected from
                  different collections or when the outcomes depend on
                  two separate choices.
                </p>
              </div>
            </ContentCard>

            {/* Probability and Frequency */}
            <ContentCard>
              <SectionTitle
                eyebrow="Probability and Frequency"
                title="Relative Frequency and Probability"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Probability describes the expected likelihood of an
                  event, while frequency records how many times the event
                  actually occurs in a series of experiments.
                </p>

                <p>
                  Relative frequency is obtained by dividing the frequency
                  of the event by the total number of trials.
                </p>

                <p>
                  When the number of repeated trials becomes large, the
                  relative frequency generally approaches the probability
                  of the event.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Formula
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  Relative frequency = Event frequency ÷ Total trials
                </p>
              </div>
            </ContentCard>

            {/* Measuring Uncertainty */}
            <ContentCard>
              <SectionTitle
                eyebrow="Measuring Uncertainty"
                title="How Probability Measures Uncertainty"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Probability provides a mathematical way to describe
                  uncertainty. It helps us compare how likely different
                  events are to occur.
                </p>

                <p>
                  An event with probability 1 is certain, while an event
                  with probability 0 is impossible. Other values indicate
                  different degrees of likelihood.
                </p>

                <p>
                  Thus, probability is useful in understanding uncertain
                  situations and making comparisons between possible
                  outcomes.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["0", "Impossible"],
                  ["Between 0 and 1", "Uncertain"],
                  ["1", "Certain"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-indigo-50 p-4 text-center dark:bg-indigo-950/40"
                  >
                    <p className="text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                      {value}
                    </p>

                    <p className="mt-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Mangoes */}
            <ContentCard>
              <SectionTitle
                eyebrow="Everyday Probability"
                title="Ripe and Unripe Mangoes"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A basket containing ripe and unripe mangoes provides
                  another example of probability. When one mango is
                  selected at random, the chance of selecting a ripe
                  mango depends on the number of ripe mangoes in the
                  basket.
                </p>

                <p>
                  Similarly, the probability of selecting an unripe
                  mango depends on the number of unripe mangoes.
                </p>

                <p>
                  Since every mango is either ripe or unripe in this
                  example, the probabilities of these two opposite
                  outcomes add up to 1.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Example
                </p>

                <p className="mt-2 font-bold text-indigo-950 dark:text-indigo-200">
                  8 ripe mangoes and 12 unripe mangoes
                </p>

                <p className="mt-2 text-sm text-indigo-900 dark:text-indigo-300">
                  Total mangoes = 20
                </p>

                <p className="mt-1 text-sm text-indigo-900 dark:text-indigo-300">
                  Probability of a ripe mango = 8/20 = 2/5
                </p>

                <p className="mt-1 text-sm text-indigo-900 dark:text-indigo-300">
                  Probability of an unripe mango = 12/20 = 3/5
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  2/5 + 3/5 = 1
                </p>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="Step-by-Step Learning"
                title="Worked Examples"
                description="Study the calculation steps used in probability problems."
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
                  Probability is a numerical measure of the chance of an
                  event occurring. Its value lies between 0 and 1. An
                  impossible event has probability 0 and a certain event
                  has probability 1.
                </p>

                <p>
                  For equally likely outcomes, probability is calculated
                  by dividing the number of favourable outcomes by the
                  total number of possible outcomes. It can be expressed
                  as a fraction, decimal or percentage.
                </p>

                <p>
                  Geometrical probability uses measurements such as area
                  to calculate the chance of a randomly selected point
                  lying in a particular region. The Monte Carlo method
                  estimates probability through repeated random trials.
                </p>

                <p>
                  When two dice are rolled, ordered pairs help us count
                  the possible outcomes. The frequency of an event in
                  repeated experiments can be compared with its
                  probability using relative frequency.
                </p>

                <p>
                  Probability helps us understand and measure uncertainty
                  in mathematical problems and everyday situations.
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
                {[1, 2, 3].map((chapter) => (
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

                <Link
                  href="/sslc/maths/chapter-4"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                >
                  <span className="block text-xs text-indigo-600 dark:text-indigo-400">
                    Chapter 4
                  </span>

                  <span className="mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                    Mathematics of Chance
                  </span>
                </Link>

                <Link
                  href="/sslc/maths/chapter-5"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                >
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    Chapter 5
                  </span>

                  <span className="mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200">
                    View Chapter
                  </span>
                </Link>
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
                  ["Chapter", "4"],
                  ["Chapter Name", "Mathematics of Chance"],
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
                Important probability formulas, geometrical relations and
                methods from this chapter.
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
                  ["Chapter 4", "Mathematics of Chance", "/sslc/maths/chapter-4"],
                  ["Chapter 5", "Chapter 5", "/sslc/maths/chapter-5"],
                ].map(([number, name, href], index) => (
                  <Link
                    key={number}
                    href={href}
                    className={
                      index === 3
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
                          index === 3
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
                  Practise identifying favourable outcomes and total
                  outcomes carefully. Revise probability using fractions,
                  decimals and percentages. Give special attention to
                  geometrical probability, pairs of dice and relative
                  frequency.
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