import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Chemistry Chapter 4 വാതകനിയമങ്ങളും മോൾ സങ്കല്പനവും Notes & Questions Answers | Kerala Syllabus",
  description:
    "SSLC Chemistry Chapter 4 വാതകനിയമങ്ങളും മോൾ സങ്കല്പനവും. ബോയിൽ നിയമം, ചാൾസ് നിയമം, അവൊഗാഡ്രോ നിയമം, വാതക സമവാക്യങ്ങൾ, മോൾ സങ്കല്പനം, മോളാർ മാസ്, സംഖ്യാ പ്രശ്നങ്ങൾ എന്നിവ മലയാളത്തിൽ പഠിക്കാം.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/chemistry/chapter-4-mm",
  },
};

const sections = [
  {
    title: "വാതകങ്ങളെക്കുറിച്ചുള്ള ആമുഖം",
    questions: [
      {
        q: "ഹീലിയം നിറച്ച ബലൂണുകൾ അന്തരീക്ഷവായുവിൽ ഉയർന്നു പോകുന്നതെന്തുകൊണ്ട്?",
        a: "ഹീലിയം വാതകത്തിന്റെ സാന്ദ്രത അന്തരീക്ഷവായുവിന്റെ സാന്ദ്രതയേക്കാൾ കുറവാണ്. അതിനാൽ ബലൂണിൽ അനുഭവപ്പെടുന്ന മുകളിലേക്കുള്ള പ്ലവക്ഷമബലം അതിന്റെ ഭാരത്തേക്കാൾ കൂടുതലായതിനാൽ ബലൂൺ ഉയർന്നു പോകുന്നു.",
      },
      {
        q: "ദ്രവ്യത്തിന്റെ ഏത് അവസ്ഥയ്ക്കാണ് ഏറ്റവും കുറഞ്ഞ സാന്ദ്രതയുള്ളത്?",
        a: "പൊതുവേ വാതകാവസ്ഥയ്ക്കാണ് ഏറ്റവും കുറഞ്ഞ സാന്ദ്രതയുള്ളത്. കാരണം വാതകത്തിലെ കണികകൾ പരസ്പരം വളരെ അകന്നാണ് സ്ഥിതി ചെയ്യുന്നത്.",
      },
      {
        q: "സാധാരണ താപനിലയിൽ വാതകാവസ്ഥയിൽ കാണപ്പെടുന്ന മൂലകങ്ങളുടെ പേരെഴുതുക.",
        a: "ഹൈഡ്രജൻ, നൈട്രജൻ, ഓക്സിജൻ, ഫ്ലൂറിൻ, ക്ലോറിൻ, ഹീലിയം, നിയോൺ, ആർഗൺ, ക്രിപ്റ്റോൺ, സെനോൺ, റഡോൺ എന്നിവ.",
      },
      {
        q: "സാധാരണ താപനിലയിൽ വാതകാവസ്ഥയിൽ കാണപ്പെടുന്ന ചില സംയുക്തങ്ങളുടെ പേരെഴുതുക.",
        a: "കാർബൺ ഡൈ ഓക്സൈഡ്, അമോണിയ, മീഥെയ്ൻ, സൾഫർ ഡൈ ഓക്സൈഡ്, കാർബൺ മോണോക്സൈഡ്, നൈട്രജൻ ഡൈ ഓക്സൈഡ് എന്നിവ.",
      },
      {
        q: "വാതക തന്മാത്രകളുടെ സവിശേഷതകൾ എന്തെല്ലാമാണ്?",
        a: "വാതക തന്മാത്രകൾ പരസ്പരം വളരെ അകന്നിരിക്കുന്നു. അവയ്ക്കിടയിലെ ആകർഷണബലം വളരെ കുറവാണ്. എല്ലാ ദിശകളിലേക്കും സ്വതന്ത്രമായി ചലിക്കുന്ന ഇവയ്ക്ക് ഗതികോർജമുണ്ട്.",
      },
      {
        q: "ഗതിക തന്മാത്രാ സിദ്ധാന്തം എന്നാലെന്ത്?",
        a: "വാതകങ്ങളുടെ കണികകൾ നിരന്തരമായ ക്രമരഹിത ചലനത്തിലാണെന്ന ആശയത്തിന്റെ അടിസ്ഥാനത്തിൽ വാതകങ്ങളുടെ സ്വഭാവവും ഗുണങ്ങളും വിശദീകരിക്കുന്ന സിദ്ധാന്തമാണ് ഗതിക തന്മാത്രാ സിദ്ധാന്തം.",
      },
      {
        q: "വാതകങ്ങളുടെ ഗതിക തന്മാത്രാ സിദ്ധാന്തത്തിന്റെ വികാസത്തിന് സംഭാവന നൽകിയ ശാസ്ത്രജ്ഞർ ആരെല്ലാം?",
        a: "ജെയിംസ് ക്ലർക്ക് മാക്സ്‌വെല്ലും ലുഡ്വിഗ് ബോൾട്സ്മാനും ഗതിക തന്മാത്രാ സിദ്ധാന്തത്തിന്റെ വികാസത്തിന് സംഭാവന നൽകി.",
      },
      {
        q: "വാതകങ്ങൾ പാത്രത്തിന്റെ ഭിത്തികളിൽ മർദം ചെലുത്തുന്നതെന്തുകൊണ്ട്?",
        a: "വാതക തന്മാത്രകൾ നിരന്തരമായ ക്രമരഹിത ചലനത്തിലാണ്. ഇവ പാത്രത്തിന്റെ ഭിത്തികളിൽ കൂട്ടിയിടിക്കുമ്പോൾ ബലം അനുഭവപ്പെടുന്നു. ഇതാണ് വാതകമർദത്തിന് കാരണം.",
      },
      {
        q: "ഇലാസ്തിക കൂട്ടിയിടി എന്നാലെന്ത്?",
        a: "കൂട്ടിയിടിക്കു മുമ്പും ശേഷവും തന്മാത്രകളുടെ ആകെ ഗതികോർജത്തിന് മാറ്റമുണ്ടാകാത്ത കൂട്ടിയിടിയാണ് ഇലാസ്തിക കൂട്ടിയിടി.",
      },
      {
        q: "വാതക തന്മാത്രകളുടെ ശരാശരി ഗതികോർജവും താപനിലയും തമ്മിലുള്ള ബന്ധമെന്ത്?",
        a: "വാതക തന്മാത്രകളുടെ ശരാശരി ഗതികോർജം അവയുടെ കേവല താപനിലയ്ക്ക് നേർ അനുപാതത്തിലാണ്.",
      },
    ],
  },
  {
    title: "വാതകങ്ങളുടെ പൊതുസവിശേഷതകൾ",
    questions: [
      {
        q: "ഒരു വാതകത്തിന്റെ വ്യാപ്തം എന്നാലെന്ത്?",
        a: "വാതകം ഉൾക്കൊള്ളുന്ന പാത്രത്തിന്റെ വ്യാപ്തമാണ് വാതകത്തിന്റെ വ്യാപ്തം.",
      },
      {
        q: "2 L വ്യാപ്തമുള്ള ഒരു വാതകത്തെ 10 L വ്യാപ്തമുള്ള പാത്രത്തിലേക്ക് മാറ്റിയാൽ എന്തു സംഭവിക്കും?",
        a: "വാതകം വികസിച്ച് പാത്രം മുഴുവനും നിറയ്ക്കും. അതിന്റെ വ്യാപ്തം 10 L ആയി മാറും.",
      },
      {
        q: "വ്യാപ്തത്തിന്റെ SI യൂണിറ്റ് ഏത്?",
        a: "ക്യൂബിക് മീറ്റർ (m³) ആണ് വ്യാപ്തത്തിന്റെ SI യൂണിറ്റ്.",
      },
      {
        q: "1 ലിറ്ററിനെ ക്യൂബിക് സെന്റിമീറ്ററിലേക്ക് മാറ്റുക.",
        a: "1 L = 1000 cm³ = 1000 mL.",
      },
      {
        q: "വാതകമർദം എന്നാലെന്ത്?",
        a: "വാതക തന്മാത്രകൾ പാത്രത്തിന്റെ ഭിത്തികളിൽ കൂട്ടിയിടിക്കുന്നതുമൂലം യൂണിറ്റ് പരപ്പളവിൽ അനുഭവപ്പെടുന്ന ബലമാണ് വാതകമർദം.",
      },
      {
        q: "മർദത്തിന്റെ സമവാക്യം എഴുതുക.",
        a: "മർദം = ബലം / പരപ്പളവ്. അതായത് P = F/A.",
      },
      {
        q: "മർദത്തിന്റെ SI യൂണിറ്റ് ഏത്?",
        a: "പാസ്കൽ (Pa) ആണ് മർദത്തിന്റെ SI യൂണിറ്റ്. ഒരു പാസ്കൽ ഒരു ന്യൂട്ടൺ പെർ സ്ക്വയർ മീറ്ററിന് തുല്യമാണ് (N/m²).",
      },
      {
        q: "അന്തരീക്ഷമർദവും പാസ്കലും തമ്മിലുള്ള ബന്ധമെന്ത്?",
        a: "1 atm = 1.01325 × 10⁵ Pa.",
      },
      {
        q: "വാതകങ്ങളുടെ മർദം അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം ഏത്?",
        a: "മാനോമീറ്റർ ഉപയോഗിച്ചാണ് വാതകങ്ങളുടെ മർദം അളക്കുന്നത്.",
      },
      {
        q: "താപനിലയുടെ SI യൂണിറ്റ് ഏത്?",
        a: "കെൽവിൻ (K) ആണ് താപനിലയുടെ SI യൂണിറ്റ്.",
      },
      {
        q: "സെൽഷ്യസ് താപനിലയെ കെൽവിനിലേക്ക് മാറ്റുന്നതെങ്ങനെ?",
        a: "സെൽഷ്യസ് താപനിലയോട് 273 കൂട്ടിയാൽ കെൽവിൻ താപനില ലഭിക്കും. T(K) = t(°C) + 273.",
      },
    ],
  },
  {
    title: "ബോയിൽ നിയമം",
    questions: [
      {
        q: "ബോയിൽ നിയമം പ്രസ്താവിക്കുക.",
        a: "സ്ഥിരമായ താപനിലയിൽ നിശ്ചിത പിണ്ഡമുള്ള ഒരു വാതകത്തിന്റെ വ്യാപ്തം അതിന്റെ മർദത്തിന് വിപരീത അനുപാതത്തിലായിരിക്കും.",
      },
      {
        q: "ബോയിൽ നിയമത്തിന്റെ ഗണിതരൂപം എഴുതുക.",
        a: "V ∝ 1/P. അതിനാൽ PV = k. ഇവിടെ k ഒരു സ്ഥിരാങ്കമാണ്.",
      },
      {
        q: "ബോയിൽ നിയമപ്രകാരം പ്രാരംഭ മർദം, വ്യാപ്തം, അന്തിമ മർദം, വ്യാപ്തം എന്നിവ തമ്മിലുള്ള സമവാക്യം എഴുതുക.",
        a: "P₁V₁ = P₂V₂.",
      },
      {
        q: "സ്ഥിരമായ താപനിലയിൽ ഒരു വാതകത്തിന്റെ മർദം വർധിച്ചാൽ വ്യാപ്തത്തിന് എന്തു സംഭവിക്കും?",
        a: "വാതകത്തിന്റെ വ്യാപ്തം കുറയുന്നു.",
      },
      {
        q: "സ്ഥിരമായ താപനിലയിൽ ഒരു വാതകത്തിന്റെ വ്യാപ്തം കുറയുമ്പോൾ മർദത്തിന് എന്തു സംഭവിക്കും?",
        a: "വാതകത്തിന്റെ മർദം വർധിക്കുന്നു.",
      },
      {
        q: "ബോയിൽ നിയമം ആരാണ്, ഏത് വർഷമാണ് അവതരിപ്പിച്ചത്?",
        a: "റോബർട്ട് ബോയിൽ 1662-ലാണ് ബോയിൽ നിയമം അവതരിപ്പിച്ചത്.",
      },
      {
        q: "സമുദ്രനിരപ്പിൽ നിന്ന് ഉയരത്തിലേക്ക് പോകുമ്പോൾ കാലാവസ്ഥാ ബലൂണിന്റെ വലുപ്പം വർധിക്കുന്നതെന്തുകൊണ്ട്?",
        a: "ഉയരം കൂടുന്നതിനനുസരിച്ച് അന്തരീക്ഷമർദം കുറയുന്നു. ബോയിൽ നിയമപ്രകാരം മർദം കുറയുമ്പോൾ ബലൂണിനുള്ളിലെ വാതകത്തിന്റെ വ്യാപ്തം വർധിക്കുന്നു.",
      },
      {
        q: "അക്വേറിയത്തിന്റെ അടിത്തട്ടിൽ നിന്ന് മുകളിലേക്ക് ഉയരുന്ന വായുകുമിളകളുടെ വലുപ്പം വർധിക്കുന്നതെന്തുകൊണ്ട്?",
        a: "വായുകുമിളകൾ മുകളിലേക്ക് ഉയരുമ്പോൾ അവയ്ക്കു മുകളിലുള്ള ജലത്തിന്റെ മർദം കുറയുന്നു. അതിനാൽ ബോയിൽ നിയമപ്രകാരം കുമിളകളുടെ വ്യാപ്തം വർധിക്കുന്നു.",
      },
      {
        q: "1 atm മർദത്തിൽ ഒരു വാതകത്തിന്റെ വ്യാപ്തം 44 L ആണ്. താപനില സ്ഥിരമായി നിലനിർത്തുമ്പോൾ 4 atm മർദത്തിൽ വ്യാപ്തം എത്രയായിരിക്കും?",
        a: "P₁V₁ = P₂V₂.\n1 × 44 = 4 × V₂.\nV₂ = 44/4 = 11 L.",
      },
      {
        q: "1 atm മർദത്തിൽ ഒരു വാതകത്തിന്റെ വ്യാപ്തം 1200 L ആണ്. താപനില സ്ഥിരമായി നിലനിർത്തി വ്യാപ്തം 30 L ആക്കാൻ ആവശ്യമായ മർദം എത്ര?",
        a: "P₁V₁ = P₂V₂.\n1 × 1200 = P₂ × 30.\nP₂ = 1200/30 = 40 atm.",
      },
    ],
  },
  {
    title: "ചാൾസ് നിയമം",
    questions: [
      {
        q: "ചാൾസ് നിയമം പ്രസ്താവിക്കുക.",
        a: "സ്ഥിരമർദത്തിൽ നിശ്ചിത പിണ്ഡമുള്ള ഒരു വാതകത്തിന്റെ വ്യാപ്തം കെൽവിൻ സ്കെയിലിലെ താപനിലയ്ക്ക് നേർ അനുപാതത്തിലായിരിക്കും.",
      },
      {
        q: "ചാൾസ് നിയമത്തിന്റെ ഗണിതരൂപം എഴുതുക.",
        a: "V ∝ T. അതിനാൽ V/T = k. ഇവിടെ k ഒരു സ്ഥിരാങ്കമാണ്.",
      },
      {
        q: "ചാൾസ് നിയമപ്രകാരം പ്രാരംഭ വ്യാപ്തം, താപനില, അന്തിമ വ്യാപ്തം, താപനില എന്നിവ തമ്മിലുള്ള സമവാക്യം എഴുതുക.",
        a: "V₁/T₁ = V₂/T₂.",
      },
      {
        q: "വാതകങ്ങളുടെ വ്യാപ്തവും താപനിലയും തമ്മിലുള്ള ബന്ധം പഠിച്ച ശാസ്ത്രജ്ഞൻ ആരാണ്?",
        a: "ഫ്രഞ്ച് ശാസ്ത്രജ്ഞനായ ജാക്വസ് അലക്സാണ്ടർ സീസർ ചാൾസ് ആണ് ഈ ബന്ധം പഠിച്ചത്.",
      },
      {
        q: "കേവല പൂജ്യം എന്നാലെന്ത്?",
        a: "സൈദ്ധാന്തികമായി കൈവരിക്കാവുന്ന ഏറ്റവും കുറഞ്ഞ താപനിലയാണ് കേവല പൂജ്യം. ഇതിന്റെ മൂല്യം −273.15°C അഥവാ 0 K ആണ്.",
      },
      {
        q: "കെൽവിൻ താപനില സ്കെയിൽ വികസിപ്പിച്ചത് ആരാണ്?",
        a: "ലോർഡ് കെൽവിൻ ആണ് കെൽവിൻ താപനില സ്കെയിൽ വികസിപ്പിച്ചത്.",
      },
      {
        q: "സ്ഥിരമർദത്തിൽ ഒരു വാതകത്തിന്റെ താപനില വർധിച്ചാൽ വ്യാപ്തത്തിന് എന്തു സംഭവിക്കും?",
        a: "വാതകത്തിന്റെ വ്യാപ്തം വർധിക്കുന്നു.",
      },
      {
        q: "ചാൾസ് നിയമത്തിന്റെ ഗ്രാഫ് നീട്ടിവരച്ചാൽ കേവല പൂജ്യം താപനിലയിൽ വാതകത്തിന്റെ വ്യാപ്തം എത്രയായിരിക്കും?",
        a: "ഗ്രാഫ് നീട്ടിവരയ്ക്കുമ്പോൾ കേവല പൂജ്യം താപനിലയിൽ വാതകത്തിന്റെ വ്യാപ്തം പൂജ്യമായിരിക്കുമെന്ന് കാണിക്കുന്നു.",
      },
      {
        q: "27°C-ൽ ഒരു വാതകത്തിന്റെ വ്യാപ്തം 150 L ആണ്. സ്ഥിരമർദത്തിൽ 0°C-ൽ അതിന്റെ വ്യാപ്തം കണക്കാക്കുക.",
        a: "27°C = 300 K, 0°C = 273 K.\nV₁/T₁ = V₂/T₂.\n150/300 = V₂/273.\nV₂ = 136.5 L.",
      },
      {
        q: "300 K താപനിലയിൽ ഒരു വാതകത്തിന്റെ വ്യാപ്തം 60 mL ആണ്. സ്ഥിരമർദത്തിൽ വ്യാപ്തം 20 mL ആകുന്ന താപനില എത്ര?",
        a: "V₁/T₁ = V₂/T₂.\n60/300 = 20/T₂.\nT₂ = 100 K.",
      },
      {
        q: "ചാൾസ് നിയമത്തിന്റെ രണ്ട് പ്രായോഗിക ഉപയോഗങ്ങൾ എഴുതുക.",
        a: "വേനൽക്കാലത്ത് വാഹനങ്ങളുടെ ടയറുകളിൽ കുറഞ്ഞ മർദത്തിൽ വായു നിറയ്ക്കുന്നത് ഒരു പ്രയോഗമാണ്. ദ്രാവക അമോണിയ സൂക്ഷിച്ചിരിക്കുന്ന പാത്രങ്ങൾ തുറക്കുന്നതിനു മുമ്പ് തണുപ്പിക്കുന്നതും വാതകം വികസിക്കുന്ന പ്രവണത കുറയ്ക്കാനാണ്.",
      },
    ],
  },
  {
    title: "അവൊഗാഡ്രോ നിയമവും വാതക സമവാക്യങ്ങളും",
    questions: [
      {
        q: "അവൊഗാഡ്രോ നിയമം പ്രസ്താവിക്കുക.",
        a: "ഒരേ താപനിലയിലും മർദത്തിലും തുല്യ വ്യാപ്തമുള്ള എല്ലാ വാതകങ്ങളിലും തുല്യ എണ്ണം തന്മാത്രകൾ അടങ്ങിയിരിക്കുന്നു.",
      },
      {
        q: "അവൊഗാഡ്രോ നിയമത്തിന്റെ ഗണിതരൂപം എഴുതുക.",
        a: "സ്ഥിരമായ താപനിലയിലും മർദത്തിലും V ∝ N. ഇവിടെ N എന്നത് തന്മാത്രകളുടെ എണ്ണമാണ്.",
      },
      {
        q: "അവൊഗാഡ്രോ നിയമത്തിന്റെ രണ്ട് ദൈനംദിന പ്രയോഗങ്ങൾ എഴുതുക.",
        a: "ബലൂണുകളിൽ വായു നിറയ്ക്കുന്നതും ഫുട്ബോളുകളിൽ വായു നിറയ്ക്കുന്നതും അവൊഗാഡ്രോ നിയമത്തിന്റെ പ്രയോഗങ്ങളാണ്.",
      },
      {
        q: "സംയോജിത വാതക സമവാക്യം എന്നാലെന്ത്?",
        a: "നിശ്ചിത പിണ്ഡമുള്ള ഒരു വാതകത്തിന്റെ മർദം, വ്യാപ്തം, താപനില എന്നിവ മാറുമ്പോഴും PV/T സ്ഥിരമായിരിക്കും. അതിനാൽ P₁V₁/T₁ = P₂V₂/T₂.",
      },
      {
        q: "ആദർശ വാതക സമവാക്യം എഴുതുക.",
        a: "PV = nRT.",
      },
      {
        q: "ആദർശ വാതക സമവാക്യത്തിലെ ചിഹ്നങ്ങൾ എന്തിനെ സൂചിപ്പിക്കുന്നു?",
        a: "P = മർദം, V = വ്യാപ്തം, n = മോൾ സംഖ്യ, R = സാർവത്രിക വാതക സ്ഥിരാങ്കം, T = കെൽവിനിലെ കേവല താപനില.",
      },
      {
        q: "ആദർശ വാതകം എന്നാലെന്ത്?",
        a: "എല്ലാ താപനിലകളിലും മർദങ്ങളിലും ആദർശ വാതക സമവാക്യം കൃത്യമായി അനുസരിക്കുന്ന വാതകത്തെയാണ് ആദർശ വാതകം എന്നു പറയുന്നത്.",
      },
      {
        q: "27°C-ലും 1 atm മർദത്തിലും ഒരു വാതകത്തിന്റെ വ്യാപ്തം 100 mL ആണ്. 273 K-ലും 2 atm മർദത്തിലും അതിന്റെ വ്യാപ്തം കണക്കാക്കുക.",
        a: "T₁ = 300 K.\nP₁V₁/T₁ = P₂V₂/T₂.\n(1 × 100)/300 = (2 × V₂)/273.\nV₂ = (100 × 273)/(300 × 2) = 45.5 mL.",
      },
    ],
  },
  {
    title: "മോൾ സങ്കല്പനവും അവൊഗാഡ്രോ സംഖ്യയും",
    questions: [
      {
        q: "മോൾ എന്നാലെന്ത്?",
        a: "6.022 × 10²³ കണികകൾ അടങ്ങിയിരിക്കുന്ന പദാർത്ഥത്തിന്റെ അളവാണ് ഒരു മോൾ. ഈ കണികകൾ ആറ്റങ്ങളോ തന്മാത്രകളോ അയോണുകളോ ആകാം.",
      },
      {
        q: "അവൊഗാഡ്രോ സംഖ്യ എന്നാലെന്ത്?",
        a: "ഒരു മോൾ പദാർത്ഥത്തിൽ അടങ്ങിയിരിക്കുന്ന കണികകളുടെ എണ്ണമായ 6.022 × 10²³ ആണ് അവൊഗാഡ്രോ സംഖ്യ.",
      },
      {
        q: "അവൊഗാഡ്രോ സംഖ്യയുടെ ചിഹ്നം എന്താണ്?",
        a: "അവൊഗാഡ്രോ സംഖ്യയെ Nₐ എന്ന ചിഹ്നം ഉപയോഗിച്ച് സൂചിപ്പിക്കുന്നു.",
      },
      {
        q: "അവൊഗാഡ്രോ ആരാണ്?",
        a: "അവൊഗാഡ്രോ ഒരു ഇറ്റാലിയൻ ശാസ്ത്രജ്ഞനായിരുന്നു. അദ്ദേഹത്തിന്റെ ബഹുമാനാർത്ഥമാണ് അവൊഗാഡ്രോ സംഖ്യയ്ക്ക് ആ പേര് നൽകിയത്.",
      },
      {
        q: "രസതന്ത്രത്തിൽ മോൾ സങ്കല്പനത്തിന്റെ പ്രാധാന്യം എന്താണ്?",
        a: "രാസപ്രവർത്തനങ്ങളിൽ പങ്കെടുക്കുന്ന അഭികാരകങ്ങളുടെയും ഉൽപ്പന്നങ്ങളുടെയും അളവ് കൃത്യമായി കണക്കാക്കാൻ മോൾ സങ്കല്പനം സഹായിക്കുന്നു.",
      },
      {
        q: "ഒരു മോൾ ജലത്തിൽ എത്ര തന്മാത്രകളുണ്ട്?",
        a: "ഒരു മോൾ ജലത്തിൽ 6.022 × 10²³ ജലതന്മാത്രകൾ അടങ്ങിയിരിക്കുന്നു.",
      },
      {
        q: "ആപേക്ഷിക ആറ്റോമിക മാസ് എന്നാലെന്ത്?",
        a: "ഒരു മൂലകത്തിന്റെ ആറ്റത്തിന്റെ ശരാശരി മാസും കാർബൺ-12 ആറ്റത്തിന്റെ മാസിന്റെ 1/12 ഭാഗവും തമ്മിലുള്ള അനുപാതമാണ് ആപേക്ഷിക ആറ്റോമിക മാസ്.",
      },
      {
        q: "യൂണിഫൈഡ് ആറ്റോമിക മാസ് യൂണിറ്റ് എന്നാലെന്ത്?",
        a: "കാർബൺ-12 ആറ്റത്തിന്റെ മാസിന്റെ 1/12 ഭാഗത്തെ അടിസ്ഥാനമാക്കിയുള്ള യൂണിറ്റാണ് യൂണിഫൈഡ് ആറ്റോമിക മാസ് യൂണിറ്റ്. ഇതിനെ u എന്ന് സൂചിപ്പിക്കുന്നു.",
      },
      {
        q: "പല മൂലകങ്ങളുടെയും ആറ്റോമിക മാസ് ദശാംശ സംഖ്യകളായി രേഖപ്പെടുത്തുന്നതെന്തുകൊണ്ട്?",
        a: "ഒരു മൂലകത്തിന്റെ ഐസോടോപ്പുകളുടെ മാസും പ്രകൃതിയിലെ അവയുടെ ആപേക്ഷിക ലഭ്യതയും പരിഗണിച്ച് ശരാശരി ആറ്റോമിക മാസ് കണക്കാക്കുന്നതിനാലാണ് ദശാംശ സംഖ്യകൾ ലഭിക്കുന്നത്.",
      },
      {
        q: "ഗ്രാം ആറ്റോമിക മാസ് എന്നാലെന്ത്?",
        a: "ഒരു മൂലകത്തിന്റെ ആപേക്ഷിക ആറ്റോമിക മാസിന് തുല്യമായ സംഖ്യ ഗ്രാമിൽ പ്രകടിപ്പിക്കുന്ന മാസാണ് ഗ്രാം ആറ്റോമിക മാസ്. ഇതിൽ ഒരു മോൾ ആറ്റങ്ങൾ അടങ്ങിയിരിക്കും.",
      },
      {
        q: "ഒരു ഗ്രാം ആറ്റോമിക മാസിൽ എത്ര ആറ്റങ്ങളുണ്ട്?",
        a: "ഒരു ഗ്രാം ആറ്റോമിക മാസിൽ 6.022 × 10²³ ആറ്റങ്ങൾ അടങ്ങിയിരിക്കുന്നു.",
      },
      {
        q: "വ്യത്യസ്ത മൂലകങ്ങളുടെ ഒരു മോൾ അളവുകൾക്ക് വ്യത്യസ്ത മാസ് ഉണ്ടാകുന്നതെന്തുകൊണ്ട്?",
        a: "വ്യത്യസ്ത മൂലകങ്ങളുടെ ആറ്റങ്ങൾക്ക് വ്യത്യസ്ത മാസാണുള്ളത്. അതിനാൽ ആറ്റങ്ങളുടെ എണ്ണം തുല്യമാണെങ്കിലും ഓരോ മൂലകത്തിന്റെയും ഒരു മോൾ മാസ് വ്യത്യസ്തമായിരിക്കും.",
      },
    ],
  },
  {
    title: "മോളാർ മാസും മോൾ കണക്കുകളും",
    questions: [
      {
        q: "തന്മാത്രാ മാസ് എന്നാലെന്ത്?",
        a: "ഒരു തന്മാത്രയിൽ അടങ്ങിയിരിക്കുന്ന എല്ലാ ആറ്റങ്ങളുടെയും ആറ്റോമിക മാസുകളുടെ തുകയാണ് തന്മാത്രാ മാസ്.",
      },
      {
        q: "കാർബൺ ഡൈ ഓക്സൈഡിന്റെ (CO₂) തന്മാത്രാ മാസ് കണക്കാക്കുക.",
        a: "തന്മാത്രാ മാസ് = 12 + (2 × 16) = 44 u.",
      },
      {
        q: "ഗ്രാം തന്മാത്രാ മാസ് എന്നാലെന്ത്?",
        a: "ഒരു പദാർത്ഥത്തിന്റെ തന്മാത്രാ മാസിനെ ഗ്രാമിൽ പ്രകടിപ്പിക്കുന്നതാണ് ഗ്രാം തന്മാത്രാ മാസ്. ഇതിൽ ഒരു മോൾ തന്മാത്രകൾ അടങ്ങിയിരിക്കുന്നു.",
      },
      {
        q: "മോളാർ മാസ് എന്നാലെന്ത്?",
        a: "ഒരു മോൾ പദാർത്ഥത്തിന്റെ മാസാണ് മോളാർ മാസ്. ഇതിന്റെ യൂണിറ്റ് g/mol ആണ്.",
      },
      {
        q: "ജലത്തിന്റെ (H₂O) തന്മാത്രാ മാസ് കണക്കാക്കുക.",
        a: "തന്മാത്രാ മാസ് = (2 × 1) + 16 = 18 u.",
      },
      {
        q: "അമോണിയയുടെ (NH₃) തന്മാത്രാ മാസ് കണക്കാക്കുക.",
        a: "തന്മാത്രാ മാസ് = 14 + (3 × 1) = 17 u.",
      },
      {
        q: "ഗ്ലൂക്കോസിന്റെ (C₆H₁₂O₆) തന്മാത്രാ മാസ് കണക്കാക്കുക.",
        a: "തന്മാത്രാ മാസ് = (6 × 12) + (12 × 1) + (6 × 16) = 72 + 12 + 96 = 180 u.",
      },
      {
        q: "മോൾ സംഖ്യ കണക്കാക്കാനുള്ള സമവാക്യം എഴുതുക.",
        a: "മോൾ സംഖ്യ = നൽകിയിരിക്കുന്ന മാസ് / മോളാർ മാസ്.",
      },
      {
        q: "88 g CO₂-ൽ എത്ര മോൾ ഉണ്ട്?",
        a: "CO₂-യുടെ മോളാർ മാസ് = 44 g/mol.\nമോൾ സംഖ്യ = 88/44 = 2 mol.",
      },
      {
        q: "2 മോൾ CO₂-ൽ എത്ര തന്മാത്രകളുണ്ട്?",
        a: "തന്മാത്രകളുടെ എണ്ണം = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴ തന്മാത്രകൾ.",
      },
      {
        q: "ഡാൾട്ടൺ എന്നാലെന്ത്?",
        a: "ആറ്റങ്ങളുടെയും തന്മാത്രകളുടെയും മാസ് പ്രകടിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന യൂണിറ്റാണ് ഡാൾട്ടൺ (Da). ഇത് യൂണിഫൈഡ് ആറ്റോമിക മാസ് യൂണിറ്റിന് തുല്യമാണ്.",
      },
    ],
  },
  {
    title: "വാതകങ്ങളുടെ വ്യാപ്തവും STP-യും",
    questions: [
      {
        q: "STP എന്നാലെന്ത്?",
        a: "STP എന്നത് Standard Temperature and Pressure എന്നതിന്റെ ചുരുക്കപ്പേരാണ്. ഈ അധ്യായത്തിൽ STP ആയി കണക്കാക്കുന്നത് 273 K താപനിലയും 1 atm മർദവുമാണ്.",
      },
      {
        q: "STP-യിലെ ഒരു വാതകത്തിന്റെ മോളാർ വ്യാപ്തം എത്രയാണ്?",
        a: "STP-യിൽ ഒരു മോൾ വാതകത്തിന്റെ വ്യാപ്തം 22.4 L ആണ്. ഇതിനെ STP-യിലെ മോളാർ വ്യാപ്തം എന്നു പറയുന്നു.",
      },
      {
        q: "STP-യിൽ ഒരു വാതകത്തിന്റെ മോൾ സംഖ്യ കണക്കാക്കാനുള്ള സൂത്രവാക്യം എഴുതുക.",
        a: "മോൾ സംഖ്യ = ലിറ്ററിലുള്ള വ്യാപ്തം / 22.4 L.",
      },
      {
        q: "STP-യിൽ 2 മോൾ വാതകത്തിന്റെ വ്യാപ്തം എത്രയായിരിക്കും?",
        a: "വ്യാപ്തം = 2 × 22.4 = 44.8 L.",
      },
      {
        q: "STP-യിൽ 22.4 L വാതകത്തിൽ എത്ര തന്മാത്രകളുണ്ട്?",
        a: "STP-യിൽ 22.4 L വാതകം ഒരു മോൾ ആണ്. അതിൽ 6.022 × 10²³ തന്മാത്രകൾ അടങ്ങിയിരിക്കുന്നു.",
      },
      {
        q: "STP-യിൽ 224 L ഓക്സിജൻ വാതകത്തിൽ എത്ര മോൾ ഉണ്ട്?",
        a: "മോൾ സംഖ്യ = 224/22.4 = 10 mol.",
      },
    ],
  },
  {
    title: "മോൾ സങ്കല്പനവും രാസസമവാക്യങ്ങളും",
    questions: [
      {
        q: "ജലത്തിന്റെ രൂപീകരണത്തിനുള്ള സന്തുലിത രാസസമവാക്യം എഴുതുക.",
        a: "2H₂ + O₂ → 2H₂O.",
      },
      {
        q: "ജലത്തിന്റെ രൂപീകരണം മോൾ അളവിൽ എഴുതുക.",
        a: "2 mol H₂ + 1 mol O₂ → 2 mol H₂O.",
      },
      {
        q: "ജലത്തിന്റെ രൂപീകരണം മാസിന്റെ അടിസ്ഥാനത്തിൽ എഴുതുക.",
        a: "4 g H₂ + 32 g O₂ → 36 g H₂O.",
      },
      {
        q: "40 g ഹൈഡ്രജൻ ഓക്സിജനുമായി പൂർണമായി പ്രവർത്തിച്ചാൽ എത്ര ജലം ഉണ്ടാകും?",
        a: "4 g ഹൈഡ്രജൻ 36 g ജലം ഉൽപ്പാദിപ്പിക്കുന്നു. അതിനാൽ 40 g ഹൈഡ്രജൻ ഉൽപ്പാദിപ്പിക്കുന്ന ജലത്തിന്റെ മാസ് = (36/4) × 40 = 360 g.",
      },
      {
        q: "40 g ഹൈഡ്രജൻ പൂർണമായി പ്രവർത്തിക്കാൻ എത്ര ഓക്സിജൻ ആവശ്യമാണ്?",
        a: "4 g ഹൈഡ്രജന് 32 g ഓക്സിജൻ ആവശ്യമാണ്. അതിനാൽ 40 g ഹൈഡ്രജന് ആവശ്യമായ ഓക്സിജന്റെ മാസ് = (32/4) × 40 = 320 g.",
      },
      {
        q: "അമോണിയയുടെ രൂപീകരണത്തിനുള്ള സന്തുലിത രാസസമവാക്യം എഴുതുക.",
        a: "N₂ + 3H₂ → 2NH₃.",
      },
      {
        q: "അമോണിയയുടെ രൂപീകരണം മാസിന്റെ അടിസ്ഥാനത്തിൽ എഴുതുക.",
        a: "28 g N₂ + 6 g H₂ → 34 g NH₃.",
      },
      {
        q: "6 മോൾ അമോണിയ ഉൽപ്പാദിപ്പിക്കാൻ എത്ര മോൾ നൈട്രജനും ഹൈഡ്രജനും ആവശ്യമാണ്?",
        a: "N₂ + 3H₂ → 2NH₃ എന്ന സമവാക്യം അനുസരിച്ച് 6 മോൾ അമോണിയ ഉൽപ്പാദിപ്പിക്കാൻ 3 മോൾ നൈട്രജനും 9 മോൾ ഹൈഡ്രജനും ആവശ്യമാണ്.",
      },
      {
        q: "6 മോൾ നൈട്രജൻ 6 മോൾ ഹൈഡ്രജനുമായി പ്രവർത്തിച്ചാൽ എന്തു സംഭവിക്കും?",
        a: "6 മോൾ ഹൈഡ്രജനുമായി 2 മോൾ നൈട്രജൻ മാത്രമേ പ്രവർത്തിക്കുകയുള്ളൂ. ഇതിലൂടെ 4 മോൾ അമോണിയ ഉണ്ടാകും. ബാക്കിയുള്ള നൈട്രജൻ 4 മോൾ ആണ്.",
      },
      {
        q: "മീഥെയ്നിന്റെ പൂർണ ജ്വലനത്തിനുള്ള സന്തുലിത രാസസമവാക്യം എഴുതുക.",
        a: "CH₄ + 2O₂ → CO₂ + 2H₂O.",
      },
      {
        q: "മീഥെയ്നിന്റെ ജ്വലനം മോൾ അളവിൽ എഴുതുക.",
        a: "1 mol CH₄ + 2 mol O₂ → 1 mol CO₂ + 2 mol H₂O.",
      },
      {
        q: "മീഥെയ്നിന്റെ ജ്വലനം മാസിന്റെ അടിസ്ഥാനത്തിൽ എഴുതുക.",
        a: "16 g CH₄ + 64 g O₂ → 44 g CO₂ + 36 g H₂O.",
      },
      {
        q: "16 g മീഥെയ്നിന്റെ പൂർണ ജ്വലനത്തിന് എത്ര ഓക്സിജൻ ആവശ്യമാണ്?",
        a: "രാസസമവാക്യം അനുസരിച്ച് 16 g മീഥെയ്നിന്റെ പൂർണ ജ്വലനത്തിന് 64 g ഓക്സിജൻ ആവശ്യമാണ്.",
      },
      {
        q: "16 g മീഥെയ്നിന്റെ പൂർണ ജ്വലനത്തിലൂടെ എത്ര കാർബൺ ഡൈ ഓക്സൈഡ് ഉണ്ടാകും?",
        a: "16 g മീഥെയ്നിന്റെ പൂർണ ജ്വലനത്തിലൂടെ 44 g കാർബൺ ഡൈ ഓക്സൈഡ് ഉണ്ടാകും.",
      },
      {
        q: "ഫോസിൽ ഇന്ധനങ്ങളുടെ ഉപയോഗം നിയന്ത്രിക്കേണ്ടത് എന്തുകൊണ്ട്?",
        a: "ഫോസിൽ ഇന്ധനങ്ങൾ കത്തുമ്പോൾ വലിയ അളവിൽ കാർബൺ ഡൈ ഓക്സൈഡ് പുറത്തുവിടുന്നു. ഇത് ആഗോളതാപനത്തിനും കാലാവസ്ഥാ വ്യതിയാനത്തിനും കാരണമാകുന്നു.",
      },
      {
        q: "സൾഫ്യൂറിക് ആസിഡും കാൽസ്യം ഹൈഡ്രോക്സൈഡും തമ്മിലുള്ള പ്രവർത്തനത്തിന്റെ സമവാക്യം എഴുതുക.",
        a: "H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O.",
      },
      {
        q: "സൾഫ്യൂറിക് ആസിഡും ബേക്കിങ് സോഡയും തമ്മിലുള്ള പ്രവർത്തനത്തിന്റെ സമവാക്യം എഴുതുക.",
        a: "H₂SO₄ + 2NaHCO₃ → Na₂SO₄ + 2H₂O + 2CO₂.",
      },
      {
        q: "980 kg സൾഫ്യൂറിക് ആസിഡിനെ നിർവീര്യമാക്കാൻ എത്ര കാൽസ്യം ഹൈഡ്രോക്സൈഡ് ആവശ്യമാണ്?",
        a: "H₂SO₄-ന്റെ മോളാർ മാസ് = 98 g/mol. Ca(OH)₂-ന്റെ മോളാർ മാസ് = 74 g/mol.\nസമവാക്യം അനുസരിച്ച് 98 g H₂SO₄-ന് 74 g Ca(OH)₂ ആവശ്യമാണ്.\nഅതിനാൽ 980 kg H₂SO₄-ന് ആവശ്യമായ Ca(OH)₂ = (74/98) × 980 = 740 kg.",
      },
    ],
  },
];

