
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Physics Chapter 2 Lenses Malayalam Notes, Questions and Answers | Kerala Syllabus",
  description:
    "എസ്.എസ്.എൽ.സി ഫിസിക്സ് അധ്യായം 2 ലെൻസസ് മലയാളം മീഡിയം നോട്ട്സ്, പ്രധാന ചോദ്യോത്തരങ്ങൾ, ലെൻസ് സമവാക്യം, ആവർധനം, ലെൻസിന്റെ പവർ, സംഖ്യാ പ്രശ്നങ്ങൾ.",
  keywords: [
    "SSLC Physics Chapter 2 Malayalam",
    "Lenses Malayalam Notes",
    "SSLC Physics Malayalam Medium",
    "Kerala Syllabus Class 10 Physics",
    "കോൺവെക്സ് ലെൻസ്",
    "കോൺകേവ് ലെൻസ്",
    "ലെൻസ് സമവാക്യം",
    "ലെൻസിന്റെ പവർ",
    "ആവർധനം",
    "SSLC Physics Questions and Answers Malayalam",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/physics/chapter-2-mm",
  },
  openGraph: {
    title: "SSLC Physics Chapter 2 – ലെൻസുകൾ | Exam Focus Plus",
    description:
      "എസ്.എസ്.എൽ.സി ഫിസിക്സ് അധ്യായം 2 ലെൻസുകൾ – മലയാളം മീഡിയം പ്രധാന ചോദ്യോത്തരങ്ങളും പഠനസഹായികളും.",
    url: "https://examfocusplus.in/sslc/physics/chapter-2-mm",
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
    q: "മധ്യഭാഗം കട്ടിയുള്ളതും അരികുകൾ കനം കുറഞ്ഞതുമായ ലെൻസ് ഏതാണ്?",
    a: "കോൺവെക്സ് ലെൻസ് (ഉത്തല ലെൻസ്).",
  },
  {
    q: "മധ്യഭാഗം കനം കുറഞ്ഞതും അരികുകൾ കട്ടിയുള്ളതുമായ ലെൻസ് ഏതാണ്?",
    a: "കോൺകേവ് ലെൻസ് (അവതല ലെൻസ്).",
  },
  {
    q: "സമാന്തര പ്രകാശരശ്മികളെ അഭിസരിപ്പിക്കുന്ന ലെൻസ് ഏതാണ്?",
    a: "കോൺവെക്സ് ലെൻസ്.",
  },
  {
    q: "സമാന്തര പ്രകാശരശ്മികളെ അപസരിപ്പിക്കുന്ന ലെൻസ് ഏതാണ്?",
    a: "കോൺകേവ് ലെൻസ്.",
  },
  {
    q: "ലെൻസിന്റെ മധ്യബിന്ദുവിനെ എന്തു വിളിക്കുന്നു?",
    a: "ഒപ്റ്റിക് സെന്റർ (പ്രകാശിക കേന്ദ്രം).",
  },
  {
    q: "വക്രതാകേന്ദ്രങ്ങളിലൂടെയും ഒപ്റ്റിക് സെന്ററിലൂടെയും കടന്നുപോകുന്ന സാങ്കൽപ്പിക രേഖയുടെ പേരെന്ത്?",
    a: "ഒപ്റ്റിക് ആക്സിസ് (പ്രകാശിക അക്ഷം).",
  },
  {
    q: "പ്രകാശം കടന്നുപോകുന്ന ലെൻസിന്റെ ഭാഗത്തെ എന്തു വിളിക്കുന്നു?",
    a: "അപ്പർച്ചർ (പ്രകാശദ്വാരം).",
  },
  {
    q: "ഒപ്റ്റിക് സെന്ററും പ്രധാന ഫോക്കസും തമ്മിലുള്ള ദൂരത്തിന്റെ പേരെന്ത്?",
    a: "ഫോക്കൽ ദൂരം.",
  },
  {
    q: "ഒരു ലെൻസിന് എത്ര പ്രധാന ഫോക്കസുകൾ ഉണ്ട്?",
    a: "ഒരു ലെൻസിന് രണ്ട് പ്രധാന ഫോക്കസുകളുണ്ട്. ലെൻസിന്റെ ഇരുവശത്തുമായി ഓരോന്നുവീതം.",
  },
  {
    q: "കോൺവെക്സ് ലെൻസിന്റെ പ്രധാന ഫോക്കസിന്റെ സ്വഭാവം എന്താണ്?",
    a: "റിയൽ (യഥാർത്ഥം).",
  },
  {
    q: "കോൺകേവ് ലെൻസിന്റെ പ്രധാന ഫോക്കസിന്റെ സ്വഭാവം എന്താണ്?",
    a: "വെർച്വൽ (മിഥ്യ).",
  },
  {
    q: "മാഗ്നിഫൈയിങ് ഗ്ലാസായി ഉപയോഗിക്കുന്ന ലെൻസ് ഏതാണ്?",
    a: "കോൺവെക്സ് ലെൻസ്.",
  },
  {
    q: "സ്ക്രീനിൽ ലഭിക്കുന്ന പ്രതിബിംബം ഏതു തരത്തിലുള്ളതാണ്?",
    a: "റിയൽ പ്രതിബിംബം.",
  },
  {
    q: "സ്ക്രീനിൽ ലഭിക്കാത്ത പ്രതിബിംബം ഏതു തരത്തിലുള്ളതാണ്?",
    a: "വെർച്വൽ പ്രതിബിംബം.",
  },
  {
    q: "ലെൻസിന്റെ പവറിന്റെ SI യൂണിറ്റ് എന്താണ്?",
    a: "ഡയോപ്റ്റർ (D).",
  },
];

