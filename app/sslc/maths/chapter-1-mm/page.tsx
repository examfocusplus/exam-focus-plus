import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Maths Chapter 1 സമാന്തരശ്രേണികൾ Notes & Questions Answers | Kerala Syllabus",
  description:
    "കേരള സിലബസ് പത്താം ക്ലാസ് ഗണിതം ഒന്നാം ഭാഗം ഒന്നാം അധ്യായമായ സമാന്തരശ്രേണികൾ പഠിക്കാം. സംഖ്യാരീതികൾ, സമാന്തരശ്രേണികൾ, പൊതു വ്യത്യാസം, സ്ഥാനങ്ങൾ, പദങ്ങൾ, പ്രധാന ചോദ്യോത്തരങ്ങൾ എന്നിവ ഉൾപ്പെടുത്തിയിരിക്കുന്നു.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-1-mm",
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
      q: "എന്താണ് സംഖ്യാശ്രേണി?",
      a: "ഒരു നിശ്ചിത നിയമമനുസരിച്ച് ഒന്നാമത്, രണ്ടാമത്, മൂന്നാമത് എന്നിങ്ങനെ കൃത്യമായ സ്ഥാനങ്ങളിൽ ക്രമീകരിച്ചിരിക്കുന്ന സംഖ്യകളുടെ കൂട്ടത്തെ സംഖ്യാശ്രേണി എന്നു പറയുന്നു.",
    },
    {
      q: "ഒരു ശ്രേണിയിലെ പദങ്ങൾ എന്നാലെന്ത്?",
      a: "ഒരു ശ്രേണിയിലെ സംഖ്യകളെയോ വസ്തുക്കളെയോ അതിന്റെ പദങ്ങൾ എന്നു വിളിക്കുന്നു.",
    },
    {
      q: "എന്താണ് സമാന്തരശ്രേണി?",
      a: "ഒരു സംഖ്യയിൽനിന്ന് ആരംഭിച്ച് ഒരേ സംഖ്യ ആവർത്തിച്ച് കൂട്ടിക്കൊണ്ട് ലഭിക്കുന്ന ശ്രേണിയെ സമാന്തരശ്രേണി എന്നു പറയുന്നു.",
    },
    {
      q: "സമാന്തരശ്രേണിയുടെ പൊതു വ്യത്യാസം എന്നാലെന്ത്?",
      a: "ഏതൊരു പദത്തിൽനിന്നും തൊട്ടുമുമ്പുള്ള പദം കുറയ്ക്കുമ്പോൾ ലഭിക്കുന്ന സംഖ്യയാണ് സമാന്തരശ്രേണിയുടെ പൊതു വ്യത്യാസം.",
    },
    {
      q: "2, 4, 6, 8, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം കാണുക.",
      a: "4 − 2 = 2. പൊതു വ്യത്യാസം 2 ആണ്.",
    },
    {
      q: "10, 13, 16, 19, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം കാണുക.",
      a: "13 − 10 = 3. പൊതു വ്യത്യാസം 3 ആണ്.",
    },
    {
      q: "10, 7, 4, 1, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം കാണുക.",
      a: "7 − 10 = −3. പൊതു വ്യത്യാസം −3 ആണ്.",
    },
    {
      q: "1, 4, 7, 10, ... ഒരു സമാന്തരശ്രേണിയാണോ?",
      a: "അതെ. തുടർച്ചയായ പദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം എല്ലായ്പ്പോഴും 3 ആണ്.",
    },
    {
      q: "360, 360, 360, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം എത്ര?",
      a: "പൊതു വ്യത്യാസം 0 ആണ്.",
    },
    {
      q: "ആദ്യത്തെ മൂന്ന് ഒറ്റ സ്വാഭാവിക സംഖ്യകൾ എഴുതുക.",
      a: "1, 3, 5.",
    },
    {
      q: "ആദ്യത്തെ മൂന്ന് ഇരട്ട സ്വാഭാവിക സംഖ്യകൾ എഴുതുക.",
      a: "2, 4, 6.",
    },
    {
      q: "95, 90, 85, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം എത്ര?",
      a: "90 − 95 = −5. പൊതു വ്യത്യാസം −5 ആണ്.",
    },
  ],

  two: [
    {
      q: "3 കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം 1 ലഭിക്കുന്ന സ്വാഭാവിക സംഖ്യകളുടെ ശ്രേണി എഴുതുക. പൊതു വ്യത്യാസം കാണുക.",
      a: "ശ്രേണി 1, 4, 7, 10, 13, ... ആണ്.\nപൊതു വ്യത്യാസം = 4 − 1 = 3.",
    },
    {
      q: "3 കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം 2 ലഭിക്കുന്ന സ്വാഭാവിക സംഖ്യകളുടെ ശ്രേണി എഴുതുക.",
      a: "2, 5, 8, 11, 14, ...",
    },
    {
      q: "2, 3, 5, 6, ... ഒരു സമാന്തരശ്രേണിയാണോ എന്ന് പരിശോധിക്കുക.",
      a: "3 − 2 = 1, 5 − 3 = 2. വ്യത്യാസങ്ങൾ തുല്യമല്ലാത്തതിനാൽ ഇത് ഒരു സമാന്തരശ്രേണിയല്ല.",
    },
    {
      q: "1/2, 1, 3/2, 2, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം കാണുക.",
      a: "1 − 1/2 = 1/2. പൊതു വ്യത്യാസം 1/2 ആണ്.",
    },
    {
      q: "10-ൽ തുടങ്ങി ഓരോ തവണയും 3 വീതം കൂട്ടുന്ന സമാന്തരശ്രേണിയുടെ ആദ്യത്തെ അഞ്ച് പദങ്ങൾ കാണുക.",
      a: "10, 13, 16, 19, 22.",
    },
    {
      q: "10-ൽ തുടങ്ങി ഓരോ തവണയും 3 വീതം കുറയ്ക്കുന്ന സമാന്തരശ്രേണിയുടെ ആദ്യത്തെ അഞ്ച് പദങ്ങൾ കാണുക.",
      a: "10, 7, 4, 1, −2.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 45-ഉം അഞ്ചാമത്തെ പദം 56-ഉം ആണ്. പൊതു വ്യത്യാസം കാണുക.",
      a: "പൊതു വ്യത്യാസം = 56 − 45 = 11.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 65-ഉം അഞ്ചാമത്തെ പദം 54-ഉം ആണ്. പൊതു വ്യത്യാസം കാണുക.",
      a: "പൊതു വ്യത്യാസം = 54 − 65 = −11.",
    },
    {
      q: "19, 28, 37, ... എന്ന ശ്രേണിയുടെ പത്താമത്തെ പദം കാണുക.",
      a: "പൊതു വ്യത്യാസം = 9.\nപത്താമത്തെ പദം = 19 + 9 × 9 = 100.",
    },
    {
      q: "91, 82, 73, ... എന്ന ശ്രേണിയുടെ പത്താമത്തെ പദം കാണുക.",
      a: "പൊതു വ്യത്യാസം = −9.\nപത്താമത്തെ പദം = 91 + 9 × (−9) = 10.",
    },
  ],

  three: [
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ മൂന്നാമത്തെ പദം 37-ഉം ഏഴാമത്തെ പദം 73-ഉം ആണ്. ആദ്യത്തെ അഞ്ച് പദങ്ങൾ കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 7 − 3 = 4.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 73 − 37 = 36.\nപൊതു വ്യത്യാസം = 36 ÷ 4 = 9.\nആദ്യപദം = 37 − 2 × 9 = 19.\nആദ്യത്തെ അഞ്ച് പദങ്ങൾ 19, 28, 37, 46, 55 ആണ്.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ മൂന്നാമത്തെ പദം 12-ഉം ഏഴാമത്തെ പദം 32-ഉം ആണ്. പതിനഞ്ചാമത്തെ പദം കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 7 − 3 = 4.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 32 − 12 = 20.\nപൊതു വ്യത്യാസം = 20 ÷ 4 = 5.\nപതിനഞ്ചാമത്തെ പദം = 32 + (15 − 7) × 5 = 72.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 81-ഉം ആറാമത്തെ പദം 71-ഉം ആണ്. ഇരുപതാമത്തെ പദം കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 6 − 4 = 2.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 71 − 81 = −10.\nപൊതു വ്യത്യാസം = −10 ÷ 2 = −5.\nഇരുപതാമത്തെ പദം = 71 + (20 − 6) × (−5) = 1.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 45-ഉം പൊതു വ്യത്യാസം 11-ഉം ആണ്. ആദ്യപദം കാണുക.",
      a: "ആദ്യപദം = 45 − 3 × 11 = 12.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ പത്താമത്തെ പദം 46-ഉം പതിനൊന്നാമത്തെ പദം 51-ഉം ആണ്. ആദ്യപദവും ആദ്യത്തെ അഞ്ച് പദങ്ങളും കാണുക.",
      a: "പൊതു വ്യത്യാസം = 51 − 46 = 5.\nആദ്യപദം = 46 − 9 × 5 = 1.\nആദ്യത്തെ അഞ്ച് പദങ്ങൾ: 1, 6, 11, 16, 21.",
    },
    {
      q: "19, 28, 37, ... എന്ന സമാന്തരശ്രേണിയിലെ ഒരു പദമാണോ 1000? ആണെങ്കിൽ അതിന്റെ സ്ഥാനം കാണുക.",
      a: "പൊതു വ്യത്യാസം = 9.\n1000 − 19 = 981.\n981 ÷ 9 = 109.\nസ്ഥാനം = 109 + 1 = 110.\nഅതിനാൽ 1000 ഈ ശ്രേണിയിലെ 110-ാമത്തെ പദമാണ്.",
    },
    {
      q: "13, 24, 35, ... എന്ന സമാന്തരശ്രേണിയിലെ ഒരു പദമാണോ 101 എന്ന് പരിശോധിക്കുക.",
      a: "പൊതു വ്യത്യാസം = 11.\n101 − 13 = 88.\n88 ÷ 11 = 8.\nഅതിനാൽ 101 ഒമ്പതാമത്തെ പദമാണ്.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 8 ആണ്. മൂന്നാമത്തെയും അഞ്ചാമത്തെയും പദങ്ങളുടെ തുക കാണുക.",
      a: "ഒരു സമാന്തരശ്രേണിയിൽ ഒരു പദത്തിന് തൊട്ടുമുമ്പും തൊട്ടുപിമ്പുമുള്ള പദങ്ങളുടെ തുക ആ പദത്തിന്റെ ഇരട്ടിയാണ്.\nതുക = 2 × 8 = 16.",
    },
  ],

  four: [
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ മൂന്നാമത്തെ പദം 15-ഉം എട്ടാമത്തെ പദം 35-ഉം ആണ്. പതിമൂന്നാമത്തെയും ഇരുപത്തിമൂന്നാമത്തെയും പദങ്ങൾ കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 8 − 3 = 5.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 35 − 15 = 20.\nപൊതു വ്യത്യാസം = 20 ÷ 5 = 4.\nപതിമൂന്നാമത്തെ പദം = 35 + 5 × 4 = 55.\nഇരുപത്തിമൂന്നാമത്തെ പദം = 35 + 15 × 4 = 95.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ അഞ്ചാമത്തെ പദം 21-ഉം ഒമ്പതാമത്തെ പദം 41-ഉം ആണ്. ആദ്യപദവും മൂന്നാമത്തെ പദവും കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 9 − 5 = 4.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 41 − 21 = 20.\nപൊതു വ്യത്യാസം = 20 ÷ 4 = 5.\nആദ്യപദം = 21 − 4 × 5 = 1.\nമൂന്നാമത്തെ പദം = 1 + 2 × 5 = 11.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 61-ഉം ഏഴാമത്തെ പദം 31-ഉം ആണ്. പത്താമത്തെ പദവും ആദ്യപദവും കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 7 − 4 = 3.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 31 − 61 = −30.\nപൊതു വ്യത്യാസം = −30 ÷ 3 = −10.\nപത്താമത്തെ പദം = 31 + 3 × (−10) = 1.\nആദ്യപദം = 61 − 3 × (−10) = 91.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ അഞ്ചാമത്തെ പദം 10-ഉം പത്താമത്തെ പദം 5-ഉം ആണ്. പതിനഞ്ചാമത്തെയും ഇരുപത്തിയഞ്ചാമത്തെയും പദങ്ങൾ കാണുക.",
      a: "സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 10 − 5 = 5.\nപദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = 5 − 10 = −5.\nപൊതു വ്യത്യാസം = −1.\nപതിനഞ്ചാമത്തെ പദം = 5 + 5 × (−1) = 0.\nഇരുപത്തിയഞ്ചാമത്തെ പദം = 5 + 15 × (−1) = −10.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ നാലാമത്തെ പദം 8 ആണ്. രണ്ടാമത്തെയും ആറാമത്തെയും പദങ്ങളുടെ തുകയും ഒന്നാമത്തെയും ഏഴാമത്തെയും പദങ്ങളുടെ തുകയും കാണുക.",
      a: "ഒരു പദത്തിൽനിന്ന് തുല്യ അകലത്തിലുള്ള ഇരുവശത്തെയും പദങ്ങളുടെ തുക മധ്യപദത്തിന്റെ ഇരട്ടിയാണ്.\nരണ്ടാമത്തെ പദം + ആറാമത്തെ പദം = 2 × 8 = 16.\nഒന്നാമത്തെ പദം + ഏഴാമത്തെ പദം = 2 × 8 = 16.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ ഏഴാമത്തെയും എട്ടാമത്തെയും പദങ്ങളുടെ തുക 50 ആണ്. ആദ്യത്തെ 14 പദങ്ങളുടെ തുക കാണുക.",
      a: "ഒരു സമാന്തരശ്രേണിയിൽ സ്ഥാനങ്ങളുടെ തുക തുല്യമായ പദജോഡികളുടെ തുകയും തുല്യമായിരിക്കും.\nഒന്നാമത്തെ പദം + പതിനാലാമത്തെ പദം = 50, രണ്ടാമത്തെ പദം + പതിമൂന്നാമത്തെ പദം = 50 എന്നിങ്ങനെ.\nഇത്തരത്തിലുള്ള 7 ജോഡികളുണ്ട്.\nആദ്യത്തെ 14 പദങ്ങളുടെ തുക = 7 × 50 = 350.",
    },
  ],

  five: [
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ ആദ്യപദം 10-ഉം ആദ്യത്തെ 5 പദങ്ങളുടെ തുക 250-ഉം ആണ്. ആദ്യത്തെ അഞ്ച് പദങ്ങൾ കാണുക.",
      a: "തുടർച്ചയായ അഞ്ച് പദങ്ങളുടെ മധ്യപദം അവയുടെ തുകയുടെ അഞ്ചിലൊന്നാണ്.\nമൂന്നാമത്തെ പദം = 250 ÷ 5 = 50.\nഒന്നാമത്തെ പദം 10-ഉം മൂന്നാമത്തെ പദം 50-ഉം ആണ്.\nപൊതു വ്യത്യാസം = (50 − 10) ÷ 2 = 20.\nആദ്യത്തെ അഞ്ച് പദങ്ങൾ 10, 30, 50, 70, 90 ആണ്.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ ആദ്യത്തെ 3 പദങ്ങളുടെ തുക 30-ഉം ആദ്യത്തെ 7 പദങ്ങളുടെ തുക 140-ഉം ആണ്. രണ്ടാമത്തെയും നാലാമത്തെയും പദങ്ങളും ആദ്യത്തെ മൂന്ന് പദങ്ങളും കാണുക.",
      a: "തുടർച്ചയായ മൂന്ന് പദങ്ങളുടെ മധ്യപദം അവയുടെ തുകയുടെ മൂന്നിലൊന്നാണ്.\nരണ്ടാമത്തെ പദം = 30 ÷ 3 = 10.\nആദ്യത്തെ ഏഴ് പദങ്ങളുടെ മധ്യപദം നാലാമത്തെ പദമാണ്.\nനാലാമത്തെ പദം = 140 ÷ 7 = 20.\nപൊതു വ്യത്യാസം = (20 − 10) ÷ 2 = 5.\nആദ്യപദം = 10 − 5 = 5.\nആദ്യത്തെ മൂന്ന് പദങ്ങൾ: 5, 10, 15.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ ആദ്യത്തെ അഞ്ച് പദങ്ങളുടെ തുക 150-ഉം ആദ്യത്തെ പത്ത് പദങ്ങളുടെ തുക 550-ഉം ആണ്. മൂന്നാമത്തെയും എട്ടാമത്തെയും പദങ്ങളും ആദ്യത്തെ മൂന്ന് പദങ്ങളും കാണുക.",
      a: "മൂന്നാമത്തെ പദം = 150 ÷ 5 = 30.\nആറാം പദം മുതൽ പത്താം പദം വരെയുള്ള തുക = 550 − 150 = 400.\nഎട്ടാമത്തെ പദം = 400 ÷ 5 = 80.\nമൂന്നാമത്തെയും എട്ടാമത്തെയും പദങ്ങൾ തമ്മിലുള്ള സ്ഥാനവ്യത്യാസം = 5.\nപൊതു വ്യത്യാസം = (80 − 30) ÷ 5 = 10.\nആദ്യപദം = 30 − 2 × 10 = 10.\nആദ്യത്തെ മൂന്ന് പദങ്ങൾ: 10, 20, 30.",
    },
    {
      q: "ഒരു പഞ്ചഭുജത്തിന്റെ കോണുകൾ സമാന്തരശ്രേണിയിലാണ്. ഏറ്റവും ചെറിയ കോൺ 40° ആണെങ്കിൽ മറ്റു കോണുകൾ കാണുക.",
      a: "ഒരു പഞ്ചഭുജത്തിന്റെ ആന്തരകോണുകളുടെ തുക 540° ആണ്.\nഅഞ്ച് കോണുകൾ a, a + d, a + 2d, a + 3d, a + 4d എന്നിങ്ങനെ എടുക്കാം.\nഇവിടെ a = 40°.\n40 + (40 + d) + (40 + 2d) + (40 + 3d) + (40 + 4d) = 540.\n200 + 10d = 540.\n10d = 340, അതിനാൽ d = 34°.\nകോണുകൾ 40°, 74°, 108°, 142°, 176° എന്നിവയാണ്.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "സമാന്തരശ്രേണിയുടെ അടിസ്ഥാന കാര്യങ്ങൾ",
    items: [
      "a, a + d, a + 2d, a + 3d, ...",
      "d = (അടുത്ത പദം) − (മുമ്പത്തെ പദം)",
      "d = a₂ − a₁ = a₃ − a₂ = a₄ − a₃",
      "aₙ = a + (n − 1)d",
      "aₙ − aₘ = (n − m)d",
    ],
  },
  {
    title: "ഒരു പദവും അതിന്റെ സ്ഥാനവും കണ്ടെത്തൽ",
    items: [
      "n = (aₙ − a) ÷ d + 1",
      "aₙ − a = (n − 1)d",
      "aₙ = aₘ + (n − m)d",
      "ഒരു സംഖ്യ ശ്രേണിയിലെ പദമാകണമെങ്കിൽ (സംഖ്യ − ആദ്യപദം) എന്നത് d കൊണ്ട് നിശ്ശേഷം ഹരിക്കണം.",
    ],
  },
  {
    title: "പദങ്ങൾ തമ്മിലുള്ള ബന്ധങ്ങൾ",
    items: [
      "aₙ₋₁ + aₙ₊₁ = 2aₙ",
      "aₙ₋ᵣ + aₙ₊ᵣ = 2aₙ",
      "തുടർച്ചയായ മൂന്ന് പദങ്ങളുടെ തുക = 3 × മധ്യപദം",
      "മധ്യപദം = (തുടർച്ചയായ മൂന്ന് പദങ്ങളുടെ തുക) ÷ 3",
      "ഒറ്റസംഖ്യ പദങ്ങളുള്ള തുടർച്ചയായ പദങ്ങളുടെ തുക = പദങ്ങളുടെ എണ്ണം × മധ്യപദം",
    ],
  },
  {
    title: "സ്ഥാനത്തിലും പദത്തിലും ഉണ്ടാകുന്ന മാറ്റങ്ങൾ",
    items: [
      "പദത്തിലെ മാറ്റം = സ്ഥാനത്തിലെ മാറ്റം × പൊതു വ്യത്യാസം",
      "aₙ − aₘ = (n − m)d",
      "p + q = r + s ആണെങ്കിൽ aₚ + aᵩ = aᵣ + aₛ",
    ],
  },
  {
    title: "അധ്യായത്തിലെ മറ്റു സംഖ്യാരീതികൾ",
    items: [
      "സ്വാഭാവിക സംഖ്യകൾ: 1, 2, 3, 4, ...",
      "ഇരട്ട സംഖ്യകൾ: 2, 4, 6, 8, ...",
      "ഒറ്റ സംഖ്യകൾ: 1, 3, 5, 7, ...",
      "സ്വാഭാവിക സംഖ്യകളുടെ വർഗങ്ങൾ: 1, 4, 9, 16, ...",
      "2-ന്റെ ഘാതങ്ങൾ: 2, 4, 8, 16, ...",
      "വർഗങ്ങൾ: n²",
      "2-ന്റെ ഘാതങ്ങൾ: 2ⁿ",
      "m കൊണ്ട് ഹരിക്കുമ്പോൾ r ശിഷ്ടം ലഭിക്കുന്ന സ്വാഭാവിക സംഖ്യകൾ: m × n + r",
    ],
  },
  {
    title: "വൃത്തത്തിന്റെ വിഭജനം",
    items: [
      "പരമാവധി ഭാഗങ്ങളുടെ എണ്ണം = n(n − 1)(n − 2)(n − 3) ÷ 24 + n(n − 1) ÷ 2 + 1",
      "2, 3, 4, 5 ബിന്ദുക്കൾക്ക്: 2, 4, 8, 16 ഭാഗങ്ങൾ",
      "6 ബിന്ദുക്കൾക്ക്: പരമാവധി 31 ഭാഗങ്ങൾ",
    ],
  },
  {
    title: "ബഹുഭുജങ്ങളുടെ കോണുകൾ തമ്മിലുള്ള ബന്ധങ്ങൾ",
    items: [
      "ആന്തരകോണുകളുടെ തുക = (n − 2) × 180°",
      "ബാഹ്യകോണുകളുടെ തുക = 360°",
      "സമബഹുഭുജത്തിന്റെ ഓരോ ആന്തരകോൺ = ((n − 2) × 180°) ÷ n",
      "സമബഹുഭുജത്തിന്റെ ഓരോ ബാഹ്യകോൺ = 360° ÷ n",
    ],
  },
];