const topics = [
  "ദ്രവ്യത്തിന്റെ ഭൗതികാവസ്ഥകളും വാതകങ്ങളുടെ സവിശേഷതകളും",
  "ഗതിക തന്മാത്രാ സിദ്ധാന്തം",
  "വ്യാപ്തം, മർദം, താപനില",
  "ബോയിൽ നിയമവും P–V ഗ്രാഫും",
  "ചാൾസ് നിയമവും V–T ഗ്രാഫും",
  "കേവല പൂജ്യവും കെൽവിൻ സ്കെയിലും",
  "അവൊഗാഡ്രോ നിയമം",
  "സംയോജിത വാതക സമവാക്യം",
  "ആദർശ വാതക സമവാക്യം",
  "മോളും അവൊഗാഡ്രോ സംഖ്യയും",
  "ആപേക്ഷിക ആറ്റോമിക മാസ്",
  "ഗ്രാം ആറ്റോമിക മാസ്",
  "തന്മാത്രാ മാസും മോളാർ മാസും",
  "മോൾ കണക്കുകൾ",
  "STP-യിലെ മോളാർ വ്യാപ്തം",
  "രാസസമവാക്യങ്ങളും മോൾ കണക്കുകളും",
];

const formulas = [
  {
    name: "മർദം",
    formula: "P = F/A",
    note: "മർദം = ബലം / പരപ്പളവ്",
  },
  {
    name: "സെൽഷ്യസിൽ നിന്ന് കെൽവിനിലേക്ക്",
    formula: "T = t + 273",
    note: "താപനില മാറ്റാനുള്ള സമവാക്യം",
  },
  {
    name: "ബോയിൽ നിയമം",
    formula: "P₁V₁ = P₂V₂",
    note: "താപനിലയും പിണ്ഡവും സ്ഥിരം",
  },
  {
    name: "ചാൾസ് നിയമം",
    formula: "V₁/T₁ = V₂/T₂",
    note: "മർദവും പിണ്ഡവും സ്ഥിരം",
  },
  {
    name: "അവൊഗാഡ്രോ നിയമം",
    formula: "V ∝ N",
    note: "താപനിലയും മർദവും സ്ഥിരം",
  },
  {
    name: "സംയോജിത വാതക സമവാക്യം",
    formula: "P₁V₁/T₁ = P₂V₂/T₂",
    note: "നിശ്ചിത പിണ്ഡമുള്ള വാതകത്തിന്",
  },
  {
    name: "ആദർശ വാതക സമവാക്യം",
    formula: "PV = nRT",
    note: "R സാർവത്രിക വാതക സ്ഥിരാങ്കം",
  },
  {
    name: "മോൾ സംഖ്യ",
    formula: "n = m/M",
    note: "നൽകിയ മാസ് / മോളാർ മാസ്",
  },
  {
    name: "തന്മാത്രകളുടെ എണ്ണം",
    formula: "N = n × Nₐ",
    note: "Nₐ = 6.022 × 10²³",
  },
  {
    name: "STP-യിലെ മോൾ സംഖ്യ",
    formula: "n = V/22.4",
    note: "വ്യാപ്തം ലിറ്ററിൽ",
  },
];