const twoMarks: QA[] = [
  {
    q: "കോൺവെക്സ് ലെൻസിന്റെ രണ്ട് സവിശേഷതകൾ എഴുതുക.",
    a: "1. മധ്യഭാഗം കട്ടിയുള്ളതും അരികുകൾ കനം കുറഞ്ഞതുമാണ്.\n2. സമാന്തര പ്രകാശരശ്മികളെ അഭിസരിപ്പിക്കുന്നു.",
  },
  {
    q: "കോൺകേവ് ലെൻസിന്റെ രണ്ട് സവിശേഷതകൾ എഴുതുക.",
    a: "1. മധ്യഭാഗം കനം കുറഞ്ഞതും അരികുകൾ കട്ടിയുള്ളതുമാണ്.\n2. സമാന്തര പ്രകാശരശ്മികളെ അപസരിപ്പിക്കുന്നു.",
  },
  {
    q: "എന്താണ് ലെൻസ്?",
    a: "ഓരോ അപവർത്തന പ്രതലവും ഒരു ഗോളത്തിന്റെ ഭാഗമായിട്ടുള്ള സുതാര്യ മാധ്യമമാണ് ലെൻസ്.",
  },
  {
    q: "വക്രതാകേന്ദ്രങ്ങൾ എന്നതുകൊണ്ട് എന്താണ് അർത്ഥമാക്കുന്നത്?",
    a: "ഒരു ലെൻസിന്റെ ഓരോ അപവർത്തന പ്രതലവും ഓരോ ഗോളത്തിന്റെ ഭാഗമാണ്. ഈ ഗോളങ്ങളുടെ കേന്ദ്രങ്ങളെയാണ് വക്രതാകേന്ദ്രങ്ങൾ എന്നു വിളിക്കുന്നത്.",
  },
  {
    q: "ലെൻസിന്റെ ഒപ്റ്റിക് സെന്റർ എന്താണ്?",
    a: "ലെൻസിന്റെ മധ്യബിന്ദുവിനെയാണ് ഒപ്റ്റിക് സെന്റർ (O) എന്നു വിളിക്കുന്നത്.",
  },
  {
    q: "അപ്പർച്ചർ എന്നതുകൊണ്ട് എന്താണ് അർത്ഥമാക്കുന്നത്?",
    a: "പ്രകാശം കടന്നുപോകുന്ന ലെൻസിന്റെ ഭാഗമാണ് അപ്പർച്ചർ.",
  },
  {
    q: "അക്ഷരങ്ങൾ നിരീക്ഷിച്ചുകൊണ്ട് കോൺവെക്സ് ലെൻസിനെയും കോൺകേവ് ലെൻസിനെയും എങ്ങനെ തിരിച്ചറിയാം?",
    a: "ലെൻസിലൂടെ അക്ഷരങ്ങൾ നിരീക്ഷിച്ചുകൊണ്ട് ലെൻസ് വശങ്ങളിലേക്ക് നീക്കുമ്പോൾ, കോൺവെക്സ് ലെൻസിലൂടെ കാണുന്ന അക്ഷരങ്ങൾ ലെൻസ് നീക്കുന്ന ദിശയ്ക്ക് വിപരീത ദിശയിൽ നീങ്ങുന്നതായി കാണപ്പെടുന്നു. ഈ നിരീക്ഷണം ഉപയോഗിച്ച് ലെൻസുകളെ തിരിച്ചറിയാം.",
  },
  {
    q: "കോൺവെക്സ് ലെൻസിന്റെ പ്രധാന ഫോക്കസ് യഥാർത്ഥമാണെന്ന് പറയുന്നത് എന്തുകൊണ്ട്?",
    a: "ഒപ്റ്റിക് അക്ഷത്തിന് സമാന്തരമായ പ്രകാശരശ്മികൾ കോൺവെക്സ് ലെൻസിലൂടെ അപവർത്തനം സംഭവിച്ചശേഷം പ്രധാന ഫോക്കസിലൂടെ കടന്നുപോകുന്നു. അതിനാൽ അതിന്റെ പ്രധാന ഫോക്കസ് യഥാർത്ഥമാണ്.",
  },
  {
    q: "കോൺകേവ് ലെൻസിന്റെ പ്രധാന ഫോക്കസ് മിഥ്യയാണെന്ന് പറയുന്നത് എന്തുകൊണ്ട്?",
    a: "കോൺകേവ് ലെൻസിലൂടെ അപവർത്തനം സംഭവിക്കുന്ന പ്രകാശരശ്മികൾ അപസരിക്കുന്നു. ഈ രശ്മികൾ ലെൻസിന്റെ അതേ വശത്തുള്ള ഒരു ബിന്ദുവിൽനിന്ന് വരുന്നതായി തോന്നുന്നു. അതിനാൽ പ്രധാന ഫോക്കസ് മിഥ്യയാണ്.",
  },
  {
    q: "എന്താണ് ഫോക്കൽ ദൂരം?",
    a: "ലെൻസിന്റെ ഒപ്റ്റിക് സെന്ററിൽനിന്ന് പ്രധാന ഫോക്കസിലേക്കുള്ള ദൂരമാണ് ഫോക്കൽ ദൂരം (f).",
  },
  {
    q: "റിയൽ പ്രതിബിംബവും വെർച്വൽ പ്രതിബിംബവും തമ്മിലുള്ള വ്യത്യാസം എന്താണ്?",
    a: "റിയൽ പ്രതിബിംബം സ്ക്രീനിൽ ലഭിക്കും. വെർച്വൽ പ്രതിബിംബം സ്ക്രീനിൽ ലഭിക്കില്ല. പ്രകാശിക സംവിധാനത്തിലൂടെ നോക്കുമ്പോൾ മാത്രമേ അത് കാണാൻ കഴിയൂ.",
  },
  {
    q: "കോൺവെക്സ് ലെൻസിന്റെ ഏകദേശ ഫോക്കൽ ദൂരം എങ്ങനെ കണ്ടെത്താം?",
    a: "ഒരു മരമോ കെട്ടിടമോ പോലുള്ള ദൂരെയുള്ള വസ്തുവിന്റെ പ്രതിബിംബം കോൺവെക്സ് ലെൻസ് ഉപയോഗിച്ച് സ്ക്രീനിൽ രൂപപ്പെടുത്തുക. വ്യക്തമായ പ്രതിബിംബം ലഭിക്കുമ്പോൾ ലെൻസും സ്ക്രീനും തമ്മിലുള്ള ദൂരമാണ് ഏകദേശ ഫോക്കൽ ദൂരം.",
  },
];

