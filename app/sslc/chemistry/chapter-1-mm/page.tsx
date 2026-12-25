
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Chemistry Chapter 1 Malayalam Notes & Questions Answers | ജൈവസംയുക്തങ്ങളുടെ നാമകരണവും ഐസോമെറിസവും",
  description:
    "SSLC Chemistry Chapter 1 Malayalam Medium study materials. ജൈവസംയുക്തങ്ങളുടെ നാമകരണം, IUPAC നാമകരണം, ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ, ഐസോമെറിസം എന്നിവയുടെ പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും പഠിക്കാം.",
  keywords: [
    "SSLC Chemistry Chapter 1 Malayalam Notes",
    "ജൈവസംയുക്തങ്ങളുടെ നാമകരണവും ഐസോമെറിസവും",
    "SSLC Chemistry Malayalam Medium",
    "IUPAC Nomenclature Malayalam",
    "Isomerism Malayalam",
    "Kerala SSLC Chemistry Questions and Answers",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/chemistry/chapter-1-mm",
  },
};

const topics = [
  {
    number: "01",
    title: "ജൈവസംയുക്തങ്ങൾ",
    description: "കാർബൺ സംയുക്തങ്ങൾ, ഹൈഡ്രോകാർബണുകൾ, കാർബൺ ശൃംഖലകൾ.",
  },
  {
    number: "02",
    title: "ആൽക്കെയ്നുകൾ",
    description: "പൂരിത ഹൈഡ്രോകാർബണുകളും അവയുടെ നാമകരണവും.",
  },
  {
    number: "03",
    title: "IUPAC നാമകരണം",
    description: "പ്രധാന കാർബൺ ശൃംഖല കണ്ടെത്തലും നമ്പറിടലും.",
  },
  {
    number: "04",
    title: "ആൽക്കീനുകളും ആൽക്കൈനുകളും",
    description: "ഇരട്ടബന്ധം, ത്രിബന്ധം എന്നിവയുള്ള സംയുക്തങ്ങൾ.",
  },
  {
    number: "05",
    title: "ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ",
    description: "ആൽക്കഹോൾ, ആൽഡിഹൈഡ്, കെറ്റോൺ തുടങ്ങിയ ഗ്രൂപ്പുകൾ.",
  },
  {
    number: "06",
    title: "അരോമാറ്റിക് സംയുക്തങ്ങൾ",
    description: "ബെൻസീൻ വളയവും അനുബന്ധ സംയുക്തങ്ങളും.",
  },
  {
    number: "07",
    title: "ഐസോമെറിസം",
    description: "ചെയിൻ, പൊസിഷൻ, ഫങ്ഷണൽ ഐസോമെറിസം, മെറ്റാമെറിസം.",
  },
];

