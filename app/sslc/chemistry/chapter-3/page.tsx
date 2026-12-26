import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Chemistry Chapter 3 Periodic Table and Electron Configuration Notes & Questions Answers | Kerala Syllabus",
  description:
    "SSLC Chemistry Chapter 3 study materials. Quantum numbers, orbitals, subshell electron configuration, Aufbau principle, periodic table blocks, groups, periods, ionisation enthalpy and characteristics of s, p, d and f block elements.",
  keywords: [
    "SSLC Chemistry Chapter 3",
    "Periodic Table and Electron Configuration",
    "SSLC Chemistry Notes",
    "Quantum Numbers",
    "Subshell Electron Configuration",
    "Aufbau Principle",
    "Periodic Trends",
    "Kerala Syllabus Class 10 Chemistry",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/chemistry/chapter-3",
  },
};

const textbookUrl =
  "https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads2/tbookscmq/eng/10/2/Chemistry_1744349456846_93718318.pdf";

const sections = [
  {
    title: "Quantum Mechanical Model and Quantum Numbers",
    questions: [
      {
        q: "What are orbitals?",
        a: "The regions around the nucleus where there is maximum probability of finding electrons are called orbitals.",
      },
      {
        q: "Why is the Bohr model of an atom considered to have limitations?",
        a: "According to the wave-particle dual nature of electrons and Heisenberg’s Uncertainty Principle, an electron cannot be considered merely as a particle moving along a definite orbit. Hence, the Bohr model has limitations.",
      },
      {
        q: "What is the wave-particle dual nature of electrons?",
        a: "Electrons exhibit both particle nature and wave nature. Louis de Broglie discovered the wave nature of matter.",
      },
      {
        q: "State Heisenberg’s Uncertainty Principle.",
        a: "It is impossible to determine simultaneously the exact position and exact velocity of a fast-moving subatomic particle like an electron.",
      },
      {
        q: "What are quantum numbers?",
        a: "The numbers used to describe the characteristics of orbitals and electrons based on the quantum mechanical model of an atom are called quantum numbers.",
      },
      {
        q: "What is the principal quantum number? What does it represent?",
        a: "The principal quantum number (n) represents the shells or principal energy levels. Its possible values are 1, 2, 3, 4, and so on.",
      },
      {
        q: "What is the azimuthal quantum number?",
        a: "The azimuthal quantum number (l) defines the three-dimensional shape of an orbital and represents the subshells of each shell.",
      },
      {
        q: "What are the possible values of the azimuthal quantum number?",
        a: "The value of l ranges from zero to (n − 1). Therefore, l = 0, 1, 2, ... (n − 1).",
      },
      {
        q: "What is the magnetic quantum number?",
        a: "The magnetic quantum number (m) represents the different orientations of orbitals. For a particular value of l, the number of possible values of m is (2l + 1).",
      },
      {
        q: "How many possible values can the magnetic quantum number have when l = 2?",
        a: "Number of possible values = 2l + 1 = 2 × 2 + 1 = 5. Therefore, a d subshell has five orbitals.",
      },
      {
        q: "How many orbitals are present in s, p, d and f subshells?",
        a: "s subshell – 1 orbital; p subshell – 3 orbitals; d subshell – 5 orbitals; f subshell – 7 orbitals.",
      },
    ],
  },
  {
    title: "Orbitals, Subshells and Electron Capacity",
    questions: [
      {
        q: "What are subshells?",
        a: "Orbitals having definite three-dimensional shapes and oriented in different directions are grouped together and considered as subshells.",
      },
      {
        q: "What are the symbols used to represent subshells?",
        a: "The subshells are represented by s, p, d and f. These symbols are derived from sharp, principal, diffuse and fundamental respectively.",
      },
      {
        q: "How many subshells are present in a particular shell?",
        a: "The number of subshells in a particular shell is equal to the principal quantum number (n).",
      },
      {
        q: "How many orbitals are present in each shell?",
        a: "The total number of orbitals in a shell is n².",
      },
      {
        q: "What is the maximum number of electrons that can be accommodated in each shell?",
        a: "The maximum number of electrons that can be accommodated in a shell is 2n².",
      },
      {
        q: "What is the maximum number of electrons that can be accommodated in one orbital?",
        a: "A maximum of two electrons can be accommodated in each orbital.",
      },
      {
        q: "What is the maximum electron capacity of s, p, d and f subshells?",
        a: "s – 2 electrons; p – 6 electrons; d – 10 electrons; f – 14 electrons.",
      },
      {
        q: "How many orbitals and electrons can be accommodated in K, L, M and N shells?",
        a: "K shell: 1 orbital, 2 electrons. L shell: 4 orbitals, 8 electrons. M shell: 9 orbitals, 18 electrons. N shell: 16 orbitals, 32 electrons.",
      },
      {
        q: "What is the relation between the number of orbitals and the principal quantum number?",
        a: "The total number of orbitals in a shell is equal to the square of the principal quantum number: n².",
      },
    ],
  },
  {
    title: "Filling of Electrons in Subshells",
    questions: [
      {
        q: "What is subshell electron configuration?",
        a: "The arrangement of electrons in the subshells of an atom in the increasing order of their energy is called subshell electron configuration.",
      },
      {
        q: "What is the increasing order of energy of K, L, M and N shells?",
        a: "The energy of shells increases in the order K < L < M < N.",
      },
      {
        q: "What is the increasing order of energy of subshells in the same shell?",
        a: "The energy of subshells increases in the order s < p < d < f.",
      },
      {
        q: "What is the rule used to determine the increasing order of energy of subshells?",
        a: "The energy of subshells increases in the ascending order of their (n + l) values.",
      },
      {
        q: "What happens when two subshells have the same (n + l) value?",
        a: "When two subshells have the same (n + l) value, the subshell with the higher principal quantum number (n) has greater energy.",
      },
      {
        q: "Which has greater energy, 1s or 2s?",
        a: "1s: n + l = 1 + 0 = 1. 2s: n + l = 2 + 0 = 2. Therefore, 2s has greater energy.",
        eq: "1s < 2s",
      },
      {
        q: "Which has greater energy, 2p or 3s?",
        a: "Both have the same n + l value of 3. Since 3s has a higher n value, 3s has greater energy.",
        eq: "2p < 3s",
      },
      {
        q: "Which subshell is filled first, 3d or 4s?",
        a: "3d has n + l = 3 + 2 = 5. 4s has n + l = 4 + 0 = 4. Therefore, 4s has lower energy and is filled first.",
        eq: "4s < 3d",
      },
      {
        q: "Write the increasing order of energy of the first few subshells.",
        a: "The subshells are filled in the increasing order of energy as shown below.",
        eq: "1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s",
      },
      {
        q: "Why is 4s filled before 3d?",
        a: "The (n + l) value of 4s is 4, whereas that of 3d is 5. Hence, 4s has lower energy and gets filled before 3d.",
      },
    ],
  },
  {
    title: "Electron Configuration of Elements",
    questions: [
      {
        q: "Write the subshell electron configuration of hydrogen and helium.",
        a: "Hydrogen has one electron and helium has two electrons.",
        eq: "H: 1s¹\nHe: 1s²",
      },
      {
        q: "Write the subshell electron configuration of lithium.",
        a: "Lithium has three electrons. The electrons are filled in 1s and 2s subshells.",
        eq: "Li: 1s² 2s¹",
      },
      {
        q: "Write the subshell electron configuration of carbon, nitrogen, oxygen and fluorine.",
        a: "The configurations are written by filling the subshells in the increasing order of energy.",
        eq: "C: 1s² 2s² 2p²\nN: 1s² 2s² 2p³\nO: 1s² 2s² 2p⁴\nF: 1s² 2s² 2p⁵",
      },
      {
        q: "Write the subshell electron configuration of neon.",
        a: "Neon has 10 electrons. Its 1s and 2s subshells are completely filled, and the 2p subshell also contains its maximum number of electrons.",
        eq: "Ne: 1s² 2s² 2p⁶",
      },
      {
        q: "Write the subshell electron configuration of sodium.",
        a: "Sodium has 11 electrons. Its last electron is added to the 3s subshell.",
        eq: "Na: 1s² 2s² 2p⁶ 3s¹",
      },
      {
        q: "Write the subshell electron configuration of magnesium.",
        a: "Magnesium has 12 electrons. Two electrons occupy the 3s subshell.",
        eq: "Mg: 1s² 2s² 2p⁶ 3s²",
      },
      {
        q: "Write the subshell electron configuration of potassium.",
        a: "Potassium has 19 electrons. After the 3p subshell is filled, the next electron enters the 4s subshell.",
        eq: "K: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹",
      },
      {
        q: "Write the shell-wise electron configuration of potassium.",
        a: "Potassium contains 19 electrons distributed among four shells.",
        eq: "K: 2, 8, 8, 1",
      },
      {
        q: "Write the shell-wise and subshell-wise electron configuration of calcium.",
        a: "Calcium has 20 electrons. Its 4s subshell contains two electrons.",
        eq: "Shell-wise: 2, 8, 8, 2\nSubshell-wise: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
      },
      {
        q: "Write the subshell electron configuration of scandium.",
        a: "Scandium has 21 electrons. The 4s subshell is filled before the 3d subshell.",
        eq: "Sc: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹",
      },
      {
        q: "Write the subshell electron configurations of titanium and vanadium.",
        a: "The electrons are filled in the 3d subshell after the 4s subshell is filled.",
        eq: "Ti: [Ar] 3d² 4s²\nV: [Ar] 3d³ 4s²",
      },
      {
        q: "What is the noble gas notation of electron configuration?",
        a: "In this method, the symbol of the noble gas preceding an element is written in square brackets, followed by the configuration of the remaining subshells.",
      },
      {
        q: "Write the noble gas notation of sodium and potassium.",
        a: "Neon precedes sodium, and argon precedes potassium.",
        eq: "Na: [Ne] 3s¹\nK: [Ar] 4s¹",
      },
      {
        q: "Why does chromium show an anomalous electron configuration?",
        a: "A half-filled d subshell (d⁵) is more stable than other partially filled configurations. Hence, one electron from 4s enters 3d.",
        eq: "Cr: [Ar] 3d⁵ 4s¹",
      },
      {
        q: "Why does copper show an anomalous electron configuration?",
        a: "A completely filled d subshell (d¹⁰) is more stable. Hence, one electron from 4s enters 3d.",
        eq: "Cu: [Ar] 3d¹⁰ 4s¹",
      },
      {
        q: "Which d subshell configurations are comparatively more stable?",
        a: "Half-filled d⁵ and completely filled d¹⁰ configurations are comparatively more stable.",
        eq: "d⁵ and d¹⁰",
      },
    ],
  },
  {
    title: "Blocks, Periods and Groups",
    questions: [
      {
        q: "How are elements classified into s, p, d and f blocks?",
        a: "Elements are classified into blocks according to the subshell to which the last electron is added.",
      },
      {
        q: "Which groups are included in the s block?",
        a: "Groups 1 and 2 belong to the s block. Hydrogen and helium are also s block elements.",
      },
      {
        q: "Which groups are included in the p block?",
        a: "Groups 13 to 18 belong to the p block.",
      },
      {
        q: "Which groups are included in the d block?",
        a: "Groups 3 to 12 belong to the d block.",
      },
      {
        q: "Where are f block elements placed in the periodic table?",
        a: "The f block elements are placed at the bottom of the periodic table in two separate rows.",
      },
      {
        q: "How can the period number of an element be found from its subshell electron configuration?",
        a: "The period number is equal to the highest principal shell number (n) present in its subshell electron configuration.",
      },
      {
        q: "How can the group number of s block elements be determined?",
        a: "The group number of s block elements is equal to the number of electrons in the outermost s subshell.",
      },
      {
        q: "How can the group number of p block elements be determined?",
        a: "The group number is obtained by adding 10 to the total number of electrons in the outermost s and p subshells.",
      },
      {
        q: "How can the group number of d block elements be determined?",
        a: "The group number is equal to the sum of the number of electrons in the outermost s subshell and the number of electrons in the preceding d subshell.",
      },
      {
        q: "What is the relation between the last filled subshell and the block of an element?",
        a: "The subshell to which the last electron is added determines the block to which the element belongs.",
      },
    ],
  },
  {
    title: "Periodic Trends – Ionisation Enthalpy",
    questions: [
      {
        q: "What is ionisation enthalpy?",
        a: "Ionisation enthalpy is the minimum amount of energy required to remove the most loosely bound electron from the outermost shell of an isolated gaseous atom.",
      },
      {
        q: "How does ionisation enthalpy change on moving down a group?",
        a: "Ionisation enthalpy decreases on moving down a group because the number of shells increases and the attractive force of the nucleus on the outermost electrons decreases.",
      },
      {
        q: "How does ionisation enthalpy change from left to right across a period?",
        a: "Ionisation enthalpy generally increases from left to right across a period because nuclear charge increases while the number of shells remains the same.",
      },
      {
        q: "Why does ionisation enthalpy decrease down a group even though nuclear charge increases?",
        a: "The increase in the number of shells overcomes the effect of increasing nuclear charge. The outermost electrons experience less effective attraction and can be removed more easily.",
      },
      {
        q: "Why does ionisation enthalpy increase across a period?",
        a: "The number of shells remains unchanged, but nuclear charge increases. Therefore, the attraction between the nucleus and outermost electrons increases.",
      },
      {
        q: "Which elements have comparatively low ionisation enthalpy?",
        a: "Caesium and francium have very low ionisation enthalpy.",
      },
      {
        q: "Which block generally has lower ionisation enthalpy?",
        a: "The s block elements generally have lower ionisation enthalpy than elements of other blocks.",
      },
    ],
  },
  {
    title: "Characteristics of s and p Block Elements",
    questions: [
      {
        q: "Which elements belong to the s block?",
        a: "Alkali metals and alkaline earth metals belong to the s block. Hydrogen and helium are also s block elements.",
      },
      {
        q: "What are the valence shell electron configurations of group 1 and group 2 elements?",
        a: "Group 1 elements have ns¹ configuration, while group 2 elements have ns² configuration.",
        eq: "Group 1: ns¹\nGroup 2: ns²",
      },
      {
        q: "What happens to the outermost s electrons during chemical reactions of s block elements?",
        a: "The electrons in the outermost s subshell are generally donated during chemical reactions.",
      },
      {
        q: "What are the oxidation states of group 1 and group 2 elements?",
        a: "Group 1 elements generally show +1 oxidation state, while group 2 elements show +2 oxidation state.",
        eq: "Group 1: +1\nGroup 2: +2",
      },
      {
        q: "What are the general characteristics of s block elements?",
        a: "They are generally metals, mostly exist in solid state and usually form compounds by donating their outermost s electrons.",
      },
      {
        q: "Why can caesium exist in the liquid state on warm days?",
        a: "Caesium has a very low melting point of about 28.4°C. Hence, it may exist in the liquid state on warm days.",
      },
      {
        q: "What are the characteristics of p block elements?",
        a: "p block elements include metals, non-metals and metalloids. They occur in solid, liquid and gaseous states and may exhibit both positive and negative oxidation states.",
      },
      {
        q: "Which groups belong to the p block?",
        a: "Groups 13 to 18 belong to the p block.",
      },
      {
        q: "How do the oxidation states of p block elements differ from those of s block elements?",
        a: "p block elements can exhibit both positive and negative oxidation states, whereas s block elements generally show positive oxidation states.",
      },
    ],
  },
  {
    title: "Characteristics of d Block Elements",
    questions: [
      {
        q: "What are d block elements known as?",
        a: "d block elements are known as transition elements.",
      },
      {
        q: "Where are d block elements placed in the periodic table?",
        a: "They are placed in groups 3 to 12 of the periodic table.",
      },
      {
        q: "Why are d block elements called transition elements?",
        a: "The electrons are gradually filled in the penultimate d subshell. Hence, they are known as transition elements.",
      },
      {
        q: "What is the general outermost electron configuration of d block elements?",
        a: "The general outermost electron configuration is (n − 1)d¹⁻¹⁰ ns¹⁻².",
        eq: "(n − 1)d¹⁻¹⁰ ns¹⁻²",
      },
      {
        q: "Why do transition elements show variable oxidation states?",
        a: "There is only a slight energy difference between the outermost s subshell and the penultimate d subshell. Therefore, electrons from both subshells can take part in chemical reactions.",
      },
      {
        q: "What are the oxidation states of iron in FeCl₂ and FeCl₃?",
        a: "In FeCl₂, iron has +2 oxidation state. In FeCl₃, iron has +3 oxidation state.",
        eq: "FeCl₂: Fe²⁺\nFeCl₃: Fe³⁺",
      },
      {
        q: "Why are compounds of transition elements generally coloured?",
        a: "The presence of ions of transition elements or ions containing transition elements is generally responsible for the colour of their compounds.",
      },
      {
        q: "Give examples of coloured compounds of transition elements.",
        a: "Copper sulphate, potassium permanganate and potassium dichromate are examples.",
        eq: "CuSO₄·5H₂O\nKMnO₄\nK₂Cr₂O₇",
      },
      {
        q: "Why are zinc compounds generally colourless?",
        a: "Zinc compounds are generally colourless because zinc has a completely filled d subshell.",
      },
      {
        q: "Why are zinc, cadmium and mercury called pseudo transition elements?",
        a: "These group 12 elements do not show all the general characteristics of transition elements. Hence, they are known as pseudo transition elements.",
      },
    ],
  },
  {
    title: "Characteristics of f Block Elements",
    questions: [
      {
        q: "Where are f block elements located in the periodic table?",
        a: "They are placed in two separate rows at the bottom of the periodic table.",
      },
      {
        q: "Why are f block elements known as inner transition elements?",
        a: "In f block elements, electrons are filled in the anti-penultimate shell. Hence, they are known as inner transition elements.",
      },
      {
        q: "What are lanthanoids and actinoids?",
        a: "The f block elements of the 6th period are called lanthanoids, while those of the 7th period are called actinoids.",
      },
      {
        q: "What are the characteristics of actinoids?",
        a: "Actinoids show variable oxidation states. They are radioactive, and the series includes man-made elements.",
      },
      {
        q: "Mention some uses of f block elements.",
        a: "Certain isotopes of uranium, thorium and plutonium are used as nuclear reactor fuels. Neodymium is used to make strong magnets. Cerium and lanthanum are used as catalysts in the petroleum industry.",
      },
      {
        q: "What are rare earth elements?",
        a: "Rare earth elements consist of 17 elements, including 15 lanthanoids along with scandium and yttrium.",
      },
      {
        q: "Why are rare earth elements difficult to extract?",
        a: "They are scattered on the Earth's surface and are not generally found in large quantities in one particular region. Hence, extracting them from ores is challenging.",
      },
      {
        q: "Mention some applications of rare earth elements.",
        a: "They are used in computers, LCD screens, mobile phones, renewable energy sources and batteries.",
      },
    ],
  },
];