const topics = [
  "സംഖ്യാരീതികളും സംഖ്യാശ്രേണികളും",
  "വിവിധതരം ശ്രേണികൾ",
  "വൃത്തത്തിന്റെ വിഭജനം",
  "സമാന്തരശ്രേണികൾ",
  "പൊതു വ്യത്യാസം",
  "ശ്രേണികളുടെ നിയമങ്ങൾ",
  "സ്ഥാനവും പദവും",
  "സ്ഥാനങ്ങളിലും പദങ്ങളിലും ഉണ്ടാകുന്ന മാറ്റങ്ങൾ",
  "സ്ഥാനം ഉപയോഗിച്ച് ഒരു പദം കണ്ടെത്തൽ",
  "ഒരു സംഖ്യ ശ്രേണിയിലെ പദമാണോ എന്ന് പരിശോധിക്കൽ",
  "പദങ്ങൾ തമ്മിലുള്ള ബന്ധങ്ങൾ",
  "തുടർച്ചയായ പദങ്ങളുടെ തുക",
  "സ്ഥാനങ്ങളും പദങ്ങളും തമ്മിലുള്ള ബന്ധങ്ങൾ",
];

const concepts = [
  "ഒരു നിശ്ചിത നിയമമനുസരിച്ച് രൂപപ്പെടുന്ന പദങ്ങളുടെ ക്രമീകരിച്ച കൂട്ടമാണ് ശ്രേണി.",
  "തുടർച്ചയായ ഏതൊരു രണ്ട് പദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം തുല്യമായിരിക്കുന്ന ശ്രേണിയാണ് സമാന്തരശ്രേണി.",
  "പൊതു വ്യത്യാസം പോസിറ്റീവോ നെഗറ്റീവോ പൂജ്യമോ ആകാം.",
  "സ്ഥാനത്തിലുണ്ടാകുന്ന മാറ്റത്തിന് ആനുപാതികമായാണ് പദത്തിൽ മാറ്റമുണ്ടാകുന്നത്.",
  "ഒരു മധ്യപദത്തിൽനിന്ന് തുല്യ അകലത്തിലുള്ള രണ്ട് പദങ്ങളുടെ തുക മധ്യപദത്തിന്റെ ഇരട്ടിയാണ്.",
  "ഒറ്റസംഖ്യ പദങ്ങളുള്ള തുടർച്ചയായ പദങ്ങളുടെ മധ്യപദം അവയുടെ ശരാശരിയാണ്.",
];