const threeMarks: QA[] = [
  {
    q: "ഒപ്റ്റിക് സെന്റർ, ഒപ്റ്റിക് ആക്സിസ്, വക്രതാകേന്ദ്രങ്ങൾ എന്നിവ വിശദീകരിക്കുക.",
    a: "ഒപ്റ്റിക് സെന്റർ: ലെൻസിന്റെ മധ്യബിന്ദുവാണ് ഒപ്റ്റിക് സെന്റർ (O).\n\nവക്രതാകേന്ദ്രങ്ങൾ: ലെൻസിന്റെ അപവർത്തന പ്രതലങ്ങൾ ഭാഗമായിട്ടുള്ള ഗോളങ്ങളുടെ കേന്ദ്രങ്ങളാണ് വക്രതാകേന്ദ്രങ്ങൾ.\n\nഒപ്റ്റിക് ആക്സിസ്: ലെൻസിന്റെ വക്രതാകേന്ദ്രങ്ങളിലൂടെയും ഒപ്റ്റിക് സെന്ററിലൂടെയും കടന്നുപോകുന്ന സാങ്കൽപ്പിക രേഖയാണ് ഒപ്റ്റിക് ആക്സിസ്.",
  },
  {
    q: "ലെൻസുകളിൽ ഉപയോഗിക്കുന്ന കാർട്ടീഷ്യൻ ചിഹ്നരീതിയുടെ മൂന്ന് നിയമങ്ങൾ എഴുതുക.",
    a: "1. എല്ലാ ദൂരങ്ങളും ലെൻസിന്റെ ഒപ്റ്റിക് സെന്ററിൽനിന്നാണ് അളക്കുന്നത്.\n2. പതനരശ്മിയുടെ ദിശയിൽ അളക്കുന്ന ദൂരങ്ങൾ പോസിറ്റീവും അതിന് വിപരീത ദിശയിൽ അളക്കുന്ന ദൂരങ്ങൾ നെഗറ്റീവുമാണ്.\n3. ഒപ്റ്റിക് അക്ഷത്തിന് മുകളിൽ അളക്കുന്ന ദൂരങ്ങൾ പോസിറ്റീവും താഴെ അളക്കുന്ന ദൂരങ്ങൾ നെഗറ്റീവുമാണ്.",
  },
  {
    q: "ഒരു വസ്തുവിനെ 2F-ന് അപ്പുറം വെച്ചാൽ കോൺവെക്സ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബത്തിന്റെ സവിശേഷതകൾ എഴുതുക.",
    a: "സ്ഥാനം: ലെൻസിന്റെ മറുവശത്ത് F-നും 2F-നും ഇടയിൽ.\n\nസവിശേഷതകൾ: വലിപ്പം കുറഞ്ഞത്, തലകീഴായത്, യഥാർത്ഥം.",
  },
  {
    q: "ഒരു വസ്തുവിനെ 2F-ൽ വെച്ചാൽ കോൺവെക്സ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബത്തിന്റെ സവിശേഷതകൾ എഴുതുക.",
    a: "സ്ഥാനം: ലെൻസിന്റെ മറുവശത്ത് 2F-ൽ.\n\nസവിശേഷതകൾ: വസ്തുവിന്റെ അതേ വലിപ്പം, തലകീഴായത്, യഥാർത്ഥം.",
  },
  {
    q: "ഒരു വസ്തുവിനെ F-നും 2F-നും ഇടയിൽ വെച്ചാൽ കോൺവെക്സ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബത്തിന്റെ സവിശേഷതകൾ എഴുതുക.",
    a: "സ്ഥാനം: ലെൻസിന്റെ മറുവശത്ത് 2F-ന് അപ്പുറം.\n\nസവിശേഷതകൾ: വലുതായത്, തലകീഴായത്, യഥാർത്ഥം.",
  },
  {
    q: "ഒരു വസ്തുവിനെ കോൺവെക്സ് ലെൻസിന്റെ പ്രധാന ഫോക്കസിൽ വെച്ചാൽ എന്ത് സംഭവിക്കും?",
    a: "അപവർത്തനത്തിനുശേഷം പ്രകാശരശ്മികൾ പരസ്പരം സമാന്തരമാകുന്നു. അവ ഒരു നിശ്ചിത അകലത്തിൽ സംഗമിക്കുന്നില്ല. പ്രതിബിംബം അനന്തതയിൽ രൂപപ്പെടുന്നു.",
  },
  {
    q: "ഒരു വസ്തുവിനെ F-നും ലെൻസിനും ഇടയിൽ വെച്ചാൽ കോൺവെക്സ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബത്തിന്റെ സവിശേഷതകൾ എഴുതുക.",
    a: "സ്ഥാനം: വസ്തു സ്ഥിതിചെയ്യുന്ന ലെൻസിന്റെ അതേ വശത്ത്.\n\nസവിശേഷതകൾ: വലുതായത്, നിവർന്നത്, മിഥ്യ.",
  },
  {
    q: "കോൺകേവ് ലെൻസ് എപ്പോഴും മിഥ്യാ പ്രതിബിംബം രൂപപ്പെടുത്തുന്നത് എന്തുകൊണ്ട്?",
    a: "കോൺകേവ് ലെൻസ് പ്രകാശരശ്മികളെ അപസരിപ്പിക്കുന്നു. അപവർത്തനത്തിനുശേഷമുള്ള രശ്മികൾ യഥാർത്ഥത്തിൽ സംഗമിക്കുന്നില്ല. അവ ലെൻസിന്റെ അതേ വശത്തുള്ള ഒരു ബിന്ദുവിൽനിന്ന് വരുന്നതായി തോന്നുന്നു. അതിനാൽ പ്രതിബിംബം എപ്പോഴും മിഥ്യയായിരിക്കും.",
  },
  {
    q: "കോൺകേവ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബത്തിന്റെ സവിശേഷതകൾ എഴുതുക.",
    a: "പ്രതിബിംബം വസ്തു സ്ഥിതിചെയ്യുന്ന അതേ വശത്ത് പ്രധാന ഫോക്കസിനും ഒപ്റ്റിക് സെന്ററിനും ഇടയിൽ രൂപപ്പെടുന്നു. അത് മിഥ്യയും നിവർന്നതും വലിപ്പം കുറഞ്ഞതുമായിരിക്കും.",
  },
  {
    q: "എന്താണ് ആവർധനം? അതിന്റെ സമവാക്യങ്ങൾ എഴുതുക.",
    a: "പ്രതിബിംബത്തിന്റെ ഉയരവും വസ്തുവിന്റെ ഉയരവും തമ്മിലുള്ള അനുപാതമാണ് ആവർധനം.\n\nm = പ്രതിബിംബത്തിന്റെ ഉയരം / വസ്തുവിന്റെ ഉയരം\n\nm = hi / ho\n\nഇത് മറ്റൊരു രീതിയിൽ എഴുതാം:\n\nm = v / u",
  },
];

