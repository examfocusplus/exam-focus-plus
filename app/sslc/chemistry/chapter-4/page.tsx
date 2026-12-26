
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Chemistry Chapter 4 Gas Laws and Mole Concept Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Chemistry Chapter 4 Gas Laws and Mole Concept. Learn Boyle's law, Charles's law, Avogadro's law, gas equations, mole concept, molar mass and numerical problems with important questions and answers.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/chemistry/chapter-4",
  },
};

const sections = [
  {
    title: "Introduction to Gases",
    questions: [
      {
        q: "Why do balloons filled with helium rise up in the air?",
        a: "Helium gas is less dense than atmospheric air. Therefore, the upward buoyant force acting on the balloon is greater than its weight, making it rise.",
      },
      {
        q: "Which state of matter has the least density?",
        a: "Generally, the gaseous state has the least density because the particles are far apart from one another.",
      },
      {
        q: "Name the elements that exist in gaseous state at ordinary temperature.",
        a: "Hydrogen, nitrogen, oxygen, fluorine, chlorine and the noble gases helium, neon, argon, krypton, xenon and radon.",
      },
      {
        q: "Name some compounds that exist in gaseous state at ordinary temperature.",
        a: "Carbon dioxide, ammonia, methane, sulphur dioxide, carbon monoxide and nitrogen dioxide.",
      },
      {
        q: "What are the characteristics of gaseous molecules?",
        a: "Gaseous molecules are far apart, have very weak attractive forces, move freely in all directions and possess kinetic energy.",
      },
      {
        q: "What is kinetic molecular theory?",
        a: "It is a theory that explains the properties of gases based on the continuous random motion of their particles.",
      },
      {
        q: "Who proposed the kinetic molecular theory of gases?",
        a: "James Clerk Maxwell and Ludwig Boltzmann contributed to the development of the kinetic molecular theory.",
      },
      {
        q: "Why do gases exert pressure on the walls of a container?",
        a: "Gaseous molecules are in constant random motion. Their collisions with the walls of the container produce force, resulting in pressure.",
      },
      {
        q: "What is meant by elastic collision?",
        a: "A collision in which the total kinetic energy of the molecules before and after the collision remains the same is called an elastic collision.",
      },
      {
        q: "How is the average kinetic energy of gaseous molecules related to temperature?",
        a: "The average kinetic energy of gaseous molecules is directly proportional to their absolute temperature.",
      },
    ],
  },
  {
    title: "General Properties of Gases",
    questions: [
      {
        q: "What is the volume of a gas?",
        a: "The volume of a gas is the volume of the container in which it is occupied.",
      },
      {
        q: "What happens when a gas of volume 2 L is transferred into a 10 L container?",
        a: "The gas expands and occupies the entire container. Its volume becomes 10 L.",
      },
      {
        q: "What is the SI unit of volume?",
        a: "The SI unit of volume is cubic metre (m³).",
      },
      {
        q: "Convert 1 litre into cubic centimetres.",
        a: "1 L = 1000 cm³ = 1000 mL.",
      },
      {
        q: "What is gaseous pressure?",
        a: "Gaseous pressure is the force experienced per unit surface area due to collisions of gas molecules with the walls of the container.",
      },
      {
        q: "Write the equation for pressure.",
        a: "Pressure = Force / Area. Therefore, P = F/A.",
      },
      {
        q: "What is the SI unit of pressure?",
        a: "Pascal (Pa). One Pascal is equal to one Newton per square metre (N/m²).",
      },
      {
        q: "What is the relation between atmospheric pressure and Pascal?",
        a: "1 atm = 1.01325 × 10⁵ Pa.",
      },
      {
        q: "Which instrument is used to measure the pressure of gases?",
        a: "A manometer is used to measure the pressure of gases.",
      },
      {
        q: "What is the SI unit of temperature?",
        a: "Kelvin (K) is the SI unit of temperature.",
      },
      {
        q: "How is Celsius temperature converted into Kelvin?",
        a: "Add 273 to the temperature in degree Celsius. T(K) = t(°C) + 273.",
      },
    ],
  },
  {
    title: "Boyle's Law",
    questions: [
      {
        q: "State Boyle's law.",
        a: "At constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure.",
      },
      {
        q: "Write the mathematical expression of Boyle's law.",
        a: "V ∝ 1/P. Therefore, PV = k, where k is a constant.",
      },
      {
        q: "Write the equation connecting initial and final pressure and volume according to Boyle's law.",
        a: "P₁V₁ = P₂V₂.",
      },
      {
        q: "What happens to the volume of a gas when its pressure increases at constant temperature?",
        a: "The volume decreases.",
      },
      {
        q: "What happens to the pressure when the volume of a gas decreases at constant temperature?",
        a: "The pressure increases.",
      },
      {
        q: "Who proposed Boyle's law and when?",
        a: "Robert Boyle proposed Boyle's law in 1662.",
      },
      {
        q: "Why does the size of a weather balloon increase as it rises above sea level?",
        a: "Atmospheric pressure decreases with altitude. According to Boyle's law, the volume of the gas inside the balloon increases when pressure decreases.",
      },
      {
        q: "Why do air bubbles rising from the bottom of an aquarium increase in size?",
        a: "As the bubbles rise, the pressure exerted by water decreases. Therefore, their volume increases according to Boyle's law.",
      },
      {
        q: "A gas occupies 44 L at 1 atm pressure. Find its volume at 4 atm pressure, keeping temperature constant.",
        a: "P₁V₁ = P₂V₂. 1 × 44 = 4 × V₂. Therefore, V₂ = 44/4 = 11 L.",
      },
      {
        q: "A gas occupies 1200 L at 1 atm. What pressure is required to reduce its volume to 30 L at constant temperature?",
        a: "P₁V₁ = P₂V₂. 1 × 1200 = P₂ × 30. Therefore, P₂ = 1200/30 = 40 atm.",
      },
    ],
  },
  {
    title: "Charles's Law",
    questions: [
      {
        q: "State Charles's law.",
        a: "At constant pressure, the volume of a definite mass of gas is directly proportional to its temperature in Kelvin scale.",
      },
      {
        q: "Write the mathematical expression of Charles's law.",
        a: "V ∝ T. Therefore, V/T = k, where k is a constant.",
      },
      {
        q: "Write the equation connecting initial and final volume and temperature according to Charles's law.",
        a: "V₁/T₁ = V₂/T₂.",
      },
      {
        q: "Who studied the relation between volume and temperature of gases?",
        a: "Jacques Alexandre César Charles, a French scientist, studied this relationship.",
      },
      {
        q: "What is absolute zero?",
        a: "The lowest theoretically attainable temperature is called absolute zero. Its value is −273.15°C or 0 K.",
      },
      {
        q: "Who developed the Kelvin temperature scale?",
        a: "Lord Kelvin developed the Kelvin temperature scale.",
      },
      {
        q: "What happens to the volume of a gas when its temperature increases at constant pressure?",
        a: "The volume increases.",
      },
      {
        q: "What is the volume of a gas at absolute zero according to the extrapolated Charles's law graph?",
        a: "The extrapolated graph indicates that the volume becomes zero at absolute zero.",
      },
      {
        q: "A gas occupies 150 L at 27°C. Calculate its volume at 0°C at constant pressure.",
        a: "27°C = 300 K and 0°C = 273 K. V₁/T₁ = V₂/T₂. 150/300 = V₂/273. Therefore, V₂ = 136.5 L.",
      },
      {
        q: "A gas occupies 60 mL at 300 K. At what temperature will its volume become 20 mL at constant pressure?",
        a: "V₁/T₁ = V₂/T₂. 60/300 = 20/T₂. Therefore, T₂ = 100 K.",
      },
      {
        q: "Mention two practical applications of Charles's law.",
        a: "During summer, vehicle tyres are filled with air at lower pressure. Liquid ammonia containers are cooled before opening to reduce the tendency of the gas to expand.",
      },
    ],
  },
  {
    title: "Avogadro's Law and Gas Equations",
    questions: [
      {
        q: "State Avogadro's law.",
        a: "At constant temperature and pressure, equal volumes of all gases contain equal numbers of molecules.",
      },
      {
        q: "Write the mathematical expression of Avogadro's law.",
        a: "At constant temperature and pressure, V ∝ N, where N is the number of molecules.",
      },
      {
        q: "Mention two applications of Avogadro's law in daily life.",
        a: "Inflating balloons and filling air in footballs are applications of Avogadro's law.",
      },
      {
        q: "What is the combined gas equation?",
        a: "For a definite mass of gas, PV/T remains constant when pressure, volume and temperature change. P₁V₁/T₁ = P₂V₂/T₂.",
      },
      {
        q: "Write the ideal gas equation.",
        a: "PV = nRT.",
      },
      {
        q: "What do the symbols in the ideal gas equation represent?",
        a: "P = pressure, V = volume, n = number of moles, R = universal gas constant and T = absolute temperature in Kelvin.",
      },
      {
        q: "What is an ideal gas?",
        a: "A gas that obeys the ideal gas equation at all temperatures and pressures is called an ideal gas.",
      },
      {
        q: "A gas occupies 100 mL at 27°C and 1 atm. Find its volume at 273 K and 2 atm.",
        a: "T₁ = 300 K. P₁V₁/T₁ = P₂V₂/T₂. (1 × 100)/300 = (2 × V₂)/273. V₂ = (100 × 273)/(300 × 2) = 45.5 mL.",
      },
    ],
  },
  {
    title: "Mole Concept and Avogadro Number",
    questions: [
      {
        q: "What is a mole?",
        a: "A mole is the quantity of a substance containing 6.022 × 10²³ particles such as atoms, molecules or ions.",
      },
      {
        q: "What is Avogadro number?",
        a: "The number of particles present in one mole of a substance, 6.022 × 10²³, is called Avogadro number.",
      },
      {
        q: "What is the symbol of Avogadro number?",
        a: "Avogadro number is represented by Nₐ.",
      },
      {
        q: "Who is Avogadro?",
        a: "Amedeo Avogadro was an Italian scientist in whose honour Avogadro number was named.",
      },
      {
        q: "Why is the mole concept important in Chemistry?",
        a: "It helps to measure the quantities of reactants and products accurately in chemical reactions.",
      },
      {
        q: "How many molecules are present in one mole of water?",
        a: "One mole of water contains 6.022 × 10²³ water molecules.",
      },
      {
        q: "What is relative atomic mass?",
        a: "Relative atomic mass is the ratio of the average mass of an atom of an element to 1/12th of the mass of a carbon-12 atom.",
      },
      {
        q: "What is unified atomic mass unit?",
        a: "It is the unit based on 1/12th of the mass of a carbon-12 atom. It is represented by u.",
      },
      {
        q: "Why are the atomic masses of many elements expressed as decimal values?",
        a: "Because the average atomic mass is calculated by considering the masses and natural abundances of the isotopes of the element.",
      },
      {
        q: "What is gram atomic mass?",
        a: "The mass of an element in grams numerically equal to its relative atomic mass is called gram atomic mass. It contains one mole of atoms.",
      },
      {
        q: "How many atoms are present in one gram atomic mass?",
        a: "One gram atomic mass contains 6.022 × 10²³ atoms.",
      },
      {
        q: "Why do one mole quantities of different elements have different masses?",
        a: "The atoms of different elements have different masses. Therefore, one mole of each element has a different mass even though the number of atoms is the same.",
      },
    ],
  },
  {
    title: "Molar Mass and Mole Calculations",
    questions: [
      {
        q: "What is molecular mass?",
        a: "The sum of the atomic masses of all the atoms present in a molecule is called molecular mass.",
      },
      {
        q: "Calculate the molecular mass of carbon dioxide (CO₂).",
        a: "Molecular mass = 12 + (2 × 16) = 44 u.",
      },
      {
        q: "What is gram molecular mass?",
        a: "The molecular mass of a substance expressed in grams is called gram molecular mass. It contains one mole of molecules.",
      },
      {
        q: "What is molar mass?",
        a: "The mass of one mole of a substance expressed in grams is called its molar mass. Its unit is g/mol.",
      },
      {
        q: "Calculate the molecular mass of water (H₂O).",
        a: "Molecular mass = (2 × 1) + 16 = 18 u.",
      },
      {
        q: "Calculate the molecular mass of ammonia (NH₃).",
        a: "Molecular mass = 14 + (3 × 1) = 17 u.",
      },
      {
        q: "Calculate the molecular mass of glucose (C₆H₁₂O₆).",
        a: "Molecular mass = (6 × 12) + (12 × 1) + (6 × 16) = 72 + 12 + 96 = 180 u.",
      },
      {
        q: "Write the formula to calculate the number of moles.",
        a: "Number of moles = Given mass / Molar mass.",
      },
      {
        q: "How many moles are present in 88 g of CO₂?",
        a: "Molar mass of CO₂ = 44 g/mol. Number of moles = 88/44 = 2 mol.",
      },
      {
        q: "How many molecules are present in 2 moles of CO₂?",
        a: "Number of molecules = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴ molecules.",
      },
      {
        q: "What is Dalton?",
        a: "Dalton (Da) is a unit used to express atomic and molecular masses. It is equivalent to the unified atomic mass unit.",
      },
    ],
  },
  {
    title: "Volume of Gases and STP",
    questions: [
      {
        q: "What is STP?",
        a: "STP means Standard Temperature and Pressure. In this chapter, it is taken as 273 K and 1 atm.",
      },
      {
        q: "What is the molar volume of a gas at STP?",
        a: "At STP, one mole of any gas occupies a volume of 22.4 L. This is called molar volume at STP.",
      },
      {
        q: "Write the formula to calculate the number of moles of a gas at STP.",
        a: "Number of moles = Given volume in litres / 22.4 L.",
      },
      {
        q: "What is the volume occupied by 2 moles of a gas at STP?",
        a: "Volume = 2 × 22.4 = 44.8 L.",
      },
      {
        q: "What is the number of molecules in 22.4 L of a gas at STP?",
        a: "22.4 L of a gas at STP represents one mole and contains 6.022 × 10²³ molecules.",
      },
      {
        q: "How many moles are present in 224 L of oxygen gas at STP?",
        a: "Number of moles = 224/22.4 = 10 mol.",
      },
    ],
  },
  {
    title: "Mole Concept and Chemical Equations",
    questions: [
      {
        q: "Write the balanced chemical equation for the formation of water.",
        a: "2H₂ + O₂ → 2H₂O.",
      },
      {
        q: "Express the formation of water in terms of moles.",
        a: "2 mol H₂ + 1 mol O₂ → 2 mol H₂O.",
      },
      {
        q: "Express the formation of water in terms of mass.",
        a: "4 g H₂ + 32 g O₂ → 36 g H₂O.",
      },
      {
        q: "How much water is formed when 40 g of hydrogen reacts completely with oxygen?",
        a: "4 g hydrogen produces 36 g water. Therefore, 40 g hydrogen produces (36/4) × 40 = 360 g water.",
      },
      {
        q: "How much oxygen is required to react completely with 40 g of hydrogen?",
        a: "4 g hydrogen requires 32 g oxygen. Therefore, 40 g hydrogen requires (32/4) × 40 = 320 g oxygen.",
      },
      {
        q: "Write the balanced equation for the formation of ammonia.",
        a: "N₂ + 3H₂ → 2NH₃.",
      },
      {
        q: "Express the formation of ammonia in terms of mass.",
        a: "28 g N₂ + 6 g H₂ → 34 g NH₃.",
      },
      {
        q: "How many moles of nitrogen and hydrogen are required to produce 6 moles of ammonia?",
        a: "According to N₂ + 3H₂ → 2NH₃, 6 moles of ammonia require 3 moles of nitrogen and 9 moles of hydrogen.",
      },
      {
        q: "What happens when 6 moles of nitrogen react with 6 moles of hydrogen?",
        a: "Only 2 moles of nitrogen react with 6 moles of hydrogen to produce 4 moles of ammonia. The remaining nitrogen is 4 moles.",
      },
      {
        q: "Write the balanced equation for the complete combustion of methane.",
        a: "CH₄ + 2O₂ → CO₂ + 2H₂O.",
      },
      {
        q: "Express the combustion of methane in terms of moles.",
        a: "1 mol CH₄ + 2 mol O₂ → 1 mol CO₂ + 2 mol H₂O.",
      },
      {
        q: "Express the combustion of methane in terms of mass.",
        a: "16 g CH₄ + 64 g O₂ → 44 g CO₂ + 36 g H₂O.",
      },
      {
        q: "How much oxygen is required for the complete combustion of 16 g methane?",
        a: "According to the equation, 16 g methane requires 64 g oxygen.",
      },
      {
        q: "What mass of carbon dioxide is produced by the complete combustion of 16 g methane?",
        a: "16 g methane produces 44 g carbon dioxide.",
      },
      {
        q: "Why should the use of fossil fuels be controlled?",
        a: "Burning fossil fuels releases large quantities of carbon dioxide, which contributes to global warming and climate change.",
      },
      {
        q: "Write the equation for the reaction between sulphuric acid and calcium hydroxide.",
        a: "H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O.",
      },
      {
        q: "Write the equation for the reaction between sulphuric acid and baking soda.",
        a: "H₂SO₄ + 2NaHCO₃ → Na₂SO₄ + 2H₂O + 2CO₂.",
      },
      {
        q: "How much calcium hydroxide is required to neutralise 980 kg of sulphuric acid?",
        a: "Molar mass of H₂SO₄ = 98 g/mol and Ca(OH)₂ = 74 g/mol. According to the equation, 98 g H₂SO₄ requires 74 g Ca(OH)₂. Therefore, 980 kg H₂SO₄ requires (74/98) × 980 = 740 kg Ca(OH)₂.",
      },
    ],
  },
];