const revision = [
  "ആദ്യപദവും പൊതു വ്യത്യാസവും കണ്ടെത്തുക.",
  "തുടർച്ചയായ പദങ്ങൾ തമ്മിൽ കുറച്ച് ശ്രേണി സമാന്തരശ്രേണിയാണോ എന്ന് പരിശോധിക്കുക.",
  "പദങ്ങളുടെ വ്യത്യാസം കണക്കാക്കാൻ സ്ഥാനങ്ങളുടെ വ്യത്യാസം ഉപയോഗിക്കുക.",
  "ഒരു പദം വിട്ടുപോയിട്ടുണ്ടെങ്കിൽ ആദ്യം പൊതു വ്യത്യാസം കണക്കാക്കുക.",
  "ഒരു സംഖ്യ ശ്രേണിയിൽ ഉൾപ്പെടുന്നുണ്ടോ എന്ന് പരിശോധിക്കാൻ ആദ്യപദത്തിൽനിന്നുള്ള വ്യത്യാസത്തെ പൊതു വ്യത്യാസം കൊണ്ട് ഹരിക്കുക.",
  "ഒരു സമാന്തരശ്രേണിയിൽ സ്ഥാനങ്ങളുടെ തുക തുല്യമായ പദജോഡികളുടെ തുകയും തുല്യമായിരിക്കും.",
];

