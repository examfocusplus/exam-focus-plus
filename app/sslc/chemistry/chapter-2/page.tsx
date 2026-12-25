
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Chemistry Chapter 2 Chemical Reactions of Organic Compounds Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Chemistry Chapter 2 Chemical Reactions of Organic Compounds. Learn substitution, addition, polymerisation, thermal cracking, combustion, alcohols, esters and important questions and answers.",
  keywords: [
    "SSLC Chemistry Chapter 2",
    "Chemical Reactions of Organic Compounds",
    "SSLC Chemistry Notes",
    "Kerala Syllabus Class 10 Chemistry",
    "Organic Chemistry Questions and Answers",
    "Polymerisation",
    "Substitution Reaction",
    "Addition Reaction",
    "SSLC Chemistry English Medium",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/chemistry/chapter-2",
  },
};

const textbookUrl =
  "https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads2/tbookscmq/eng/10/2/Chemistry_1744349699750_895630016.pdf";

const sections = [
  {
    title: "Basic Concepts and Substitution Reactions",
    questions: [
      {
        q: "What are organic reactions?",
        a: "Organic reactions are chemical reactions involving carbon compounds.",
      },
      {
        q: "Name the major types of organic reactions.",
        a: "Substitution reactions, addition reactions, combustion, thermal cracking and polymerisation.",
      },
      {
        q: "What is a substitution reaction?",
        a: "A substitution reaction is a chemical reaction in which an atom or group of atoms in a compound is replaced by another atom or group of atoms.",
      },
      {
        q: "What happens when methane reacts with chlorine in the presence of sunlight?",
        a: "One hydrogen atom in methane is replaced by a chlorine atom to form chloromethane and hydrogen chloride.",
        eq: "CH₄ + Cl₂ → CH₃Cl + HCl",
      },
      {
        q: "Which atom replaces hydrogen in methane during its reaction with chlorine?",
        a: "A chlorine atom replaces a hydrogen atom.",
      },
      {
        q: "What is the IUPAC name of CH₃Cl?",
        a: "Chloromethane.",
      },
      {
        q: "Write the products formed in the successive substitution of hydrogen atoms in methane by chlorine.",
        a: "Chloromethane (CH₃Cl), dichloromethane (CH₂Cl₂), trichloromethane (CHCl₃) and tetrachloromethane (CCl₄).",
      },
      {
        q: "Write the chemical equation for the formation of dichloromethane from chloromethane.",
        a: "CH₃Cl + Cl₂ → CH₂Cl₂ + HCl (in sunlight).",
        eq: "CH₃Cl + Cl₂ → CH₂Cl₂ + HCl",
      },
      {
        q: "What are the products when ethane reacts with chlorine in sunlight?",
        a: "Chloroethane and hydrogen chloride are formed.",
        eq: "C₂H₆ + Cl₂ → C₂H₅Cl + HCl",
      },
      {
        q: "Why is the reaction of methane with chlorine called a substitution reaction?",
        a: "Because a hydrogen atom in methane is replaced by a chlorine atom.",
      },
    ],
  },
  {
    title: "Addition Reactions",
    questions: [
      {
        q: "Which of the following are unsaturated hydrocarbons: CH₄, CH₂=CH₂, CH≡CH?",
        a: "CH₂=CH₂ and CH≡CH are unsaturated hydrocarbons because they contain multiple bonds.",
      },
      {
        q: "Write the IUPAC names of CH₄, CH₂=CH₂ and CH≡CH.",
        a: "Methane, ethene and ethyne respectively.",
      },
      {
        q: "What is an addition reaction?",
        a: "An addition reaction is a reaction in which an unsaturated organic compound containing a double or triple bond combines with other molecules to form a saturated compound.",
      },
      {
        q: "What happens to the double bond in ethene when it reacts with hydrogen?",
        a: "The double bond changes into a single bond.",
      },
      {
        q: "What is the product formed when ethene reacts with hydrogen in the presence of nickel?",
        a: "Ethane is formed.",
        eq: "CH₂=CH₂ + H₂ → CH₃-CH₃",
      },
      {
        q: "What is the role of nickel in the addition of hydrogen to ethene?",
        a: "Nickel acts as a catalyst.",
      },
      {
        q: "Write the equation for the addition of hydrogen to ethyne.",
        a: "Ethyne reacts with hydrogen to form ethene when one molecule of hydrogen is added.",
        eq: "HC≡CH + H₂ → CH₂=CH₂",
      },
      {
        q: "Write the equation for the addition of chlorine to ethene.",
        a: "Ethene reacts with chlorine to form 1,2-dichloroethane.",
        eq: "CH₂=CH₂ + Cl₂ → CH₂Cl-CH₂Cl",
      },
      {
        q: "What is the product formed when propene reacts with hydrogen?",
        a: "Propane is formed.",
        eq: "CH₃-CH=CH₂ + H₂ → CH₃-CH₂-CH₃",
      },
      {
        q: "What is the product formed when ethene reacts with hydrogen chloride?",
        a: "Chloroethane is formed.",
        eq: "CH₂=CH₂ + HCl → CH₃-CH₂Cl",
      },
    ],
  },
  {
    title: "Polymerisation",
    questions: [
      {
        q: "What is polymerisation?",
        a: "Polymerisation is the process by which simple molecules join together to form large, complex molecules.",
      },
      {
        q: "What are monomers?",
        a: "The simple molecules that join together during polymerisation are called monomers.",
      },
      {
        q: "What are polymers?",
        a: "The large complex molecules formed by the joining of monomers are called polymers.",
      },
      {
        q: "What are the two main types of polymers based on the method of polymerisation?",
        a: "Addition polymers and condensation polymers.",
      },
      {
        q: "What are addition polymers?",
        a: "Addition polymers are formed by the repeated addition of monomer molecules.",
      },
      {
        q: "What are the monomer and polymer in the formation of polythene?",
        a: "Ethene is the monomer and polythene (polyethene) is the polymer.",
        eq: "nCH₂=CH₂ → [-CH₂-CH₂-]ₙ",
      },
      {
        q: "What is the monomer of PVC?",
        a: "Vinyl chloride (chloroethene) is the monomer of PVC.",
        eq: "nCH₂=CHCl → [-CH₂-CHCl-]ₙ",
      },
      {
        q: "What is the monomer of Teflon?",
        a: "Tetrafluoroethene (CF₂=CF₂) is the monomer of Teflon.",
      },
      {
        q: "Write the full form of PVC.",
        a: "Polyvinyl chloride.",
      },
      {
        q: "Name the polymer obtained from tetrafluoroethene. Mention one use.",
        a: "Polytetrafluoroethene (Teflon). It is used to coat the inner surface of non-stick cookware.",
      },
      {
        q: "What is the monomer of natural rubber?",
        a: "Isoprene is the monomer of natural rubber.",
      },
      {
        q: "Which monomer is used to manufacture Orlon?",
        a: "Acrylonitrile (vinyl cyanide) is the monomer used to manufacture Orlon.",
      },
      {
        q: "What is condensation polymerisation?",
        a: "Condensation polymerisation is the process in which different monomers combine to form larger compounds accompanied by the removal of simple molecules such as water.",
      },
      {
        q: "What are the monomers of Nylon 66?",
        a: "Adipic acid and hexamethylenediamine.",
      },
      {
        q: "Which polymer is obtained from phenol and formaldehyde?",
        a: "Phenol formaldehyde resin, commonly known as Bakelite.",
      },
      {
        q: "What are the monomers of polyester?",
        a: "Ethylene glycol and terephthalic acid.",
      },
      {
        q: "Why is Nylon 66 called a condensation polymer?",
        a: "Because adipic acid and hexamethylenediamine combine with the removal of water molecules.",
      },
      {
        q: "Mention two uses of Bakelite.",
        a: "It is used in the manufacture of electrical switches and plugs, and handles of pressure cookers.",
      },
    ],
  },
  {
    title: "Thermal Cracking and Combustion",
    questions: [
      {
        q: "What is thermal cracking?",
        a: "Thermal cracking is the process in which high molecular weight hydrocarbons decompose into lower molecular weight hydrocarbons when heated in the absence of air.",
      },
      {
        q: "What are the products formed when propane undergoes thermal cracking?",
        a: "Methane and ethene are formed.",
        eq: "CH₃-CH₂-CH₃ → CH₄ + CH₂=CH₂",
      },
      {
        q: "What are the factors that influence the products of thermal cracking?",
        a: "Temperature, pressure and the nature of the hydrocarbon undergoing cracking.",
      },
      {
        q: "What type of compounds are formed when saturated hydrocarbons undergo thermal cracking?",
        a: "Both saturated and unsaturated hydrocarbons are formed.",
      },
      {
        q: "How does thermal cracking help to control plastic pollution?",
        a: "Certain plastic wastes can be broken down into lighter molecules through thermal cracking, helping to control pollution to some extent.",
      },
      {
        q: "What is combustion?",
        a: "Combustion is the process in which hydrocarbons react with oxygen in air to form carbon dioxide and water along with heat and light.",
      },
      {
        q: "What are the products formed when methane burns in air?",
        a: "Carbon dioxide, water, heat and light.",
        eq: "CH₄ + 2O₂ → CO₂ + 2H₂O + Heat",
      },
      {
        q: "Write the balanced equation for the complete combustion of butane.",
        a: "Two molecules of butane react with thirteen molecules of oxygen to form eight molecules of carbon dioxide and ten molecules of water.",
        eq: "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O + Heat",
      },
      {
        q: "What are the common products formed during the complete combustion of hydrocarbons?",
        a: "Carbon dioxide and water, along with heat and light.",
      },
    ],
  },
  {
    title: "Methanol and Ethanol",
    questions: [
      {
        q: "What is the first member of the alcohol family?",
        a: "Methanol (CH₃OH), also called methyl alcohol.",
      },
      {
        q: "What is the functional group present in alcohols?",
        a: "Hydroxyl group (-OH).",
      },
      {
        q: "What is another name for methanol?",
        a: "Wood spirit.",
      },
      {
        q: "How is methanol industrially prepared?",
        a: "Methanol is prepared by treating carbon monoxide with hydrogen in the presence of a catalyst at 573 K.",
        eq: "CO + 2H₂ → CH₃OH",
      },
      {
        q: "Why should methanol be handled carefully?",
        a: "Methanol is poisonous.",
      },
      {
        q: "Mention two uses of methanol.",
        a: "It is used in the manufacture of varnish and paint, and in the production of formic acid and formaldehyde.",
      },
      {
        q: "What is formalin?",
        a: "A 40% solution of formaldehyde is called formalin.",
      },
      {
        q: "What is the industrial method used for the preparation of ethanol?",
        a: "Ethanol is industrially prepared by the fermentation of molasses using yeast.",
      },
      {
        q: "What is molasses?",
        a: "Molasses is the viscous concentrated sugar solution left behind after the separation of sugar crystals during sugar production.",
      },
      {
        q: "Which enzyme converts sugar solution into glucose and fructose?",
        a: "Invertase, an enzyme present in yeast.",
        eq: "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆",
      },
      {
        q: "Which enzyme converts glucose and fructose into ethanol?",
        a: "Zymase.",
        eq: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
      },
      {
        q: "What is wash?",
        a: "The 8–10% ethanol solution obtained after fermentation is called wash.",
      },
      {
        q: "What is rectified spirit?",
        a: "The 95.6% ethanol obtained by fractional distillation of wash is called rectified spirit.",
      },
      {
        q: "What is absolute alcohol?",
        a: "100% ethanol is called absolute alcohol.",
      },
      {
        q: "What is power alcohol?",
        a: "Power alcohol is a mixture of 20% absolute alcohol and 80% petrol. It is used as a fuel in vehicles.",
      },
      {
        q: "What is denatured spirit?",
        a: "Ethanol to which toxic substances such as methanol, pyridine or rubber distillate are added to prevent its misuse as a beverage is called denatured spirit.",
      },
      {
        q: "What is methylated spirit?",
        a: "Ethanol denatured using methanol is called methylated spirit.",
      },
      {
        q: "Mention three uses of ethanol.",
        a: "Ethanol is used in the production of power alcohol, as a solvent for medicines and in the manufacture of paints and other organic compounds.",
      },
    ],
  },
  {
    title: "Ethanoic Acid and Esters",
    questions: [
      {
        q: "What is the common name of ethanoic acid?",
        a: "Acetic acid.",
      },
      {
        q: "Which functional group is present in carboxylic acids?",
        a: "Carboxyl group (-COOH).",
      },
      {
        q: "Write the IUPAC names of CH₃COOH, CH₃CH₂COOH and CH₃CH₂CH₂COOH.",
        a: "Ethanoic acid, propanoic acid and butanoic acid respectively.",
      },
      {
        q: "How is ethanoic acid industrially prepared?",
        a: "It is prepared by treating methanol with carbon monoxide in the presence of a catalyst.",
        eq: "CH₃OH + CO → CH₃COOH",
      },
      {
        q: "What is vinegar?",
        a: "The 5–8% ethanoic acid solution obtained by the fermentation of ethanol using Acetobacter bacteria in the presence of air is called vinegar.",
      },
      {
        q: "Mention two uses of ethanoic acid.",
        a: "It is used in the manufacture of vinegar, medicines, disinfectants, synthetic fibres and acetate esters.",
      },
      {
        q: "What are esters?",
        a: "Esters are organic compounds formed when alcohols react with carboxylic acids.",
      },
      {
        q: "What is esterification?",
        a: "The reaction between an alcohol and a carboxylic acid to form an ester and water is called esterification.",
      },
      {
        q: "Which substances are required to prepare ethyl ethanoate?",
        a: "Ethanoic acid and ethanol are required.",
        eq: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O",
      },
      {
        q: "What is the role of concentrated sulphuric acid in esterification?",
        a: "It acts as a catalyst and helps in the esterification reaction.",
      },
      {
        q: "Mention one important use of esters.",
        a: "Esters are used in the manufacture of artificial perfumes and fruit-flavoured juices because many esters have pleasant fruity or floral fragrances.",
      },
      {
        q: "Which ester gives the fragrance of banana?",
        a: "Isoamyl acetate.",
      },
      {
        q: "Which ester gives the fragrance of jasmine?",
        a: "Benzyl ethanoate.",
      },
      {
        q: "Which ester gives the fragrance of orange?",
        a: "Octyl ethanoate.",
      },
      {
        q: "Which ester gives the fragrance of pineapple?",
        a: "Ethyl butanoate.",
      },
      {
        q: "What is methyl salicylate?",
        a: "Methyl salicylate is the methyl ester of salicylic acid. It is also known as oil of wintergreen and is used to relieve joint and muscle pain.",
      },
    ],
  },
  {
    title: "Medicines",
    questions: [
      {
        q: "What are analgesics?",
        a: "Analgesics are medicines used to relieve pain. Example: Aspirin.",
      },
      {
        q: "What are antipyretics?",
        a: "Antipyretics are medicines used to reduce body temperature. Example: Paracetamol.",
      },
      {
        q: "What are antiseptics?",
        a: "Antiseptics are substances used to control microorganisms. Example: Dettol.",
      },
      {
        q: "What are antibiotics?",
        a: "Antibiotics are medicines that destroy infectious microorganisms or prevent their growth. Example: Penicillin.",
      },
      {
        q: "What are the two medicinal properties of paracetamol?",
        a: "Paracetamol acts as both an analgesic and an antipyretic.",
      },
      {
        q: "What is the chemical name of aspirin?",
        a: "Acetyl salicylic acid.",
      },
      {
        q: "Why is aspirin used to prevent heart attacks?",
        a: "Aspirin has anti-blood-coagulant properties and helps prevent blood clot formation.",
      },
      {
        q: "What is the effect of excessive consumption of paracetamol?",
        a: "Excessive consumption of paracetamol can adversely affect the liver.",
      },
    ],
  },
];