const fourFiveMarks: QA[] = [
  {
    q: "വസ്തുവിനെ വിവിധ സ്ഥാനങ്ങളിൽ വെക്കുമ്പോൾ കോൺവെക്സ് ലെൻസ് രൂപപ്പെടുത്തുന്ന പ്രതിബിംബങ്ങൾ വിശദീകരിക്കുക.",
    a: "1. വസ്തു 2F-ന് അപ്പുറം: പ്രതിബിംബം ലെൻസിന്റെ മറുവശത്ത് F-നും 2F-നും ഇടയിൽ രൂപപ്പെടുന്നു. വലിപ്പം കുറഞ്ഞത്, തലകീഴായത്, യഥാർത്ഥം.\n\n2. വസ്തു 2F-ൽ: പ്രതിബിംബം മറുവശത്ത് 2F-ൽ രൂപപ്പെടുന്നു. വസ്തുവിന്റെ അതേ വലിപ്പം, തലകീഴായത്, യഥാർത്ഥം.\n\n3. വസ്തു F-നും 2F-നും ഇടയിൽ: പ്രതിബിംബം മറുവശത്ത് 2F-ന് അപ്പുറം രൂപപ്പെടുന്നു. വലുതായത്, തലകീഴായത്, യഥാർത്ഥം.\n\n4. വസ്തു F-ൽ: പ്രതിബിംബം അനന്തതയിൽ രൂപപ്പെടുന്നു.\n\n5. വസ്തു F-നും ലെൻസിനും ഇടയിൽ: പ്രതിബിംബം വസ്തു സ്ഥിതിചെയ്യുന്ന അതേ വശത്ത് രൂപപ്പെടുന്നു. വലുതായത്, നിവർന്നത്, മിഥ്യ.",
  },
  {
    q: "കോൺകേവ് ലെൻസിലെ പ്രതിബിംബ രൂപീകരണം വിശദീകരിക്കുക.",
    a: "കോൺകേവ് ലെൻസ് പ്രകാശരശ്മികളെ അപസരിപ്പിക്കുന്നു. ഒരു വസ്തുവിനെ കോൺകേവ് ലെൻസിന് മുന്നിൽ വെക്കുമ്പോൾ അപവർത്തനത്തിനുശേഷമുള്ള പ്രകാശരശ്മികൾ വസ്തു സ്ഥിതിചെയ്യുന്ന അതേ വശത്തുള്ള പ്രധാന ഫോക്കസിനും ഒപ്റ്റിക് സെന്ററിനും ഇടയിലുള്ള ഒരു ബിന്ദുവിൽനിന്ന് വരുന്നതായി തോന്നുന്നു.\n\nരൂപപ്പെടുന്ന പ്രതിബിംബം എപ്പോഴും മിഥ്യയും നിവർന്നതും വലിപ്പം കുറഞ്ഞതുമായിരിക്കും. ഇത് സ്ക്രീനിൽ ലഭിക്കില്ല.",
  },
  {
    q: "കോമ്പൗണ്ട് മൈക്രോസ്കോപ്പിന്റെ പ്രവർത്തനം വിശദീകരിക്കുക.",
    a: "കോമ്പൗണ്ട് മൈക്രോസ്കോപ്പിൽ പ്രധാനമായും രണ്ട് കോൺവെക്സ് ലെൻസുകളുണ്ട്. അവ ഒബ്ജക്ടീവ് ലെൻസും ഐപീസ് ലെൻസുമാണ്.\n\nഒബ്ജക്ടീവ്: ഇത് വസ്തുവിനോട് അടുത്തായി സ്ഥാപിക്കുന്നു. വസ്തുവിനെ ഒബ്ജക്ടീവ് ലെൻസിന്റെ F-നും 2F-നും ഇടയിൽ വെക്കുന്നു. ഇത് 2F-ന് അപ്പുറം വലുതും യഥാർത്ഥവും തലകീഴുമായ പ്രതിബിംബം രൂപപ്പെടുത്തുന്നു.\n\nഐപീസ്: ഒബ്ജക്ടീവ് രൂപപ്പെടുത്തിയ പ്രതിബിംബം ഐപീസിന്റെ വസ്തുവായി പ്രവർത്തിക്കുന്നു. ഐപീസ് അതിന്റെ വലുതായ മിഥ്യാ പ്രതിബിംബം രൂപപ്പെടുത്തുന്നു. ഇതിലൂടെയാണ് നാം പ്രതിബിംബം നിരീക്ഷിക്കുന്നത്.\n\nഒബ്ജക്ടീവ് ലെൻസിന്റെ ഫോക്കൽ ദൂരം ഐപീസ് ലെൻസിന്റേതിനേക്കാൾ കുറവായിരിക്കും.",
  },
  {
    q: "റിഫ്രാക്ടിങ് ടെലിസ്കോപ്പിന്റെ പ്രവർത്തനം വിശദീകരിക്കുക.",
    a: "റിഫ്രാക്ടിങ് ടെലിസ്കോപ്പിൽ ഒബ്ജക്ടീവ്, ഐപീസ് എന്നീ രണ്ട് കോൺവെക്സ് ലെൻസുകളുണ്ട്.\n\nഒബ്ജക്ടീവ് ലെൻസിന് വലിയ അപ്പർച്ചറും കൂടുതൽ ഫോക്കൽ ദൂരവുമുണ്ട്. ദൂരെയുള്ള വസ്തുവിന്റെ ചെറുതും യഥാർത്ഥവും തലകീഴുമായ പ്രതിബിംബം ഇത് രൂപപ്പെടുത്തുന്നു.\n\nഈ പ്രതിബിംബം ഐപീസ് ലെൻസിന്റെ വസ്തുവായി പ്രവർത്തിക്കുന്നു. ഐപീസ് ലെൻസിന് കുറഞ്ഞ ഫോക്കൽ ദൂരവും ചെറിയ അപ്പർച്ചറുമാണുള്ളത്. ഇത് വലുതായ മിഥ്യാ പ്രതിബിംബം രൂപപ്പെടുത്തുന്നു. ഐപീസിലൂടെ ഈ പ്രതിബിംബം കാണാൻ കഴിയും.",
  },
  {
    q: "കാർട്ടീഷ്യൻ ചിഹ്നരീതിയുടെ നിയമങ്ങൾ വിശദീകരിക്കുക. ലെൻസ് സമവാക്യം എഴുതുക.",
    a: "കാർട്ടീഷ്യൻ ചിഹ്നരീതി:\n\n1. എല്ലാ ദൂരങ്ങളും ഒപ്റ്റിക് സെന്ററിൽനിന്നാണ് അളക്കുന്നത്.\n2. പതനരശ്മിയുടെ ദിശയിൽ അളക്കുന്ന ദൂരങ്ങൾ പോസിറ്റീവും വിപരീത ദിശയിൽ അളക്കുന്ന ദൂരങ്ങൾ നെഗറ്റീവുമാണ്.\n3. ഒപ്റ്റിക് അക്ഷത്തിന് മുകളിൽ അളക്കുന്ന ദൂരങ്ങൾ പോസിറ്റീവും താഴെ അളക്കുന്ന ദൂരങ്ങൾ നെഗറ്റീവുമാണ്.\n\nലെൻസ് സമവാക്യം:\n\n1/f = 1/v - 1/u\n\nഇവിടെ f എന്നത് ഫോക്കൽ ദൂരവും, u എന്നത് വസ്തുവിലേക്കുള്ള ദൂരവും, v എന്നത് പ്രതിബിംബത്തിലേക്കുള്ള ദൂരവുമാണ്.\n\nഇത് മറ്റൊരു രീതിയിൽ എഴുതാം:\n\nf = uv / (u - v)",
  },
];