const workedExamples = [
  {
    title: "പൊതു വ്യത്യാസം കണ്ടെത്തൽ",
    question: "5, 9, 13, 17, ... എന്ന ശ്രേണിയുടെ പൊതു വ്യത്യാസം കാണുക.",
    steps: [
      "ആദ്യപദം = 5",
      "രണ്ടാമത്തെ പദം = 9",
      "പൊതു വ്യത്യാസം = 9 − 5",
      "പൊതു വ്യത്യാസം = 4",
    ],
    answer: "പൊതു വ്യത്യാസം 4 ആണ്.",
  },
  {
    title: "ദൂരെയുള്ള ഒരു പദം കണ്ടെത്തൽ",
    question: "3, 8, 13, 18, ... എന്ന ശ്രേണിയുടെ പന്ത്രണ്ടാമത്തെ പദം കാണുക.",
    steps: [
      "ആദ്യപദം = 3",
      "പൊതു വ്യത്യാസം = 8 − 3 = 5",
      "പന്ത്രണ്ടാമത്തെ പദം = 3 + (12 − 1) × 5",
      "പന്ത്രണ്ടാമത്തെ പദം = 3 + 55",
    ],
    answer: "പന്ത്രണ്ടാമത്തെ പദം 58 ആണ്.",
  },
  {
    title: "ഒരു പദത്തിന്റെ സ്ഥാനം കണ്ടെത്തൽ",
    question: "1, 6, 11, 16, ... എന്ന ശ്രേണിയിൽ 46-ന്റെ സ്ഥാനം കാണുക.",
    steps: [
      "ആദ്യപദം = 1",
      "പൊതു വ്യത്യാസം = 5",
      "46 − 1 = 45",
      "45 ÷ 5 = 9",
      "സ്ഥാനം = 9 + 1",
    ],
    answer: "46 പത്താമത്തെ പദമാണ്.",
  },
  {
    title: "ആദ്യപദം കണ്ടെത്തൽ",
    question: "ഒരു സമാന്തരശ്രേണിയുടെ ആറാമത്തെ പദം 32-ഉം പൊതു വ്യത്യാസം 4-ഉം ആണ്. ആദ്യപദം കാണുക.",
    steps: [
      "ആറാമത്തെ പദം = 32",
      "പൊതു വ്യത്യാസം = 4",
      "ആറാമത്തെ പദം ആദ്യപദത്തിൽനിന്ന് 5 പൊതു വ്യത്യാസങ്ങൾ അകലെയാണ്.",
      "ആദ്യപദം = 32 − 5 × 4",
    ],
    answer: "ആദ്യപദം 12 ആണ്.",
  },
];

const numberPatterns = [
  {
    title: "സ്വാഭാവിക സംഖ്യകൾ",
    sequence: "1, 2, 3, 4, 5, ...",
    description: "എണ്ണാൻ ഉപയോഗിക്കുന്ന സംഖ്യകളാണ് സ്വാഭാവിക സംഖ്യകൾ.",
  },
  {
    title: "ഇരട്ട സംഖ്യകൾ",
    sequence: "2, 4, 6, 8, 10, ...",
    description: "ഓരോ പദവും തൊട്ടുമുമ്പുള്ള പദത്തോട് 2 കൂട്ടിയാണ് ലഭിക്കുന്നത്.",
  },
  {
    title: "ഒറ്റ സംഖ്യകൾ",
    sequence: "1, 3, 5, 7, 9, ...",
    description: "ഓരോ പദവും തൊട്ടുമുമ്പുള്ള പദത്തോട് 2 കൂട്ടിയാണ് ലഭിക്കുന്നത്.",
  },
  {
    title: "വർഗസംഖ്യകൾ",
    sequence: "1, 4, 9, 16, 25, ...",
    description: "സ്വാഭാവിക സംഖ്യകളുടെ വർഗങ്ങളാണ് ഇവ.",
  },
  {
    title: "2-ന്റെ ഘാതങ്ങൾ",
    sequence: "2, 4, 8, 16, 32, ...",
    description: "ഓരോ പദവും തൊട്ടുമുമ്പുള്ള പദത്തെ 2 കൊണ്ട് ഗുണിച്ചാണ് ലഭിക്കുന്നത്.",
  },
];

