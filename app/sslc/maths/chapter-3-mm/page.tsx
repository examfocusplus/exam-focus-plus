import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC ഗണിതം അധ്യായം 3 സമാന്തരശ്രേണികളും ബീജഗണിതവും – പഠനക്കുറിപ്പുകളും ചോദ്യോത്തരങ്ങളും | കേരള സിലബസ്",
  description:
    "കേരള സിലബസ് പത്താം ക്ലാസ് ഗണിതം ഭാഗം 1 അധ്യായം 3 സമാന്തരശ്രേണികളും ബീജഗണിതവും പഠിക്കാം. ശ്രേണികളുടെ ബീജഗണിതരൂപം, n-ാം പദം, സമാന്തരശ്രേണികളുടെ തുക, സ്വാഭാവിക സംഖ്യകളുടെ തുക, ഒറ്റസംഖ്യകളുടെയും ഇരട്ടസംഖ്യകളുടെയും തുക, പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും എന്നിവ ഉൾപ്പെടുന്നു.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/maths/chapter-3",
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
      q: "ഒരു ശ്രേണിയുടെ ബീജഗണിതരൂപം എന്നാലെന്ത്?",
      a: "ഒരു ശ്രേണിയിലെ പദങ്ങളുടെ സ്ഥാനവും പദങ്ങളും തമ്മിലുള്ള ബന്ധം ബീജഗണിതം ഉപയോഗിച്ച് എഴുതുന്നതാണ് ശ്രേണിയുടെ ബീജഗണിതരൂപം.",
    },
    {
      q: "2, 4, 6, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം എഴുതുക.",
      a: "ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയാണ്. അതിനാൽ ബീജഗണിതരൂപം xₙ = 2n ആണ്.",
    },
    {
      q: "1, 3, 5, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം എഴുതുക.",
      a: "ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയിൽ നിന്ന് ഒന്ന് കുറച്ചതാണ്. അതിനാൽ xₙ = 2n − 1.",
    },
    {
      q: "ഒരു ശ്രേണിയുടെ ബീജഗണിതരൂപത്തിൽ n എന്തിനെ സൂചിപ്പിക്കുന്നു?",
      a: "ശ്രേണിയിലെ ഒരു പദത്തിന്റെ സ്ഥാനസംഖ്യയെയാണ് n സൂചിപ്പിക്കുന്നത്.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയുടെ പൊതുവായ ബീജഗണിതരൂപം എഴുതുക.",
      a: "ഒരു സമാന്തരശ്രേണിയുടെ പൊതുവായ ബീജഗണിതരൂപം xₙ = an + b ആണ്. ഇവിടെ a, b എന്നിവ നിശ്ചിത സംഖ്യകളാണ്.",
    },
    {
      q: "12, 23, 34, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം എന്താണ്?",
      a: "പൊതുവ്യത്യാസം = 11.\nxₙ = 12 + (n − 1) × 11\n= 12 + 11n − 11\n= 11n + 1.\nഅതിനാൽ xₙ = 11n + 1.",
    },
    {
      q: "3, 10, 17, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം എഴുതുക.",
      a: "പൊതുവ്യത്യാസം = 7.\nxₙ = 3 + (n − 1) × 7\n= 3 + 7n − 7\n= 7n − 4.",
    },
    {
      q: "ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുകയുടെ സൂത്രവാക്യം എഴുതുക.",
      a: "1 + 2 + 3 + ... + n = n(n + 1) ÷ 2.",
    },
    {
      q: "ആദ്യത്തെ n ഇരട്ട സ്വാഭാവികസംഖ്യകളുടെ തുക എന്താണ്?",
      a: "2 + 4 + 6 + ... + 2n = n(n + 1).",
    },
    {
      q: "ആദ്യത്തെ n ഒറ്റ സ്വാഭാവികസംഖ്യകളുടെ തുക എന്താണ്?",
      a: "1 + 3 + 5 + ... + (2n − 1) = n².",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുകയുടെ ബീജഗണിതരൂപം എന്താണ്?",
      a: "ബീജഗണിതരൂപം pn² + qn ആണ്. ഇവിടെ p, q എന്നിവ നിശ്ചിത സംഖ്യകളാണ്.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുകയുടെ സൂത്രവാക്യം എഴുതുക.",
      a: "Sₙ = n/2 × (ആദ്യപദം + അവസാനപദം).",
    },
  ],

  two: [
    {
      q: "1, 6, 11, 16, ... എന്ന സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 1.\nപൊതുവ്യത്യാസം = 5.\nxₙ = 1 + (n − 1) × 5\n= 1 + 5n − 5\n= 5n − 4.\nഅതിനാൽ xₙ = 5n − 4.",
    },
    {
      q: "2, 7, 12, 17, ... എന്ന സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 2.\nപൊതുവ്യത്യാസം = 5.\nxₙ = 2 + (n − 1) × 5\n= 2 + 5n − 5\n= 5n − 3.",
    },
    {
      q: "19, 28, 37, ... എന്ന സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 19.\nപൊതുവ്യത്യാസം = 9.\nxₙ = 19 + (n − 1) × 9\n= 19 + 9n − 9\n= 9n + 10.",
    },
    {
      q: "12, 23, 34, ... എന്ന സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 12.\nപൊതുവ്യത്യാസം = 11.\nxₙ = 12 + (n − 1) × 11\n= 11n + 1.",
    },
    {
      q: "12, 23, 34, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം ഉപയോഗിച്ച് പത്താം പദം കണ്ടുപിടിക്കുക.",
      a: "ബീജഗണിതരൂപം: xₙ = 11n + 1.\nn = 10 ആകുമ്പോൾ,\nx₁₀ = 11 × 10 + 1\n= 110 + 1\n= 111.",
    },
    {
      q: "ആദ്യപദം 5-ഉം പത്താം പദം 23-ഉം ആയ സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 5.\nപത്താം പദം = 23.\nപൊതുവ്യത്യാസം = (23 − 5) ÷ 9 = 2.\nxₙ = 5 + (n − 1) × 2\n= 2n + 3.",
    },
    {
      q: "ആദ്യത്തെ 10 സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "S₁₀ = 10 × 11 ÷ 2\n= 110 ÷ 2\n= 55.",
    },
    {
      q: "ആദ്യത്തെ 10 ഇരട്ട സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "S₁₀ = 10 × 11\n= 110.",
    },
    {
      q: "ആദ്യത്തെ 10 ഒറ്റ സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക n² ആണ്.\nS₁₀ = 10² = 100.",
    },
    {
      q: "5, 8, 11, ... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ 20 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 5.\nപൊതുവ്യത്യാസം = 3.\n20-ാം പദം = 5 + 19 × 3 = 62.\nS₂₀ = 20/2 × (5 + 62)\n= 10 × 67\n= 670.",
    },
  ],

  three: [
    {
      q: "21, 32, 43, 54, ... എന്ന സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 21.\nപൊതുവ്യത്യാസം = 11.\nxₙ = 21 + (n − 1) × 11\n= 21 + 11n − 11\n= 11n + 10.",
    },
    {
      q: "ഒന്നാം പദം 5-ഉം ഏഴാം പദം 23-ഉം ആയ സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 5.\nഏഴാം പദം = 23.\nപൊതുവ്യത്യാസം = (23 − 5) ÷ 6 = 3.\nxₙ = 5 + (n − 1) × 3\n= 5 + 3n − 3\n= 3n + 2.",
    },
    {
      q: "അഞ്ചാം പദം 10-ഉം പത്താം പദം 5-ഉം ആയ സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "സ്ഥാനങ്ങളുടെ വ്യത്യാസം = 10 − 5 = 5.\nപദങ്ങളുടെ വ്യത്യാസം = 5 − 10 = −5.\nപൊതുവ്യത്യാസം = −5 ÷ 5 = −1.\nആദ്യപദം = 10 − 4 × (−1) = 14.\nxₙ = 14 + (n − 1) × (−1)\n= 15 − n.",
    },
    {
      q: "എട്ടാം പദം 2-ഉം പന്ത്രണ്ടാം പദം 8-ഉം ആയ സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
      a: "സ്ഥാനങ്ങളുടെ വ്യത്യാസം = 12 − 8 = 4.\nപദങ്ങളുടെ വ്യത്യാസം = 8 − 2 = 6.\nപൊതുവ്യത്യാസം = 6 ÷ 4 = 3/2.\nആദ്യപദം = 2 − 7 × 3/2\n= 2 − 21/2\n= −17/2.\nxₙ = −17/2 + (n − 1) × 3/2\n= (3n − 20)/2.",
    },
    {
      q: "12, 23, 34, ... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ 25 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 12.\nപൊതുവ്യത്യാസം = 11.\n25-ാം പദം = 12 + 24 × 11 = 276.\nS₂₅ = 25/2 × (12 + 276)\n= 25/2 × 288\n= 25 × 144\n= 3600.",
    },
    {
      q: "19, 28, 37, ... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ 25 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 19.\nപൊതുവ്യത്യാസം = 9.\n25-ാം പദം = 19 + 24 × 9 = 235.\nS₂₅ = 25/2 × (19 + 235)\n= 25/2 × 254\n= 25 × 127\n= 3175.",
    },
    {
      q: "n-ാം പദം 3n + 2 ആയ സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "n-ാം പദം xₙ = 3n + 2.\nആദ്യപദം = 3 × 1 + 2 = 5.\nഅവസാനപദം = 3n + 2.\nSₙ = n/2 × (5 + 3n + 2)\n= n/2 × (3n + 7)\n= (3n² + 7n)/2.",
    },
    {
      q: "n-ാം പദം 3n − 2 ആയ സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "n-ാം പദം xₙ = 3n − 2.\nആദ്യപദം = 1.\nഅവസാനപദം = 3n − 2.\nSₙ = n/2 × (1 + 3n − 2)\n= n/2 × (3n − 1)\n= (3n² − n)/2.",
    },
    {
      q: "1, 4, 7, ... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ 100 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 1.\nപൊതുവ്യത്യാസം = 3.\n100-ാം പദം = 1 + 99 × 3 = 298.\nS₁₀₀ = 100/2 × (1 + 298)\n= 50 × 299\n= 14950.",
    },
    {
      q: "4, 10, 16, ... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 4.\nപൊതുവ്യത്യാസം = 6.\nn-ാം പദം = 4 + (n − 1) × 6 = 6n − 2.\nSₙ = n/2 × (4 + 6n − 2)\n= n/2 × (6n + 2)\n= 3n² + n.",
    },
  ],

  four: [
    {
      q: "ആദ്യത്തെ n ഒറ്റ സ്വാഭാവികസംഖ്യകളുടെ തുക n² ആണെന്ന് തെളിയിക്കുക.",
      a: "n-ാം ഒറ്റസംഖ്യ xₙ = 2n − 1 ആണ്.\nആദ്യത്തെ n ഒറ്റസംഖ്യകൾ 1, 3, 5, ..., 2n − 1 എന്നിവയാണ്.\nSₙ = 1 + 3 + 5 + ... + (2n − 1)\n= 2 × (1 + 2 + ... + n) − n\n= 2 × [n(n + 1)/2] − n\n= n(n + 1) − n\n= n².\nഅതിനാൽ ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക n² ആണ്.",
    },
    {
      q: "n-ാം പദം an + b ആയ ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "n-ാം പദം xₙ = an + b.\nആദ്യപദം = a + b.\nപദങ്ങൾ a + b, 2a + b, 3a + b, ..., na + b എന്നിവയാണ്.\nSₙ = (a + 2a + ... + na) + (b + b + ... + b)\n= a(1 + 2 + ... + n) + nb\n= a × [n(n + 1)/2] + nb.\nഅതിനാൽ Sₙ = an(n + 1)/2 + nb.",
    },
    {
      q: "15, 21, 27, ... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ 25 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 15.\nപൊതുവ്യത്യാസം = 6.\n25-ാം പദം = 15 + 24 × 6 = 159.\nS₂₅ = 25/2 × (15 + 159)\n= 25/2 × 174\n= 25 × 87\n= 2175.",
    },
    {
      q: "മൂന്നക്ക സംഖ്യകളിലെ 9-ന്റെ എല്ലാ ഗുണിതങ്ങളുടെയും തുക കണ്ടുപിടിക്കുക.",
      a: "മൂന്നക്ക സംഖ്യകളിലെ ആദ്യത്തെ 9-ന്റെ ഗുണിതം 108 ആണ്.\nഅവസാനത്തെ 9-ന്റെ ഗുണിതം 999 ആണ്.\nപൊതുവ്യത്യാസം = 9.\nപദങ്ങളുടെ എണ്ണം = (999 − 108) ÷ 9 + 1\n= 99 + 1 = 100.\nതുക = 100/2 × (108 + 999)\n= 50 × 1107\n= 55350.",
    },
    {
      q: "സ്വാഭാവികസംഖ്യകളെ 5 കൊണ്ട് ഗുണിച്ച് 1 കൂട്ടിക്കിട്ടുന്ന ആദ്യത്തെ 20 സംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ശ്രേണി 6, 11, 16, 21, ... ആണ്.\nആദ്യപദം = 6.\nപൊതുവ്യത്യാസം = 5.\n20-ാം പദം = 6 + 19 × 5 = 101.\nS₂₀ = 20/2 × (6 + 101)\n= 10 × 107\n= 1070.",
    },
    {
      q: "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക 3n² + n ആണ്. ആദ്യത്തെ മൂന്ന് പദങ്ങൾ കണ്ടുപിടിക്കുക.",
      a: "Sₙ = 3n² + n.\nആദ്യപദം = S₁ = 3 × 1² + 1 = 4.\nആദ്യത്തെ രണ്ട് പദങ്ങളുടെ തുക = S₂ = 3 × 2² + 2 = 14.\nരണ്ടാം പദം = S₂ − S₁ = 14 − 4 = 10.\nS₃ = 3 × 3² + 3 = 30.\nമൂന്നാം പദം = S₃ − S₂ = 30 − 14 = 16.\nആദ്യത്തെ മൂന്ന് പദങ്ങൾ 4, 10, 16 എന്നിവയാണ്.",
    },
    {
      q: "7, 13, 19, ... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ 25 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "ആദ്യപദം = 7.\nപൊതുവ്യത്യാസം = 6.\n25-ാം പദം = 7 + 24 × 6 = 151.\nS₂₅ = 25/2 × (7 + 151)\n= 25/2 × 158\n= 25 × 79\n= 1975.",
    },
  ],

  five: [
    {
      q: "ഒരു സമാന്തരശ്രേണിയിലെ പത്താം പദം 50-ഉം ഇരുപത്തൊന്നാം പദം 75-ഉം ആണ്. ആദ്യത്തെ 30 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
      a: "പത്താം പദം = 50.\nഇരുപത്തൊന്നാം പദം = 75.\nസ്ഥാനങ്ങളുടെ വ്യത്യാസം = 21 − 10 = 11.\nപദങ്ങളുടെ വ്യത്യാസം = 75 − 50 = 25.\nപൊതുവ്യത്യാസം = 25/11.\nആദ്യപദം = 50 − 9 × 25/11\n= 550/11 − 225/11\n= 325/11.\n30-ാം പദം = 50 + 20 × 25/11\n= 550/11 + 500/11\n= 1050/11.\nS₃₀ = 30/2 × (325/11 + 1050/11)\n= 15 × 1375/11\n= 20625/11.",
    },
    {
      q: "ആദ്യപദം 1/3-ഉം പൊതുവ്യത്യാസം 1/6-ഉം ആയ സമാന്തരശ്രേണിയിൽ എല്ലാ സ്വാഭാവികസംഖ്യകളും വരുമെന്ന് തെളിയിക്കുക.",
      a: "n-ാം പദം xₙ = 1/3 + (n − 1) × 1/6.\n= 2/6 + (n − 1)/6\n= (n + 1)/6.\nഏതൊരു സ്വാഭാവികസംഖ്യയും k എന്നെടുത്താൽ, n = 6k − 1 എന്ന് എടുക്കാം.\nഅപ്പോൾ xₙ = (6k − 1 + 1)/6\n= 6k/6\n= k.\nഅതിനാൽ എല്ലാ സ്വാഭാവികസംഖ്യകളും ഈ ശ്രേണിയിലെ പദങ്ങളാണ്.",
    },
    {
      q: "ആദ്യപദം 1/3-ഉം പൊതുവ്യത്യാസം 2/3-ഉം ആയ സമാന്തരശ്രേണിയിൽ എല്ലാ ഒറ്റസംഖ്യകളും വരുമെന്നും ഇരട്ടസംഖ്യകളൊന്നും വരില്ലെന്നും തെളിയിക്കുക.",
      a: "n-ാം പദം xₙ = 1/3 + (n − 1) × 2/3.\n= (1 + 2n − 2)/3\n= (2n − 1)/3.\nn = 3k + 2 എന്ന് എടുത്താൽ, xₙ = [2(3k + 2) − 1]/3\n= (6k + 3)/3\n= 2k + 1.\nഅതിനാൽ എല്ലാ ഒറ്റ സ്വാഭാവികസംഖ്യകളും ഈ ശ്രേണിയിൽ വരുന്നു.\n2n − 1 എപ്പോഴും ഒറ്റസംഖ്യയാണ്. അതിനാൽ ആവശ്യമായ സ്ഥാനങ്ങളിൽ ഇരട്ട സ്വാഭാവികസംഖ്യകളൊന്നും ഈ ശ്രേണിയിലെ പദമാകില്ല.",
    },
    {
      q: "4, 7, 10, ... എന്ന സമാന്തരശ്രേണിയിലെ എല്ലാ പദങ്ങളുടെയും വർഗങ്ങൾ അതേ ശ്രേണിയിലെ പദങ്ങളാണെന്ന് തെളിയിക്കുക.",
      a: "n-ാം പദം xₙ = 4 + (n − 1) × 3\n= 3n + 1.\nn-ാം പദത്തിന്റെ വർഗം (3n + 1)² ആണ്.\n= 9n² + 6n + 1\n= 3(3n² + 2n) + 1.\nഇത് 3k + 1 എന്ന രൂപത്തിലാണ്. ഇവിടെ k ഒരു സ്വാഭാവികസംഖ്യയാണ്.\nഅതിനാൽ ഓരോ പദത്തിന്റെയും വർഗം ഈ ശ്രേണിയിലെ മറ്റൊരു പദമാണ്.",
    },
    {
      q: "5, 8, 11, ... എന്ന സമാന്തരശ്രേണിയിൽ ഒരു പൂർണവർഗസംഖ്യയും ഇല്ലെന്ന് തെളിയിക്കുക.",
      a: "n-ാം പദം xₙ = 5 + (n − 1) × 3\n= 3n + 2.\nഈ ശ്രേണിയിലെ പദങ്ങളെ 3 കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം 2 ലഭിക്കുന്നു.\nഎന്നാൽ ഒരു പൂർണവർഗസംഖ്യയെ 3 കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം 0 അല്ലെങ്കിൽ 1 ആയിരിക്കും.\nഅതിനാൽ ഈ ശ്രേണിയിലെ ഒരു പദവും പൂർണവർഗസംഖ്യയാകില്ല.",
    },
    {
      q: "4, 10, 16, ... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക കണ്ടുപിടിച്ച് തുകയുടെ ബീജഗണിതരൂപം എഴുതുക.",
      a: "ആദ്യപദം = 4.\nപൊതുവ്യത്യാസം = 6.\nn-ാം പദം = 4 + (n − 1) × 6 = 6n − 2.\nSₙ = n/2 × (4 + 6n − 2)\n= n/2 × (6n + 2)\n= 3n² + n.\nഅതിനാൽ തുകയുടെ ബീജഗണിതരൂപം 3n² + n ആണ്.",
    },
  ],
};