const numericals: QA[] = [
  {
    q: "ഒരു ലെൻസിൽനിന്ന് 90 cm അകലെയാണ് ഒരു വസ്തു വെച്ചിരിക്കുന്നത്. അതിന്റെ പ്രതിബിംബം ലെൻസിന്റെ മറുവശത്ത് 30 cm അകലത്തിൽ രൂപപ്പെടുന്നു. ഫോക്കൽ ദൂരം കണക്കാക്കുക.",
    a: "നൽകിയിരിക്കുന്നത്:\nu = -90 cm\nv = +30 cm\n\nലെൻസ് സമവാക്യം:\nf = uv / (u - v)\n\nf = (-90 × 30) / (-90 - 30)\n\nf = -2700 / -120\n\nf = +22.5 cm\n\nഫോക്കൽ ദൂരം +22.5 cm ആണ്. ഫോക്കൽ ദൂരം പോസിറ്റീവ് ആയതിനാൽ ഇത് കോൺവെക്സ് ലെൻസാണ്.",
  },
  {
    q: "2 cm ഉയരമുള്ള ഒരു വസ്തുവിനെ 6 cm ഫോക്കൽ ദൂരമുള്ള കോൺവെക്സ് ലെൻസിൽനിന്ന് 12 cm അകലെ വെച്ചിരിക്കുന്നു. പ്രതിബിംബത്തിന്റെ സ്ഥാനവും സവിശേഷതകളും കണ്ടെത്തുക.",
    a: "നൽകിയിരിക്കുന്നത്:\nu = -12 cm\nf = +6 cm\nho = 2 cm\n\nലെൻസ് സമവാക്യം:\n1/f = 1/v - 1/u\n\n1/6 = 1/v - 1/(-12)\n\n1/6 = 1/v + 1/12\n\n1/v = 1/6 - 1/12 = 1/12\n\nv = +12 cm\n\nലെൻസിന്റെ മറുവശത്ത് 12 cm അകലത്തിൽ പ്രതിബിംബം രൂപപ്പെടുന്നു. വസ്തു 2F-ൽ ആയതിനാൽ പ്രതിബിംബം യഥാർത്ഥവും തലകീഴുമായിരിക്കും. വസ്തുവിന്റെ അതേ വലിപ്പമായിരിക്കും പ്രതിബിംബത്തിന്.",
  },
  {
    q: "ഒരു കോൺകേവ് ലെൻസിന്റെ ഫോക്കൽ ദൂരം 20 cm ആണ്. അതിന്റെ മുന്നിൽ 30 cm അകലെ ഒരു വസ്തു വെച്ചിരിക്കുന്നു. പ്രതിബിംബത്തിലേക്കുള്ള ദൂരം കണക്കാക്കുക.",
    a: "നൽകിയിരിക്കുന്നത്:\nf = -20 cm\nu = -30 cm\n\nലെൻസ് സമവാക്യം:\n1/f = 1/v - 1/u\n\n-1/20 = 1/v - 1/(-30)\n\n-1/20 = 1/v + 1/30\n\n1/v = -1/20 - 1/30\n\n1/v = -5/60\n\nv = -12 cm\n\nവസ്തു സ്ഥിതിചെയ്യുന്ന അതേ വശത്ത് ലെൻസിൽനിന്ന് 12 cm അകലത്തിൽ പ്രതിബിംബം രൂപപ്പെടുന്നു.",
  },
  {
    q: "u = -90 cm, v = +30 cm ആയിരിക്കുമ്പോൾ ആവർധനം കണക്കാക്കുക. പ്രതിബിംബത്തിന്റെ സ്വഭാവം വ്യക്തമാക്കുക.",
    a: "ആവർധനം:\nm = v / u\n\nm = 30 / -90\n\nm = -1/3\n\nആവർധനം -1/3 ആണ്. ഇതിന്റെ പരിമാണം ഒന്നിൽ കുറവായതിനാൽ പ്രതിബിംബം വലിപ്പം കുറഞ്ഞതാണ്. നെഗറ്റീവ് ചിഹ്നം പ്രതിബിംബം തലകീഴാണെന്ന് സൂചിപ്പിക്കുന്നു. പ്രതിബിംബം യഥാർത്ഥമാണ്.",
  },
  {
    q: "ഒരു ലെൻസിന്റെ ഫോക്കൽ ദൂരം -25 cm ആണ്. അതിന്റെ പവർ കണക്കാക്കി ലെൻസ് ഏതാണെന്ന് തിരിച്ചറിയുക.",
    a: "നൽകിയിരിക്കുന്നത്:\nf = -25 cm = -0.25 m\n\nലെൻസിന്റെ പവർ:\nP = 1/f\n\nP = 1 / -0.25\n\nP = -4 D\n\nലെൻസിന്റെ പവർ -4 ഡയോപ്റ്റർ ആണ്. പവർ നെഗറ്റീവ് ആയതിനാൽ ഇത് കോൺകേവ് ലെൻസാണ്.",
  },
];

