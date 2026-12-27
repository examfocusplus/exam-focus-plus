import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Maths Chapter 2 Circles and Angles Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Kerala Syllabus Mathematics Part 1 Chapter 2 Circles and Angles. Learn central angles, inscribed angles, semicircle theorem, same segment theorem, cyclic quadrilaterals and important questions with answers.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-2",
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
      q: "What is the central angle of a circle?",
      a: "The angle formed at the centre of a circle by two radii is called the central angle.",
    },
    {
      q: "What is an inscribed angle?",
      a: "The angle formed at a point on the circle by joining that point to the two ends of an arc is called an inscribed angle.",
    },
    {
      q: "What is the measure of the central angle of a complete circle?",
      a: "The central angle of a complete circle is 360°.",
    },
    {
      q: "What is the central angle corresponding to one-half of a circle?",
      a: "360° ÷ 2 = 180°.",
    },
    {
      q: "What is the central angle corresponding to one-third of a circle?",
      a: "360° ÷ 3 = 120°.",
    },
    {
      q: "What is the central angle corresponding to one-fifth of a circle?",
      a: "360° ÷ 5 = 72°.",
    },
    {
      q: "What is the relation between the central angle and the angle at the circumference standing on the same arc?",
      a: "The angle at the circumference is half the central angle standing on the same arc.",
    },
    {
      q: "What is the angle in a semicircle?",
      a: "The angle in a semicircle is 90°.",
    },
    {
      q: "What is a chord of a circle?",
      a: "A line segment joining two points on a circle is called a chord.",
    },
    {
      q: "What is a cyclic quadrilateral?",
      a: "A quadrilateral whose four vertices lie on a circle is called a cyclic quadrilateral.",
    },
    {
      q: "What is the sum of the opposite angles of a cyclic quadrilateral?",
      a: "The sum of each pair of opposite angles of a cyclic quadrilateral is 180°.",
    },
    {
      q: "Are all rectangles cyclic quadrilaterals?",
      a: "Yes. Each angle of a rectangle is 90°, so the sum of every pair of opposite angles is 180°. Therefore, every rectangle is cyclic.",
    },
  ],

  two: [
    {
      q: "Find the central angle corresponding to one-fourth of a circle.",
      a: "Central angle = 360° ÷ 4 = 90°.",
    },
    {
      q: "Find the central angle corresponding to one-sixth of a circle.",
      a: "Central angle = 360° ÷ 6 = 60°.",
    },
    {
      q: "The central angle standing on an arc is 100°. Find the angle at the circumference standing on the same arc.",
      a: "Angle at the circumference = 100° ÷ 2 = 50°.",
    },
    {
      q: "The central angle standing on an arc is 140°. Find the corresponding inscribed angle.",
      a: "Inscribed angle = 140° ÷ 2 = 70°.",
    },
    {
      q: "An arc is one-fifth of a circle. Find the angle formed by joining its endpoints to a point on the remaining circumference.",
      a: "Central angle = 360° ÷ 5 = 72°.\nAngle at the circumference = 72° ÷ 2 = 36°.",
    },
    {
      q: "An arc is one-third of a circle. Find the angle formed at a point on the remaining circumference.",
      a: "Central angle = 360° ÷ 3 = 120°.\nAngle at the circumference = 120° ÷ 2 = 60°.",
    },
    {
      q: "AB is a diameter of a circle and C is a point on the circle. Find ∠ACB.",
      a: "Since AB is a diameter, the arc AB is a semicircle.\nAngle in a semicircle = 90°.\nTherefore, ∠ACB = 90°.",
    },
    {
      q: "Two angles stand on the same chord and lie in the same segment. What is their relation?",
      a: "Angles in the same segment of a circle are equal.",
    },
    {
      q: "What is the relation between the opposite angles of a cyclic quadrilateral?",
      a: "Opposite angles are supplementary.\n∠A + ∠C = 180° and ∠B + ∠D = 180°.",
    },
    {
      q: "One angle of a cyclic quadrilateral is 110°. Find its opposite angle.",
      a: "Opposite angle = 180° − 110° = 70°.",
    },
    {
      q: "One angle of a cyclic quadrilateral is 85°. Find its opposite angle.",
      a: "Opposite angle = 180° − 85° = 95°.",
    },
    {
      q: "Why is an isosceles trapezium a cyclic quadrilateral?",
      a: "In an isosceles trapezium, the base angles are equal and the adjacent angles between the parallel sides are supplementary. Hence, each pair of opposite angles has a sum of 180°. Therefore, it is cyclic.",
    },
  ],

  three: [
    {
      q: "An arc is one-fourth of a circle. Find the central angle and the angle at the circumference standing on this arc.",
      a: "Central angle = 360° ÷ 4 = 90°.\nThe angle at the circumference is half the central angle.\nInscribed angle = 90° ÷ 2 = 45°.",
    },
    {
      q: "The central angle standing on an arc is 160°. Find the angle at the circumference. Explain the relation.",
      a: "Let O be the centre and C be a point on the remaining circumference.\nThe angle at the centre is 160°.\nAngle at the circumference = 160° ÷ 2 = 80°.\nTherefore, the inscribed angle is 80°.",
    },
    {
      q: "Explain why the angle in a semicircle is always 90°.",
      a: "The angle at the centre standing on a semicircle is 180°.\nThe angle at the circumference standing on the same arc is half the central angle.\nTherefore, angle in a semicircle = 180° ÷ 2 = 90°.",
    },
    {
      q: "Two angles stand on the same chord AB in the same segment of a circle. If one angle is 48°, find the other angle.",
      a: "Angles in the same segment of a circle are equal.\nTherefore, the other angle is 48°.",
    },
    {
      q: "A cyclic quadrilateral has one angle equal to 125°. Find its opposite angle.",
      a: "Opposite angles of a cyclic quadrilateral add up to 180°.\nOpposite angle = 180° − 125° = 55°.",
    },
    {
      q: "Two opposite angles of a quadrilateral are 72° and 108°. Can the quadrilateral be cyclic? Give a reason.",
      a: "72° + 108° = 180°.\nSince the sum of a pair of opposite angles is 180°, the quadrilateral can be cyclic.",
    },
    {
      q: "A cyclic quadrilateral ABCD has ∠A = 95° and ∠B = 80°. Find ∠C and ∠D.",
      a: "Opposite angles of a cyclic quadrilateral add up to 180°.\n∠C = 180° − 95° = 85°.\n∠D = 180° − 80° = 100°.",
    },
    {
      q: "A rectangle is drawn inside a circle. Explain why its four vertices lie on the same circle.",
      a: "The opposite angles of a rectangle are 90° each.\nTheir sum is 90° + 90° = 180°.\nA quadrilateral whose opposite angles are supplementary is cyclic.\nTherefore, all four vertices of the rectangle lie on the same circle.",
    },
  ],

  four: [
    {
      q: "An arc is two-fifths of a circle. Find the central angle and the angle at the circumference standing on the same arc. Show the calculations.",
      a: "Central angle = 360° × 2/5.\nCentral angle = 144°.\nThe angle at the circumference is half the central angle.\nInscribed angle = 144° ÷ 2 = 72°.\nTherefore, the required angles are 144° and 72°.",
    },
    {
      q: "In a circle with centre O, AB is a chord and C is a point on the remaining circumference. If ∠AOB = 126°, find ∠ACB. State the theorem used.",
      a: "Given: ∠AOB = 126°.\nThe angle at the circumference standing on the same arc is half the angle at the centre.\n∠ACB = 126° ÷ 2.\n∠ACB = 63°.\nThe theorem used is: The angle at the circumference is half the angle at the centre standing on the same arc.",
    },
    {
      q: "AB is the diameter of a circle and C is a point on the circle. If ∠CAB = 32°, find ∠ABC and explain the steps.",
      a: "Since AB is the diameter, ∠ACB = 90°.\nIn triangle ABC, the sum of the angles is 180°.\n∠ABC = 180° − (90° + 32°).\n∠ABC = 180° − 122° = 58°.",
    },
    {
      q: "ABCD is a cyclic quadrilateral. If ∠A = 110° and ∠B = 85°, find the remaining two angles.",
      a: "Opposite angles of a cyclic quadrilateral are supplementary.\n∠C = 180° − 110° = 70°.\n∠D = 180° − 85° = 95°.\nTherefore, ∠C = 70° and ∠D = 95°.",
    },
    {
      q: "Explain the same segment theorem.",
      a: "Consider a chord AB of a circle. Let C and D be two points on the same segment of the circle.\nJoin AC, BC, AD and BD.\nBoth ∠ACB and ∠ADB stand on the same chord AB.\nAngles standing on the same chord in the same segment are equal.\nTherefore, ∠ACB = ∠ADB.",
    },
    {
      q: "Explain why the opposite angles of a cyclic quadrilateral add up to 180°.",
      a: "Let ABCD be a cyclic quadrilateral.\nThe angle at the circumference is half the measure of the arc on which it stands.\n∠A stands on arc BCD and ∠C stands on arc DAB.\nThe two arcs together form the complete circle.\nTherefore, ∠A + ∠C = 360° ÷ 2 = 180°.\nSimilarly, ∠B + ∠D = 180°.",
    },
    {
      q: "An isosceles trapezium ABCD is inscribed in a circle. Explain why it is a cyclic quadrilateral.",
      a: "In an isosceles trapezium, the two angles at one base are equal and the two angles at the other base are also equal.\nSince the two bases are parallel, adjacent interior angles are supplementary.\nTherefore, the opposite angles of the trapezium add up to 180°.\nHence, ABCD is a cyclic quadrilateral.",
    },
  ],

  five: [
    {
      q: "Prove that the angle at the circumference standing on an arc is half the angle at the centre standing on the same arc.",
      a: "Let O be the centre of a circle, A and B be the endpoints of an arc, and C be a point on the remaining circumference.\nJoin OA, OB and OC.\nLet ∠ACO = x and ∠BCO = y.\nSince OA = OC, triangle AOC is isosceles.\nTherefore, ∠OAC = x.\nSimilarly, since OB = OC, triangle BOC is isosceles and ∠OBC = y.\nIn triangle AOB, the angle at the centre is related to the angles formed by these isosceles triangles.\nThus, the angle at the centre standing on the arc AB is twice the angle at the circumference standing on the same arc.\nTherefore, ∠AOB = 2∠ACB.",
    },
    {
      q: "Prove that the angle in a semicircle is a right angle.",
      a: "Let AB be the diameter of a circle with centre O and C be any point on the circle.\nJoin OA, OB and OC.\nThe angle at the centre standing on the semicircle AB is ∠AOB = 180°.\nThe angle at the circumference standing on the same arc is half the central angle.\n∠ACB = 180° ÷ 2 = 90°.\nTherefore, the angle in a semicircle is a right angle.",
    },
    {
      q: "Prove that angles in the same segment of a circle are equal.",
      a: "Let AB be a chord of a circle and C and D be two points in the same segment.\nJoin AC, BC, AD and BD to the centre O.\nThe angles ∠ACB and ∠ADB stand on the same arc AB.\nEach angle at the circumference is half the central angle standing on the same arc.\nTherefore,\n∠ACB = 1/2 ∠AOB\nand\n∠ADB = 1/2 ∠AOB.\nHence, ∠ACB = ∠ADB.\nTherefore, angles in the same segment are equal.",
    },
    {
      q: "Prove that the opposite angles of a cyclic quadrilateral are supplementary.",
      a: "Let ABCD be a cyclic quadrilateral.\nThe angle at the circumference is half the measure of the arc on which it stands.\n∠A = 1/2 × measure of arc BCD.\n∠C = 1/2 × measure of arc DAB.\nThe two arcs BCD and DAB together make a complete circle.\nTheir total measure is 360°.\nTherefore,\n∠A + ∠C = 1/2 × 360° = 180°.\nSimilarly, ∠B + ∠D = 180°.\nHence, the opposite angles of a cyclic quadrilateral are supplementary.",
    },
    {
      q: "Prove the converse of the cyclic quadrilateral theorem.",
      a: "Let ABCD be a quadrilateral in which a pair of opposite angles add up to 180°.\nSuppose ∠A + ∠C = 180°.\nDraw a circle through A, B and D. Let this circle meet the line CD again at E.\nSince ABDE is cyclic, its opposite angles are supplementary.\nTherefore, ∠A + ∠BED = 180°.\nBut ∠A + ∠BCD = 180° is given.\nHence, ∠BED = ∠BCD.\nThese angles are equal only when E and C coincide on the line CD.\nTherefore, C also lies on the circle through A, B and D.\nHence, ABCD is a cyclic quadrilateral.",
    },
    {
      q: "Explain the relation between the exterior angle of a cyclic quadrilateral and its opposite interior angle.",
      a: "Let ABCD be a cyclic quadrilateral and extend one side to form an exterior angle at a vertex.\nThe interior angle and the exterior angle at that vertex form a linear pair and add up to 180°.\nThe opposite interior angle of a cyclic quadrilateral also adds up to 180° with the interior angle at that vertex.\nTherefore, the exterior angle is equal to the opposite interior angle.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "Angles in a Circle",
    items: [
      "Angle at the centre of a complete circle = 360°",
      "Angle in a semicircle = 180° ÷ 2 = 90°",
      "Central angle for 1/n of a circle = 360° ÷ n",
      "Central angle for a fraction f of a circle = 360° × f",
      "Inscribed angle = Central angle ÷ 2",
      "Central angle = 2 × Inscribed angle",
    ],
  },
  {
    title: "Arc and Inscribed Angle",
    items: [
      "Angle at circumference = 1/2 × Central angle",
      "For 1/2 circle: central angle = 180°, inscribed angle = 90°",
      "For 1/3 circle: central angle = 120°, inscribed angle = 60°",
      "For 1/4 circle: central angle = 90°, inscribed angle = 45°",
      "For 1/5 circle: central angle = 72°, inscribed angle = 36°",
      "For 1/6 circle: central angle = 60°, inscribed angle = 30°",
    ],
  },
  {
    title: "Semicircle Theorem",
    items: [
      "Angle in a semicircle = 90°",
      "If AB is a diameter, then ∠ACB = 90°",
      "A triangle inscribed in a semicircle is right-angled",
      "The hypotenuse of the right triangle is the diameter",
    ],
  },
  {
    title: "Same Segment Theorem",
    items: [
      "Angles in the same segment are equal",
      "Angles standing on the same chord in the same segment are equal",
      "If ∠ACB and ∠ADB stand on chord AB in the same segment, then ∠ACB = ∠ADB",
      "Angles in opposite segments standing on the same chord are supplementary",
    ],
  },
  {
    title: "Cyclic Quadrilaterals",
    items: [
      "Opposite angles of a cyclic quadrilateral add up to 180°",
      "∠A + ∠C = 180°",
      "∠B + ∠D = 180°",
      "If a pair of opposite angles add up to 180°, the quadrilateral is cyclic",
      "Exterior angle of a cyclic quadrilateral = Opposite interior angle",
      "Every rectangle is a cyclic quadrilateral",
      "Every isosceles trapezium is a cyclic quadrilateral",
    ],
  },
  {
    title: "Useful Angle Relations",
    items: [
      "Sum of angles in a triangle = 180°",
      "Angles in a linear pair add up to 180°",
      "Angles around a point add up to 360°",
      "Base angles of an isosceles triangle are equal",
      "Equal chords subtend equal angles at the centre",
    ],
  },
];