const formulaGroups: FormulaGroup[] = [
  {
    title: "ശ്രേണികളുടെ ബീജഗണിതരൂപങ്ങൾ",
    items: [
      "ഇരട്ടസംഖ്യകൾ: xₙ = 2n",
      "ഒറ്റസംഖ്യകൾ: xₙ = 2n − 1",
      "സമാന്തരശ്രേണിയുടെ പൊതുരൂപം: xₙ = an + b",
      "n-ാം പദം: xₙ = f + (n − 1)d",
      "പൊതുരൂപം: f + (n − 1)d = dn + (f − d)",
    ],
  },
  {
    title: "ഒരു പദം കണ്ടുപിടിക്കൽ",
    items: [
      "n-ാം പദം = ആദ്യപദം + (n − 1) × പൊതുവ്യത്യാസം",
      "xₙ = f + (n − 1)d",
      "സ്ഥാനത്തിലെ മാറ്റം = n − 1",
      "പദത്തിലെ മാറ്റം = (n − 1)d",
      "പൊതുവ്യത്യാസം = (പദങ്ങളുടെ വ്യത്യാസം) ÷ (സ്ഥാനങ്ങളുടെ വ്യത്യാസം)",
    ],
  },
  {
    title: "സ്വാഭാവികസംഖ്യകളുടെ തുക",
    items: [
      "1 + 2 + 3 + ... + n = n(n + 1)/2",
      "ആദ്യത്തെ 10 സ്വാഭാവികസംഖ്യകളുടെ തുക = 55",
      "ആദ്യത്തെ 100 സ്വാഭാവികസംഖ്യകളുടെ തുക = 5050",
      "തുക = അവസാനസംഖ്യയുടെയും തൊട്ടടുത്ത സംഖ്യയുടെയും ഗുണനഫലത്തിന്റെ പകുതി",
    ],
  },
  {
    title: "ഇരട്ടസംഖ്യകളുടെയും ഒറ്റസംഖ്യകളുടെയും തുക",
    items: [
      "2 + 4 + 6 + ... + 2n = n(n + 1)",
      "3 + 6 + 9 + ... + 3n = 3n(n + 1)/2",
      "1 + 3 + 5 + ... + (2n − 1) = n²",
      "ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക = n²",
    ],
  },
  {
    title: "സമാന്തരശ്രേണിയുടെ തുക",
    items: [
      "Sₙ = n/2 × (ആദ്യപദം + അവസാനപദം)",
      "Sₙ = n/2 × (a + l)",
      "xₙ = an + b ആണെങ്കിൽ, Sₙ = an(n + 1)/2 + nb",
      "Sₙ = 1/2 × n × (an + a + 2b)",
      "തുകയുടെ പൊതുവായ ബീജഗണിതരൂപം: pn² + qn",
    ],
  },
  {
    title: "വർഗങ്ങളുടെ തുക",
    items: [
      "(x + 1)² = x² + 2x + 1",
      "(x + 1)³ = x³ + 3x² + 3x + 1",
      "(x + 1)³ − x³ = 3x² + 3x + 1",
      "1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1)/6",
    ],
  },
];