const questionSections = [
  {
    title: "അടിസ്ഥാന ആശയങ്ങൾ",
    subtitle: "1 മാർക്ക് ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "ജൈവസംയുക്തങ്ങൾ എന്നാൽ എന്ത്?",
        a: "കാർബൺ അടങ്ങിയ സംയുക്തങ്ങളെയാണ് പൊതുവെ ജൈവസംയുക്തങ്ങൾ എന്നു പറയുന്നത്. ഇവയിൽ സാധാരണയായി ഹൈഡ്രജനും ചിലപ്പോൾ ഓക്സിജൻ, നൈട്രജൻ, ഹാലജനുകൾ തുടങ്ങിയ മൂലകങ്ങളും അടങ്ങിയിരിക്കും.",
      },
      {
        q: "ഹൈഡ്രോകാർബണുകൾ എന്നാൽ എന്ത്?",
        a: "കാർബണും ഹൈഡ്രജനും മാത്രം അടങ്ങിയ സംയുക്തങ്ങളെയാണ് ഹൈഡ്രോകാർബണുകൾ എന്നു പറയുന്നത്.",
      },
      {
        q: "കാർബൺ ശൃംഖല എന്നാൽ എന്ത്?",
        a: "ഒരു ജൈവസംയുക്തത്തിൽ പരസ്പരം ബന്ധിപ്പിച്ചിരിക്കുന്ന കാർബൺ ആറ്റങ്ങളുടെ ക്രമീകരണമാണ് കാർബൺ ശൃംഖല.",
      },
      {
        q: "ആൽക്കൈൽ ഗ്രൂപ്പ് എന്നാൽ എന്ത്?",
        a: "ഒരു ആൽക്കെയ്നിൽ നിന്ന് ഒരു ഹൈഡ്രജൻ ആറ്റം നീക്കം ചെയ്യുമ്പോൾ ലഭിക്കുന്ന ഗ്രൂപ്പാണ് ആൽക്കൈൽ ഗ്രൂപ്പ്. ഉദാഹരണങ്ങൾ: മീഥൈൽ (–CH₃), ഈഥൈൽ (–C₂H₅), പ്രൊപ്പൈൽ (–C₃H₇).",
      },
      {
        q: "അഞ്ച് കാർബൺ ആറ്റങ്ങളുള്ള സംയുക്തത്തിന്റെ വേഡ് റൂട്ട് ഏതാണ്?",
        a: "അഞ്ച് കാർബൺ ആറ്റങ്ങളുള്ള സംയുക്തത്തിന്റെ വേഡ് റൂട്ട് പെന്റ് (pent) ആണ്.",
      },
      {
        q: "CH₄-ന്റെ IUPAC നാമം എന്ത്?",
        a: "മീഥെയ്ൻ (Methane).",
      },
      {
        q: "C₂H₆-ന്റെ IUPAC നാമം എന്ത്?",
        a: "ഈഥെയ്ൻ (Ethane).",
      },
      {
        q: "ആൽക്കെയ്നുകൾക്ക് ഉപയോഗിക്കുന്ന പ്രത്യയം ഏതാണ്?",
        a: "ആൽക്കെയ്നുകൾക്ക് ane എന്ന പ്രത്യയമാണ് ഉപയോഗിക്കുന്നത്.",
      },
      {
        q: "ആൽക്കീനുകൾക്ക് ഉപയോഗിക്കുന്ന പ്രത്യയം ഏതാണ്?",
        a: "ആൽക്കീനുകൾക്ക് ene എന്ന പ്രത്യയമാണ് ഉപയോഗിക്കുന്നത്.",
      },
      {
        q: "ആൽക്കൈനുകൾക്ക് ഉപയോഗിക്കുന്ന പ്രത്യയം ഏതാണ്?",
        a: "ആൽക്കൈനുകൾക്ക് yne എന്ന പ്രത്യയമാണ് ഉപയോഗിക്കുന്നത്.",
      },
    ],
  },
  {
    title: "IUPAC നാമകരണം",
    subtitle: "2 മാർക്ക് ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "ഒരു ജൈവസംയുക്തത്തിലെ പ്രധാന ശൃംഖല എന്നാൽ എന്ത്?",
        a: "ഒരു ജൈവസംയുക്തത്തിലെ ഏറ്റവും നീളം കൂടിയ തുടർച്ചയായ കാർബൺ ശൃംഖലയെയാണ് പ്രധാന ശൃംഖലയായി തിരഞ്ഞെടുക്കുന്നത്.",
      },
      {
        q: "പ്രധാന കാർബൺ ശൃംഖലയ്ക്ക് നമ്പറിടുന്നത് എന്തിനാണ്?",
        a: "കാർബൺ ശൃംഖലയിലെ ശാഖകളുടെയും ഒന്നിലധികം ബന്ധങ്ങളുടെയും ഫങ്ഷണൽ ഗ്രൂപ്പുകളുടെയും സ്ഥാനങ്ങൾ തിരിച്ചറിയുന്നതിനാണ് നമ്പറിടുന്നത്.",
      },
      {
        q: "ശാഖകളുള്ള ആൽക്കെയ്നിന് നമ്പറിടുന്നതിനുള്ള നിയമം എന്താണ്?",
        a: "ശാഖയ്ക്ക് ഏറ്റവും കുറഞ്ഞ സ്ഥാനനമ്പർ ലഭിക്കുന്ന രീതിയിൽ ശാഖയോട് അടുത്ത അറ്റത്തുനിന്നാണ് പ്രധാന ശൃംഖലയ്ക്ക് നമ്പറിടേണ്ടത്.",
      },
      {
        q: "CH₃–CH(CH₃)–CH₂–CH₂–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "ഏറ്റവും നീളം കൂടിയ ശൃംഖലയിൽ അഞ്ച് കാർബൺ ആറ്റങ്ങളുണ്ട്. രണ്ടാമത്തെ കാർബണിൽ ഒരു മീഥൈൽ ഗ്രൂപ്പ് ഘടിപ്പിച്ചിരിക്കുന്നു. അതിനാൽ IUPAC നാമം 2-methylpentane എന്നാണ്.",
      },
      {
        q: "di, tri, tetra എന്നീ പ്രിഫിക്സുകൾ എന്തിനെയാണ് സൂചിപ്പിക്കുന്നത്?",
        a: "di എന്നത് ഒരേ തരത്തിലുള്ള രണ്ട് പകരക്കാരെയും tri എന്നത് മൂന്നിനെയും tetra എന്നത് നാലിനെയും സൂചിപ്പിക്കുന്നു.",
      },
      {
        q: "2,5-dimethylheptane എന്ന നാമം വിശദീകരിക്കുക.",
        a: "ഏഴ് കാർബൺ ആറ്റങ്ങളുള്ള പ്രധാന ശൃംഖലയാണ് heptane. ഇതിലെ രണ്ടാമത്തെയും അഞ്ചാമത്തെയും കാർബൺ ആറ്റങ്ങളിൽ രണ്ട് മീഥൈൽ ഗ്രൂപ്പുകൾ ഘടിപ്പിച്ചിരിക്കുന്നു.",
      },
      {
        q: "CH₃–C(CH₃)₂–CH₃-ന്റെ IUPAC നാമം എന്ത്?",
        a: "2,2-dimethylpropane.",
      },
      {
        q: "പൂരിതവും അപൂരിതവുമായ ഹൈഡ്രോകാർബണുകൾ തമ്മിലുള്ള വ്യത്യാസം എന്ത്?",
        a: "കാർബൺ ആറ്റങ്ങൾക്കിടയിൽ ഏകബന്ധങ്ങൾ മാത്രം ഉള്ള ഹൈഡ്രോകാർബണുകളാണ് പൂരിത ഹൈഡ്രോകാർബണുകൾ. കുറഞ്ഞത് ഒരു ഇരട്ടബന്ധമോ ത്രിബന്ധമോ ഉള്ളവയാണ് അപൂരിത ഹൈഡ്രോകാർബണുകൾ.",
      },
      {
        q: "ആൽക്കീനിന്റെ IUPAC നാമത്തിൽ ഇരട്ടബന്ധത്തിന്റെ സ്ഥാനം എങ്ങനെയാണ് സൂചിപ്പിക്കുന്നത്?",
        a: "ഇരട്ടബന്ധത്തിലെ ആദ്യത്തെ കാർബൺ ആറ്റത്തിന്റെ സ്ഥാനനമ്പർ ene എന്ന പ്രത്യയത്തിന് മുമ്പായി എഴുതുന്നു. ഉദാഹരണം: but-1-ene.",
      },
      {
        q: "ആൽക്കൈനിന്റെ IUPAC നാമത്തിൽ ത്രിബന്ധത്തിന്റെ സ്ഥാനം എങ്ങനെയാണ് സൂചിപ്പിക്കുന്നത്?",
        a: "ത്രിബന്ധത്തിലെ ആദ്യത്തെ കാർബൺ ആറ്റത്തിന്റെ സ്ഥാനനമ്പർ yne എന്ന പ്രത്യയത്തിന് മുമ്പായി എഴുതുന്നു. ഉദാഹരണം: but-1-yne.",
      },
    ],
  },
  {
    title: "അപൂരിത സംയുക്തങ്ങൾ",
    subtitle: "പ്രധാന നാമകരണ ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "CH₂=CH–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "ഈ സംയുക്തത്തിൽ മൂന്ന് കാർബൺ ആറ്റങ്ങളും ഒരു ഇരട്ടബന്ധവുമുണ്ട്. ഇതിന്റെ IUPAC നാമം propene എന്നാണ്.",
      },
      {
        q: "CH₃–CH=CH–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "ഈ സംയുക്തത്തിൽ നാല് കാർബൺ ആറ്റങ്ങളുണ്ട്. രണ്ടാമത്തെ കാർബൺ ആറ്റത്തിലാണ് ഇരട്ടബന്ധം ആരംഭിക്കുന്നത്. അതിനാൽ ഇതിന്റെ നാമം but-2-ene എന്നാണ്.",
      },
      {
        q: "CH≡C–CH₂–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "ഈ സംയുക്തത്തിൽ നാല് കാർബൺ ആറ്റങ്ങളും ഒന്നാം സ്ഥാനത്ത് ഒരു ത്രിബന്ധവുമുണ്ട്. ഇതിന്റെ നാമം but-1-yne എന്നാണ്.",
      },
      {
        q: "CH₃–C≡C–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "But-2-yne.",
      },
      {
        q: "CH₃–CH₂–CH=CH–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Pent-2-ene. ഇരട്ടബന്ധത്തോട് അടുത്ത അറ്റത്തുനിന്നാണ് നമ്പറിടുന്നത്.",
      },
      {
        q: "CH₃–CH₂–C≡C–CH₂–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Hex-3-yne.",
      },
    ],
  },
  {
    title: "ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ",
    subtitle: "2, 3 മാർക്ക് ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "ഫങ്ഷണൽ ഗ്രൂപ്പ് എന്നാൽ എന്ത്?",
        a: "ഒരു ജൈവസംയുക്തത്തിന്റെ സവിശേഷ രാസഗുണങ്ങൾ നിർണയിക്കുന്ന ആറ്റമോ ആറ്റങ്ങളുടെ ഗ്രൂപ്പോ ആണ് ഫങ്ഷണൽ ഗ്രൂപ്പ്.",
      },
      {
        q: "ആൽക്കഹോളുകളിൽ കാണപ്പെടുന്ന ഫങ്ഷണൽ ഗ്രൂപ്പ് ഏതാണ്? ഒരു ഉദാഹരണം നൽകുക.",
        a: "ആൽക്കഹോളുകളിൽ ഹൈഡ്രോക്സിൽ ഗ്രൂപ്പ് (–OH) കാണപ്പെടുന്നു. ഉദാഹരണം: ഈഥനോൾ (C₂H₅OH).",
      },
      {
        q: "IUPAC നാമകരണത്തിൽ ആൽക്കഹോളുകൾക്ക് എങ്ങനെയാണ് പേര് നൽകുന്നത്?",
        a: "അനുബന്ധ ആൽക്കെയ്നിന്റെ അവസാനത്തെ e മാറ്റി ol എന്ന പ്രത്യയം ചേർക്കുന്നു. ഉദാഹരണങ്ങൾ: methanol, ethanol, propan-1-ol.",
      },
      {
        q: "CH₃–CH₂–OH-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Ethanol.",
      },
      {
        q: "CH₃–CH(OH)–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Propan-2-ol.",
      },
      {
        q: "കാർബോക്സിലിക് ആസിഡുകളിൽ കാണപ്പെടുന്ന ഫങ്ഷണൽ ഗ്രൂപ്പ് ഏതാണ്?",
        a: "കാർബോക്സിൽ ഗ്രൂപ്പ് (–COOH) ആണ് കാർബോക്സിലിക് ആസിഡുകളിൽ കാണപ്പെടുന്നത്.",
      },
      {
        q: "HCOOH, CH₃COOH എന്നിവയുടെ IUPAC നാമങ്ങൾ എഴുതുക.",
        a: "HCOOH – Methanoic acid. CH₃COOH – Ethanoic acid.",
      },
      {
        q: "ആൽഡിഹൈഡുകളിൽ കാണപ്പെടുന്ന ഫങ്ഷണൽ ഗ്രൂപ്പ് ഏതാണ്? ഒരു ഉദാഹരണം നൽകുക.",
        a: "ആൽഡിഹൈഡ് ഗ്രൂപ്പ് (–CHO) ആണ് ആൽഡിഹൈഡുകളിൽ കാണപ്പെടുന്നത്. ഉദാഹരണം: ethanal (CH₃CHO).",
      },
      {
        q: "CH₃–CH₂–CHO-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Propanal.",
      },
      {
        q: "കെറ്റോണുകളിൽ കാണപ്പെടുന്ന ഫങ്ഷണൽ ഗ്രൂപ്പ് ഏതാണ്?",
        a: "കീറ്റോ ഗ്രൂപ്പ് (>C=O) ആണ് കെറ്റോണുകളിൽ കാണപ്പെടുന്നത്.",
      },
      {
        q: "CH₃–CO–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Propanone. ഇത് സാധാരണയായി അസിറ്റോൺ (Acetone) എന്നും അറിയപ്പെടുന്നു.",
      },
      {
        q: "CH₃–CO–CH₂–CH₂–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Pentan-2-one.",
      },
      {
        q: "ഹാലോ സംയുക്തങ്ങൾ എന്നാൽ എന്ത്?",
        a: "ഒരു ജൈവസംയുക്തത്തിലെ ഒന്നോ അതിലധികമോ ഹൈഡ്രജൻ ആറ്റങ്ങൾക്ക് പകരം ഹാലജൻ ആറ്റങ്ങൾ വന്നിട്ടുള്ള സംയുക്തങ്ങളെയാണ് ഹാലോ സംയുക്തങ്ങൾ എന്നു പറയുന്നത്.",
      },
      {
        q: "IUPAC നാമകരണത്തിൽ F, Cl, Br, I എന്നിവയ്ക്ക് ഉപയോഗിക്കുന്ന പ്രിഫിക്സുകൾ എഴുതുക.",
        a: "F – Fluoro, Cl – Chloro, Br – Bromo, I – Iodo.",
      },
      {
        q: "CH₃–CH₂–CH₂Cl-ന്റെ IUPAC നാമം എന്ത്?",
        a: "1-chloropropane.",
      },
      {
        q: "ഈഥറുകൾ എന്നാൽ എന്ത്?",
        a: "രണ്ട് ആൽക്കൈൽ ഗ്രൂപ്പുകൾക്കിടയിൽ ഒരു ഓക്സിജൻ ആറ്റം ബന്ധിപ്പിച്ചിരിക്കുന്ന ജൈവസംയുക്തങ്ങളാണ് ഈഥറുകൾ. ഇവയുടെ ഫങ്ഷണൽ ഗ്രൂപ്പ് –O– ആണ്.",
      },
      {
        q: "IUPAC നാമകരണത്തിൽ ഈഥറുകൾക്ക് എങ്ങനെയാണ് പേര് നൽകുന്നത്?",
        a: "ഈഥറുകൾക്ക് alkoxyalkanes എന്ന രീതിയിലാണ് പേര് നൽകുന്നത്. ഓക്സിജനുമായി ബന്ധിപ്പിച്ചിരിക്കുന്ന ചെറിയ ആൽക്കൈൽ ഗ്രൂപ്പിനെ alkoxy ഗ്രൂപ്പായി കണക്കാക്കുകയും മറ്റേ ആൽക്കൈൽ ഗ്രൂപ്പിനെ പ്രധാന ആൽക്കെയ്നായി കണക്കാക്കുകയും ചെയ്യുന്നു.",
      },
      {
        q: "CH₃–O–CH₂–CH₃-ന്റെ IUPAC നാമം എഴുതുക.",
        a: "Methoxyethane.",
      },
    ],
  },
  {
    title: "അരോമാറ്റിക് സംയുക്തങ്ങൾ",
    subtitle: "പ്രധാന ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "ബെൻസീനിന്റെ തന്മാത്രാ സൂത്രവാക്യം എന്ത്?",
        a: "ബെൻസീനിന്റെ തന്മാത്രാ സൂത്രവാക്യം C₆H₆ ആണ്.",
      },
      {
        q: "ഫീനോളിന്റെ സൂത്രവാക്യവും ഫങ്ഷണൽ ഗ്രൂപ്പും എഴുതുക.",
        a: "ഫീനോളിന്റെ സൂത്രവാക്യം C₆H₅OH ആണ്. ഇതിൽ ഒരു ബെൻസീൻ വളയത്തോട് ഹൈഡ്രോക്സിൽ ഗ്രൂപ്പ് (–OH) ഘടിപ്പിച്ചിരിക്കുന്നു.",
      },
      {
        q: "ബെൻസോയിക് ആസിഡിന്റെ സൂത്രവാക്യം എഴുതുക.",
        a: "ബെൻസോയിക് ആസിഡിന്റെ സൂത്രവാക്യം C₆H₅COOH ആണ്.",
      },
      {
        q: "അരോമാറ്റിക് സംയുക്തങ്ങൾ എന്നാൽ എന്ത്?",
        a: "ബെൻസീൻ വളയം പോലുള്ള ഒന്നോ അതിലധികമോ അരോമാറ്റിക് വളയങ്ങൾ അടങ്ങിയ ജൈവസംയുക്തങ്ങളെയാണ് അരോമാറ്റിക് സംയുക്തങ്ങൾ എന്നു പറയുന്നത്.",
      },
    ],
  },
  {
    title: "ഐസോമെറിസം",
    subtitle: "3, 4 മാർക്ക് ചോദ്യങ്ങൾ",
    questions: [
      {
        q: "ഐസോമറുകൾ എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യമുള്ളതും എന്നാൽ വ്യത്യസ്ത ഘടനാ സൂത്രവാക്യങ്ങളും ഗുണങ്ങളുമുള്ള സംയുക്തങ്ങളാണ് ഐസോമറുകൾ.",
      },
      {
        q: "ഐസോമെറിസം എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യമുള്ള സംയുക്തങ്ങൾക്ക് വ്യത്യസ്ത ഘടനാക്രമീകരണങ്ങൾ ഉണ്ടാകുന്ന പ്രതിഭാസമാണ് ഐസോമെറിസം.",
      },
      {
        q: "ചെയിൻ ഐസോമെറിസം എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യമുള്ള സംയുക്തങ്ങളിൽ കാർബൺ ശൃംഖലയുടെ ക്രമീകരണം വ്യത്യസ്തമായിരിക്കുന്ന ഐസോമെറിസമാണ് ചെയിൻ ഐസോമെറിസം.",
      },
      {
        q: "ചെയിൻ ഐസോമെറിസത്തിന് ഒരു ഉദാഹരണം നൽകുക.",
        a: "ബ്യൂട്ടെയ്നും 2-methylpropane-ഉം ചെയിൻ ഐസോമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₄H₁₀ ആണ്. എന്നാൽ കാർബൺ ശൃംഖലയുടെ ക്രമീകരണം വ്യത്യസ്തമാണ്.",
      },
      {
        q: "പെന്റെയ്നിന് എത്ര ചെയിൻ ഐസോമറുകൾ സാധ്യമാണ്?",
        a: "പെന്റെയ്നിന് മൂന്ന് ചെയിൻ ഐസോമറുകൾ സാധ്യമാണ്: pentane, 2-methylbutane, 2,2-dimethylpropane.",
      },
      {
        q: "പൊസിഷൻ ഐസോമെറിസം എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യവും ഒരേ ഫങ്ഷണൽ ഗ്രൂപ്പും ഉള്ള സംയുക്തങ്ങളിൽ ഫങ്ഷണൽ ഗ്രൂപ്പിന്റെയോ ഒന്നിലധികം ബന്ധത്തിന്റെയോ സ്ഥാനം വ്യത്യസ്തമായിരിക്കുന്ന പ്രതിഭാസമാണ് പൊസിഷൻ ഐസോമെറിസം.",
      },
      {
        q: "ആൽക്കീനുകളിലെ പൊസിഷൻ ഐസോമെറിസത്തിന് ഒരു ഉദാഹരണം നൽകുക.",
        a: "But-1-ene, but-2-ene എന്നിവ പൊസിഷൻ ഐസോമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₄H₈ ആണ്. എന്നാൽ ഇരട്ടബന്ധത്തിന്റെ സ്ഥാനം വ്യത്യസ്തമാണ്.",
      },
      {
        q: "ആൽക്കൈനുകളിലെ പൊസിഷൻ ഐസോമെറിസത്തിന് ഒരു ഉദാഹരണം നൽകുക.",
        a: "But-1-yne, but-2-yne എന്നിവ പൊസിഷൻ ഐസോമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₄H₆ ആണ്. എന്നാൽ ത്രിബന്ധത്തിന്റെ സ്ഥാനം വ്യത്യസ്തമാണ്.",
      },
      {
        q: "ഫങ്ഷണൽ ഐസോമെറിസം എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യമുള്ളതും എന്നാൽ വ്യത്യസ്ത ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ അടങ്ങിയതുമായ സംയുക്തങ്ങൾ കാണിക്കുന്ന ഐസോമെറിസമാണ് ഫങ്ഷണൽ ഐസോമെറിസം.",
      },
      {
        q: "ഫങ്ഷണൽ ഐസോമെറിസത്തിന് ഒരു ഉദാഹരണം നൽകുക.",
        a: "ഈഥനോളും മെത്തോക്സിമീഥെയ്നും ഫങ്ഷണൽ ഐസോമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₂H₆O ആണ്. എന്നാൽ ഈഥനോൾ ഒരു ആൽക്കഹോളും മെത്തോക്സിമീഥെയ്ൻ ഒരു ഈഥറുമാണ്.",
      },
      {
        q: "Propanal, propanone എന്നിവ ഏത് തരത്തിലുള്ള ഐസോമെറിസമാണ് കാണിക്കുന്നത്?",
        a: "ഇവ ഫങ്ഷണൽ ഐസോമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₃H₆O ആണ്. എന്നാൽ propanal ഒരു ആൽഡിഹൈഡും propanone ഒരു കെറ്റോണുമാണ്.",
      },
      {
        q: "മെറ്റാമെറിസം എന്നാൽ എന്ത്?",
        a: "ഒരേ തന്മാത്രാ സൂത്രവാക്യവും ഒരേ ദ്വിസംയോജക ഫങ്ഷണൽ ഗ്രൂപ്പും ഉള്ള സംയുക്തങ്ങളിൽ ആ ഫങ്ഷണൽ ഗ്രൂപ്പിന്റെ ഇരുവശത്തുമുള്ള ആൽക്കൈൽ ഗ്രൂപ്പുകൾ വ്യത്യസ്തമായിരിക്കുന്ന ഐസോമെറിസമാണ് മെറ്റാമെറിസം.",
      },
      {
        q: "ഈഥറുകളിലെ മെറ്റാമെറിസത്തിന് ഒരു ഉദാഹരണം നൽകുക.",
        a: "Ethoxyethane, methoxypropane എന്നിവ മെറ്റാമറുകളാണ്. ഇവ രണ്ടിന്റെയും തന്മാത്രാ സൂത്രവാക്യം C₄H₁₀O ആണ്. എന്നാൽ ഓക്സിജൻ ആറ്റത്തിന്റെ ഇരുവശത്തുമുള്ള ആൽക്കൈൽ ഗ്രൂപ്പുകൾ വ്യത്യസ്തമാണ്.",
      },
      {
        q: "ഈഥറുകൾ ഏത് തരത്തിലുള്ള ഐസോമെറിസമാണ് കാണിക്കുന്നത്?",
        a: "ഓക്സിജൻ ആറ്റത്തിന്റെ ഇരുവശത്തും ഘടിപ്പിച്ചിരിക്കുന്ന ആൽക്കൈൽ ഗ്രൂപ്പുകൾ വ്യത്യസ്ത രീതിയിൽ ക്രമീകരിക്കപ്പെടാൻ കഴിയുന്നതിനാൽ ഈഥറുകൾ മെറ്റാമെറിസം കാണിക്കുന്നു.",
      },
      {
        q: "ചെയിൻ ഐസോമെറിസവും പൊസിഷൻ ഐസോമെറിസവും തമ്മിലുള്ള വ്യത്യാസം എഴുതുക.",
        a: "ചെയിൻ ഐസോമെറിസത്തിൽ കാർബൺ അസ്ഥികൂടത്തിന്റെ ക്രമീകരണമാണ് വ്യത്യസ്തമാകുന്നത്. പൊസിഷൻ ഐസോമെറിസത്തിൽ കാർബൺ അസ്ഥികൂടം ഒരുപോലെയായിരിക്കും. എന്നാൽ ഫങ്ഷണൽ ഗ്രൂപ്പിന്റെയോ ഒന്നിലധികം ബന്ധത്തിന്റെയോ സ്ഥാനം വ്യത്യസ്തമായിരിക്കും.",
      },
      {
        q: "ഫങ്ഷണൽ ഐസോമെറിസവും മെറ്റാമെറിസവും തമ്മിലുള്ള വ്യത്യാസം എഴുതുക.",
        a: "ഫങ്ഷണൽ ഐസോമെറിസത്തിൽ ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ വ്യത്യസ്തമായിരിക്കും. മെറ്റാമെറിസത്തിൽ ഫങ്ഷണൽ ഗ്രൂപ്പ് ഒരുപോലെയായിരിക്കും. എന്നാൽ ദ്വിസംയോജക ഫങ്ഷണൽ ഗ്രൂപ്പിന്റെ ഇരുവശത്തുമുള്ള ആൽക്കൈൽ ഗ്രൂപ്പുകൾ വ്യത്യസ്തമായിരിക്കും.",
      },
    ],
  },
];