const quickFacts = [
  ["Principal quantum number", "Represents shells or principal energy levels."],
  ["Azimuthal quantum number", "Defines the shape of orbitals and represents subshells."],
  ["Magnetic quantum number", "Represents the orientation of orbitals."],
  ["Number of orbitals", "Total orbitals in a shell = n²."],
  ["Maximum electrons", "Maximum electrons in a shell = 2n²."],
  ["Electron capacity", "Each orbital can accommodate a maximum of 2 electrons."],
  ["Energy order", "Subshell energy increases in the order s < p < d < f."],
  ["Ionisation enthalpy", "Decreases down a group and generally increases across a period."],
];

const equations = [
  ["Number of orbitals in a shell", "n²"],
  ["Maximum electrons in a shell", "2n²"],
  ["Number of orbitals in a subshell", "2l + 1"],
  ["Maximum electrons in a subshell", "2(2l + 1)"],
  ["s subshell capacity", "2 electrons"],
  ["p subshell capacity", "6 electrons"],
  ["d subshell capacity", "10 electrons"],
  ["f subshell capacity", "14 electrons"],
  ["Energy comparison rule", "Increasing order of (n + l)"],
  ["Same (n + l) value", "Higher n value = higher energy"],
];

const orbitalTable = [
  ["s", "0", "1", "2"],
  ["p", "1", "3", "6"],
  ["d", "2", "5", "10"],
  ["f", "3", "7", "14"],
];