const topics = [
  "ഒരു ശ്രേണിയുടെ ബീജഗണിതരൂപം",
  "സ്ഥാനവും പദങ്ങളും തമ്മിലുള്ള ബന്ധം",
  "ഇരട്ടസംഖ്യകളുടെയും ഒറ്റസംഖ്യകളുടെയും ബീജഗണിതരൂപങ്ങൾ",
  "n-ാം പദം കണ്ടുപിടിക്കൽ",
  "ഒരു സമാന്തരശ്രേണിയുടെ പൊതുരൂപം",
  "xₙ = an + b എന്ന രൂപം",
  "നിശ്ചിത സംഖ്യകളായ a, b എന്നിവ കണ്ടുപിടിക്കൽ",
  "സമാന്തരശ്രേണിയുടെ നിയമങ്ങൾ മനസ്സിലാക്കൽ",
  "സ്വാഭാവികസംഖ്യകളുടെ തുക",
  "തുടർച്ചയായ സ്വാഭാവികസംഖ്യകളുടെ തുക",
  "ഇരട്ടസംഖ്യകളുടെ തുക",
  "ഒരു സംഖ്യയുടെ ഗുണിതങ്ങളുടെ തുക",
  "ഒറ്റസംഖ്യകളുടെ തുക",
  "ആദ്യത്തെ n പദങ്ങളുടെ തുക",
  "ഒരു സമാന്തരശ്രേണിയുടെ തുക",
  "തുക നൽകിയാൽ പദങ്ങൾ കണ്ടുപിടിക്കൽ",
  "വർഗങ്ങളുടെ തുക",
  "ബീജഗണിത സമവാക്യങ്ങളുടെ പ്രയോഗങ്ങൾ",
];

const concepts = [
  "ഒരു ശ്രേണിയിലെ സ്ഥാനവും പദവും തമ്മിലുള്ള ബന്ധമാണ് അതിന്റെ ബീജഗണിതരൂപം വ്യക്തമാക്കുന്നത്.",
  "ഒരു പദത്തിന്റെ സ്ഥാനസംഖ്യയെ n കൊണ്ട് സൂചിപ്പിക്കുന്നു.",
  "ഏതൊരു സമാന്തരശ്രേണിയുടെയും ബീജഗണിതരൂപം xₙ = an + b ആണ്.",
  "ഒരു സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപത്തിൽ n-ന്റെ ഗുണകം പൊതുവ്യത്യാസമാണ്.",
  "ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുക n(n + 1)/2 ആണ്.",
  "ആദ്യത്തെ n ഇരട്ടസംഖ്യകളുടെ തുക n(n + 1) ആണ്.",
  "ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക n² ആണ്.",
  "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക, പദങ്ങളുടെ എണ്ണത്തിന്റെയും ആദ്യപദത്തിന്റെയും അവസാനപദത്തിന്റെയും തുകയുടെ ഗുണനഫലത്തിന്റെ പകുതിയാണ്.",
  "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുകയുടെ ബീജഗണിതരൂപം pn² + qn ആണ്.",
  "ആദ്യത്തെ n വർഗസംഖ്യകളുടെ തുക n(n + 1)(2n + 1)/6 ആണ്.",
];

const revision = [
  "ബീജഗണിതരൂപം കണ്ടുപിടിക്കുന്നതിനുമുമ്പ് ആദ്യപദവും പൊതുവ്യത്യാസവും കണ്ടെത്തുക.",
  "n-ാം പദം കണ്ടുപിടിക്കാൻ xₙ = f + (n − 1)d ഉപയോഗിക്കുക.",
  "xₙ = an + b എന്ന രൂപം ലഭിക്കുന്നതുവരെ പദം ലഘൂകരിക്കുക.",
  "ഒരു പ്രത്യേക പദം കണ്ടുപിടിക്കാൻ ആവശ്യമായ സ്ഥാനസംഖ്യ പകരം വയ്ക്കുക.",
  "ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുക കണക്കാക്കാൻ n(n + 1)/2 ഉപയോഗിക്കുക.",
  "ആദ്യത്തെ n ഇരട്ടസംഖ്യകളുടെ തുക കണക്കാക്കാൻ n(n + 1) ഉപയോഗിക്കുക.",
  "ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക കണക്കാക്കാൻ n² ഉപയോഗിക്കുക.",
  "ഒരു സമാന്തരശ്രേണിയുടെ തുക കണ്ടുപിടിക്കാൻ Sₙ = n/2 × (ആദ്യപദം + അവസാനപദം) ഉപയോഗിക്കുക.",
  "തുകയുടെ സൂത്രവാക്യം നൽകിയാൽ തുടർച്ചയായ ഭാഗികത്തുകകൾ തമ്മിൽ കുറച്ച് ഓരോ പദവും കണ്ടുപിടിക്കുക.",
  "ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുകയുടെ രൂപം pn² + qn ആണെന്ന് ഓർക്കുക.",
];

const workedExamples = [
  {
    title: "ബീജഗണിതരൂപം കണ്ടുപിടിക്കൽ",
    question: "12, 23, 34, ... എന്ന ശ്രേണിയുടെ ബീജഗണിതരൂപം കണ്ടുപിടിക്കുക.",
    steps: [
      "ആദ്യപദം = 12",
      "പൊതുവ്യത്യാസം = 23 − 12 = 11",
      "n-ാം പദം = 12 + (n − 1) × 11",
      "= 12 + 11n − 11",
      "= 11n + 1",
    ],
    answer: "ബീജഗണിതരൂപം xₙ = 11n + 1 ആണ്.",
  },
  {
    title: "ബീജഗണിതരൂപം ഉപയോഗിച്ച് ഒരു പദം കണ്ടുപിടിക്കൽ",
    question: "12, 23, 34, ... എന്ന ശ്രേണിയുടെ പത്താം പദം കണ്ടുപിടിക്കുക.",
    steps: [
      "ബീജഗണിതരൂപം: xₙ = 11n + 1",
      "n = 10 എന്ന് പകരം വയ്ക്കുക",
      "x₁₀ = 11 × 10 + 1",
      "= 110 + 1",
    ],
    answer: "പത്താം പദം 111 ആണ്.",
  },
  {
    title: "സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കൽ",
    question: "ആദ്യത്തെ 100 സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
    steps: [
      "സൂത്രവാക്യം: Sₙ = n(n + 1)/2",
      "ഇവിടെ n = 100",
      "S₁₀₀ = 100 × 101/2",
      "= 10100/2",
    ],
    answer: "തുക 5050 ആണ്.",
  },
  {
    title: "ഒരു സമാന്തരശ്രേണിയുടെ തുക കണ്ടുപിടിക്കൽ",
    question: "1, 4, 7, ... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ 100 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.",
    steps: [
      "ആദ്യപദം = 1",
      "പൊതുവ്യത്യാസം = 3",
      "100-ാം പദം = 1 + 99 × 3 = 298",
      "S₁₀₀ = 100/2 × (1 + 298)",
      "= 50 × 299",
    ],
    answer: "തുക 14950 ആണ്.",
  },
  {
    title: "ഒറ്റസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കൽ",
    question: "ആദ്യത്തെ 20 ഒറ്റ സ്വാഭാവികസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കുക.",
    steps: [
      "സൂത്രവാക്യം: Sₙ = n²",
      "ഇവിടെ n = 20",
      "S₂₀ = 20²",
      "= 20 × 20",
    ],
    answer: "തുക 400 ആണ്.",
  },
];