const topics = [
  "Parts of a Circle and Arcs",
  "Central Angles",
  "Fractions of a Circle",
  "Angles at the Centre and Circumference",
  "Relation Between Central and Inscribed Angles",
  "Derivation of the Inscribed Angle Theorem",
  "Angles Standing on a Semicircle",
  "Applications of the Semicircle Theorem",
  "Constructing Angles Using a Circle",
  "Perpendicular Construction Using a Semicircle",
  "Chords and Segments of a Circle",
  "Angles in the Same Segment",
  "Angles in Alternate Segments",
  "Cyclic Quadrilaterals",
  "Opposite Angles of a Cyclic Quadrilateral",
  "Converse of the Cyclic Quadrilateral Theorem",
  "Exterior Angles of Cyclic Quadrilaterals",
  "Rectangles and Isosceles Trapeziums in Circles",
];

const concepts = [
  "The central angle corresponding to a complete circle is 360°.",
  "The central angle corresponding to a fraction of a circle can be found using 360°.",
  "The angle at the circumference is half the central angle standing on the same arc.",
  "The angle in a semicircle is always 90°.",
  "Angles standing on the same chord in the same segment are equal.",
  "Angles in alternate segments standing on the same chord add up to 180°.",
  "The opposite angles of a cyclic quadrilateral are supplementary.",
  "A quadrilateral with a pair of opposite angles adding up to 180° is cyclic.",
  "Every rectangle is a cyclic quadrilateral.",
  "Every isosceles trapezium is a cyclic quadrilateral.",
];