const quickFacts = [
  ["അവൊഗാഡ്രോ സംഖ്യ", "6.022 × 10²³"],
  ["STP-യിലെ മോളാർ വ്യാപ്തം", "22.4 L"],
  ["STP താപനില", "273 K"],
  ["STP മർദം", "1 atm"],
  ["1 atm", "1.01325 × 10⁵ Pa"],
  ["മർദത്തിന്റെ SI യൂണിറ്റ്", "പാസ്കൽ (Pa)"],
  ["വ്യാപ്തത്തിന്റെ SI യൂണിറ്റ്", "m³"],
  ["കേവല പൂജ്യം", "0 K / −273°C"],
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
  { name: "അധ്യായം 1 – ആവർത്തനപ്പട്ടിക", href: "/sslc/chemistry/chapter-1" },
  { name: "അധ്യായം 2 – രാസബന്ധനം", href: "/sslc/chemistry/chapter-2" },
  { name: "അധ്യായം 3 – ആവർത്തനപ്പട്ടികയും ഇലക്ട്രോൺ വിന്യാസവും", href: "/sslc/chemistry/chapter-3" },
  { name: "അധ്യായം 4 – വാതകനിയമങ്ങളും മോൾ സങ്കല്പനവും", href: "/sslc/chemistry/chapter-4-mm" },
];