const numberPatterns = [
  {
    title: "ഇരട്ടസംഖ്യകൾ",
    sequence: "2, 4, 6, 8, 10, ...",
    description: "ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയാണ്. ബീജഗണിതരൂപം: xₙ = 2n.",
  },
  {
    title: "ഒറ്റസംഖ്യകൾ",
    sequence: "1, 3, 5, 7, 9, ...",
    description: "ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയിൽ നിന്ന് ഒന്ന് കുറച്ചതാണ്. ബീജഗണിതരൂപം: xₙ = 2n − 1.",
  },
  {
    title: "സമാന്തരശ്രേണി",
    sequence: "12, 23, 34, 45, ...",
    description: "പൊതുവ്യത്യാസം 11 ആണ്. ബീജഗണിതരൂപം: xₙ = 11n + 1.",
  },
  {
    title: "3-ന്റെ ഗുണിതങ്ങൾ",
    sequence: "3, 6, 9, 12, 15, ...",
    description: "ഓരോ പദവും അതിന്റെ സ്ഥാനസംഖ്യയെ 3 കൊണ്ട് ഗുണിച്ചുകിട്ടുന്നതാണ്.",
  },
  {
    title: "തുടർച്ചയായ സ്വാഭാവികസംഖ്യകൾ",
    sequence: "1, 2, 3, 4, 5, ...",
    description: "ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുക n(n + 1)/2 ആണ്.",
  },
  {
    title: "വർഗസംഖ്യകൾ",
    sequence: "1, 4, 9, 16, 25, ...",
    description: "സ്വാഭാവികസംഖ്യകളുടെ വർഗങ്ങളാണ് ഈ ശ്രേണിയിലെ പദങ്ങൾ.",
  },
];