const topics = [
  "Physical states and properties of gases",
  "Kinetic molecular theory",
  "Volume, pressure and temperature",
  "Boyle's law and P–V graph",
  "Charles's law and V–T graph",
  "Absolute zero and Kelvin scale",
  "Avogadro's law",
  "Combined gas equation",
  "Ideal gas equation",
  "Mole and Avogadro number",
  "Relative atomic mass",
  "Gram atomic mass",
  "Molecular mass and molar mass",
  "Mole calculations",
  "Molar volume at STP",
  "Chemical equations and mole calculations",
];

const formulas = [
  {
    name: "Pressure",
    formula: "P = F/A",
    note: "Pressure = Force / Area",
  },
  {
    name: "Celsius to Kelvin",
    formula: "T = t + 273",
    note: "Temperature conversion",
  },
  {
    name: "Boyle's Law",
    formula: "P₁V₁ = P₂V₂",
    note: "Temperature and mass constant",
  },
  {
    name: "Charles's Law",
    formula: "V₁/T₁ = V₂/T₂",
    note: "Pressure and mass constant",
  },
  {
    name: "Avogadro's Law",
    formula: "V ∝ N",
    note: "Temperature and pressure constant",
  },
  {
    name: "Combined Gas Equation",
    formula: "P₁V₁/T₁ = P₂V₂/T₂",
    note: "For a fixed mass of gas",
  },
  {
    name: "Ideal Gas Equation",
    formula: "PV = nRT",
    note: "R is the universal gas constant",
  },
  {
    name: "Number of Moles",
    formula: "n = m/M",
    note: "Given mass / Molar mass",
  },
  {
    name: "Molecules",
    formula: "N = n × Nₐ",
    note: "Nₐ = 6.022 × 10²³",
  },
  {
    name: "Moles at STP",
    formula: "n = V/22.4",
    note: "Volume in litres",
  },
];