const shellTable = [
  ["K", "1", "1", "2"],
  ["L", "2", "4", "8"],
  ["M", "3", "9", "18"],
  ["N", "4", "16", "32"],
];

const energyOrder = [
  "1s",
  "2s",
  "2p",
  "3s",
  "3p",
  "4s",
  "3d",
  "4p",
  "5s",
  "4d",
  "5p",
  "6s",
  "4f",
  "5d",
  "6p",
  "7s",
];

const configurations = [
  ["H", "1", "1s¹"],
  ["He", "2", "1s²"],
  ["Li", "3", "1s² 2s¹"],
  ["Be", "4", "1s² 2s²"],
  ["B", "5", "1s² 2s² 2p¹"],
  ["C", "6", "1s² 2s² 2p²"],
  ["N", "7", "1s² 2s² 2p³"],
  ["O", "8", "1s² 2s² 2p⁴"],
  ["F", "9", "1s² 2s² 2p⁵"],
  ["Ne", "10", "1s² 2s² 2p⁶"],
  ["Na", "11", "[Ne] 3s¹"],
  ["Mg", "12", "[Ne] 3s²"],
  ["K", "19", "[Ar] 4s¹"],
  ["Ca", "20", "[Ar] 4s²"],
  ["Sc", "21", "[Ar] 3d¹ 4s²"],
  ["Ti", "22", "[Ar] 3d² 4s²"],
  ["V", "23", "[Ar] 3d³ 4s²"],
  ["Cr", "24", "[Ar] 3d⁵ 4s¹"],
  ["Fe", "26", "[Ar] 3d⁶ 4s²"],
  ["Cu", "29", "[Ar] 3d¹⁰ 4s¹"],
  ["Zn", "30", "[Ar] 3d¹⁰ 4s²"],
];