const markGroups = [
  { key: "one", label: "1 മാർക്ക്", subtitle: "ഒറ്റവാക്കിൽ ഉത്തരം" },
  { key: "two", label: "2 മാർക്ക്", subtitle: "ചെറിയ ഉത്തരം" },
  { key: "three", label: "3 മാർക്ക്", subtitle: "ചെറു ഉപന്യാസം" },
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

export default function MathsChapterThreePage() {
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
            അധ്യായം 3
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
                  സമാന്തരശ്രേണികളും ബീജഗണിതവും
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
                  ശ്രേണികളുടെ ബീജഗണിതരൂപങ്ങൾ, n-ാം പദം, സ്വാഭാവികസംഖ്യകളുടെ
                  തുക, സമാന്തരശ്രേണികളുടെ തുക, പ്രധാനപ്പെട്ട ഗണിത സമവാക്യങ്ങൾ
                  എന്നിവ പഠിക്കാം.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "അധ്യായം 3",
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
                title="ഗണിതം ഭാഗം 1 – പാഠപുസ്തക PDF"
                description="പത്താം ക്ലാസ് SCERT ഗണിതം ഭാഗം 1 പാഠപുസ്തകം ഡൗൺലോഡ് ചെയ്യാം."
              />

              <a
                href="https://samagra.kite.kerala.gov.in/files/samagra-resource/uploads2/tbookscmq/eng/10/3/Maths_1744351845529_383241126.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 transition hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/40 dark:hover:bg-indigo-950"
              >
                <div>
                  <p className="font-bold text-indigo-950 dark:text-indigo-200">
                    ഇംഗ്ലീഷ് മീഡിയം
                  </p>

                  <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">
                    SCERT കേരളം · പത്താം ക്ലാസ് · ഗണിതം ഭാഗം 1
                  </p>
                </div>

                <span className="shrink-0 rounded-lg bg-indigo-700 px-3 py-2 text-xs font-bold text-white">
                  പാഠപുസ്തക PDF കാണുക
                </span>
              </a>
            </ContentCard>

            {/* Chapter Introduction */}
            <ContentCard>
              <SectionTitle
                eyebrow="അധ്യായ പരിചയം"
                title="സമാന്തരശ്രേണികളും ബീജഗണിതവും മനസ്സിലാക്കാം"
                description="ഒരു ശ്രേണിയുടെ നിയമം വിവരിക്കാനും ഏത് സ്ഥാനത്തെയും പദം കണ്ടെത്താനും ബീജഗണിതം സഹായിക്കുന്നു."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു നിശ്ചിത നിയമമനുസരിച്ച് ക്രമീകരിച്ചിരിക്കുന്ന സംഖ്യകളുടെ
                  കൂട്ടമാണ് സംഖ്യാശ്രേണി. ശ്രേണിയിലെ ഓരോ സംഖ്യയ്ക്കും
                  പ്രത്യേക സ്ഥാനമുണ്ട്. ഒന്നാം സ്ഥാനത്തെ സംഖ്യ ആദ്യപദവും
                  രണ്ടാം സ്ഥാനത്തെ സംഖ്യ രണ്ടാം പദവും എന്നിങ്ങനെ അറിയപ്പെടുന്നു.
                </p>

                <p>
                  ഒരു പദത്തിന്റെ സ്ഥാനവും അതിന്റെ വിലയും തമ്മിലുള്ള ബന്ധം
                  ബീജഗണിതം ഉപയോഗിച്ച് എഴുതാം. ഓരോ പദത്തിനും വ്യത്യസ്ത
                  അക്ഷരങ്ങൾ ഉപയോഗിക്കുന്നതിനുപകരം സ്ഥാനസംഖ്യയോടൊപ്പം
                  ഒരേ അക്ഷരം ഉപയോഗിക്കുന്നു.
                </p>

                <p>
                  ഈ അധ്യായത്തിൽ സമാന്തരശ്രേണികളെ ബീജഗണിതരൂപത്തിൽ
                  എഴുതുന്നതും, സ്ഥാനമുപയോഗിച്ച് പദങ്ങൾ നേരിട്ട്
                  കണ്ടുപിടിക്കുന്നതും, തുടർച്ചയായ പദങ്ങളുടെ തുക
                  കണക്കാക്കുന്നതും പഠിക്കുന്നു.
                </p>
              </div>
            </ContentCard>

            {/* Algebraic Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="ബീജഗണിതരൂപം"
                title="ഒരു ശ്രേണിയെ ബീജഗണിതരൂപത്തിൽ എഴുതാം"
                description="സ്ഥാനസംഖ്യ ഉപയോഗിച്ച് ഓരോ പദത്തിന്റെയും വില എഴുതാൻ കഴിയും."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  2, 4, 6, ... എന്ന ഇരട്ടസംഖ്യകളുടെ ശ്രേണി പരിഗണിക്കുക.
                  ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയാണ്.
                </p>

                <p>
                  അതുപോലെ 1, 3, 5, ... എന്ന ഒറ്റസംഖ്യകളുടെ ശ്രേണിയിൽ
                  ഓരോ സ്ഥാനത്തെയും പദം ആ സ്ഥാനസംഖ്യയുടെ ഇരട്ടിയിൽ നിന്ന്
                  ഒന്ന് കുറച്ചതാണ്.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    ഇരട്ടസംഖ്യകൾ
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-950 dark:text-indigo-200">
                    2, 4, 6, 8, ...
                  </p>

                  <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-300">
                    ബീജഗണിതരൂപം: xₙ = 2n
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                    ഒറ്റസംഖ്യകൾ
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-blue-950 dark:text-blue-200">
                    1, 3, 5, 7, ...
                  </p>

                  <p className="mt-2 text-sm text-blue-800 dark:text-blue-300">
                    ബീജഗണിതരൂപം: xₙ = 2n − 1
                  </p>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full min-w-[420px] text-center text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        സ്ഥാനം
                      </th>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        ഇരട്ടസംഖ്യ (2n)
                      </th>
                      <th className="p-3 font-bold text-slate-800 dark:text-slate-200">
                        ഒറ്റസംഖ്യ (2n − 1)
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {[
                      ["1", "2", "1"],
                      ["2", "4", "3"],
                      ["3", "6", "5"],
                      ["4", "8", "7"],
                      ["5", "10", "9"],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((value, index) => (
                          <td
                            key={index}
                            className="p-3 text-slate-700 dark:text-slate-300"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ContentCard>

            {/* General Notation */}
            <ContentCard>
              <SectionTitle
                eyebrow="ശ്രേണികളുടെ സൂചനാരീതി"
                title="പദങ്ങളെ അക്ഷരങ്ങൾ ഉപയോഗിച്ച് സൂചിപ്പിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു ശ്രേണിയിലെ പദങ്ങളെ സൂചിപ്പിക്കാൻ സ്ഥാനസംഖ്യയോടൊപ്പം
                  ഒരേ അക്ഷരം ഉപയോഗിക്കുന്നു. ഉദാഹരണത്തിന്, x₁ ഒന്നാം
                  പദത്തെയും x₂ രണ്ടാം പദത്തെയും x₃ മൂന്നാം പദത്തെയും
                  സൂചിപ്പിക്കുന്നു.
                </p>

                <p>
                  വ്യത്യസ്ത ശ്രേണികളെ സൂചിപ്പിക്കാൻ വ്യത്യസ്ത അക്ഷരങ്ങൾ
                  ഉപയോഗിക്കാം. സ്ഥാനസംഖ്യയും അതിനനുസരിച്ചുള്ള പദവും
                  തമ്മിലുള്ള ബന്ധമാണ് ശ്രേണിയുടെ ബീജഗണിതരൂപം.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ഇരട്ടസംഖ്യകളുടെ ശ്രേണി
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    xₙ = 2n
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ഒറ്റസംഖ്യകളുടെ ശ്രേണി
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    yₙ = 2n − 1
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Finding Nth Term */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഏത് പദവും കണ്ടുപിടിക്കാം"
                title="ഒരു സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം"
                description="മുമ്പുള്ള എല്ലാ പദങ്ങളും കണക്കാക്കാതെ തന്നെ ഏത് സ്ഥാനത്തെയും പദം കണ്ടുപിടിക്കാം."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  12, 23, 34, ... എന്ന സമാന്തരശ്രേണി പരിഗണിക്കുക.
                  ഇതിന്റെ ആദ്യപദം 12-ഉം പൊതുവ്യത്യാസം 11-ഉം ആണ്.
                  പത്താം പദം കണ്ടുപിടിക്കാൻ ആദ്യപദത്തോട് ഒൻപത്
                  പൊതുവ്യത്യാസങ്ങൾ കൂട്ടിയാൽ മതി.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  "ആദ്യപദം = 12",
                  "പൊതുവ്യത്യാസം = 11",
                  "സ്ഥാനത്തിലെ മാറ്റം = 10 − 1 = 9",
                  "പത്താം പദം = 12 + (9 × 11)",
                  "പത്താം പദം = 12 + 99 = 111",
                ].map((item, index) => (
                  <NumberedItem key={index} number={index + 1}>
                    {item}
                  </NumberedItem>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  n-ാം പദം
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  xₙ = 12 + (n − 1) × 11
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  xₙ = 11n + 1
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ആദ്യപദം
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₁ = 11 × 1 + 1 = 12
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    രണ്ടാം പദം
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₂ = 11 × 2 + 1 = 23
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    മൂന്നാം പദം
                  </p>

                  <p className="mt-2 font-bold text-slate-900 dark:text-white">
                    x₃ = 11 × 3 + 1 = 34
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* General Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="പൊതുരൂപങ്ങൾ"
                title="പൊതുവായ ബീജഗണിതരൂപം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ആദ്യപദം f-ഉം പൊതുവ്യത്യാസം d-ഉം ആയ ഒരു സമാന്തരശ്രേണി
                  പരിഗണിക്കുക. പൊതുവ്യത്യാസത്തിന്റെ (n − 1) മടങ്ങ്
                  ആദ്യപദത്തോട് കൂട്ടിയാൽ n-ാം പദം ലഭിക്കും.
                </p>

                <p>
                  അതിനാൽ n-ാം പദം f + (n − 1)d ആണ്. ഇത് ലഘൂകരിച്ചാൽ
                  dn + (f − d) ലഭിക്കും. അതായത് n-നെ ഒരു നിശ്ചിത
                  സംഖ്യകൊണ്ട് ഗുണിച്ച് മറ്റൊരു നിശ്ചിത സംഖ്യ കൂട്ടിയാണ്
                  n-ാം പദം ലഭിക്കുന്നത്.
                </p>

                <p>
                  അതിനാൽ എല്ലാ സമാന്തരശ്രേണികളുടെയും ബീജഗണിതരൂപം
                  xₙ = an + b എന്ന് എഴുതാം. ഇവിടെ a, b എന്നിവ
                  നിശ്ചിത സംഖ്യകളാണ്.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  പൊതുസൂത്രവാക്യം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  xₙ = an + b
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <NumberedItem number={1}>
                  a എന്നത് സമാന്തരശ്രേണിയുടെ പൊതുവ്യത്യാസമാണ്.
                </NumberedItem>

                <NumberedItem number={2}>
                  a-യെയും n-നെയും ഗുണിച്ചുകിട്ടുന്ന സംഖ്യയോട് കൂട്ടുന്ന
                  നിശ്ചിത സംഖ്യയാണ് b.
                </NumberedItem>

                <NumberedItem number={3}>
                  ആദ്യപദം a + b ആണ്.
                </NumberedItem>

                <NumberedItem number={4}>
                  പദങ്ങൾ a + b, 2a + b, 3a + b, ... എന്നിവയാണ്.
                </NumberedItem>
              </div>
            </ContentCard>

            {/* Fraction Sequence */}
            <ContentCard>
              <SectionTitle
                eyebrow="പൊതുരൂപത്തിന്റെ പ്രയോഗം"
                title="ഭിന്നസംഖ്യകളുള്ള ശ്രേണികളുടെ ബീജഗണിതരൂപം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഭിന്നസംഖ്യകൾ ഉൾപ്പെടുന്ന സമാന്തരശ്രേണികൾക്കും പൊതുരൂപം
                  ഉപയോഗിക്കാം. 1/2-ൽ തുടങ്ങി ഓരോ തവണയും 1/3 കൂട്ടിക്കിട്ടുന്ന
                  ശ്രേണി പരിഗണിക്കുക.
                </p>

                <p>
                  ആദ്യപദം 1/2-ഉം പൊതുവ്യത്യാസം 1/3-ഉം ആണ്. അതിനാൽ
                  1/2-നോട് (n − 1) മടങ്ങ് 1/3 കൂട്ടിയാൽ n-ാം പദം ലഭിക്കും.
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  xₙ = 1/2 + (n − 1) × 1/3
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1/2 + (n − 1)/3
                </p>

                <p className="mt-2 text-sm font-bold text-indigo-800 dark:text-indigo-300">
                  = (2n + 1)/6
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  പ്രധാന നിരീക്ഷണം
                </p>

                <p className="mt-2 text-sm leading-6 text-indigo-950 dark:text-indigo-200">
                  ഒരു ശ്രേണിയിലെ എല്ലാ പദങ്ങളും പ്രത്യേകം എഴുതാതെ തന്നെ
                  അവയുടെ സവിശേഷതകൾ പഠിക്കാൻ ബീജഗണിതരൂപം സഹായിക്കുന്നു.
                </p>
              </div>
            </ContentCard>

            {/* Language of the Law */}
            <ContentCard>
              <SectionTitle
                eyebrow="നിയമത്തിന്റെ ഭാഷ"
                title="എല്ലാ ശ്രേണികളെയും ബീജഗണിതരൂപത്തിൽ വിവരിക്കാനാകുമോ?"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു ശ്രേണിയിലെ പദങ്ങൾ കണ്ടുപിടിക്കാൻ അവ രൂപീകരിക്കുന്നതിനുള്ള
                  ഒരു നിയമം ആവശ്യമാണ്. ചില ശ്രേണികളെ ബീജഗണിതസൂത്രവാക്യങ്ങൾ
                  ഉപയോഗിച്ച് വിവരിക്കാൻ കഴിയും.
                </p>

                <p>
                  എന്നാൽ എല്ലാ ശ്രേണികളിലെയും ഏത് സ്ഥാനത്തെയും പദം
                  നേരിട്ട് കണ്ടുപിടിക്കാൻ അറിയാവുന്ന ബീജഗണിതസൂത്രവാക്യം
                  ഉണ്ടായിരിക്കണമെന്നില്ല. ഉദാഹരണത്തിന്, n-ാം അഭാജ്യസംഖ്യ
                  നേരിട്ട് കണക്കാക്കാൻ ലളിതമായ ബീജഗണിതസൂത്രവാക്യം അറിയില്ല.
                </p>

                <p>
                  അതുപോലെ π-യുടെ ദശാംശരൂപത്തിലെ അക്കങ്ങൾ ഒരു ശ്രേണിയാണ്.
                  എന്നാൽ ഒരു പ്രത്യേക സ്ഥാനത്തെ അക്കം നേരിട്ട്
                  കണ്ടുപിടിക്കാൻ ലളിതമായ ബീജഗണിതസൂത്രവാക്യമില്ല.
                </p>

                <p>
                  ഇത്തരം സന്ദർഭങ്ങളിൽ പദങ്ങൾ രൂപീകരിക്കുന്ന നിയമം
                  സാധാരണ ഭാഷയിൽ വിവരിക്കാം.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    അഭാജ്യസംഖ്യകൾ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    2, 3, 5, 7, 11, 13, ...
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    π-യുടെ ദശാംശ അക്കങ്ങൾ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-950 dark:text-indigo-200">
                    3, 1, 4, 1, 5, 9, ...
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Number Patterns */}
            <ContentCard>
              <SectionTitle
                eyebrow="സംഖ്യാരീതികൾ"
                title="പ്രധാനപ്പെട്ട ശ്രേണികളും അവയുടെ നിയമങ്ങളും"
                description="വ്യത്യസ്ത ശ്രേണികളെ ബീജഗണിതരൂപങ്ങൾ ഉപയോഗിച്ച് വിവരിക്കാം."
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

            {/* Sum Introduction */}
            <ContentCard>
              <SectionTitle
                eyebrow="തുകകൾ"
                title="തുടർച്ചയായ സംഖ്യകളുടെ തുക കണ്ടുപിടിക്കാം"
                description="ഓരോ സംഖ്യയും പ്രത്യേകം കൂട്ടാതെ തന്നെ തുക കണ്ടുപിടിക്കാൻ അനുയോജ്യമായ ക്രമീകരണം സഹായിക്കും."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ആദ്യത്തെ പത്ത് സ്വാഭാവികസംഖ്യകളുടെ തുക പരിഗണിക്കുക:
                  1 + 2 + 3 + ... + 10. സംഖ്യകൾ ആരോഹണക്രമത്തിലും
                  അവരോഹണക്രമത്തിലും എഴുതിക്കൂട്ടാം.
                </p>

                <p>
                  ഒരേ സ്ഥാനത്തുള്ള സംഖ്യകൾ കൂട്ടുമ്പോൾ ഓരോ ജോഡിയിലും
                  11 ലഭിക്കുന്നു. ഇത്തരത്തിലുള്ള പത്ത് ജോഡികളുണ്ട്.
                  അതിനാൽ ആവശ്യമായ തുകയുടെ ഇരട്ടി 10 × 11 = 110 ആണ്.
                </p>

                <p>
                  അതിനാൽ ആവശ്യമായ തുക 110-ന്റെ പകുതിയായ 55 ആണ്.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    ആരോഹണക്രമം
                  </p>

                  <p className="mt-2 overflow-x-auto text-sm font-semibold text-indigo-800 dark:text-indigo-300">
                    1 + 2 + 3 + ... + 9 + 10
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    അവരോഹണക്രമം
                  </p>

                  <p className="mt-2 overflow-x-auto text-sm font-semibold text-indigo-800 dark:text-indigo-300">
                    10 + 9 + 8 + ... + 2 + 1
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    കണക്കുകൂട്ടൽ
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    2S = 10 × 11 = 110
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                    S = 110 ÷ 2 = 55
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Gauss Story */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഒരു ഗണിതകഥ"
                title="ഗൗസും സ്വാഭാവികസംഖ്യകളുടെ തുകയും"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഗണിതശാസ്ത്രജ്ഞനായ ഗൗസ് സ്കൂൾ വിദ്യാർഥിയായിരിക്കുമ്പോൾ
                  1 മുതൽ 100 വരെയുള്ള സ്വാഭാവികസംഖ്യകളുടെ തുക
                  കണ്ടെത്തിയതിനെക്കുറിച്ച് പ്രസിദ്ധമായ ഒരു കഥയുണ്ട്.
                </p>

                <p>
                  അദ്ദേഹം ആദ്യത്തെയും അവസാനത്തെയും സംഖ്യകൾ കൂട്ടി:
                  1 + 100 = 101. അടുത്ത ജോഡി 2 + 99 = 101 ആയിരുന്നു.
                  ഇതുപോലെ ഓരോ ജോഡിയുടെയും തുക 101 ആയിരുന്നു.
                </p>

                <p>
                  ഇത്തരത്തിൽ 50 ജോഡികളുണ്ട്. ഓരോ ജോഡിയുടെയും തുക 101 ആണ്.
                  അതിനാൽ ആകെ തുക 50 × 101 = 5050 ആണ്.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <p className="text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-400">
                  ഗൗസിന്റെ കണക്കുകൂട്ടൽ
                </p>

                <p className="mt-2 text-lg font-extrabold text-amber-950 dark:text-amber-200">
                  50 × 101 = 5050
                </p>

                <p className="mt-2 text-sm text-amber-900 dark:text-amber-300">
                  1 മുതൽ 100 വരെയുള്ള സ്വാഭാവികസംഖ്യകളുടെ തുക.
                </p>
              </div>
            </ContentCard>

            {/* Sum of Natural Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="പ്രധാന സൂത്രവാക്യം"
                title="ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുക"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  1 മുതൽ ആരംഭിക്കുന്ന എത്ര തുടർച്ചയായ സ്വാഭാവികസംഖ്യകളുടെ
                  തുകയും ഇതേ രീതി ഉപയോഗിച്ച് കണ്ടുപിടിക്കാം.
                </p>

                <p>
                  അവസാനത്തെ സംഖ്യ n ആണെങ്കിൽ ആദ്യത്തെയും അവസാനത്തെയും
                  സംഖ്യകളുടെ തുക n + 1 ആണ്. സംഖ്യകൾ വിപരീതക്രമത്തിൽ
                  എഴുതുമ്പോഴും ഓരോ ജോഡിയുടെയും തുക ഒരുപോലെയായിരിക്കും.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  സൂത്രവാക്യം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1 + 2 + 3 + ... + n = n(n + 1)/2
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ആദ്യത്തെ 10 സ്വാഭാവികസംഖ്യകൾ
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                    10 × 11 ÷ 2 = 55
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ആദ്യത്തെ 100 സ്വാഭാവികസംഖ്യകൾ
                  </p>

                  <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                    100 × 101 ÷ 2 = 5050
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sum of Even Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഇരട്ടസംഖ്യകളുടെ തുക"
                title="ആദ്യത്തെ n ഇരട്ടസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ആദ്യത്തെ n ഇരട്ടസംഖ്യകൾ 2, 4, 6, ..., 2n എന്നിവയാണ്.
                  ഓരോ സംഖ്യയും അതിനനുസരിച്ചുള്ള സ്വാഭാവികസംഖ്യയുടെ
                  ഇരട്ടിയാണ്.
                </p>

                <p>
                  അതിനാൽ അവയുടെ തുക ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ
                  തുകയുടെ ഇരട്ടിയാണ്.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  സൂത്രവാക്യം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  2 + 4 + 6 + ... + 2n = n(n + 1)
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  ഉദാഹരണം – ആദ്യത്തെ 50 ഇരട്ടസംഖ്യകൾ
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  2 + 4 + 6 + ... + 100
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 50 × 51
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = 2550
                </p>
              </div>
            </ContentCard>

            {/* Sum of Multiples */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഗുണിതങ്ങൾ"
                title="ഒരു സംഖ്യയുടെ ഗുണിതങ്ങളുടെ തുക"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  3-ന്റെ ആദ്യത്തെ n ഗുണിതങ്ങൾ 3, 6, 9, ..., 3n എന്നിവയാണ്.
                  ഓരോ പദവും അതിനനുസരിച്ചുള്ള സ്വാഭാവികസംഖ്യയുടെ മൂന്നിരട്ടിയാണ്.
                </p>

                <p>
                  അതിനാൽ ഈ ഗുണിതങ്ങളുടെ തുക ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ
                  തുകയുടെ മൂന്നിരട്ടിയാണ്.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  3-ന്റെ ഗുണിതങ്ങളുടെ തുക
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  3 + 6 + 9 + ... + 3n
                </p>

                <p className="mt-2 text-base font-extrabold text-indigo-950 dark:text-indigo-200">
                  = 3n(n + 1)/2
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    4-ന്റെ ഗുണിതങ്ങൾ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    4n(n + 1)/2
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    5-ന്റെ ഗുണിതങ്ങൾ
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    5n(n + 1)/2
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Sum of Odd Numbers */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഒറ്റസംഖ്യകളുടെ തുക"
                title="ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  n-ാം സ്ഥാനത്തെ ഒറ്റസംഖ്യ 2n − 1 ആണ്. അതിനാൽ ആദ്യത്തെ
                  n ഒറ്റസംഖ്യകൾ 1, 3, 5, ..., 2n − 1 എന്നിവയാണ്.
                </p>

                <p>
                  ഈ പദങ്ങൾ കൂട്ടുമ്പോൾ ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ
                  തുകയുടെ ഇരട്ടിയിൽ നിന്ന് n കുറച്ചുകിട്ടുന്നു.
                </p>

                <p>
                  സ്വാഭാവികസംഖ്യകളുടെ തുകയുടെ സൂത്രവാക്യം ഉപയോഗിച്ചാൽ
                  n(n + 1) − n ലഭിക്കുന്നു. ഇത് ലഘൂകരിച്ചാൽ n² ലഭിക്കും.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  സൂത്രവാക്യം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1 + 3 + 5 + ... + (2n − 1) = n²
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["ആദ്യത്തെ 1", "1² = 1"],
                  ["ആദ്യത്തെ 2", "2² = 4"],
                  ["ആദ്യത്തെ 3", "3² = 9"],
                  ["ആദ്യത്തെ 4", "4² = 16"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/70"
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

            {/* Sum General Arithmetic */}
            <ContentCard>
              <SectionTitle
                eyebrow="പൊതുവായ സമാന്തരശ്രേണി"
                title="ആദ്യത്തെ n പദങ്ങളുടെ തുക"
                description="ഒരു സമാന്തരശ്രേണിയുടെ പൊതുവായ ബീജഗണിതരൂപം ഉപയോഗിച്ച് തുകയുടെ സൂത്രവാക്യം രൂപീകരിക്കാം."
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഏതൊരു സമാന്തരശ്രേണിയുടെയും ബീജഗണിതരൂപം xₙ = an + b
                  ആണ്. n = 1, 2, 3, ... എന്ന് പകരം വയ്ക്കുമ്പോൾ
                  a + b, 2a + b, 3a + b എന്നിങ്ങനെയുള്ള പദങ്ങൾ ലഭിക്കുന്നു.
                </p>

                <p>
                  ആദ്യത്തെ n പദങ്ങൾ കൂട്ടുമ്പോൾ ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ
                  തുകയെ a കൊണ്ട് ഗുണിച്ചതിനോടൊപ്പം b-യുടെ n ഇരട്ടികൾ
                  കൂട്ടിയതിനു തുല്യമാണ്.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    പൊതുവായ ബീജഗണിതരൂപം
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    xₙ = an + b
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    ആദ്യത്തെ n പദങ്ങളുടെ തുക
                  </p>

                  <p className="mt-2 font-extrabold text-indigo-800 dark:text-indigo-300">
                    Sₙ = a(1 + 2 + ... + n) + nb
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                    അന്തിമ സൂത്രവാക്യം
                  </p>

                  <p className="mt-2 text-center text-lg font-black text-indigo-950 dark:text-indigo-200">
                    Sₙ = an(n + 1)/2 + nb
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Another Sum Formula */}
            <ContentCard>
              <SectionTitle
                eyebrow="മറ്റൊരു രീതി"
                title="ആദ്യപദവും അവസാനപദവും ഉപയോഗിച്ചുള്ള തുക"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യപദവും n-ാം പദവും ഉപയോഗിച്ചും
                  തുകയുടെ സൂത്രവാക്യം എഴുതാം.
                </p>

                <p>
                  പദങ്ങളുടെ എണ്ണവും ആദ്യപദത്തിന്റെയും അവസാനപദത്തിന്റെയും
                  തുകയും തമ്മിലുള്ള ഗുണനഫലത്തിന്റെ പകുതിയാണ് തുടർച്ചയായ
                  പദങ്ങളുടെ തുക.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  പ്രധാന സൂത്രവാക്യം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  Sₙ = n/2 × (x₁ + xₙ)
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  ഉദാഹരണം
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  1, 4, 7, ... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ 100 പദങ്ങളുടെ തുക കണ്ടുപിടിക്കുക.
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  100-ാം പദം = 1 + 99 × 3 = 298
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  S₁₀₀ = 100/2 × (1 + 298)
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  S₁₀₀ = 14950
                </p>
              </div>
            </ContentCard>

            {/* Sum Algebraic Form */}
            <ContentCard>
              <SectionTitle
                eyebrow="തുകയുടെ ബീജഗണിതരൂപം"
                title="പൊതുരൂപം pn² + qn"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുകയിൽ
                  n²-ഉം n-ഉം ഉൾപ്പെടുന്ന പദങ്ങളുണ്ടാകും. അതിനെ pn² + qn
                  എന്ന പൊതുരൂപത്തിൽ എഴുതാം. ഇവിടെ p, q എന്നിവ ആ
                  ശ്രേണിയുമായി ബന്ധപ്പെട്ട നിശ്ചിത സംഖ്യകളാണ്.
                </p>

                <p>
                  ഉദാഹരണത്തിന്, 3, 10, 17, ... എന്ന ശ്രേണിയുടെ
                  ബീജഗണിതരൂപം 7n − 4 ആണ്. സമാന്തരശ്രേണിയുടെ തുകയുടെ
                  സൂത്രവാക്യം ഉപയോഗിച്ച് അതിന്റെ തുക കണ്ടുപിടിക്കാം.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  തുകയുടെ പൊതുരൂപം
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  Sₙ = pn² + qn
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  ഉദാഹരണം – 3, 10, 17, ...
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  n-ാം പദം = 7n − 4
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  Sₙ = 1/2 × 7n(n + 1) − 4n
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1/2 × (7n² + 7n − 8n)
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = (7n² − n)/2
                </p>
              </div>
            </ContentCard>

            {/* Finding Sequence from Sum */}
            <ContentCard>
              <SectionTitle
                eyebrow="തിരിച്ചുള്ള കണക്കുകൂട്ടൽ"
                title="തുക നൽകിയാൽ ശ്രേണി കണ്ടുപിടിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ചിലപ്പോൾ ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ
                  തുക നൽകിയിട്ട് ശ്രേണി കണ്ടുപിടിക്കാൻ ആവശ്യപ്പെടും.
                  തുകയുടെ സമവാക്യത്തിൽ n = 1 എന്ന് പകരം വച്ച്
                  ആദ്യപദം കണ്ടുപിടിക്കാം.
                </p>

                <p>
                  ആദ്യത്തെ രണ്ട് പദങ്ങളുടെ തുകയിൽ നിന്ന് ആദ്യപദം
                  കുറച്ചാൽ രണ്ടാം പദം ലഭിക്കും. ഇതേ രീതി തുടർന്നും
                  ഉപയോഗിച്ച് അടുത്ത പദങ്ങൾ കണ്ടുപിടിക്കാം.
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  നൽകിയിരിക്കുന്ന തുക
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  Sₙ = 3n² + n
                </p>

                <div className="mt-4 space-y-3">
                  <NumberedItem number={1}>
                    ആദ്യപദം = S₁ = 3 × 1² + 1 = 4.
                  </NumberedItem>

                  <NumberedItem number={2}>
                    ആദ്യത്തെ രണ്ട് പദങ്ങളുടെ തുക = S₂ = 3 × 2² + 2 = 14.
                  </NumberedItem>

                  <NumberedItem number={3}>
                    രണ്ടാം പദം = S₂ − S₁ = 14 − 4 = 10.
                  </NumberedItem>

                  <NumberedItem number={4}>
                    ആദ്യത്തെ മൂന്ന് പദങ്ങളുടെ തുക = S₃ = 3 × 3² + 3 = 30.
                  </NumberedItem>

                  <NumberedItem number={5}>
                    മൂന്നാം പദം = S₃ − S₂ = 30 − 14 = 16.
                  </NumberedItem>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  ഉത്തരം
                </p>

                <p className="mt-2 text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                  ശ്രേണി: 4, 10, 16, ...
                </p>

                <p className="mt-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  ബീജഗണിതരൂപം: xₙ = 6n − 2
                </p>
              </div>
            </ContentCard>

            {/* Sum of Squares */}
            <ContentCard>
              <SectionTitle
                eyebrow="വർഗങ്ങളുടെ തുക"
                title="ആദ്യത്തെ n വർഗസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  സ്വാഭാവികസംഖ്യകളുടെ വർഗങ്ങളുടെ തുക കണ്ടുപിടിക്കാൻ
                  ബീജഗണിത സമവാക്യങ്ങൾ ഉപയോഗിക്കാം. (x + 1)³ =
                  x³ + 3x² + 3x + 1 എന്നത് പ്രധാനപ്പെട്ട ഒരു സമവാക്യമാണ്.
                </p>

                <p>
                  ഇരുവശത്തുനിന്നും x³ കുറച്ചാൽ x² ഉൾപ്പെടുന്ന ഒരു
                  സമവാക്യം ലഭിക്കും. തുടർച്ചയായ സ്വാഭാവികസംഖ്യകൾ
                  പകരം വച്ച് ലഭിക്കുന്ന സമവാക്യങ്ങൾ കൂട്ടിയാൽ
                  വർഗങ്ങളുടെ തുക കണ്ടുപിടിക്കാം.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ബീജഗണിത സമവാക്യം
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    (x + 1)³ = x³ + 3x² + 3x + 1
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    x³ കുറയ്ക്കുമ്പോൾ
                  </p>

                  <p className="mt-2 text-base font-extrabold text-indigo-800 dark:text-indigo-300">
                    (x + 1)³ − x³ = 3x² + 3x + 1
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  വർഗങ്ങളുടെ തുകയുടെ സൂത്രവാക്യം
                </p>

                <p className="mt-3 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  1² + 2² + ... + n²
                </p>

                <p className="mt-2 text-center text-xl font-black text-indigo-950 dark:text-indigo-200">
                  = n(n + 1)(2n + 1)/6
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  ഉദാഹരണം – ആദ്യത്തെ 5 വർഗങ്ങൾ
                </p>

                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  1² + 2² + 3² + 4² + 5²
                </p>

                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  = 1 + 4 + 9 + 16 + 25
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
                  = 55
                </p>
              </div>
            </ContentCard>

            {/* Worked Examples */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഘട്ടംഘട്ടമായുള്ള പഠനം"
                title="പരിഹരിച്ച ഉദാഹരണങ്ങൾ"
                description="ഈ അധ്യായത്തിലെ പ്രശ്നങ്ങൾ പരിഹരിക്കുന്നതിനുള്ള കണക്കുകൂട്ടൽ ഘട്ടങ്ങൾ പഠിക്കാം."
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

            {/* Applications */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഗണിതപ്രയോഗങ്ങൾ"
                title="ശ്രേണികളെ പഠിക്കാൻ ബീജഗണിതരൂപങ്ങൾ ഉപയോഗിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു ശ്രേണിയുടെ ബീജഗണിതരൂപം അതിലെ എല്ലാ പദങ്ങളെക്കുറിച്ചും
                  വിവരങ്ങൾ നൽകുന്നു. ഒരു സംഖ്യ ആ ശ്രേണിയിൽ ഉണ്ടോ എന്ന്
                  പരിശോധിക്കാനും പദങ്ങളുടെ പ്രത്യേകതകൾ പഠിക്കാനും
                  ഇത് ഉപയോഗിക്കാം.
                </p>

                <p>
                  ഉദാഹരണത്തിന്, ഒരു നിശ്ചിത ഹരം ഉൾപ്പെടുന്ന സൂത്രവാക്യം
                  ഉപയോഗിച്ച് പദങ്ങൾ എഴുതിയാൽ ലഭിക്കുന്ന പദങ്ങൾ
                  സ്വാഭാവികസംഖ്യകളാകുമോ എന്ന് പരിശോധിക്കാം.
                </p>

                <p>
                  അതുപോലെ ഹരണവും ശിഷ്ടവും ഉപയോഗിച്ച് ഒരു ശ്രേണിയിൽ
                  ഒറ്റസംഖ്യകൾ, ഇരട്ടസംഖ്യകൾ, പൂർണവർഗങ്ങൾ തുടങ്ങിയ
                  സംഖ്യകൾ ഉണ്ടോ എന്ന് തെളിയിക്കാം.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    ഒരു സംഖ്യ ശ്രേണിയിലുണ്ടോ എന്ന് പരിശോധിക്കൽ
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    ആവശ്യമായ സംഖ്യ xₙ-ന് പകരം വച്ച് n കണ്ടുപിടിക്കുക.
                    n ഒരു സ്വാഭാവികസംഖ്യയാണെങ്കിൽ ആ സംഖ്യ
                    ശ്രേണിയിലെ പദമാണ്.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    ഹരണശേഷി പരിശോധിക്കൽ
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    ബീജഗണിതപ്രകടനവും ഒരു നിശ്ചിത സംഖ്യകൊണ്ട്
                    ഹരിക്കുമ്പോൾ ലഭിക്കുന്ന ശിഷ്ടവും പരിശോധിക്കുക.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* GeoGebra and Python */}
            <ContentCard>
              <SectionTitle
                eyebrow="ഗണിതത്തിലെ സാങ്കേതികവിദ്യ"
                title="തുകകൾ കണ്ടുപിടിക്കാൻ GeoGebra, Python എന്നിവ ഉപയോഗിക്കാം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു ശ്രേണി രൂപീകരിക്കാനും അതിലെ പദങ്ങളുടെ തുക
                  കണക്കാക്കാനും GeoGebra ഉപയോഗിക്കാം. Sequence എന്ന
                  കമാൻഡ് ഉപയോഗിച്ച് പദങ്ങളുടെ പട്ടിക തയ്യാറാക്കുകയും
                  sum എന്ന കമാൻഡ് ഉപയോഗിച്ച് അവയുടെ തുക കണ്ടുപിടിക്കുകയും ചെയ്യാം.
                </p>

                <p>
                  Python-ലും sum എന്ന ഫംഗ്ഷൻ ഉപയോഗിച്ച് ഒരു ശ്രേണിയുടെ
                  തുക കണക്കാക്കാം. ഉദാഹരണത്തിന്, ആദ്യത്തെ 100 വർഗസംഖ്യകളുടെ
                  തുക ഒരു ലളിതമായ പ്രയോഗം ഉപയോഗിച്ച് കണ്ടുപിടിക്കാം.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-300">
                    GeoGebra
                  </p>

                  <p className="mt-3 overflow-x-auto font-mono text-xs leading-6">
                    L = Sequence(n², n, 1, 10)
                  </p>

                  <p className="mt-2 overflow-x-auto font-mono text-xs leading-6">
                    sum(L)
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    ആദ്യത്തെ പത്ത് വർഗസംഖ്യകളുടെ പട്ടിക തയ്യാറാക്കി അവയുടെ
                    തുക കണക്കാക്കുന്നു.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wide text-indigo-300">
                    Python
                  </p>

                  <p className="mt-3 overflow-x-auto font-mono text-xs leading-6">
                    sum(x**2 for x in range(1,101))
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    ആദ്യത്തെ 100 വർഗസംഖ്യകളുടെ തുക കണക്കാക്കുന്നു.
                  </p>
                </div>
              </div>
            </ContentCard>

            {/* Questions and Answers */}
            <ContentCard id="important-questions">
              <SectionTitle
                eyebrow="പരീക്ഷാ തയ്യാറെടുപ്പ്"
                title="പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും"
                description="ഈ അധ്യായത്തിലെ ചോദ്യങ്ങൾ മാർക്കിന്റെ അടിസ്ഥാനത്തിൽ ക്രമീകരിച്ചിരിക്കുന്നു."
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
                eyebrow="അധ്യായ സംഗ്രഹം"
                title="അധ്യായത്തിന്റെ അവലോകനം"
              />

              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>
                  ഒരു നിശ്ചിത നിയമമനുസരിച്ച് ക്രമീകരിച്ചിരിക്കുന്ന
                  സംഖ്യകളുടെ കൂട്ടമാണ് ശ്രേണി. ഒരു പദത്തിന്റെ സ്ഥാനവും
                  അതിന്റെ വിലയും തമ്മിലുള്ള ബന്ധം അക്ഷരവും സ്ഥാനസംഖ്യയും
                  ഉപയോഗിച്ച് ബീജഗണിതരൂപത്തിൽ എഴുതാം.
                </p>

                <p>
                  ഒരു സമാന്തരശ്രേണിയുടെ ബീജഗണിതരൂപം xₙ = an + b ആണ്.
                  n-ാം പദം ആദ്യപദത്തോട് (n − 1) മടങ്ങ് പൊതുവ്യത്യാസം
                  കൂട്ടിയും കണ്ടുപിടിക്കാം.
                </p>

                <p>
                  ആദ്യത്തെ n സ്വാഭാവികസംഖ്യകളുടെ തുക n(n + 1)/2 ആണ്.
                  ആദ്യത്തെ n ഇരട്ടസംഖ്യകളുടെ തുക n(n + 1)-ഉം
                  ആദ്യത്തെ n ഒറ്റസംഖ്യകളുടെ തുക n²-ഉം ആണ്.
                </p>

                <p>
                  ഒരു സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ n പദങ്ങളുടെ തുക,
                  പദങ്ങളുടെ എണ്ണത്തിന്റെയും ആദ്യപദത്തിന്റെയും
                  അവസാനപദത്തിന്റെയും തുകയുടെ ഗുണനഫലത്തിന്റെ പകുതിയാണ്.
                  അതിന്റെ ബീജഗണിതരൂപം pn² + qn ആണ്.
                </p>

                <p>
                  വർഗസംഖ്യകളുടെ തുക കണ്ടുപിടിക്കാനും ബീജഗണിത സമവാക്യങ്ങൾ
                  ഉപയോഗിക്കാം. ഓരോ പദവും പ്രത്യേകം കൂട്ടാതെ തന്നെ
                  പ്രശ്നങ്ങൾ പരിഹരിക്കാൻ ഈ സൂത്രവാക്യങ്ങൾ സഹായിക്കുന്നു.
                </p>
              </div>
            </ContentCard>

            {/* Important Concepts */}
            <ContentCard>
              <SectionTitle
                eyebrow="പ്രധാന ആശയങ്ങൾ"
                title="ഓർത്തിരിക്കേണ്ട പ്രധാന കാര്യങ്ങൾ"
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
                eyebrow="പഠിക്കാനുള്ള കാര്യങ്ങൾ"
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
                description="ചോദ്യങ്ങൾ പരിശീലിക്കുന്നതിനുമുമ്പ് ഈ പ്രധാന സൂത്രവാക്യങ്ങളും ആശയങ്ങളും ആവർത്തിക്കുക."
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
                eyebrow="ഗണിതം ഭാഗം 1"
                title="അധ്യായങ്ങളിലൂടെ"
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[1, 2, 3, 4, 5].map((chapter) => (
                  <Link
                    key={chapter}
                    href={"/sslc/maths/chapter-" + chapter}
                    className={
                      chapter === 3
                        ? "rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center dark:border-indigo-900 dark:bg-indigo-950/40"
                        : "rounded-xl border border-slate-200 bg-slate-50 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-indigo-950/40"
                    }
                  >
                    <span
                      className={
                        chapter === 3
                          ? "block text-xs text-indigo-600 dark:text-indigo-400"
                          : "block text-xs text-slate-500 dark:text-slate-400"
                      }
                    >
                      അധ്യായം {chapter}
                    </span>

                    <span
                      className={
                        chapter === 3
                          ? "mt-1 block text-sm font-extrabold text-indigo-900 dark:text-indigo-200"
                          : "mt-1 block text-sm font-bold text-slate-700 dark:text-slate-200"
                      }
                    >
                      {chapter === 1
                        ? "സമാന്തരശ്രേണികൾ"
                        : chapter === 3
                          ? "സമാന്തരശ്രേണികളും ബീജഗണിതവും"
                          : "അധ്യായം കാണുക"}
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
                  ["പാഠപുസ്തകം", "ഭാഗം 1"],
                  ["അധ്യായം", "3"],
                  ["അധ്യായത്തിന്റെ പേര്", "സമാന്തരശ്രേണികളും ബീജഗണിതവും"],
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
                ഈ അധ്യായത്തിലെ പ്രധാന ബീജഗണിതരൂപങ്ങൾ, സമവാക്യങ്ങൾ,
                തുകയുടെ സൂത്രവാക്യങ്ങൾ എന്നിവ.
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
            <SidebarCard title="ഗണിതം ഭാഗം 1 – അധ്യായങ്ങൾ">
              <div className="space-y-2">
                {[
                  ["അധ്യായം 1", "സമാന്തരശ്രേണികൾ", "/sslc/maths/chapter-1"],
                  ["അധ്യായം 2", "വൃത്തങ്ങളും കോണുകളും", "/sslc/maths/chapter-2"],
                  ["അധ്യായം 3", "സമാന്തരശ്രേണികളും ബീജഗണിതവും", "/sslc/maths/chapter-3"],
                  ["അധ്യായം 4", "സാധ്യതകളുടെ ഗണിതം", "/sslc/maths/chapter-4"],
                  ["അധ്യായം 5", "ദ്വിഘാത സമവാക്യങ്ങൾ", "/sslc/maths/chapter-5"],
                  ["അധ്യായം 6", "ത്രികോണമിതി", "/sslc/maths/chapter-6"],
                  ["അധ്യായം 7", "സൂചകസംഖ്യകൾ", "/sslc/maths/chapter-7"],
                ].map(([number, name, href], index) => (
                  <Link
                    key={number}
                    href={href}
                    className={
                      index === 2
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
                          index === 2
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
            <SidebarCard title="SSLC വിഷയങ്ങൾ">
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
                  ചോദ്യപേപ്പർ ചർച്ചകൾ എന്നിവ കാണാം.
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
                  n-ാം പദം കണ്ടുപിടിക്കുന്നതിനുമുമ്പ് ബീജഗണിതരൂപം
                  കണ്ടെത്താൻ പരിശീലിക്കുക. സ്വാഭാവികസംഖ്യകൾ,
                  ഇരട്ടസംഖ്യകൾ, ഒറ്റസംഖ്യകൾ എന്നിവയുടെ തുകയുടെ
                  സൂത്രവാക്യങ്ങൾ ഓർത്തുവയ്ക്കുക. ഒരു സമാന്തരശ്രേണിയുടെ
                  തുക കണ്ടുപിടിക്കുന്ന രണ്ട് രീതികളും പരിശീലിക്കുക.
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
            © {new Date().getFullYear()} Exam Focus Plus. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.
          </p>
        </footer>
      </div>
    </main>
  );
}