const quickFacts = [
  ["Substitution", "An atom or group is replaced by another atom or group."],
  ["Addition", "Unsaturated compounds combine with small molecules."],
  ["Polymerisation", "Monomers join to form polymers."],
  ["Thermal cracking", "Large hydrocarbons break into smaller molecules by heating without air."],
  ["Combustion", "Hydrocarbons react with oxygen to form CO₂ and H₂O."],
  ["Esterification", "Alcohol + Carboxylic acid → Ester + Water."],
];

const polymers = [
  ["Ethene", "Polythene", "Carry bags, tarpaulin sheets"],
  ["Vinyl chloride", "PVC", "Pipes, plastic furniture, wire coating"],
  ["Isoprene", "Natural rubber", "Tyres"],
  ["Tetrafluoroethene", "Teflon", "Non-stick cookware coating"],
  ["Acrylonitrile", "Orlon", "Synthetic fibres"],
  ["Adipic acid + Hexamethylenediamine", "Nylon 66", "Fabrics, combs, brush bristles"],
  ["Phenol + Formaldehyde", "Bakelite", "Switches, plugs, cooker handles"],
  ["Ethylene glycol + Terephthalic acid", "Polyester", "Bottles, fabrics, tarpaulin"],
];

export default function ChemistryChapter2Page() {
  const totalQuestions = sections.reduce(
    (total, section) => total + section.questions.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-700 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-indigo-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/sslc" className="hover:text-white">SSLC</Link>
            <span>/</span>
            <Link href="/sslc/chemistry" className="hover:text-white">Chemistry</Link>
            <span>/</span>
            <span className="text-white">Chapter 2</span>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-blue-100">
              KERALA STATE SYLLABUS • CLASS 10
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              Chemical Reactions of Organic Compounds
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-indigo-100 sm:text-lg">
              Complete SSLC Chemistry Chapter 2 study materials with
              explanations, important chemical equations, textbook-based
              questions and answers, polymer tables and quick revision notes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#questions"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-900 shadow-lg transition hover:bg-blue-50"
              >
                Study Questions & Answers
              </a>
              <a
                href="#textbook"
                className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Textbook PDF
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                [String(sections.length), "Study Sections"],
                [String(totalQuestions) + "+", "Important Q&A"],
                ["8", "Polymer Examples"],
                ["English", "Medium"],
              ].map((item) => (
                <div key={item[1]} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <p className="text-2xl font-extrabold">{item[0]}</p>
                  <p className="mt-1 text-xs text-indigo-100">{item[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
        <div className="min-w-0">
          <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Chapter Introduction
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              About This Chapter
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Drugs, polymers, fuels, plastics, paints and clothing are some
              of the useful products of organic chemistry. These substances
              are manufactured through different chemical reactions involving
              carbon compounds. This chapter explains the major organic
              reactions and the preparation, properties and uses of important
              organic compounds.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Substitution reactions",
                "Addition reactions",
                "Addition and condensation polymerisation",
                "Thermal cracking",
                "Combustion of hydrocarbons",
                "Methanol and ethanol",
                "Ethanoic acid and esters",
                "Medicines and their uses",
              ].map((topic, index) => (
                <div key={topic} className="flex items-center gap-3 rounded-xl bg-blue-50/80 p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-800">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">{topic}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="textbook" className="mt-8 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-700">
              Official Study Material
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Chemistry Textbook – Chapter 2
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Refer to the SCERT Kerala Standard 10 Chemistry Part 1 textbook
              for detailed explanations, activities, diagrams and exercises.
            </p>
            <div className="mt-5 flex flex-col gap-4 rounded-xl bg-indigo-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-indigo-950">Chemistry Standard X – English Medium</p>
                <p className="mt-1 text-sm text-indigo-700">Part 1 • Chapter 2 • PDF</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={textbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800"
                >
                  View Textbook
                </a>
                <a
                  href={textbookUrl}
                  download
                  className="rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 hover:bg-indigo-100"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Learn the Concepts
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Important Chemical Reactions
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Study these reaction equations carefully. Understand the
              reactants, products and conditions involved in each reaction.
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  name: "Substitution reaction",
                  desc: "Chlorination of methane in sunlight.",
                  eq: "CH₄ + Cl₂ → CH₃Cl + HCl",
                },
                {
                  name: "Addition reaction",
                  desc: "Hydrogenation of ethene in the presence of nickel.",
                  eq: "CH₂=CH₂ + H₂ → CH₃-CH₃",
                },
                {
                  name: "Addition polymerisation",
                  desc: "Formation of polythene from ethene.",
                  eq: "nCH₂=CH₂ → [-CH₂-CH₂-]ₙ",
                },
                {
                  name: "Thermal cracking",
                  desc: "Decomposition of propane in the absence of air.",
                  eq: "CH₃-CH₂-CH₃ → CH₄ + CH₂=CH₂",
                },
                {
                  name: "Combustion",
                  desc: "Complete combustion of methane.",
                  eq: "CH₄ + 2O₂ → CO₂ + 2H₂O + Heat",
                },
                {
                  name: "Preparation of methanol",
                  desc: "Reaction of carbon monoxide with hydrogen.",
                  eq: "CO + 2H₂ → CH₃OH",
                },
                {
                  name: "Fermentation",
                  desc: "Conversion of glucose into ethanol.",
                  eq: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
                },
                {
                  name: "Esterification",
                  desc: "Formation of ethyl ethanoate.",
                  eq: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O",
                },
              ].map((reaction, index) => (
                <div key={reaction.name} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-800">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900">{reaction.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">{reaction.desc}</p>
                      <p className="mt-3 overflow-x-auto rounded-lg bg-slate-50 px-3 py-3 font-mono text-sm font-bold text-indigo-800">
                        {reaction.eq}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              Note: Reaction conditions and catalysts are explained in the
              respective study sections and textbook.
            </p>
          </section>

          <section className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Polymer Reference
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Important Monomers, Polymers and Uses
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Learn the following combinations for examination questions.
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-indigo-800 text-white">
                    <th className="p-3">Monomer</th>
                    <th className="p-3">Polymer</th>
                    <th className="p-3">Uses</th>
                  </tr>
                </thead>
                <tbody>
                  {polymers.map((polymer, index) => (
                    <tr key={polymer[1]} className={index % 2 === 0 ? "bg-blue-50" : "bg-white"}>
                      {polymer.map((item) => (
                        <td key={item} className="border-b border-slate-200 p-3 leading-6">
                          {item}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="questions" className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Exam Preparation
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Important Questions and Answers
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Chapter-based questions and answers prepared from the SCERT
              textbook. Open each question to study its answer and important
              chemical equations.
            </p>

            <div className="mt-6 space-y-6">
              {sections.map((section, sectionIndex) => (
                <div key={section.title}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-indigo-800 to-blue-700 px-4 py-3 text-white">
                    <h3 className="font-bold">
                      {sectionIndex + 1}. {section.title}
                    </h3>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                      {section.questions.length} Questions
                    </span>
                  </div>
                  <div className="space-y-3">
                    {section.questions.map((item, questionIndex) => (
                      <details
                        key={item.q}
                        className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-3 p-4 hover:bg-blue-50/70 [&::-webkit-details-marker]:hidden">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-indigo-800">
                            {questionIndex + 1}
                          </span>
                          <span className="flex-1 pt-0.5 text-sm font-semibold leading-6 text-slate-800">
                            {item.q}
                          </span>
                          <span className="ml-2 text-lg font-bold text-indigo-700 transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <div className="border-t border-blue-100 bg-blue-50/50 px-4 py-4 sm:pl-14">
                          <p className="text-sm font-bold text-indigo-800">Answer</p>
                          <p className="mt-2 text-sm leading-7 text-slate-700">
                            {item.a}
                          </p>
                          {"eq" in item && item.eq && (
                            <p className="mt-3 overflow-x-auto rounded-lg border border-blue-100 bg-white px-3 py-3 font-mono text-sm font-bold text-indigo-800">
                              {item.eq}
                            </p>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Quick Revision
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Key Points to Remember
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {quickFacts.map((fact, index) => (
                <div key={fact[0]} className="rounded-xl bg-blue-50 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-800">
                      {index + 1}
                    </span>
                    <h3 className="font-bold text-indigo-950">{fact[0]}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{fact[1]}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-bold text-amber-900">Important values to remember</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-950">
                <li>• Wash: 8–10% ethanol.</li>
                <li>• Rectified spirit: 95.6% ethanol.</li>
                <li>• Absolute alcohol: 100% ethanol.</li>
                <li>• Power alcohol: 20% absolute alcohol + 80% petrol.</li>
                <li>• Vinegar: 5–8% ethanoic acid.</li>
                <li>• Formalin: 40% formaldehyde solution.</li>
              </ul>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-red-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                  Exam Focus Plus
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                  Learn Better with Video Classes
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Watch study videos, exam explanations and question paper
                  discussions on our YouTube channel.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-xl bg-red-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-red-700"
              >
                <span className="mr-2">▶</span> Visit YouTube
              </a>
            </div>
          </section>

          <nav className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              href="/sslc/chemistry/chapter-1"
              className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="text-xs font-semibold text-slate-500">Previous Chapter</span>
              <p className="mt-1 font-bold text-indigo-800">← Chapter 1: Nomenclature and Isomerism</p>
            </Link>
            <Link
              href="/sslc/chemistry"
              className="rounded-xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="text-xs font-semibold text-slate-500">Subject Resources</span>
              <p className="mt-1 font-bold text-indigo-800">All Chemistry Chapters →</p>
            </Link>
          </nav>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">Chapter Contents</h2>
            <div className="mt-4 space-y-2">
              {[
                ["Introduction", "#"],
                ["Textbook PDF", "#textbook"],
                ["Chemical Reactions", "#"],
                ["Polymer Table", "#"],
                ["Questions & Answers", "#questions"],
                ["Quick Revision", "#"],
              ].map((item) => (
                <a
                  key={item[0]}
                  href={item[1]}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-800"
                >
                  {item[0]} →
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">SSLC Study Materials</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore other subjects and prepare for the SSLC examination.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                ["Physics", "/sslc/physics"],
                ["Chemistry", "/sslc/chemistry"],
                ["Biology", "/sslc/biology"],
                ["Mathematics", "/sslc/maths"],
                ["Social Science", "/sslc/social-science"],
                ["English", "/sslc/english"],
                ["Malayalam 1", "/sslc/malayalam-1"],
                ["Malayalam 2", "/sslc/malayalam-2"],
                ["Hindi", "/sslc/hindi"],
              ].map((subject) => (
                <Link
                  key={subject[0]}
                  href={subject[1]}
                  className="rounded-lg bg-blue-50 px-2 py-3 text-center text-xs font-bold text-indigo-800 transition hover:bg-indigo-100"
                >
                  {subject[0]}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-700 p-5 text-white shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
              Exam Focus Plus
            </span>
            <h2 className="mt-3 text-xl font-extrabold leading-7">
              Your Exams. Your Preparation. Your Success.
            </h2>
            <p className="mt-3 text-sm leading-6 text-blue-100">
              Find Kerala syllabus study materials, notes, question papers and
              exam updates in one place.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-indigo-900 transition hover:bg-blue-50"
            >
              Explore Website →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-extrabold text-slate-900">Study Tip</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Practise writing chemical equations without looking at the
              textbook. Pay special attention to monomers, polymers, uses,
              reaction types and important percentages.
            </p>
          </div>
        </aside>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-center text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <p>© {new Date().getFullYear()} Exam Focus Plus. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/" className="hover:text-indigo-700">Home</Link>
            <Link href="/sslc" className="hover:text-indigo-700">SSLC</Link>
            <Link href="/sslc/chemistry" className="hover:text-indigo-700">Chemistry</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