const blockTable = [
  ["s block", "Groups 1 and 2", "Last electron enters s subshell"],
  ["p block", "Groups 13–18", "Last electron enters p subshell"],
  ["d block", "Groups 3–12", "Last electron enters d subshell"],
  ["f block", "Two bottom rows", "Last electron enters f subshell"],
];

const periodicTrends = [
  ["Down a group", "Number of shells increases", "Ionisation enthalpy decreases"],
  ["Across a period", "Nuclear charge increases; shells remain the same", "Ionisation enthalpy generally increases"],
];

const subjects = [
  ["Physics", "/sslc/physics"],
  ["Chemistry", "/sslc/chemistry"],
  ["Biology", "/sslc/biology"],
  ["Mathematics", "/sslc/maths"],
  ["Social Science", "/sslc/social-science"],
  ["English", "/sslc/english"],
  ["Malayalam 1", "/sslc/malayalam-1"],
  ["Malayalam 2", "/sslc/malayalam-2"],
  ["Hindi", "/sslc/hindi"],
];

const totalQuestions = sections.reduce(
  (total, section) => total + section.questions.length,
  0
);

export default function ChemistryChapter3Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="hover:text-indigo-600">
            SSLC
          </Link>
          <span>/</span>
          <Link href="/sslc/chemistry" className="hover:text-indigo-600">
            Chemistry
          </Link>
          <span>/</span>
          <span className="font-medium text-indigo-700">
            Chapter 3
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 px-5 py-6 text-white shadow-md sm:px-7">
              <div className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-100">
                SSLC CHEMISTRY • CHAPTER 3
              </div>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Periodic Table and Electron Configuration
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100">
                Study quantum numbers, orbitals, subshell electron
                configuration, periodic table blocks, groups, periods and
                periodic trends with important questions and answers.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  Chapter 3
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  {sections.length} Study Sections
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  {totalQuestions} Questions & Answers
                </span>
              </div>
            </section>

            <section
              id="textbook"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    SCERT TEXTBOOK
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Chemistry Standard X – English Medium
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Part 2 • Chapter 3 • PDF
                  </p>
                </div>
                <a
                  href={textbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  View / Download PDF
                </a>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Refer to the SCERT Kerala Standard 10 Chemistry textbook for
                detailed explanations, activities, illustrations and exercises.
              </p>
            </section>

            <section
              id="questions"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    STUDY & PRACTICE
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    Important Questions and Answers
                  </h2>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {totalQuestions} Questions
                </span>
              </div>

              {sections.map((section, sectionIndex) => (
                <div
                  key={section.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-center gap-3 border-b border-indigo-100 bg-indigo-50/80 px-4 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                      {sectionIndex + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-indigo-950 sm:text-base">
                        {section.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-indigo-600">
                        {section.questions.length} Questions
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {section.questions.map((item, questionIndex) => (
                      <details
                        key={questionIndex}
                        className="group"
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3.5 transition hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-indigo-700">
                            {questionIndex + 1}
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-semibold leading-6 text-slate-800">
                            {item.q}
                          </span>
                          <span className="mt-1 text-indigo-600 transition group-open:rotate-180">
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path
                                d="m5 7.5 5 5 5-5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </summary>
                        <div className="border-t border-slate-100 bg-slate-50/80 px-4 py-4 pl-13">
                          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-700">
                            Answer
                          </p>
                          <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
                            {item.a}
                          </p>
                          {item.eq && (
                            <div className="mt-3 overflow-x-auto rounded-xl border border-indigo-100 bg-white p-3">
                              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-indigo-600">
                                Equation / Configuration
                              </p>
                              <p className="whitespace-pre-line font-mono text-sm font-semibold leading-7 text-indigo-950">
                                {item.eq}
                              </p>
                            </div>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section
              id="chapter-topics"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                CHAPTER OVERVIEW
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Topics Covered in This Chapter
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The periodic table helps us understand the arrangement and
                properties of elements. This chapter explains the quantum
                mechanical model of atoms, electron configurations and the
                relationship between electronic configuration and the
                position of elements in the periodic table.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "Quantum mechanical model of atom",
                  "Principal, azimuthal and magnetic quantum numbers",
                  "Orbitals and subshells",
                  "Electron capacity of shells and subshells",
                  "Filling of electrons in increasing energy order",
                  "Electron configuration of elements",
                  "Exceptional configurations of chromium and copper",
                  "Identification of blocks, groups and periods",
                  "Periodic trend in ionisation enthalpy",
                  "Characteristics of s and p block elements",
                  "Characteristics of d block elements",
                  "Characteristics of f block elements",
                ].map((topic, index) => (
                  <div
                    key={topic}
                    className="flex items-start gap-2 rounded-xl bg-slate-50 p-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-[11px] font-bold text-indigo-700">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium leading-5 text-slate-700">
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Electron Configuration – Practice Table
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Important electron configurations for selected elements.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[440px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-indigo-50 text-indigo-950">
                      <th className="rounded-l-lg px-3 py-2.5 font-bold">
                        Element
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        Atomic Number
                      </th>
                      <th className="rounded-r-lg px-3 py-2.5 font-bold">
                        Subshell Configuration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {configurations.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="px-3 py-2.5 font-bold text-indigo-700">
                          {row[0]}
                        </td>
                        <td className="px-3 py-2.5 text-slate-600">
                          {row[1]}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs text-slate-700">
                          {row[2]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Chapter Navigation
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/sslc/chemistry/chapter-2"
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-xs font-semibold text-slate-500">
                    PREVIOUS CHAPTER
                  </p>
                  <p className="mt-1 text-sm font-bold text-indigo-700">
                    ← Chapter 2: Chemical Reactions of Organic Compounds
                  </p>
                </Link>
                <Link
                  href="/sslc/chemistry"
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-xs font-semibold text-slate-500">
                    CHEMISTRY RESOURCES
                  </p>
                  <p className="mt-1 text-sm font-bold text-indigo-700">
                    All Chemistry Chapters →
                  </p>
                </Link>
              </div>
            </section>
          </div>

          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Chapter at a Glance
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="text-2xl font-extrabold text-indigo-700">
                    03
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Chapter Number
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-2xl font-extrabold text-blue-700">
                    {totalQuestions}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Questions & Answers
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href="#textbook"
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 font-medium text-slate-700 hover:bg-indigo-50"
                >
                  Textbook PDF <span className="text-indigo-600">↗</span>
                </a>
                <a
                  href="#questions"
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 font-medium text-slate-700 hover:bg-indigo-50"
                >
                  Important Q&A <span className="text-indigo-600">↗</span>
                </a>
                <a
                  href="#chapter-topics"
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 font-medium text-slate-700 hover:bg-indigo-50"
                >
                  Chapter Topics <span className="text-indigo-600">↗</span>
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Important Concepts
              </h2>
              <div className="mt-3 space-y-3">
                {quickFacts.map(([heading, description]) => (
                  <div
                    key={heading}
                    className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                  >
                    <h3 className="text-sm font-bold text-indigo-700">
                      {heading}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Important Formulas & Rules
              </h2>
              <div className="mt-3 space-y-2">
                {equations.map(([label, equation]) => (
                  <div
                    key={label}
                    className="rounded-lg bg-slate-50 p-3"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-indigo-800">
                      {equation}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Subshell Details
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-center text-xs">
                  <thead>
                    <tr className="bg-indigo-50 text-indigo-950">
                      <th className="px-2 py-2 text-left">Subshell</th>
                      <th className="px-2 py-2">l</th>
                      <th className="px-2 py-2">Orbitals</th>
                      <th className="px-2 py-2">Electrons</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orbitalTable.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-b border-slate-100"
                      >
                        {row.map((cell, index) => (
                          <td
                            key={index}
                            className={
                              index === 0
                                ? "px-2 py-2 text-left font-bold text-indigo-700"
                                : "px-2 py-2 text-slate-700"
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Maximum electrons in a subshell = 2(2l + 1).
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Shell Capacity
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-center text-xs">
                  <thead>
                    <tr className="bg-indigo-50 text-indigo-950">
                      <th className="px-2 py-2 text-left">Shell</th>
                      <th className="px-2 py-2">n</th>
                      <th className="px-2 py-2">Orbitals</th>
                      <th className="px-2 py-2">Electrons</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shellTable.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-b border-slate-100"
                      >
                        {row.map((cell, index) => (
                          <td
                            key={index}
                            className={
                              index === 0
                                ? "px-2 py-2 text-left font-bold text-indigo-700"
                                : "px-2 py-2 text-slate-700"
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Shell capacity = 2n²
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Increasing Order of Subshell Energy
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Electron filling order based on the (n + l) rule.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {energyOrder.map((item, index) => (
                  <span
                    key={item}
                    className="rounded-lg bg-indigo-50 px-2.5 py-1.5 font-mono text-xs font-bold text-indigo-800"
                  >
                    {item}
                    {index < energyOrder.length - 1 && (
                      <span className="ml-2 text-indigo-400">→</span>
                    )}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Periodic Table Blocks
              </h2>
              <div className="mt-3 space-y-2">
                {blockTable.map(([block, groups, description]) => (
                  <div
                    key={block}
                    className="rounded-lg bg-slate-50 p-3"
                  >
                    <p className="text-sm font-bold text-indigo-700">
                      {block}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {groups}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Periodic Trend – Ionisation Enthalpy
              </h2>
              <div className="mt-3 space-y-3">
                {periodicTrends.map(([direction, reason, result]) => (
                  <div
                    key={direction}
                    className="rounded-xl bg-slate-50 p-3"
                  >
                    <p className="text-sm font-bold text-indigo-700">
                      {direction}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {reason}
                    </p>
                    <p className="mt-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-emerald-700">
                      {result}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Quick Revision
              </h2>
              <div className="mt-3 space-y-2 text-sm">
                <div className="rounded-lg bg-indigo-50 p-3">
                  <p className="font-bold text-indigo-800">
                    s block
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Groups 1 and 2 • ns¹ and ns²
                  </p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3">
                  <p className="font-bold text-blue-800">
                    p block
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Groups 13 to 18
                  </p>
                </div>
                <div className="rounded-lg bg-violet-50 p-3">
                  <p className="font-bold text-violet-800">
                    d block
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Groups 3 to 12 • Transition elements
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50 p-3">
                  <p className="font-bold text-emerald-800">
                    f block
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Lanthanoids and actinoids • Inner transition elements
                  </p>
                </div>
                <div className="rounded-lg bg-amber-50 p-3">
                  <p className="font-bold text-amber-800">
                    Stable d configurations
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Chromium: 3d⁵ 4s¹ • Copper: 3d¹⁰ 4s¹
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Other SSLC Subjects
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {subjects.map(([name, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition hover:border-indigo-300 hover:bg-indigo-50 ${
                      name === "Chemistry"
                        ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-950 to-blue-800 p-5 text-white shadow-sm">
              <p className="text-xs font-bold tracking-widest text-indigo-200">
                EXAM FOCUS PLUS
              </p>
              <h2 className="mt-2 text-xl font-extrabold leading-snug">
                Your Exams. Your Preparation. Your Success.
              </h2>
              <p className="mt-2 text-sm leading-6 text-indigo-100">
                Find Kerala syllabus study materials, notes, question papers
                and exam updates in one place.
              </p>
              <Link
                href="/"
                className="mt-4 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 transition hover:bg-indigo-50"
              >
                Visit Exam Focus Plus →
              </Link>
            </section>

            <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600">
                  ▶
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  Video Classes
                </h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Learn better with video lessons, exam explanations and
                question paper discussions on our YouTube channel.
              </p>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                Watch on YouTube →
              </a>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="text-sm font-bold text-amber-900">
                Study Tip
              </h2>
              <p className="mt-2 text-sm leading-6 text-amber-900/80">
                Practise writing electron configurations without looking at
                the textbook. Give special attention to quantum numbers,
                electron capacity, the (n + l) rule, chromium and copper
                configurations, and the methods used to find blocks, periods
                and group numbers.
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-8 border-t border-slate-200 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-indigo-600">
              Home
            </Link>
            <Link href="/sslc" className="hover:text-indigo-600">
              SSLC
            </Link>
            <Link href="/sslc/chemistry" className="hover:text-indigo-600">
              Chemistry
            </Link>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Exam Focus Plus. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}