const totalQuestions = sections.reduce(
  (total, section) => total + section.questions.length,
  0
);

export default function ChemistryChapterFourMMPage() {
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
            Chapter 4 MM
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-5 text-white shadow-lg shadow-indigo-100 sm:p-7">
              <div className="mb-3 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
                SSLC Chemistry · Chapter 04
              </div>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                വാതകനിയമങ്ങളും മോൾ സങ്കല്പനവും
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                വാതകനിയമങ്ങൾ, തന്മാത്രകളുടെ സ്വഭാവം, മോൾ സങ്കല്പനം,
                മോളാർ മാസ്, വാതക സമവാക്യങ്ങൾ, സംഖ്യാ പ്രശ്നങ്ങൾ എന്നിവ
                കേരള SSLC കെമിസ്ട്രി പാഠപുസ്തകത്തിന്റെ അടിസ്ഥാനത്തിൽ പഠിക്കാം.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  {totalQuestions} പ്രധാന ചോദ്യങ്ങൾ
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  സമ്പൂർണ അധ്യായക്കുറിപ്പുകൾ
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  സംഖ്യാ പ്രശ്നങ്ങൾ
                </span>
              </div>
            </section>

            <section id="textbook" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                  പാഠപുസ്തക പഠനവിഭവങ്ങൾ
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                  അധ്യായം 4 പാഠപുസ്തകം
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  ഔദ്യോഗിക സമഗ്ര പോർട്ടലിലൂടെ കേരള SCERT പാഠപുസ്തകം ലഭ്യമാക്കാം.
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
                      മലയാളം മീഡിയം
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      SCERT കെമിസ്ട്രി പാഠപുസ്തകം
                    </p>
                  </div>
                  <span className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white group-hover:bg-blue-700">
                    PDF കാണുക ↗
                  </span>
                </a>
              </div>
            </section>

            <section id="questions" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                    പരീക്ഷാ തയ്യാറെടുപ്പ്
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                    പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    വ്യക്തമായ ഉത്തരങ്ങളും വിശദീകരണങ്ങളുമുള്ള അധ്യായത്തിലെ പ്രധാന ചോദ്യങ്ങൾ.
                  </p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                  {totalQuestions} ചോദ്യങ്ങൾ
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
                              ഉത്തരം
                            </p>
                            <p className="whitespace-pre-line text-[13px] leading-6 text-slate-700">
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
                അധ്യായ സംഗ്രഹം
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                അധ്യായത്തിലെ പ്രധാന ആശയങ്ങൾ
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                ഈ അധ്യായത്തിൽ വാതകനിയമങ്ങളുടെ സഹായത്തോടെ വാതകങ്ങളുടെ
                സവിശേഷതകളും സ്വഭാവവും വിശദീകരിക്കുന്നു. കൂടാതെ മോൾ
                സങ്കല്പനവും രാസപ്രവർത്തനങ്ങളിൽ പങ്കെടുക്കുന്ന പദാർത്ഥങ്ങളുടെ
                അളവ് കണക്കാക്കുന്നതിൽ അതിന്റെ ഉപയോഗവും പഠിക്കുന്നു.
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
                തുടർപഠനം
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                കെമിസ്ട്രി അധ്യായ നാവിഗേഷൻ
              </h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Link
                  href="/sslc/chemistry/chapter-3"
                  className="rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    മുൻ അധ്യായം
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    ← അധ്യായം 3
                  </p>
                </Link>
                <Link
                  href="/sslc/chemistry"
                  className="rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    വിഷയ പഠനവിഭവങ്ങൾ
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    എല്ലാ കെമിസ്ട്രി അധ്യായങ്ങളും →
                  </p>
                </Link>
              </div>
            </section>
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-indigo-700 to-blue-600 px-4 py-3.5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100">
                  അധ്യായ പഠനവിഭവങ്ങൾ
                </p>
                <h2 className="mt-1 text-base font-extrabold">
                  ഒറ്റനോട്ടത്തിൽ അധ്യായം
                </h2>
              </div>
              <div className="space-y-1 p-3">
                <a href="#textbook" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  പാഠപുസ്തക PDF <span>↗</span>
                </a>
                <a href="#questions" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  പ്രധാന ചോദ്യങ്ങളും ഉത്തരങ്ങളും <span>↗</span>
                </a>
                <a href="#chapter-topics" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">
                  അധ്യായത്തിലെ പ്രധാന ആശയങ്ങൾ <span>↗</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-3">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="text-xl font-extrabold text-indigo-700">
                    {totalQuestions}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-500">
                    ചോദ്യങ്ങൾ
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xl font-extrabold text-blue-700">
                    {topics.length}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-500">
                    പ്രധാന ആശയങ്ങൾ
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                പ്രധാന വാതകനിയമങ്ങൾ
              </h2>
              <div className="mt-3 space-y-3">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="text-xs font-bold text-indigo-800">
                    ബോയിൽ നിയമം
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-indigo-700">
                    PV = k
                  </p>
                  <p className="text-[10px] text-slate-500">
                    മർദം കൂടുമ്പോൾ വ്യാപ്തം കുറയുന്നു.
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-bold text-blue-800">
                    ചാൾസ് നിയമം
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-700">
                    V/T = k
                  </p>
                  <p className="text-[10px] text-slate-500">
                    കെൽവിൻ താപനില കൂടുമ്പോൾ വ്യാപ്തം കൂടുന്നു.
                  </p>
                </div>
                <div className="rounded-xl bg-sky-50 p-3">
                  <p className="text-xs font-bold text-sky-800">
                    അവൊഗാഡ്രോ നിയമം
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-sky-700">
                    V ∝ N
                  </p>
                  <p className="text-[10px] text-slate-500">
                    തന്മാത്രകളുടെ എണ്ണത്തിന് വ്യാപ്തം നേർ അനുപാതത്തിലാണ്.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                പ്രധാന സൂത്രവാക്യങ്ങളും സമവാക്യങ്ങളും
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
                പ്രധാന സംഖ്യാമൂല്യങ്ങൾ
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
                പ്രധാന മോളാർ മാസുകൾ
              </h2>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                ഈ അധ്യായത്തിലെ സംഖ്യാ പ്രശ്നങ്ങൾക്ക് ആവശ്യമായ മൂല്യങ്ങൾ.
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
                പ്രധാന രാസസമവാക്യങ്ങൾ
              </h2>
              <div className="mt-3 space-y-2">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    ജലത്തിന്റെ രൂപീകരണം
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    2H₂ + O₂ → 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    അമോണിയയുടെ രൂപീകരണം
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    N₂ + 3H₂ → 2NH₃
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    മീഥെയ്നിന്റെ ജ്വലനം
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    CH₄ + 2O₂ → CO₂ + 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    കുമ്മായം ഉപയോഗിച്ചുള്ള നിർവീര്യമാക്കൽ
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500">
                    ബേക്കിങ് സോഡ ഉപയോഗിച്ചുള്ള പ്രവർത്തനം
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-indigo-700">
                    H₂SO₄ + 2NaHCO₃ → Na₂SO₄ + 2H₂O + 2CO₂
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">
                കെമിസ്ട്രി അധ്യായങ്ങൾ
              </h2>
              <div className="mt-3 space-y-1.5">
                {chapters.map((chapter) => (
                  <Link
                    key={chapter.href}
                    href={chapter.href}
                    className={"block rounded-lg px-3 py-2.5 text-xs font-semibold transition " + (chapter.href === "/sslc/chemistry/chapter-4-mm" ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-indigo-700")}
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
                  നന്നായി പഠിക്കൂ. മികച്ച വിജയം നേടൂ.
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  കേരള സിലബസ് വിദ്യാർത്ഥികൾക്കായുള്ള വീഡിയോ ക്ലാസുകൾ,
                  പരീക്ഷാ വിശദീകരണങ്ങൾ, ചോദ്യോത്തര ചർച്ചകൾ എന്നിവ കാണാം.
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
                  YouTube-ൽ Subscribe ചെയ്യുക
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
              <h2 className="text-sm font-extrabold text-indigo-900">
                പഠനസൂചന
              </h2>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                ശരിയായ യൂണിറ്റുകളും സൂത്രവാക്യങ്ങളും ഉപയോഗിച്ച് സംഖ്യാ
                പ്രശ്നങ്ങൾ പരിശീലിക്കുക. ചാൾസ് നിയമവും സംയോജിത വാതക
                സമവാക്യവും ഉപയോഗിക്കുന്നതിനു മുമ്പ് സെൽഷ്യസ് താപനില
                കെൽവിനിലേക്ക് മാറ്റാൻ പ്രത്യേകം ശ്രദ്ധിക്കുക.
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-7 border-t border-slate-200 py-6 text-center">
          <p className="text-xs font-semibold text-slate-600">
            Exam Focus Plus – കേരള സ്കൂൾ പഠനവിഭവങ്ങൾ
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            SSLC കെമിസ്ട്രി · വാതകനിയമങ്ങളും മോൾ സങ്കല്പനവും
          </p>
          <Link
            href="/"
            className="mt-3 inline-block text-xs font-bold text-indigo-600 hover:text-indigo-800"
          >
            Exam Focus Plus സന്ദർശിക്കുക →
          </Link>
        </footer>
      </div>
    </main>
  );
}