const subjects = [
  { name: "രസതന്ത്രം", href: "/sslc/chemistry" },
  { name: "ജീവശാസ്ത്രം", href: "/sslc/biology" },
  { name: "ഗണിതം", href: "/sslc/maths" },
  { name: "സാമൂഹ്യശാസ്ത്രം", href: "/sslc/social-science" },
  { name: "ഇംഗ്ലീഷ്", href: "/sslc/english" },
  { name: "മലയാളം 1", href: "/sslc/malayalam-1" },
  { name: "മലയാളം 2", href: "/sslc/malayalam-2" },
  { name: "ഹിന്ദി", href: "/sslc/hindi" },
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
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          {questions.length} ചോദ്യങ്ങൾ
        </span>
      </div>

      <div className="space-y-3">
        {questions.map((item, index) => (
          <details
            key={item.q}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-200 hover:shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-start gap-3 p-4 sm:p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-extrabold text-blue-700">
                {index + 1}
              </span>
              <span className="flex-1 pt-1 text-sm font-bold leading-6 text-slate-800 sm:text-base">
                {item.q}
              </span>
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-open:rotate-180">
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
            <div className="border-t border-slate-100 bg-blue-50/40 px-4 py-4 sm:px-5 sm:py-5">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                ഉത്തരം
              </p>
              <p className="whitespace-pre-line pl-0 text-sm leading-7 text-slate-700 sm:pl-11 sm:text-[15px]">
                {item.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function ChapterTwoMalayalamPage() {
  const totalQuestions =
    oneMark.length +
    twoMarks.length +
    threeMarks.length +
    fourFiveMarks.length +
    numericals.length;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-900 to-blue-700">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-blue-100 sm:text-sm">
            <Link href="/" className="transition hover:text-white">
              ഹോം
            </Link>
            <span>/</span>
            <Link href="/sslc" className="transition hover:text-white">
              SSLC
            </Link>
            <span>/</span>
            <Link href="/sslc/physics" className="transition hover:text-white">
              ഫിസിക്സ്
            </Link>
            <span>/</span>
            <span className="text-white">അധ്യായം 2</span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-blue-300/30 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-100">
              കേരള സംസ്ഥാന സിലബസ് • പത്താം ക്ലാസ്
            </span>

            <h1 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              SSLC ഫിസിക്സ് അധ്യായം 2
              <span className="mt-2 block text-blue-200">ലെൻസുകൾ</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              അധ്യായം 2 – ലെൻസുകൾ എന്ന പാഠത്തിലെ പ്രധാന ചോദ്യോത്തരങ്ങൾ,
              വിശദീകരണങ്ങൾ, ലെൻസ് സമവാക്യങ്ങൾ, സംഖ്യാ പ്രശ്നങ്ങൾ, റിവിഷൻ
              പഠനസാമഗ്രികൾ എന്നിവ മലയാളത്തിൽ പഠിക്കാം.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#important-questions"
                className="rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-blue-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                പ്രധാന ചോദ്യോത്തരങ്ങൾ
              </a>
              <a
                href="#textbook"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                പാഠപുസ്തകം PDF
              </a>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                <p className="text-2xl font-black text-white">
                  {totalQuestions}
                </p>
                <p className="mt-1 text-xs text-blue-100">പ്രധാന ചോദ്യങ്ങൾ</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                <p className="text-2xl font-black text-white">5</p>
                <p className="mt-1 text-xs text-blue-100">ചോദ്യ വിഭാഗങ്ങൾ</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 p-3">
                <p className="text-2xl font-black text-white">10</p>
                <p className="mt-1 text-xs text-blue-100">പഠന വിഷയങ്ങൾ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-8">
          {/* Chapter Introduction */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl">
                🔍
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  ഫിസിക്സ് • അധ്യായം 2
                </p>
                <h2 className="text-xl font-extrabold text-slate-900">
                  ഈ അധ്യായത്തെക്കുറിച്ച്
                </h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              പ്രകാശത്തെ അപവർത്തനം ചെയ്യുന്ന സുതാര്യമായ പ്രകാശിക ഉപകരണങ്ങളാണ്
              ലെൻസുകൾ. ഈ അധ്യായത്തിൽ കോൺവെക്സ്, കോൺകേവ് ലെൻസുകൾ, അവയുടെ
              സവിശേഷതകൾ, പ്രധാന ഫോക്കസ്, ഫോക്കൽ ദൂരം, പ്രതിബിംബ രൂപീകരണം
              എന്നിവ പഠിക്കുന്നു. കൂടാതെ ലെൻസ് സമവാക്യം, ആവർധനം, ലെൻസിന്റെ
              പവർ, കോമ്പൗണ്ട് മൈക്രോസ്കോപ്പ്, റിഫ്രാക്ടിങ് ടെലിസ്കോപ്പ്
              തുടങ്ങിയ പ്രകാശിക ഉപകരണങ്ങളുടെ പ്രവർത്തനവും പരിചയപ്പെടുന്നു.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "കോൺവെക്സ് ലെൻസും കോൺകേവ് ലെൻസും",
                "ലെൻസുമായി ബന്ധപ്പെട്ട പദങ്ങൾ",
                "പ്രധാന ഫോക്കസും ഫോക്കൽ ദൂരവും",
                "ലെൻസുകളിലെ പ്രതിബിംബ രൂപീകരണം",
                "രശ്മി രേഖാചിത്രങ്ങൾ",
                "ലെൻസ് സമവാക്യം",
                "കാർട്ടീഷ്യൻ ചിഹ്നരീതി",
                "ആവർധനവും പവറും",
                "കോമ്പൗണ്ട് മൈക്രോസ്കോപ്പ്",
                "റിഫ്രാക്ടിങ് ടെലിസ്കോപ്പ്",
              ].map((topic, index) => (
                <div
                  key={topic}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-blue-700">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    {topic}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Textbook Resources */}
          <section
            id="textbook"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                പഠനത്തിനുള്ള റഫറൻസ്
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                SSLC ഫിസിക്സ് പാഠപുസ്തകം
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                പത്താം ക്ലാസ് ഫിസിക്സ് പാഠപുസ്തകം നിങ്ങളുടെ ഇഷ്ടമുള്ള
                മീഡിയത്തിൽ വായിക്കുകയോ ഡൗൺലോഡ് ചെയ്യുകയോ ചെയ്യാം.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-lg">
                    📘
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800">
                      ഇംഗ്ലീഷ് മീഡിയം
                    </h3>
                    <p className="text-xs text-slate-500">ഫിസിക്സ് പാർട്ട് 1</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-blue-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    PDF കാണുക
                  </a>
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                  >
                    ഡൗൺലോഡ്
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-lg">
                    📗
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800">
                      മലയാളം മീഡിയം
                    </h3>
                    <p className="text-xs text-slate-500">ഫിസിക്സ് പാർട്ട് 1</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-indigo-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-indigo-800"
                  >
                    PDF കാണുക
                  </a>
                  <a
                    href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                  >
                    ഡൗൺലോഡ്
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Important Questions */}
          <section
            id="important-questions"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="mb-7">
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                പരീക്ഷാ തയ്യാറെടുപ്പ്
              </span>
              <h2 className="mt-3 text-2xl font-black text-slate-900">
                അധ്യായം 2 – പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                ലെൻസുകൾ എന്ന അധ്യായത്തിലെ പ്രധാന ചോദ്യങ്ങൾ. ഓരോ ചോദ്യത്തിലും
                ക്ലിക്ക് ചെയ്ത് ഉത്തരം കാണാം. മാർക്കിന്റെ അടിസ്ഥാനത്തിലും
                സംഖ്യാ പ്രശ്നങ്ങളായും ചോദ്യങ്ങൾ ക്രമീകരിച്ചിരിക്കുന്നു.
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                { label: "1 മാർക്ക്", count: oneMark.length, href: "#one-mark" },
                { label: "2 മാർക്ക്", count: twoMarks.length, href: "#two-marks" },
                { label: "3 മാർക്ക്", count: threeMarks.length, href: "#three-marks" },
                {
                  label: "4 / 5 മാർക്ക്",
                  count: fourFiveMarks.length,
                  href: "#four-five-marks",
                },
                {
                  label: "സംഖ്യാ പ്രശ്നങ്ങൾ",
                  count: numericals.length,
                  href: "#numericals",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <p className="text-2xl font-black text-blue-700">
                    {item.count}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-slate-600 sm:text-xs">
                    {item.label}
                  </p>
                </a>
              ))}
            </div>

            <div className="space-y-10">
              <QuestionSection
                id="one-mark"
                title="1 മാർക്ക് ചോദ്യങ്ങൾ"
                subtitle="ഒറ്റവാക്കിലോ ചെറിയ വാക്യത്തിലോ ഉത്തരം എഴുതുക"
                questions={oneMark}
              />

              <div className="border-t border-slate-100" />

              <QuestionSection
                id="two-marks"
                title="2 മാർക്ക് ചോദ്യങ്ങൾ"
                subtitle="ഹ്രസ്വ ഉത്തര ചോദ്യങ്ങൾ"
                questions={twoMarks}
              />

              <div className="border-t border-slate-100" />

              <QuestionSection
                id="three-marks"
                title="3 മാർക്ക് ചോദ്യങ്ങൾ"
                subtitle="ചെറിയ വിശദീകരണ ചോദ്യങ്ങൾ"
                questions={threeMarks}
              />

              <div className="border-t border-slate-100" />

              <QuestionSection
                id="four-five-marks"
                title="4 / 5 മാർക്ക് ചോദ്യങ്ങൾ"
                subtitle="വിശദമായി ഉത്തരം എഴുതേണ്ട ചോദ്യങ്ങൾ"
                questions={fourFiveMarks}
              />

              <div className="border-t border-slate-100" />

              <QuestionSection
                id="numericals"
                title="സംഖ്യാ പ്രശ്നങ്ങൾ"
                subtitle="ലെൻസ് സമവാക്യം, ആവർധനം, പവർ എന്നിവയെ അടിസ്ഥാനമാക്കിയുള്ള പ്രശ്നങ്ങൾ"
                questions={numericals}
              />
            </div>
          </section>

          {/* Quick Revision */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl">
                📝
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  അവസാനവട്ട റിവിഷൻ
                </p>
                <h2 className="text-xl font-extrabold text-slate-900">
                  പ്രധാന സമവാക്യങ്ങൾ
                </h2>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-700">
                  ലെൻസ് സമവാക്യം
                </p>
                <p className="mt-2 text-lg font-black text-blue-800">
                  1/f = 1/v − 1/u
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-700">ആവർധനം</p>
                <p className="mt-2 text-lg font-black text-blue-800">
                  m = hi/ho = v/u
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-700">
                  ലെൻസിന്റെ പവർ
                </p>
                <p className="mt-2 text-lg font-black text-blue-800">
                  P = 1/f
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  ഫോക്കൽ ദൂരം മീറ്ററിൽ നൽകണം. SI യൂണിറ്റ്: ഡയോപ്റ്റർ (D).
                </p>
              </div>
            </div>
          </section>

          {/* Navigation */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/sslc/physics/chapter-1-mm"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
            >
              ← മുൻ അധ്യായം: ശബ്ദതരംഗങ്ങൾ
            </Link>
            <Link
              href="/sslc/physics"
              className="rounded-xl bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
            >
              എല്ലാ ഫിസിക്സ് അധ്യായങ്ങളും
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Chapter Resources */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              അധ്യായത്തിലെ പഠനസാമഗ്രികൾ
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              ആവശ്യമായ പഠനവിഭവങ്ങളിലേക്ക് എളുപ്പത്തിൽ എത്താം
            </p>

            <div className="mt-5 space-y-2">
              <a
                href="#textbook"
                className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-100"
              >
                <span>പാഠപുസ്തകം PDF</span>
                <span>→</span>
              </a>
              <a
                href="#important-questions"
                className="flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-800 transition hover:bg-indigo-100"
              >
                <span>പ്രധാന ചോദ്യോത്തരങ്ങൾ</span>
                <span>→</span>
              </a>
              <a
                href="#numericals"
                className="flex items-center justify-between rounded-xl bg-purple-50 px-4 py-3 text-sm font-bold text-purple-800 transition hover:bg-purple-100"
              >
                <span>സംഖ്യാ പ്രശ്നങ്ങൾ</span>
                <span>→</span>
              </a>
              <a
                href="#important-questions"
                className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 transition hover:bg-amber-100"
              >
                <span>അധ്യായത്തിന്റെ റിവിഷൻ</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Other Subjects */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              മറ്റ് SSLC വിഷയങ്ങൾ
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              വിഷയാടിസ്ഥാനത്തിലുള്ള പഠനസാമഗ്രികൾ
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {subjects.map((subject) => (
                <Link
                  key={subject.name}
                  href={subject.href}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-center text-xs font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                >
                  {subject.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Physics Chapters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              SSLC ഫിസിക്സ് അധ്യായങ്ങൾ
            </h2>
            <div className="mt-4 space-y-2">
              <Link
                href="/sslc/physics/chapter-1-mm"
                className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 transition hover:bg-blue-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-black text-blue-700">
                  01
                </span>
                <span className="text-sm font-bold text-slate-700">
                  ശബ്ദതരംഗങ്ങൾ
                </span>
              </Link>
              <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-black text-white">
                  02
                </span>
                <span className="text-sm font-extrabold text-blue-800">
                  ലെൻസുകൾ
                </span>
                <span className="ml-auto text-[10px] font-bold text-blue-600">
                  നിലവിലെ അധ്യായം
                </span>
              </div>
            </div>
            <Link
              href="/sslc/physics"
              className="mt-4 block text-center text-xs font-extrabold text-blue-700 hover:text-blue-900"
            >
              എല്ലാ ഫിസിക്സ് പഠനസാമഗ്രികളും →
            </Link>
          </div>

          {/* Exam Focus Plus Promo */}
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-blue-900 to-blue-700 p-5 text-white shadow-lg">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-wider text-blue-100">
              EXAM FOCUS PLUS
            </span>
            <h2 className="mt-4 text-xl font-black leading-snug">
              മികച്ച തയ്യാറെടുപ്പ്.
              <br />
              ഉയർന്ന വിജയം.
            </h2>
            <p className="mt-3 text-sm leading-6 text-blue-100">
              കേരള സിലബസ് പഠനസാമഗ്രികൾ, പ്രധാന ചോദ്യങ്ങൾ, ചോദ്യപേപ്പറുകൾ,
              വീഡിയോ ക്ലാസുകൾ എന്നിവ ഒരിടത്ത് ലഭ്യമാക്കുന്നു.
            </p>
            <Link
              href="/"
              className="mt-5 block rounded-xl bg-white px-4 py-3 text-center text-sm font-extrabold text-blue-900 transition hover:bg-blue-50"
            >
              Exam Focus Plus സന്ദർശിക്കുക →
            </Link>
          </div>
        </aside>
      </div>

      {/* Footer Note */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center sm:px-6 lg:px-8">
          <p className="text-xs leading-6 text-slate-500">
            Exam Focus Plus – SSLC ഫിസിക്സ് അധ്യായം 2 ലെൻസുകൾ മലയാളം മീഡിയം
            പഠനസാമഗ്രികൾ, പ്രധാന ചോദ്യോത്തരങ്ങൾ, പത്താം ക്ലാസ് വിദ്യാർത്ഥികൾക്കുള്ള
            പരീക്ഷാ തയ്യാറെടുപ്പ്.
          </p>
        </div>
      </section>
    </main>
  );
}