const quickFacts = [
  ["Avogadro number", "6.022 × 10²³"],
  ["Molar volume at STP", "22.4 L"],
  ["STP temperature", "273 K"],
  ["STP pressure", "1 atm"],
  ["1 atm", "1.01325 × 10⁵ Pa"],
  ["SI unit of pressure", "Pascal (Pa)"],
  ["SI unit of volume", "m³"],
  ["Absolute zero", "0 K / −273°C"],
  ["1 L", "1000 mL"],
  ["1 m³", "1000 L"],
];

const configurations = [
  ["O₂", "32 g/mol"],
  ["NH₃", "17 g/mol"],
  ["H₂O", "18 g/mol"],
  ["CO₂", "44 g/mol"],
  ["NO₂", "46 g/mol"],
  ["CH₄", "16 g/mol"],
  ["H₂SO₄", "98 g/mol"],
  ["Ca(OH)₂", "74 g/mol"],
  ["C₆H₁₂O₆", "180 g/mol"],
  ["NaCl", "58.5 g/mol"],
];

const chapters = [
  { name: "Chapter 1 – Periodic Table", href: "/sslc/chemistry/chapter-1" },
  { name: "Chapter 2 – Chemical Bonding", href: "/sslc/chemistry/chapter-2" },
  { name: "Chapter 3 – Periodic Table and Electron Configuration", href: "/sslc/chemistry/chapter-3" },
  { name: "Chapter 4 – Gas Laws and Mole Concept", href: "/sslc/chemistry/chapter-4" },
];