const revisionNotes = [
  {
    title: "കാർബൺ ശൃംഖലയും വേഡ് റൂട്ടും",
    points: [
      "1 കാർബൺ – Meth",
      "2 കാർബൺ – Eth",
      "3 കാർബൺ – Prop",
      "4 കാർബൺ – But",
      "5 കാർബൺ – Pent",
      "6 കാർബൺ – Hex",
    ],
  },
  {
    title: "ഹൈഡ്രോകാർബണുകളുടെ പ്രത്യയങ്ങൾ",
    points: [
      "ആൽക്കെയ്നുകൾ – ane",
      "ആൽക്കീനുകൾ – ene",
      "ആൽക്കൈനുകൾ – yne",
      "ആൽക്കഹോളുകൾ – ol",
      "കാർബോക്സിലിക് ആസിഡുകൾ – oic acid",
    ],
  },
  {
    title: "പ്രധാന ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ",
    points: [
      "ആൽക്കഹോൾ –OH",
      "കാർബോക്സിലിക് ആസിഡ് –COOH",
      "ആൽഡിഹൈഡ് –CHO",
      "കെറ്റോൺ >C=O",
      "ഈഥർ –O–",
    ],
  },
  {
    title: "ഐസോമെറിസത്തിന്റെ തരങ്ങൾ",
    points: [
      "ചെയിൻ ഐസോമെറിസം",
      "പൊസിഷൻ ഐസോമെറിസം",
      "ഫങ്ഷണൽ ഐസോമെറിസം",
      "മെറ്റാമെറിസം",
    ],
  },
];