const markGroups = [
  { key: "one", label: "1 മാർക്ക്", subtitle: "വളരെ ചെറിയ ഉത്തരം" },
  { key: "two", label: "2 മാർക്ക്", subtitle: "ചെറിയ ഉത്തരം" },
  { key: "three", label: "3 മാർക്ക്", subtitle: "ചെറിയ ഉപന്യാസം" },
  { key: "four", label: "4 മാർക്ക്", subtitle: "ഉപന്യാസം" },
  { key: "five", label: "5 മാർക്ക്", subtitle: "വിശദമായ ഉത്തരം" },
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

export default function MathsChapterOnePage() {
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
            ഹോം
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
            ഗണിതം
          </Link>

          <span>/</span>

          <span className="font-semibold text-indigo-700 dark:text-indigo-400">
            അധ്യായം 1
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
                  കേരള സംസ്ഥാന സിലബസ് · പത്താം ക്ലാസ് ഗണിതം
                </p>

                <h1 className="text-3xl font-black leading-tight sm:text-4xl">
                  സമാന്തരശ്രേണികൾ
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  സംഖ്യാരീതികൾ, പൊതു വ്യത്യാസങ്ങൾ, സ്ഥാനങ്ങൾ, പദങ്ങൾ,
                  സമാന്തരശ്രേണികളിലെ പ്രധാന ഗണിതബന്ധങ്ങൾ എന്നിവ പഠിക്കാം.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "അധ്യായം 1",
                    "മലയാളം മീഡിയം",
                    totalQuestions + " ചോദ്യങ്ങൾ",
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
                eyebrow="ഔദ്യോഗിക SCERT പാഠപുസ്തകം"
                title="ഗണിതം ഒന്നാം ഭാഗം – പാഠപുസ്തക PDF"
                description="കേരള SCERT പ്രസിദ്ധീകരിച്ച പത്താം ക്ലാസ് ഗണിതം ഒന്നാം ഭാഗത്തിന്റെ മലയാളം മീഡിയം പാഠപുസ്തകം കാണാനും ഡൗൺലോഡ് ചെയ്യാനും."
              />

              <a
                href="https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads/tbookscmq/Std_10/Mathematics_Mal_1/Mathematics_Mal_1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 transition hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/40 dark:hover:bg-indigo-950"
              >
                <div>
                  <p className="font-bold text-indigo-950 dark:text-indigo-200">
                    മലയാളം മീഡിയം
                  </p>

                  <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">
                    SCERT കേരളം · പത്താം ക്ലാസ് · ഗണിതം ഒന്നാം ഭാഗം
                  </p>
                </div>

                <span className="shrink-0 rounded-lg bg-indigo-700 px-3 py-2 text-xs font-bold text-white">
                  പാഠപുസ്തകം കാണുക
                </span>
              </a>
            </ContentCard>

            {/* Chapter Introduction */}
            <ContentCard>
              <SectionTitle
                eyebrow="അധ്യായം പരിചയം"
                title="സംഖ്യാശ്രേണികൾ മനസ്സിലാക്കാം"
                description="ഒരു പ്രത്യേക ക്രമമോ നിയമമോ അനുസരിച്ച് സംഖ്യകൾ ക്രമീകരിക്കുമ്പോഴാണ് ഒരു ശ്രേണി രൂപപ്പെടുന്നത്."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  സംഖ്യകളെ പല രീതിയിൽ ക്രമീകരിച്ച് വിവിധ മാതൃകകൾ
                  രൂപപ്പെടുത്താം. ഒരു നിശ്ചിത നിയമമനുസരിച്ച് സംഖ്യകളെ
                  പ്രത്യേക ക്രമത്തിൽ എഴുതുമ്പോൾ ആ ക്രമീകരണത്തെ
                  സംഖ്യാശ്രേണി എന്നു വിളിക്കുന്നു.
                </p>

                <p>
                  ഒരു ശ്രേണിയിലെ ഓരോ സംഖ്യയ്ക്കും കൃത്യമായ സ്ഥാനമുണ്ട്.
                  ഒന്നാം സ്ഥാനത്തുള്ള സംഖ്യയെ ഒന്നാം പദം എന്നും രണ്ടാം
                  സ്ഥാനത്തുള്ള സംഖ്യയെ രണ്ടാം പദം എന്നും തുടർന്നുള്ളവയെ
                  അതത് സ്ഥാനങ്ങളുടെ പേരിലും വിളിക്കുന്നു.
                </p>

                <p>
                  ഒരു ശ്രേണിയിലെ പദങ്ങൾ നിരീക്ഷിക്കുന്നതിലൂടെ അത്
                  രൂപപ്പെടുത്തിയിരിക്കുന്ന നിയമം കണ്ടെത്താം. ആ നിയമം
                  ഉപയോഗിച്ച് തുടർന്നുള്ള പദങ്ങൾ കണ്ടെത്താനും അവയുടെ
                  സ്ഥാനങ്ങളും വിലകളും തമ്മിലുള്ള ബന്ധം പഠിക്കാനും കഴിയും.
                </p>
              </div>
            </ContentCard>

            {/* Number Patterns */}
            <ContentCard>
              <SectionTitle
                eyebrow="സംഖ്യാരീതികൾ"
                title="വിവിധതരം സംഖ്യാശ്രേണികൾ"
                description="ഓരോ ശ്രേണിയും എങ്ങനെയാണ് രൂപപ്പെടുന്നതെന്ന് നിരീക്ഷിക്കുക."
              />

              <div className="space-y-3">
                {numberPatterns.map((pattern, index) => (
                  <div
                    key={pattern.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {index + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {pattern.title}
                        </h3>

                        <p className="mt-2 overflow-x-auto text-sm font-bold tracking-wide text-indigo-800 dark:text-indigo-300">
                          {pattern.sequence}
                        </p>

                        <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                          {pattern.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ContentCard>

            {/* Arithmetic Sequence */}
            <ContentCard>
              <SectionTitle
                eyebrow="സമാന്തരശ്രേണികൾ"
                title="എന്താണ് സമാന്തരശ്രേണി?"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  തുടർച്ചയായ ഏതൊരു രണ്ട് പദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം
                  എല്ലായ്പ്പോഴും ഒരേ സംഖ്യയായിരിക്കുന്ന സംഖ്യാശ്രേണിയാണ്
                  സമാന്തരശ്രേണി.
                </p>

                <p>
                  അടുത്ത പദം ലഭിക്കാൻ ഓരോ പദത്തോടും ഒരേ സംഖ്യയാണ്
                  കൂട്ടുന്നത്. പൊതു വ്യത്യാസം നെഗറ്റീവ് ആണെങ്കിൽ അതേ
                  നെഗറ്റീവ് സംഖ്യയാണ് ആവർത്തിച്ച് കൂട്ടുന്നത്.
                </p>

                <p>
                  ഉദാഹരണത്തിന്, 2, 5, 8, 11, 14, ... എന്ന ശ്രേണിയിൽ
                  തുടർച്ചയായ പദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം എല്ലായ്പ്പോഴും
                  3 ആണ്. അതിനാൽ ഇത് ഒരു സമാന്തരശ്രേണിയാണ്.
                </p>

                <p>
                  20, 16, 12, 8, ... എന്ന ശ്രേണിയിൽ തുടർച്ചയായ പദങ്ങൾ
                  തമ്മിലുള്ള വ്യത്യാസം −4 ആണ്. ഇതും ഒരു സമാന്തരശ്രേണിയാണ്.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                    പോസിറ്റീവ് വ്യത്യാസം
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                    2, 5, 8, 11, ...
                  </p>

                  <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
                    പൊതു വ്യത്യാസം = 3
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                    നെഗറ്റീവ് വ്യത്യാസം
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-blue-900 dark:text-blue-200">
                    20, 16, 12, 8, ...
                  </p>

                  <p className="mt-1 text-xs text-blue-800 dark:text-blue-300">
                    പൊതു വ്യത്യാസം = −4
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Common Difference */}
            <ContentCard>
              <SectionTitle
                eyebrow="പ്രധാന ആശയം"
                title="പൊതു വ്യത്യാസം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു പദത്തിൽനിന്ന് തൊട്ടടുത്ത പദം കുറയ്ക്കുമ്പോൾ ലഭിക്കുന്ന
                  വ്യത്യാസമാണ് സമാന്തരശ്രേണിയുടെ പൊതു വ്യത്യാസം.
                </p>

                <p>
                  പൊതു വ്യത്യാസം കണ്ടെത്താൻ രണ്ടാമത്തെ പദത്തിൽനിന്ന്
                  ആദ്യപദം കുറയ്ക്കുക. ഏതൊരു പദത്തിൽനിന്നും തൊട്ടുമുമ്പുള്ള
                  പദം കുറച്ചാലും ഇതേ ഉത്തരം ലഭിക്കണം.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  സൂത്രവാക്യം
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  d = അടുത്ത പദം − മുമ്പത്തെ പദം
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ഉദാഹരണം 1
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    4, 7, 10, 13, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    പൊതു വ്യത്യാസം = 7 − 4 = 3
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ഉദാഹരണം 2
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    15, 11, 7, 3, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    പൊതു വ്യത്യാസം = 11 − 15 = −4
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ഉദാഹരണം 3
                  </p>

                  <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    8, 8, 8, 8, ...
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    പൊതു വ്യത്യാസം = 8 − 8 = 0
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sequence Rule */}
            <ContentCard>
              <SectionTitle
                eyebrow="ശ്രേണിയുടെ നിയമം"
                title="ഒരു നിയമം ഉപയോഗിച്ച് പദങ്ങൾ കണ്ടെത്തൽ"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു സമാന്തരശ്രേണിയെ അതിന്റെ ആദ്യപദവും പൊതു വ്യത്യാസവും
                  ഉപയോഗിച്ച് എഴുതാം. ആദ്യപദം a എന്നും പൊതു വ്യത്യാസം d
                  എന്നും എടുത്താൽ പദങ്ങൾ താഴെപ്പറയുന്ന രീതിയിലായിരിക്കും:
                </p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="min-w-max text-center text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  a, a + d, a + 2d, a + 3d, ...
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  ആദ്യപദത്തെ a എന്ന് സൂചിപ്പിക്കുന്നു.
                </NumberedItem>

                <NumberedItem number={2}>
                  a-യോട് d കൂട്ടിയാണ് രണ്ടാമത്തെ പദം ലഭിക്കുന്നത്.
                </NumberedItem>

                <NumberedItem number={3}>
                  a-യോട് 2d കൂട്ടിയാണ് മൂന്നാമത്തെ പദം ലഭിക്കുന്നത്.
                </NumberedItem>

                <NumberedItem number={4}>
                  a-യോട് 3d കൂട്ടിയാണ് നാലാമത്തെ പദം ലഭിക്കുന്നത്.
                </NumberedItem>
              </div>
            </ContentCard>

            {/* Position and Term */}
            <ContentCard>
              <SectionTitle
                eyebrow="സ്ഥാനവും പദവും"
                title="സ്ഥാനവും പദവും തമ്മിലുള്ള ബന്ധം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു ശ്രേണിയിലെ ഓരോ പദത്തിനും ഒരു സ്ഥാനമുണ്ട്. ആദ്യപദം
                  ഒന്നാം സ്ഥാനത്തും രണ്ടാമത്തെ പദം രണ്ടാം സ്ഥാനത്തും
                  മൂന്നാമത്തെ പദം മൂന്നാം സ്ഥാനത്തുമാണ്.
                </p>

                <p>
                  ഒരു സമാന്തരശ്രേണിയിലെ രണ്ട് പദങ്ങളുടെ സ്ഥാനങ്ങൾ
                  തമ്മിലുള്ള വ്യത്യാസം ആ പദങ്ങൾക്കിടയിലുള്ള പൊതു
                  വ്യത്യാസങ്ങളുടെ എണ്ണം നിർണയിക്കുന്നു.
                </p>

                <p>
                  രണ്ട് പദങ്ങളുടെ സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം 5
                  ആണെങ്കിൽ അവയുടെ വിലകൾ തമ്മിലുള്ള വ്യത്യാസം പൊതു
                  വ്യത്യാസത്തിന്റെ 5 മടങ്ങായിരിക്കും.
                </p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  പ്രധാന ബന്ധം
                </p>

                <p className="mt-2 min-w-max text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  aₙ − aₘ = (n − m)d
                </p>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഘട്ടംഘട്ടമായ പഠനം"
                title="പരിഹരിച്ച ഉദാഹരണങ്ങൾ"
                description="സമാന്തരശ്രേണിയിലെ ചോദ്യങ്ങൾ പരിഹരിക്കുന്നതിനുള്ള കണക്കുകൂട്ടൽ ഘട്ടങ്ങൾ പഠിക്കാം."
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
                        പരിഹാരം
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

            {/* Term Relations */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഗണിതബന്ധങ്ങൾ"
                title="പദങ്ങൾ തമ്മിലുള്ള ബന്ധങ്ങൾ"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു സമാന്തരശ്രേണിയിൽ മധ്യപദത്തിൽനിന്ന് തുല്യ അകലത്തിൽ
                  വരുന്ന പദങ്ങൾ തമ്മിൽ ഒരു പ്രത്യേക ബന്ധമുണ്ട്. അത്തരം
                  രണ്ട് പദങ്ങളുടെ തുക മധ്യപദത്തിന്റെ ഇരട്ടിയാണ്.
                </p>

                <p>
                  ഉദാഹരണത്തിന്, 3, 7, 11, 15, 19 എന്ന ശ്രേണി പരിഗണിക്കുക.
                  മൂന്നാമത്തെ പദം 11 ആണ്. ഒന്നാമത്തെയും അഞ്ചാമത്തെയും
                  പദങ്ങൾ മൂന്നാമത്തെ പദത്തിൽനിന്ന് തുല്യ അകലത്തിലാണ്.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-center text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  3 + 19 = 2 × 11
                </p>

                <p className="mt-2 text-center text-xs text-indigo-700 dark:text-indigo-300">
                  പുറത്തെ പദങ്ങളുടെ തുക = മധ്യപദത്തിന്റെ ഇരട്ടി
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    തുടർച്ചയായ മൂന്ന് പദങ്ങൾ
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    തുടർച്ചയായ മൂന്ന് പദങ്ങളുടെ തുക മധ്യപദത്തിന്റെ
                    മൂന്നിരട്ടിയാണ്.
                  </p>

                  <p className="mt-2 font-bold text-indigo-800 dark:text-indigo-300">
                    a + (a + d) + (a + 2d) = 3(a + d)
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    തുല്യ അകലത്തിലുള്ള പദങ്ങൾ
                  </p>

                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    ഒരു മധ്യപദത്തിൽനിന്ന് തുല്യ അകലത്തിലുള്ള പദങ്ങളുടെ
                    തുക ആ മധ്യപദത്തിന്റെ ഇരട്ടിയാണ്.
                  </p>

                  <p className="mt-2 font-bold text-indigo-800 dark:text-indigo-300">
                    aₙ₋ᵣ + aₙ₊ᵣ = 2aₙ
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sums of Terms */}
            <ContentCard>
              <SectionTitle
                eyebrow="പദങ്ങളുടെ തുക"
                title="തുടർച്ചയായ പദങ്ങളുടെ തുക"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു സമാന്തരശ്രേണിയിലെ പദങ്ങളുടെ സ്ഥാനങ്ങൾ ജോഡികളായി
                  പരിഗണിക്കുമ്പോൾ അവയ്ക്ക് ഒരു പ്രത്യേക ബന്ധമുണ്ട്.
                  രണ്ട് ജോഡി സ്ഥാനങ്ങളുടെ തുക തുല്യമാണെങ്കിൽ അവയ്ക്ക്
                  അനുബന്ധമായ പദങ്ങളുടെ തുകയും തുല്യമായിരിക്കും.
                </p>

                <p>
                  ഉദാഹരണത്തിന്, ഒരു സമാന്തരശ്രേണിയിലെ ഒന്നാമത്തെയും
                  പത്താമത്തെയും പദങ്ങളുടെ തുക രണ്ടാമത്തെയും
                  ഒമ്പതാമത്തെയും പദങ്ങളുടെ തുകയ്ക്ക് തുല്യമാണ്.
                </p>

                <p>
                  ഓരോ പദവും പ്രത്യേകം കണക്കാക്കാതെ തുടർച്ചയായ ചില
                  പദങ്ങളുടെ തുക കണ്ടെത്താൻ ഈ സവിശേഷത ഉപയോഗിക്കാം.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  സ്ഥാനങ്ങൾ തമ്മിലുള്ള ബന്ധം
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  p + q = r + s ആണെങ്കിൽ
                </p>

                <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                  aₚ + aᵩ = aᵣ + aₛ
                </p>
              </div>
            </ContentCard>

            {/* Circle Division */}
            <ContentCard>
              <SectionTitle
                eyebrow="സംഖ്യാരീതികൾ"
                title="വൃത്തത്തിന്റെ വിഭജനം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  വൃത്തത്തിന്റെ വിഭജനം മറ്റൊരു സംഖ്യാരീതിയുമായി ബന്ധപ്പെട്ട
                  പ്രവർത്തനമാണ്. ഒരു വൃത്തത്തിൽ ബിന്ദുക്കൾ അടയാളപ്പെടുത്തി
                  അവയെ നേർരേഖകൾ ഉപയോഗിച്ച് യോജിപ്പിക്കുന്നു. രൂപപ്പെടുന്ന
                  ഭാഗങ്ങളുടെ എണ്ണം ബിന്ദുക്കളുടെയും വരകളുടെയും
                  ക്രമീകരണത്തെ ആശ്രയിച്ചിരിക്കുന്നു.
                </p>

                <p>
                  ആവശ്യമായ രീതിയിൽ ബിന്ദുക്കളെ യോജിപ്പിക്കുമ്പോൾ
                  രൂപപ്പെടുന്ന ഭാഗങ്ങളുടെ എണ്ണം ഒരു സംഖ്യാരീതിയായി
                  നിരീക്ഷിക്കാം. ആദ്യത്തെ ചില സാഹചര്യങ്ങളിലെ സംഖ്യകൾ
                  ഈ രീതി തിരിച്ചറിയാൻ സഹായിക്കുന്നു.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["2 ബിന്ദുക്കൾ", "2 ഭാഗങ്ങൾ"],
                  ["3 ബിന്ദുക്കൾ", "4 ഭാഗങ്ങൾ"],
                  ["4 ബിന്ദുക്കൾ", "8 ഭാഗങ്ങൾ"],
                  ["5 ബിന്ദുക്കൾ", "16 ഭാഗങ്ങൾ"],
                ].map(([points, parts]) => (
                  <div
                    key={points}
                    className="rounded-xl bg-indigo-50 p-3 text-center dark:bg-indigo-950/40"
                  >
                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      {points}
                    </p>

                    <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                      {parts}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  പ്രധാന നിരീക്ഷണം
                </p>

                <p className="mt-2 text-sm leading-6 text-amber-900 dark:text-amber-300">
                  ആറ് ബിന്ദുക്കൾ പൊതുവായ സ്ഥാനങ്ങളിൽ ക്രമീകരിക്കുമ്പോൾ
                  ലഭിക്കുന്ന ഭാഗങ്ങളുടെ പരമാവധി എണ്ണം 31 ആണ്.
                </p>
              </div>
            </ContentCard>

            {/* Polygon Angles */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഗണിതത്തിന്റെ പ്രയോഗം"
                title="ബഹുഭുജങ്ങളുടെ കോണുകൾ തമ്മിലുള്ള ബന്ധങ്ങൾ"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ബഹുഭുജങ്ങളുടെ കോണുകളും സംഖ്യാരീതികൾ ഉപയോഗിച്ച്
                  പഠിക്കാം. ഒരു ബഹുഭുജത്തിന്റെ കോണുകൾ സമാന്തരശ്രേണിയിൽ
                  ക്രമീകരിച്ചിട്ടുണ്ടെങ്കിൽ പൊതു വ്യത്യാസം ഉപയോഗിച്ച്
                  അറിയാത്ത കോണുകൾ കണ്ടെത്താം.
                </p>

                <p>
                  ഒരു ബഹുഭുജത്തിന്റെ ആന്തരകോണുകളുടെ തുക അതിന്റെ
                  വശങ്ങളുടെ എണ്ണത്തെ ആശ്രയിച്ചിരിക്കുന്നു. ഈ ബന്ധം
                  സമാന്തരശ്രേണിയുടെ സവിശേഷതകളോടൊപ്പം ഉപയോഗിച്ച്
                  ബഹുഭുജങ്ങളുടെ കോണുകളുമായി ബന്ധപ്പെട്ട പ്രശ്നങ്ങൾ
                  പരിഹരിക്കാം.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    ആന്തരകോണുകളുടെ തുക
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    (n − 2) × 180°
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    ബാഹ്യകോണുകളുടെ തുക
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    360°
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    സമബഹുഭുജത്തിന്റെ ഓരോ ആന്തരകോൺ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    ((n − 2) × 180°) ÷ n
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    സമബഹുഭുജത്തിന്റെ ഓരോ ബാഹ്യകോൺ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    360° ÷ n
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Questions and Answers */}
            <ContentCard id="important-questions">
              <SectionTitle
                eyebrow="പരീക്ഷാ തയ്യാറെടുപ്പ്"
                title="പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും"
                description="അധ്യായത്തിലെ ചോദ്യങ്ങൾ മാർക്കിന്റെ അടിസ്ഥാനത്തിൽ ക്രമീകരിച്ചിരിക്കുന്നു."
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
                      {questions[group.key].length} ചോദ്യങ്ങൾ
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
                        {questions[group.key].length} ചോദ്യങ്ങൾ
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
                              ഉത്തരം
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
                eyebrow="അധ്യായത്തിന്റെ സംഗ്രഹം"
                title="അധ്യായം ഒറ്റനോട്ടത്തിൽ"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു നിശ്ചിത നിയമമനുസരിച്ച് ക്രമത്തിൽ എഴുതിയിരിക്കുന്ന
                  സംഖ്യകളുടെ കൂട്ടമാണ് ശ്രേണി. സ്വാഭാവിക സംഖ്യകൾ,
                  ഇരട്ട സംഖ്യകൾ, ഒറ്റ സംഖ്യകൾ, സ്വാഭാവിക സംഖ്യകളുടെ
                  വർഗങ്ങൾ, 2-ന്റെ ഘാതങ്ങൾ എന്നിവ സംഖ്യാശ്രേണികൾക്ക്
                  ഉദാഹരണങ്ങളാണ്.
                </p>

                <p>
                  ഒരു പദത്തിൽനിന്ന് അടുത്ത പദത്തിലേക്ക് പോകുമ്പോൾ
                  ഒരേ സംഖ്യ കൂട്ടുന്ന ശ്രേണിയാണ് സമാന്തരശ്രേണി.
                  ഈ സ്ഥിരമായ സംഖ്യയെ പൊതു വ്യത്യാസം എന്നു വിളിക്കുന്നു.
                  പൊതു വ്യത്യാസം പോസിറ്റീവോ നെഗറ്റീവോ പൂജ്യമോ ആകാം.
                </p>

                <p>
                  സ്ഥാനത്തിലുണ്ടാകുന്ന മാറ്റവും പദത്തിലുണ്ടാകുന്ന മാറ്റവും
                  തമ്മിൽ ആനുപാതിക ബന്ധമുണ്ട്. രണ്ട് പദങ്ങളും അവയുടെ
                  സ്ഥാനങ്ങളും അറിയാമെങ്കിൽ പൊതു വ്യത്യാസം കണക്കാക്കാനും
                  ശ്രേണിയിലെ മറ്റു പദങ്ങൾ കണ്ടെത്താനും കഴിയും.
                </p>

                <p>
                  തുടർച്ചയായ പദങ്ങൾ, ഒരു മധ്യപദത്തിൽനിന്ന് തുല്യ
                  അകലത്തിലുള്ള പദങ്ങൾ, സ്ഥാനങ്ങളുടെ തുക തുല്യമായ
                  പദജോഡികൾ എന്നിവയുമായി ബന്ധപ്പെട്ട പ്രത്യേക
                  സവിശേഷതകളും സമാന്തരശ്രേണികൾക്കുണ്ട്.
                </p>
              </div>
            </ContentCard>

            {/* Important Concepts */}
            <ContentCard>
              <SectionTitle
                eyebrow="പ്രധാന കാര്യങ്ങൾ"
                title="ഓർത്തിരിക്കേണ്ട പ്രധാന ആശയങ്ങൾ"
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
                eyebrow="നിങ്ങൾ പഠിക്കുന്നത്"
                title="അധ്യായത്തിലെ വിഷയങ്ങൾ"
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
                eyebrow="പരീക്ഷയ്ക്ക് മുമ്പ്"
                title="അധ്യായത്തിന്റെ ദ്രുത ആവർത്തനം"
                description="ചോദ്യങ്ങൾ പരിശീലിക്കുന്നതിന് മുമ്പ് ഈ പ്രധാന കാര്യങ്ങൾ ആവർത്തിച്ച് പഠിക്കുക."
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
                eyebrow="ഗണിതം ഒന്നാം ഭാഗം"
                title="അധ്യായങ്ങളിലൂടെ"
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Link
                  href="/sslc/maths/chapter-1-mm"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                >
                  <span className="block text-xs text-indigo-600 dark:text-indigo-400">
                    അധ്യായം 1
                  </span>

                  <span className="mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                    സമാന്തരശ്രേണികൾ
                  </span>
                </Link>

                {[2, 3, 4, 5].map((chapter) => (
                  <Link
                    key={chapter}
                    href={"/sslc/maths/chapter-" + chapter + "-mm"}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                  >
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      അധ്യായം {chapter}
                    </span>

                    <span className="mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200">
                      അധ്യായം കാണുക
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4">
                <Link
                  href="/sslc/maths"
                  className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  എല്ലാ SSLC ഗണിത പഠനവിഭവങ്ങളും കാണുക →
                </Link>
              </div>
            </ContentCard>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">

            {/* Chapter at a Glance */}
            <SidebarCard title="അധ്യായം ഒറ്റനോട്ടത്തിൽ">
              <div className="space-y-3">
                {[
                  ["വിഷയം", "ഗണിതം"],
                  ["പാഠപുസ്തകം", "ഒന്നാം ഭാഗം"],
                  ["അധ്യായം", "1"],
                  ["അധ്യായത്തിന്റെ പേര്", "സമാന്തരശ്രേണികൾ"],
                  ["മീഡിയം", "മലയാളം മീഡിയം"],
                  ["ചോദ്യവിഭാഗങ്ങൾ", "1–5 മാർക്ക്"],
                  ["ആകെ ചോദ്യങ്ങൾ", String(totalQuestions)],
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
            <SidebarCard title="പ്രധാന ആശയങ്ങൾ">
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
            <SidebarCard title="ഗണിത റഫറൻസ് – സമവാക്യങ്ങളും സൂത്രവാക്യങ്ങളും">
              <p className="mb-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
                ഈ അധ്യായത്തിലെ പ്രധാന സമവാക്യങ്ങൾ, ഗണിതബന്ധങ്ങൾ,
                സംഖ്യാരീതികൾ എന്നിവ.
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
            <SidebarCard title="ദ്രുത ആവർത്തനം">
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
            <SidebarCard title="ഗണിതം ഒന്നാം ഭാഗം – അധ്യായങ്ങൾ">
              <div className="space-y-2">
                {[
                  ["അധ്യായം 1", "സമാന്തരശ്രേണികൾ", "/sslc/maths/chapter-1-mm"],
                  ["അധ്യായം 2", "അധ്യായം 2", "/sslc/maths/chapter-2-mm"],
                  ["അധ്യായം 3", "അധ്യായം 3", "/sslc/maths/chapter-3-mm"],
                  ["അധ്യായം 4", "അധ്യായം 4", "/sslc/maths/chapter-4-mm"],
                  ["അധ്യായം 5", "അധ്യായം 5", "/sslc/maths/chapter-5-mm"],
                ].map(([number, name, href], index) => (
                  <Link
                    key={number}
                    href={href}
                    className={
                      index === 0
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
                          index === 0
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
            <SidebarCard title="SSLC വിഷയങ്ങളുടെ പഠനവിഭവങ്ങൾ">
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["ഗണിതം", "/sslc/maths"],
                  ["ഭൗതികശാസ്ത്രം", "/sslc/physics"],
                  ["രസതന്ത്രം", "/sslc/chemistry"],
                  ["ജീവശാസ്ത്രം", "/sslc/biology"],
                  ["ഇംഗ്ലീഷ്", "/sslc/english"],
                  ["സാമൂഹ്യശാസ്ത്രം", "/sslc/social-science"],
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
                  SSLC പഠന വീഡിയോകൾ, പരീക്ഷാ തയ്യാറെടുപ്പ് ക്ലാസുകൾ,
                  ചോദ്യപേപ്പർ ചർച്ചകൾ എന്നിവ കാണുക.
                </p>

                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-red-700"
                >
                  YouTube ചാനൽ സന്ദർശിക്കുക
                </a>
              </div>
            </section>

            {/* Study Tip */}
            <SidebarCard title="പഠന നിർദേശം">
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
                <p className="text-xs leading-6 text-amber-950 dark:text-amber-200">
                  ആദ്യം പൊതു വ്യത്യാസം കണ്ടെത്താൻ പരിശീലിക്കുക. തുടർന്ന്
                  സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം ഉപയോഗിച്ച് വിട്ടുപോയ
                  പദങ്ങളും ദൂരെയുള്ള പദങ്ങളും കണ്ടെത്തുക. പദങ്ങൾ
                  തമ്മിലുള്ള ബന്ധങ്ങൾ ആവർത്തിച്ച് പഠിക്കുകയും
                  സമാന്തരശ്രേണിയിലെ വിവിധതരം ചോദ്യങ്ങൾ പരിശീലിക്കുകയും ചെയ്യുക.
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
            കേരള സ്കൂൾ പഠനസാമഗ്രികളും പരീക്ഷാ തയ്യാറെടുപ്പ് വിഭവങ്ങളും
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <Link href="/" className="hover:underline">
              ഹോം
            </Link>

            <Link href="/sslc" className="hover:underline">
              SSLC പഠനവിഭവങ്ങൾ
            </Link>

            <Link href="/sslc/maths" className="hover:underline">
              SSLC ഗണിതം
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