const revision = [
  "A complete circle measures 360° at the centre.",
  "Find the central angle by multiplying 360° by the fraction of the circle.",
  "The angle at the circumference is half the central angle standing on the same arc.",
  "An angle standing on a semicircle is 90°.",
  "Angles in the same segment are equal.",
  "Angles in alternate segments standing on the same chord add up to 180°.",
  "Opposite angles of a cyclic quadrilateral add up to 180°.",
  "Use the converse theorem to prove that a quadrilateral is cyclic.",
  "The exterior angle of a cyclic quadrilateral equals its opposite interior angle.",
  "A rectangle and an isosceles trapezium are cyclic quadrilaterals.",
];

const workedExamples = [
  {
    title: "Finding the Central Angle",
    question: "Find the central angle corresponding to one-fifth of a circle.",
    steps: [
      "Angle of a complete circle = 360°",
      "The given fraction = 1/5",
      "Central angle = 360° × 1/5",
      "Central angle = 360° ÷ 5",
    ],
    answer: "The central angle is 72°.",
  },
  {
    title: "Finding the Inscribed Angle",
    question:
      "The central angle standing on an arc is 120°. Find the angle at the circumference standing on the same arc.",
    steps: [
      "Central angle = 120°",
      "Inscribed angle = Central angle ÷ 2",
      "Inscribed angle = 120° ÷ 2",
    ],
    answer: "The inscribed angle is 60°.",
  },
  {
    title: "Angle in a Semicircle",
    question: "AB is the diameter of a circle. Find the angle ACB.",
    steps: [
      "AB is the diameter.",
      "The arc AB is a semicircle.",
      "Angle at the centre = 180°",
      "Angle at the circumference = 180° ÷ 2",
    ],
    answer: "∠ACB = 90°.",
  },
  {
    title: "Finding an Opposite Angle",
    question:
      "One angle of a cyclic quadrilateral is 115°. Find its opposite angle.",
    steps: [
      "Opposite angles of a cyclic quadrilateral add up to 180°.",
      "Required angle = 180° − 115°",
      "Required angle = 65°",
    ],
    answer: "The opposite angle is 65°.",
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

function CircleDiagram({
  type,
}: {
  type: "central" | "semicircle" | "segment" | "cyclic";
}) {
  if (type === "central") {
    return (
      <svg
        viewBox="0 0 320 230"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-label="Diagram showing central angle and inscribed angle"
      >
        <circle cx="155" cy="112" r="82" fill="none" stroke="#64748b" strokeWidth="2" />
        <path d="M155 112 L78 83 M155 112 L226 62" stroke="#4f46e5" strokeWidth="2.5" />
        <path d="M78 83 L155 112 L226 62" fill="none" stroke="#4f46e5" strokeWidth="2" />
        <path d="M78 83 L226 62 L155 194" fill="none" stroke="#0d9488" strokeWidth="2.5" />
        <path d="M155 112 L155 194" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="155" cy="112" r="3" fill="#4f46e5" />
        <circle cx="78" cy="83" r="3" fill="#4f46e5" />
        <circle cx="226" cy="62" r="3" fill="#4f46e5" />
        <circle cx="155" cy="194" r="3" fill="#0d9488" />
        <text x="163" y="108" fontSize="12" fill="currentColor">O</text>
        <text x="62" y="80" fontSize="12" fill="currentColor">A</text>
        <text x="232" y="59" fontSize="12" fill="currentColor">B</text>
        <text x="155" y="211" fontSize="12" fill="currentColor">C</text>
        <text x="165" y="82" fontSize="11" fill="#4f46e5">Centre angle</text>
        <text x="178" y="174" fontSize="11" fill="#0d9488">Inscribed angle</text>
      </svg>
    );
  }

  if (type === "semicircle") {
    return (
      <svg
        viewBox="0 0 320 220"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-label="Triangle in a semicircle"
      >
        <path d="M55 145 A105 105 0 0 1 265 145" fill="none" stroke="#64748b" strokeWidth="2.5" />
        <path d="M55 145 L265 145 L155 40 Z" fill="#e0e7ff" fillOpacity="0.35" stroke="#4f46e5" strokeWidth="2.5" />
        <path d="M145 135 L155 135 L155 145" fill="none" stroke="#0d9488" strokeWidth="2" />
        <circle cx="155" cy="145" r="3" fill="#4f46e5" />
        <text x="43" y="161" fontSize="13" fill="currentColor">A</text>
        <text x="270" y="161" fontSize="13" fill="currentColor">B</text>
        <text x="155" y="29" fontSize="13" fill="currentColor">C</text>
        <text x="165" y="160" fontSize="12" fill="#0d9488">90°</text>
        <text x="155" y="181" fontSize="11" textAnchor="middle" fill="currentColor">AB is the diameter</text>
      </svg>
    );
  }

  if (type === "segment") {
    return (
      <svg
        viewBox="0 0 320 230"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-label="Angles in the same segment of a circle"
      >
        <circle cx="155" cy="112" r="88" fill="none" stroke="#64748b" strokeWidth="2" />
        <path d="M84 60 L226 60" stroke="#4f46e5" strokeWidth="2.5" />
        <path d="M84 60 L155 24 L226 60" fill="none" stroke="#0d9488" strokeWidth="2" />
        <path d="M84 60 L155 200 L226 60" fill="none" stroke="#0d9488" strokeWidth="2" />
        <circle cx="84" cy="60" r="3" fill="#4f46e5" />
        <circle cx="226" cy="60" r="3" fill="#4f46e5" />
        <circle cx="155" cy="24" r="3" fill="#0d9488" />
        <circle cx="155" cy="200" r="3" fill="#0d9488" />
        <text x="69" y="55" fontSize="12" fill="currentColor">A</text>
        <text x="232" y="55" fontSize="12" fill="currentColor">B</text>
        <text x="155" y="15" fontSize="12" textAnchor="middle" fill="currentColor">C</text>
        <text x="155" y="218" fontSize="12" textAnchor="middle" fill="currentColor">D</text>
        <text x="165" y="43" fontSize="11" fill="#0d9488">∠ACB</text>
        <text x="165" y="185" fontSize="11" fill="#0d9488">∠ADB</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 230"
      className="mx-auto w-full max-w-md"
      role="img"
      aria-label="Cyclic quadrilateral in a circle"
    >
      <circle cx="155" cy="112" r="88" fill="none" stroke="#64748b" strokeWidth="2" />
      <path d="M95 48 L220 62 L210 177 L70 158 Z" fill="#e0e7ff" fillOpacity="0.35" stroke="#4f46e5" strokeWidth="2.5" />
      <path d="M95 48 L210 177 M220 62 L70 158" stroke="#0d9488" strokeWidth="1.8" />
      <circle cx="95" cy="48" r="3" fill="#4f46e5" />
      <circle cx="220" cy="62" r="3" fill="#4f46e5" />
      <circle cx="210" cy="177" r="3" fill="#4f46e5" />
      <circle cx="70" cy="158" r="3" fill="#4f46e5" />
      <text x="82" y="39" fontSize="13" fill="currentColor">A</text>
      <text x="228" y="57" fontSize="13" fill="currentColor">B</text>
      <text x="217" y="190" fontSize="13" fill="currentColor">C</text>
      <text x="53" y="169" fontSize="13" fill="currentColor">D</text>
    </svg>
  );
}

export default function MathsChapterTwoPage() {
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
            Chapter 2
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
                  Circles and Angles
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  Learn central angles, inscribed angles, the semicircle
                  theorem, angles in the same segment and cyclic quadrilaterals
                  with important mathematical relations and solved examples.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Chapter 2",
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
                title="Understanding Circles and Angles"
                description="The relationship between angles at the centre and circumference helps us solve many geometrical problems."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A circle is a collection of points in a plane that are at
                  the same distance from a fixed point. This fixed point is
                  called the centre of the circle. A line segment joining
                  two points on a circle is called a chord.
                </p>

                <p>
                  When the endpoints of an arc are joined to the centre,
                  an angle is formed at the centre. When the same endpoints
                  are joined to another point on the circumference, an angle
                  is formed at the circumference.
                </p>

                <p>
                  These two angles have a special relationship. The angle
                  at the circumference is half the angle at the centre
                  standing on the same arc. This relationship is useful
                  in understanding the angle in a semicircle, angles in
                  the same segment and cyclic quadrilaterals.
                </p>
              </div>
            </ContentCard>

            {/* Central Angle */}
            <ContentCard>
              <SectionTitle
                eyebrow="Central Angles"
                title="Parts of a Circle and Central Angles"
                description="The angle formed at the centre by two radii is called the central angle."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A complete circle makes one full turn around its centre.
                  Therefore, the angle around the centre of a circle is 360°.
                </p>

                <p>
                  If a circle is divided into equal parts, the central angle
                  corresponding to each part can be calculated by dividing
                  360° by the number of parts.
                </p>

                <p>
                  For example, if a circle is divided into three equal parts,
                  the central angle corresponding to each part is 120°.
                  If it is divided into five equal parts, each central angle
                  is 72°.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Relation
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  Central angle = 360° × Fraction of the circle
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  ["One-half of a circle", "360° ÷ 2 = 180°"],
                  ["One-third of a circle", "360° ÷ 3 = 120°"],
                  ["One-fourth of a circle", "360° ÷ 4 = 90°"],
                  ["One-fifth of a circle", "360° ÷ 5 = 72°"],
                  ["One-sixth of a circle", "360° ÷ 6 = 60°"],
                  ["One-eighth of a circle", "360° ÷ 8 = 45°"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70"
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

            {/* Inscribed Angle */}
            <ContentCard>
              <SectionTitle
                eyebrow="Angle at the Circumference"
                title="Central Angle and Inscribed Angle"
                description="The angle at the circumference standing on an arc is half the angle at the centre standing on the same arc."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  Consider an arc AB of a circle with centre O. Join OA and
                  OB to form an angle at the centre. Choose a point C on the
                  remaining circumference and join AC and BC.
                </p>

                <p>
                  The angle AOB is the central angle and the angle ACB is
                  the angle at the circumference. Both angles stand on
                  the same arc AB.
                </p>

                <p>
                  The angle at the circumference is half the central angle.
                  This is one of the most important properties used
                  throughout this chapter.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <CircleDiagram type="central" />

                <p className="mt-3 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                  The central angle and the inscribed angle stand on the
                  same arc AB.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Main Theorem
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  Inscribed angle = Central angle ÷ 2
                </p>

                <p className="mt-2 text-sm font-semibold text-indigo-800 dark:text-indigo-300">
                  Central angle = 2 × Inscribed angle
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 1
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    Central angle = 120°
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Inscribed angle = 120° ÷ 2 = 60°
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 2
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    Central angle = 72°
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Inscribed angle = 72° ÷ 2 = 36°
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Semicircle */}
            <ContentCard>
              <SectionTitle
                eyebrow="Important Theorem"
                title="Angle in a Semicircle"
                description="The angle formed at a point on the circumference by the endpoints of a diameter is always 90°."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A diameter divides a circle into two equal semicircles.
                  The central angle standing on a semicircle is 180°.
                </p>

                <p>
                  If a point C is taken on the circumference and joined to
                  the two endpoints A and B of the diameter, triangle ABC
                  is formed.
                </p>

                <p>
                  The angle ACB stands on the semicircle AB. Since the
                  central angle standing on this semicircle is 180°, the
                  angle at the circumference is half of 180°.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <CircleDiagram type="semicircle" />

                <p className="mt-3 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                  AB is the diameter and C is a point on the semicircle.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Semicircle Theorem
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  Angle in a semicircle = 90°
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  Draw a diameter AB of a circle.
                </NumberedItem>

                <NumberedItem number={2}>
                  Choose any point C on the circumference.
                </NumberedItem>

                <NumberedItem number={3}>
                  Join AC and BC to form triangle ABC.
                </NumberedItem>

                <NumberedItem number={4}>
                  The angle ACB is always 90°, whatever the position of C
                  on the semicircle.
                </NumberedItem>
              </div>
            </ContentCard>

            {/* Applications */}
            <ContentCard>
              <SectionTitle
                eyebrow="Geometrical Applications"
                title="Using Circles to Construct Angles"
                description="The properties of central angles and semicircles can be used in geometrical constructions."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A circle can be used to construct angles by selecting
                  suitable points on its circumference. The central angle
                  and the angle at the circumference have a fixed
                  relationship.
                </p>

                <p>
                  A semicircle can also be used to construct a right angle.
                  When the endpoints of a diameter are joined to a point
                  on the semicircle, the angle formed at that point is
                  always 90°.
                </p>

                <p>
                  These properties help in constructing triangles with
                  given angles and drawing a perpendicular to a given line.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Bisecting an Angle
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    A circle centred at the vertex of an angle cuts its two
                    arms at two points. The arc between these points can
                    be used to locate a point that helps divide the angle
                    into two equal parts.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Constructing a Right Angle
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    Draw a semicircle with the given line segment as its
                    diameter. Join its endpoints to a point on the
                    semicircle. The angle at that point is 90°.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Constructing a Triangle
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    Points on a circle can be selected so that the angles
                    formed at the circumference have the required measures.
                    This helps in constructing triangles with given angles.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Chords and Segments */}
            <ContentCard>
              <SectionTitle
                eyebrow="Chords and Segments"
                title="Angles in the Same Segment"
                description="Angles standing on the same chord in the same segment of a circle are equal."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A chord divides the circular region into two segments.
                  The larger region is called the major segment and the
                  smaller region is called the minor segment.
                </p>

                <p>
                  Consider a chord AB and two points C and D on the same
                  segment of the circle. Join A and B to both C and D.
                  The angles ACB and ADB stand on the same chord AB.
                </p>

                <p>
                  Both angles are half the central angle standing on the
                  same arc. Therefore, the two angles are equal.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <CircleDiagram type="segment" />

                <p className="mt-3 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Angles standing on the same chord AB in the same segment.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Same Segment Theorem
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  ∠ACB = ∠ADB
                </p>

                <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-300">
                  Angles in the same segment standing on the same chord
                  are equal.
                </p>
              </div>
            </ContentCard>

            {/* Alternate Segments */}
            <ContentCard>
              <SectionTitle
                eyebrow="Alternate Segments"
                title="Angles in Opposite Segments"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A chord divides a circle into two segments. An angle
                  standing on a chord from one segment and an angle
                  standing on the same chord from the opposite segment
                  are related.
                </p>

                <p>
                  The angles formed in the alternate segments standing
                  on the same chord add up to 180°. This relation is
                  useful when finding unknown angles in circle diagrams.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Relation
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  Angle in one segment + Angle in the alternate segment = 180°
                </p>
              </div>
            </ContentCard>

            {/* Cyclic Quadrilateral */}
            <ContentCard>
              <SectionTitle
                eyebrow="Cyclic Quadrilaterals"
                title="Quadrilaterals Inscribed in a Circle"
                description="A quadrilateral whose four vertices lie on the circumference of the same circle is called a cyclic quadrilateral."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A quadrilateral can be drawn inside a circle by choosing
                  four points on its circumference and joining them
                  consecutively. Such a quadrilateral is called a cyclic
                  quadrilateral.
                </p>

                <p>
                  The four vertices of a cyclic quadrilateral lie on the
                  same circle. Its opposite angles have a special
                  relationship: the sum of each pair of opposite angles
                  is 180°.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <CircleDiagram type="cyclic" />

                <p className="mt-3 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                  ABCD is a cyclic quadrilateral.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Cyclic Quadrilateral Theorem
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  ∠A + ∠C = 180°
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  ∠B + ∠D = 180°
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 1
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    ∠A = 110°
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    ∠C = 180° − 110° = 70°
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Example 2
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    ∠B = 85°
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    ∠D = 180° − 85° = 95°
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Converse Theorem */}
            <ContentCard>
              <SectionTitle
                eyebrow="Converse Theorem"
                title="When Is a Quadrilateral Cyclic?"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  The opposite angles of every cyclic quadrilateral add
                  up to 180°. The converse of this statement is also true.
                </p>

                <p>
                  If the sum of a pair of opposite angles of a quadrilateral
                  is 180°, then the four vertices of the quadrilateral
                  lie on the same circle. Therefore, the quadrilateral
                  is cyclic.
                </p>

                <p>
                  This property can be used to prove that a given
                  quadrilateral is cyclic without drawing its circle.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Converse
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  If ∠A + ∠C = 180°, then ABCD is cyclic.
                </p>
              </div>
            </ContentCard>

            {/* Exterior Angle */}
            <ContentCard>
              <SectionTitle
                eyebrow="Exterior Angles"
                title="Exterior Angle of a Cyclic Quadrilateral"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  When one side of a cyclic quadrilateral is extended,
                  an exterior angle is formed at a vertex.
                </p>

                <p>
                  The interior angle and the exterior angle at the same
                  vertex form a linear pair. Since opposite interior
                  angles of a cyclic quadrilateral are supplementary,
                  the exterior angle is equal to the opposite interior
                  angle.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  Important Relation
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  Exterior angle = Opposite interior angle
                </p>
              </div>
            </ContentCard>

            {/* Special Quadrilaterals */}
            <ContentCard>
              <SectionTitle
                eyebrow="Special Cases"
                title="Rectangles and Isosceles Trapeziums"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  A rectangle has four right angles. The sum of every pair
                  of opposite angles is 90° + 90° = 180°. Therefore, every
                  rectangle is a cyclic quadrilateral.
                </p>

                <p>
                  In an isosceles trapezium, the two base angles are equal.
                  Since the two bases are parallel, the consecutive
                  interior angles are supplementary. Hence, the opposite
                  angles add up to 180°.
                </p>

                <p>
                  Therefore, every isosceles trapezium is also a cyclic
                  quadrilateral.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    Rectangle
                  </p>

                  <p className="mt-2 text-xs leading-6 text-indigo-800 dark:text-indigo-300">
                    Opposite angles = 90° + 90° = 180°.
                    Therefore, every rectangle is cyclic.
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    Isosceles Trapezium
                  </p>

                  <p className="mt-2 text-xs leading-6 text-indigo-800 dark:text-indigo-300">
                    Opposite angles are supplementary.
                    Therefore, every isosceles trapezium is cyclic.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="Step-by-Step Learning"
                title="Worked Examples"
                description="Study the calculations used to solve important problems from Circles and Angles."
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
                  A complete circle measures 360° at its centre. The central
                  angle corresponding to a fraction of a circle can be
                  calculated by multiplying 360° by that fraction.
                </p>

                <p>
                  The angle at the circumference standing on an arc is
                  half the central angle standing on the same arc. This
                  theorem gives the important result that the angle in
                  a semicircle is 90°.
                </p>

                <p>
                  A chord divides a circle into two segments. Angles
                  standing on the same chord in the same segment are
                  equal. Angles in alternate segments standing on the
                  same chord are supplementary.
                </p>

                <p>
                  A quadrilateral whose four vertices lie on the same
                  circle is called a cyclic quadrilateral. The opposite
                  angles of a cyclic quadrilateral add up to 180°.
                  The converse of this theorem is also true.
                </p>

                <p>
                  Every rectangle and every isosceles trapezium is a
                  cyclic quadrilateral. These properties are useful
                  in solving geometrical problems involving circles,
                  chords, arcs and quadrilaterals.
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
                description="Revise these important theorems and relations before practising the questions."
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
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                >
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    Chapter 1
                  </span>

                  <span className="mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200">
                    Arithmetic Sequences
                  </span>
                </Link>

                <Link
                  href="/sslc/maths/chapter-2"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                >
                  <span className="block text-xs text-indigo-600 dark:text-indigo-400">
                    Chapter 2
                  </span>

                  <span className="mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                    Circles and Angles
                  </span>
                </Link>

                {[3, 4, 5].map((chapter) => (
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
                  ["Chapter", "2"],
                  ["Chapter Name", "Circles and Angles"],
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
                Important theorems, equations and geometrical relations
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
                      index === 1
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
                          index === 1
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
                  Practise drawing circle diagrams and marking the centre,
                  arcs, chords and angles clearly. Learn the central angle
                  theorem, semicircle theorem and cyclic quadrilateral
                  properties. While solving questions, identify the arc
                  or chord on which the given angles stand before
                  applying the appropriate theorem.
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