const otherSubjects = [
  { name: "Physics", href: "/sslc/physics" },
  { name: "Chemistry", href: "/sslc/chemistry" },
  { name: "Biology", href: "/sslc/biology" },
  { name: "Mathematics", href: "/sslc/maths" },
  { name: "Social Science", href: "/sslc/social-science" },
  { name: "English", href: "/sslc/english" },
  { name: "Malayalam 1", href: "/sslc/malayalam-1" },
  { name: "Malayalam 2", href: "/sslc/malayalam-2" },
  { name: "Hindi", href: "/sslc/hindi" },
];

export default function ChemistryChapter1MalayalamPage() {
  const totalQuestions = questionSections.reduce(
    (total, section) => total + section.questions.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-indigo-100">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/sslc" className="transition hover:text-white">
              SSLC
            </Link>
            <span>/</span>
            <Link href="/sslc/chemistry" className="transition hover:text-white">
              Chemistry
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">Chapter 1</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-white">
                  KERALA STATE SYLLABUS
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-white">
                  CLASS 10
                </span>
                <span className="rounded-full bg-emerald-400/20 px-4 py-1.5 text-xs font-bold text-emerald-100">
                  MALAYALAM MEDIUM
                </span>
              </div>

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
                SSLC Chemistry Chapter 1
              </p>

              <h1 className="max-w-3xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                ജൈവസംയുക്തങ്ങളുടെ നാമകരണവും ഐസോമെറിസവും
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-indigo-100 sm:text-lg">
                പത്താം ക്ലാസ് രസതന്ത്രം ഒന്നാം അധ്യായത്തിലെ പ്രധാന ആശയങ്ങൾ,
                IUPAC നാമകരണ രീതികൾ, ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ, ഐസോമെറിസം എന്നിവ
                ലളിതമായി പഠിക്കാം. പരീക്ഷയ്ക്ക് തയ്യാറെടുക്കാൻ സഹായിക്കുന്ന
                ചോദ്യങ്ങളും ഉത്തരങ്ങളും ഇവിടെ ലഭ്യമാണ്.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#questions"
                  className="rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-indigo-900 shadow-lg shadow-indigo-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  ചോദ്യങ്ങൾ പഠിക്കാം
                </a>
                <a
                  href="#topics"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  അധ്യായത്തിലെ വിഷയങ്ങൾ
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-indigo-950/20 backdrop-blur-md">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                  ⚗️
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
                  Chemistry Study Guide
                </p>
                <h2 className="mt-3 text-2xl font-extrabold">
                  Chapter 1
                </h2>
                <p className="mt-2 text-sm leading-7 text-indigo-100">
                  ജൈവസംയുക്തങ്ങളുടെ ഘടനയും നാമകരണവും ഐസോമെറിസത്തിന്റെ
                  വിവിധ തരങ്ങളും മനസ്സിലാക്കുന്നതിനുള്ള പഠനസഹായി.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-2xl font-black">{totalQuestions}</p>
                    <p className="mt-1 text-xs text-indigo-100">
                      ചോദ്യങ്ങളും ഉത്തരങ്ങളും
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-2xl font-black">6</p>
                    <p className="mt-1 text-xs text-indigo-100">
                      പ്രധാന വിഭാഗങ്ങൾ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        {/* Study Tip */}
        <div className="mb-10 rounded-2xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xl dark:bg-blue-900">
              💡
            </div>
            <div>
              <h2 className="font-extrabold text-blue-950 dark:text-blue-100">
                ഈ അധ്യായം എങ്ങനെ പഠിക്കാം?
              </h2>
              <p className="mt-1 text-sm leading-7 text-blue-900 dark:text-blue-200">
                ആദ്യം ഓരോ വിഷയത്തിന്റെയും അടിസ്ഥാന ആശയങ്ങൾ മനസ്സിലാക്കുക.
                തുടർന്ന് IUPAC നാമകരണ ചോദ്യങ്ങൾ പരിശീലിക്കുക. ഫങ്ഷണൽ
                ഗ്രൂപ്പുകളും ഐസോമെറിസത്തിന്റെ തരങ്ങളും താരതമ്യം ചെയ്ത്
                പഠിക്കുന്നത് പരീക്ഷയിൽ കൂടുതൽ സഹായിക്കും.
              </p>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Main Content */}
          <div className="space-y-10 lg:col-span-8">
            {/* About */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-xl dark:bg-indigo-950">
                  📘
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Introduction
                  </p>
                  <h2 className="text-2xl font-black">ഈ അധ്യായത്തെക്കുറിച്ച്</h2>
                </div>
              </div>

              <p className="text-sm leading-8 text-slate-600 dark:text-slate-300">
                ദൈനംദിന ജീവിതത്തിൽ ഉപയോഗിക്കുന്ന നിരവധി വസ്തുക്കൾ ജൈവ
                രസതന്ത്രവുമായി ബന്ധപ്പെട്ടവയാണ്. കാർബൺ സംയുക്തങ്ങളുടെ
                എണ്ണം വളരെ വലുതാണ്. ഈ അധ്യായത്തിൽ ജൈവസംയുക്തങ്ങളുടെ
                നാമകരണം, കാർബൺ ശൃംഖലകൾ, ആൽക്കെയ്നുകൾ, ആൽക്കീനുകൾ,
                ആൽക്കൈനുകൾ, ഫങ്ഷണൽ ഗ്രൂപ്പുകൾ, അരോമാറ്റിക് സംയുക്തങ്ങൾ,
                ഐസോമെറിസം എന്നിവ പഠിക്കുന്നു.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">
                സംയുക്തങ്ങളുടെ ഘടന മനസ്സിലാക്കുന്നതിനും അവയ്ക്ക് ശാസ്ത്രീയമായി
                പേര് നൽകുന്നതിനും IUPAC നാമകരണ രീതി സഹായിക്കുന്നു. ഒരേ
                തന്മാത്രാ സൂത്രവാക്യമുള്ള സംയുക്തങ്ങൾക്ക് വ്യത്യസ്ത ഘടനകൾ
                ഉണ്ടാകുന്ന പ്രതിഭാസമാണ് ഐസോമെറിസം.
              </p>
            </section>

            {/* Topics */}
            <section id="topics" className="scroll-mt-6">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Chapter Overview
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  അധ്യായത്തിലെ പ്രധാന വിഷയങ്ങൾ
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  ഈ അധ്യായത്തിൽ പഠിക്കേണ്ട പ്രധാനപ്പെട്ട ഏഴ് വിഷയങ്ങൾ.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {topics.map((topic) => (
                  <div
                    key={topic.number}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-black text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {topic.number}
                      </span>
                      <span className="text-xl text-indigo-300 transition group-hover:text-indigo-600 dark:text-indigo-700">
                        →
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold">{topic.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {topic.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Study Materials */}
            <section>
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Study Materials
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  അധ്യായ പഠനസഹായികൾ
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-6 dark:border-indigo-900 dark:from-indigo-950/60 dark:to-blue-950/40">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm dark:bg-slate-900">
                    📖
                  </div>
                  <h3 className="text-lg font-extrabold">
                    മലയാളം മീഡിയം പഠനം
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    മലയാളത്തിലുള്ള വിശദീകരണങ്ങളും പ്രധാന ആശയങ്ങളും ചോദ്യോത്തരങ്ങളും
                    ഉപയോഗിച്ച് അധ്യായം പഠിക്കാം.
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                    Malayalam Medium
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl dark:bg-amber-950">
                    ✍️
                  </div>
                  <h3 className="text-lg font-extrabold">
                    ചോദ്യോത്തര പരിശീലനം
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    അടിസ്ഥാന ആശയങ്ങൾ മുതൽ ഉയർന്ന തലത്തിലുള്ള ചോദ്യങ്ങൾ വരെ
                    ക്രമമായി പരിശീലിക്കാം.
                  </p>
                  <a
                    href="#questions"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700 hover:text-indigo-900 dark:text-indigo-300"
                  >
                    ചോദ്യങ്ങളിലേക്ക് പോകുക <span>→</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Questions */}
            <section id="questions" className="scroll-mt-6">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Exam Preparation
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  SSLC പരീക്ഷാ തയ്യാറെടുപ്പിനായി ഈ അധ്യായത്തിലെ പ്രധാനപ്പെട്ട
                  {` ${totalQuestions} `}ചോദ്യങ്ങളും ഉത്തരങ്ങളും ആറ് വിഭാഗങ്ങളായി
                  നൽകിയിരിക്കുന്നു.
                </p>
              </div>

              <div className="space-y-6">
                {questionSections.map((section, sectionIndex) => (
                  <div
                    key={section.title}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-blue-50 px-5 py-5 dark:border-slate-800 dark:from-indigo-950/70 dark:to-blue-950/50 sm:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Section {sectionIndex + 1}
                          </p>
                          <h3 className="mt-1 text-lg font-black text-slate-900 dark:text-white">
                            {section.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {section.subtitle}
                          </p>
                        </div>
                        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300">
                          {section.questions.length} ചോദ്യങ്ങൾ
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {section.questions.map((item, questionIndex) => (
                        <details
                          key={questionIndex}
                          className="group px-5 py-4 sm:px-6"
                        >
                          <summary className="flex cursor-pointer list-none items-start gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                              {questionIndex + 1}
                            </span>
                            <span className="flex-1 pt-1 text-sm font-bold leading-7 text-slate-800 dark:text-slate-100">
                              {item.q}
                            </span>
                            <span className="ml-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 dark:bg-slate-800 dark:text-slate-300">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                className="h-4 w-4"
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

                          <div className="ml-11 mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                            <p className="mb-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              ഉത്തരം
                            </p>
                            <p className="text-sm leading-8 text-slate-700 dark:text-slate-200">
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

            {/* Revision Notes */}
            <section>
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Quick Revision
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  വേഗത്തിലുള്ള ആവർത്തനക്കുറിപ്പുകൾ
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  പരീക്ഷയ്ക്ക് മുമ്പ് ഓർത്തിരിക്കേണ്ട പ്രധാനപ്പെട്ട കാര്യങ്ങൾ.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {revisionNotes.map((note, index) => (
                  <div
                    key={note.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-sm font-black text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {index + 1}
                      </span>
                      <h3 className="font-extrabold">{note.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {note.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2 text-sm leading-7 text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-1 text-indigo-500">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 p-7 text-white shadow-xl sm:p-9">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                  Exam Focus Plus
                </p>
                <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                  നന്നായി പഠിക്കൂ. മികച്ച വിജയം നേടൂ.
                </h2>
                <p className="mt-3 text-sm leading-7 text-indigo-100">
                  ഓരോ വിഷയവും ക്രമമായി പഠിക്കുകയും ചോദ്യങ്ങൾ പരിശീലിക്കുകയും
                  ചെയ്യുക. SSLC പരീക്ഷയ്ക്ക് ആത്മവിശ്വാസത്തോടെ തയ്യാറെടുക്കാൻ
                  Exam Focus Plus നിങ്ങളോടൊപ്പമുണ്ട്.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-red-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                  YouTube Video Classes
                </a>
              </div>
            </section>

            {/* Navigation */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/sslc/chemistry"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Back to
                  </p>
                  <p className="mt-1 font-extrabold">Chemistry Chapters</p>
                </div>
                <span className="text-xl text-indigo-600">←</span>
              </Link>

              <Link
                href="/sslc"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Explore
                  </p>
                  <p className="mt-1 font-extrabold">All SSLC Subjects</p>
                </div>
                <span className="text-xl text-indigo-600">→</span>
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-6 space-y-6">
              {/* Chapter Resources */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-black">അധ്യായത്തിലെ വിഭവങ്ങൾ</h2>
                <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                  ഈ പേജിലെ പ്രധാന ഭാഗങ്ങളിലേക്ക് വേഗത്തിൽ പോകാം.
                </p>

                <div className="mt-5 space-y-2">
                  <a
                    href="#topics"
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-bold transition hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-950"
                  >
                    <span>പ്രധാന വിഷയങ്ങൾ</span>
                    <span className="text-indigo-600">→</span>
                  </a>
                  <a
                    href="#questions"
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-bold transition hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-950"
                  >
                    <span>ചോദ്യങ്ങളും ഉത്തരങ്ങളും</span>
                    <span className="text-indigo-600">→</span>
                  </a>
                </div>
              </div>

              {/* Other Subjects */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-black">മറ്റ് SSLC വിഷയങ്ങൾ</h2>
                <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                  മറ്റ് വിഷയങ്ങളിലെ പഠനസഹായികൾ കാണുക.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {otherSubjects.map((subject) => (
                    <Link
                      key={subject.name}
                      href={subject.href}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-center text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-800 dark:hover:bg-indigo-950"
                    >
                      {subject.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Brand Card */}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 p-6 text-white shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl">
                  🎓
                </div>
                <h2 className="mt-4 text-xl font-black">Exam Focus Plus</h2>
                <p className="mt-2 text-sm leading-7 text-indigo-100">
                  കേരള സിലബസ് വിദ്യാർത്ഥികൾക്കായി പഠനസഹായികളും പരീക്ഷാ
                  അപ്ഡേറ്റുകളും വീഡിയോ ക്ലാസുകളും.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-extrabold transition hover:bg-red-700"
                >
                  <span>▶</span>
                  YouTube Channel
                </a>
              </div>

              {/* Study Tip */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <h2 className="font-extrabold text-amber-950 dark:text-amber-200">
                    പഠന നിർദേശം
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-amber-900 dark:text-amber-100">
                  IUPAC നാമകരണത്തിലെ വേഡ് റൂട്ടുകളും പ്രത്യയങ്ങളും
                  ഫങ്ഷണൽ ഗ്രൂപ്പുകളും പ്രത്യേകം പരിശീലിക്കുക. ഐസോമെറിസത്തിന്റെ
                  ഓരോ തരത്തിനും ഉദാഹരണങ്ങൾ പഠിക്കുന്നത് മറുപടി എഴുതാൻ സഹായിക്കും.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-center sm:px-8 md:flex-row md:items-center md:justify-between md:text-left">
          <div>
            <p className="text-lg font-black text-slate-900 dark:text-white">
              Exam Focus Plus
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Your Exams. Your Preparation. Your Success.
            </p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Exam Focus Plus. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