const totalQuestions = sections.reduce(
  (total, section) => total + section.questions.length,
  0
);

export default function ChemistryChapterFourPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="transition hover:text-indigo-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="transition hover:text-indigo-600">
            SSLC
          </Link>
          <span>/</span>
          <Link
            href="/sslc/chemistry"
            className="transition hover:text-indigo-600"
          >
            Chemistry
          </Link>
          <span>/</span>
          <span className="font-semibold text-indigo-700">
            Chapter 4
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-5 text-white shadow-lg shadow-indigo-100 sm:p-7">
              <div className="mb-3 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
                SSLC Chemistry · Chapter 04
              </div>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Gas Laws and Mole Concept
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                Study gas laws, molecular behaviour, mole concept, molar mass,
                gas equations and numerical problems based on the Kerala SSLC
                Chemistry textbook.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  {totalQuestions} Important Questions
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  Complete Chapter Notes
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  Numerical Problems
                </span>
              </div>
            </section>

            <section id="textbook" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                  Textbook Resources
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                  Chapter 4 Textbook
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Access the official Kerala SCERT textbook through the
                  Samagra portal.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="https://samagra.kite.kerala.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <div>
                    <p className="text-sm font-bold text-indigo-900">
                      English Medium
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      SCERT Chemistry Textbook
                    </p>
                  </div>
                  <span className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white group-hover:bg-indigo-700">
                    View PDF ↗
                  </span>
                </a>
                <a
                  href="https://samagra.kite.kerala.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/70 p-4 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <div>
                    <p className="text-sm font-bold text-blue-900">
                      Malayalam Medium
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      SCERT Chemistry Textbook
                    </p>
                  </div>
                  <span className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white group-hover:bg-blue-700">
                    View PDF ↗
                  </span>
                </a>
              </div>
            </section>

            <section id="questions" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                    Exam Preparation
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                    Important Questions and Answers
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Chapter-wise questions with clear answers and explanations.
                  </p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                  {totalQuestions} Questions
                </span>
              </div>

              <div className="space-y-5">
                {sections.map((section, sectionIndex) => (
                  <div key={section.title}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                        {sectionIndex + 1}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-800">
                        {section.title}
                      </h3>
                    </div>
                    <div className="space-y-2">
                      {section.questions.map((item, index) => (
                        <details
                          key={item.q}
                          className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-200"
                        >
                          <summary className="flex cursor-pointer list-none items-start gap-3 p-3.5 [&::-webkit-details-marker]:hidden">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-[10px] font-bold text-indigo-700">
                              {index + 1}
                            </span>
                            <span className="flex-1 text-[13px] font-semibold leading-6 text-slate-800">
                              {item.q}
                            </span>
                            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 group-open:bg-indigo-100 group-open:text-indigo-700">
                              <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                                <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                          </summary>
                          <div className="border-t border-slate-100 bg-indigo-50/40 px-4 py-4 pl-12">
                            <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                              Answer
                            </p>
                            <p className="text-[13px] leading-6 text-slate-700">
                              {item.a}
                            </p>
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="chapter-topics" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                Chapter Summary
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                Chapter Overview and Topics
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                This chapter explains the properties and behaviour of gases
                through gas laws. It also introduces the mole concept and
                shows how it is used to calculate the quantities of substances
                involved in chemical reactions.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {topics.map((topic, index) => (
                  <div
                    key={topic}
                    className="flex items-start gap-2.5 rounded-lg bg-slate-50 p-3"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-[10px] font-bold text-indigo-700">
                      {index + 1}
                    </span>
                    <span className="text-xs font-medium leading-5 text-slate-700">
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                Continue Learning
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                Chemistry Chapter Navigation
              </h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Link
                  href="/sslc/chemistry/chapter-3"
                  className="rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Previous Chapter
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    ← Chapter 3
                  </p>
                </Link>
                <Link
                  href="/sslc/chemistry"
                  className="rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Subject Resources
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    All Chemistry Chapters →
                  </p>
                </Link>
              </div>
            </section>
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-indigo-700 to-blue-600 px-4 py-3.5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100">
                  Chapter Resources
                </p>
                <h2 className="mt-1 text-base font-extrabold">
                  Chapter at a Glance
                </h2>
              </div>
              <div className="space-y-1 p-3">
                <a href="#textbook" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  Textbook PDF <span>↗</span>
                </a>
                <a href="#questions" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  Important Questions & Answers <span>↗</span>
                </a>
                <a href="#chapter-topics" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  Chapter Overview <span>↗</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-3">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="text-xl font-extrabold text-indigo-700">
                    {totalQuestions}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-500">
                    Questions
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xl font-extrabold text-blue-700">
                    {topics.length}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-500">
                    Main Topics
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Important Gas Laws
              </h2>
              <div className="mt-3 space-y-3">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="text-xs font-bold text-indigo-800">
                    Boyle's Law
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-indigo-700">
                    PV = k
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Pressure increases, volume decreases.
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-bold text-blue-800">
                    Charles's Law
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-700">
                    V/T = k
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Volume increases with Kelvin temperature.
                  </p>
                </div>
                <div className="rounded-xl bg-sky-50 p-3">
                  <p className="text-xs font-bold text-sky-800">
                    Avogadro's Law
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-sky-700">
                    V ∝ N
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Volume is proportional to number of molecules.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Important Formulas & Equations
              </h2>
              <div className="mt-3 space-y-2">
                {formulas.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-lg border border-slate-100 p-3"
                  >
                    <p className="text-[11px] font-bold text-slate-700">
                      {item.name}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-indigo-700">
                      {item.formula}
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-slate-500">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Important Numerical Values
              </h2>
              <div className="mt-3 overflow-hidden rounded-lg border border-slate-100">
                {quickFacts.map(([label, value], index) => (
                  <div
                    key={label}
                    className={"flex items-center justify-between gap-2 px-3 py-2.5 " + (index % 2 === 0 ? "bg-slate-50" : "bg-white")}
                  >
                    <span className="text-[11px] text-slate-600">
                      {label}
                    </span>
                    <span className="text-right text-[11px] font-bold text-indigo-700">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Common Molar Masses
              </h2>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                Useful values for numerical problems in this chapter.
              </p>
              <div className="mt-3 space-y-1.5">
                {configurations.map(([formula, mass]) => (
                  <div
                    key={formula}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                  >
                    <span className="text-xs font-bold text-slate-700">
                      {formula}
                    </span>
                    <span className="text-xs font-bold text-indigo-700">
                      {mass}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Important Chemical Equations
              </h2>
              <div className="mt-3 space-y-2">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    Formation of water
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    2H₂ + O₂ → 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    Formation of ammonia
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    N₂ + 3H₂ → 2NH₃
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    Combustion of methane
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    CH₄ + 2O₂ → CO₂ + 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    Neutralisation using lime
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    Neutralisation using baking soda
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    H₂SO₄ + 2NaHCO₃ → Na₂SO₄ + 2H₂O + 2CO₂
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                Chemistry Chapters
              </h2>
              <div className="mt-3 space-y-1.5">
                {chapters.map((chapter) => (
                  <Link
                    key={chapter.href}
                    href={chapter.href}
                    className={"block rounded-lg px-3 py-2.5 text-xs font-semibold transition " + (chapter.href === "/sslc/chemistry/chapter-4" ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-indigo-700")}
                  >
                    {chapter.name}
                  </Link>
                ))}
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4">
                <div className="inline-flex rounded-full bg-red-100 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-red-700">
                  Exam Focus Plus
                </div>
                <h2 className="mt-2 text-base font-extrabold text-slate-900">
                  Learn Better. Score Higher.
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Watch video classes, exam explanations and question-answer
                  discussions for Kerala syllabus students.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-red-700"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                  Subscribe on YouTube
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
              <h2 className="text-sm font-extrabold text-indigo-900">
                Study Tip
              </h2>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Practise numerical problems using the correct units and
                formulas. Always convert Celsius to Kelvin before applying
                Charles's law or the combined gas equation.
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-7 border-t border-slate-200 py-6 text-center">
          <p className="text-xs font-semibold text-slate-600">
            Exam Focus Plus – Kerala School Study Materials
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            SSLC Chemistry · Gas Laws and Mole Concept
          </p>
          <Link
            href="/"
            className="mt-3 inline-block text-xs font-bold text-indigo-600 hover:text-indigo-800"
          >
            Visit Exam Focus Plus →
          </Link>
        </footer>
      </div>
    </main>
  );
}
