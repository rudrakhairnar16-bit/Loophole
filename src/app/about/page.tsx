"use client";

import Link from "next/link";
import { useState } from "react";
import { type Lang } from "@/lib/i18n";

const ABOUT_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    heading: "About Loophole",
    howItWorks: "How it works",
    howItWorksBody: "You type a safety rule. An AI reads it into plain commitments. Fixed code then checks it against 8 scam patterns and 4 normal tasks and decides pass or fail. The AI never decides a score.",
    limits: "Limits",
    limit1: "This is a test, not a guarantee. Passing these tests does not make anyone scam-proof.",
    limit2: "It cannot see a live call or a real message.",
    limit3: "It only understands what it can express; other parts are listed as not tested.",
    privacy: "Privacy",
    privacy1: "Your rule text is never stored.",
    privacy2: "Numbers, emails and UPI IDs are replaced with [hidden] before any AI call.",
    privacy3: "No analytics or trackers.",
    aiUse: "AI use",
    aiUse1: "The AI reads and writes language. It does not score.",
    aiUse2: "If the AI is unavailable, a checklist path works without it.",
    helplineTitle: "Helpline",
    helplineBody: "Call 1930 (India, cyber fraud helpline).",
    testButton: "Test our rule",
  },
  hi: {
    heading: "लूपहोल के बारे में",
    howItWorks: "यह कैसे काम करता है",
    howItWorksBody: "आप एक सुरक्षा नियम टाइप करते हैं। एआई इसे सादे प्रतिबद्धताओं में पढ़ता है। फिर निश्चित कोड इसे 8 स्कैम पैटर्न और 4 सामान्य कार्यों के खिलाफ जांचता है और पास या फेल तय करता है। एआई कभी स्कोर तय नहीं करता।",
    limits: "सीमाएं",
    limit1: "यह एक परीक्षण है, गारंटी नहीं। इन परीक्षणों को पास करने से कोई स्कैम-प्रूफ नहीं बन जाता।",
    limit2: "यह एक लाइव कॉल या वास्तविक संदेश नहीं देख सकता।",
    limit3: "यह केवल वही समझता है जिसे व्यक्त कर सकता है; बाकी हिस्से परीक्षण नहीं किए गए के रूप में सूचीबद्ध हैं।",
    privacy: "गोपनीयता",
    privacy1: "आपका नियम पाठ कभी संग्रहीत नहीं किया जाता।",
    privacy2: "किसी भी एआई कॉल से पहले संख्याओं, ईमेल और यूपीआई आईडी को [गुप्त] से बदल दिया जाता है।",
    privacy3: "कोई विश्लेषण या ट्रैकर नहीं।",
    aiUse: "एआई का उपयोग",
    aiUse1: "एआई भाषा पढ़ता और लिखता है। यह स्कोर नहीं तय करता।",
    aiUse2: "यदि एआई उपलब्ध नहीं है, तो चेकलिस्ट पथ इसके बिना काम करता है।",
    helplineTitle: "हेल्पलाइन",
    helplineBody: "1930 पर कॉल करें (भारत, साइबर धोखाधड़ी हेल्पलाइन)।",
    testButton: "अपना नियम टेस्ट करें",
  },
};

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("en");
  const L = ABOUT_LABELS[lang];

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">{L.heading}</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded text-sm border ${lang === "en" ? "border-ink bg-ink text-background" : "border-ink text-ink"}`}
          >
            EN
          </button>
          <button
            onClick={() => setLang("hi")}
            className={`px-3 py-1 rounded text-sm border ${lang === "hi" ? "border-ink bg-ink text-background" : "border-ink text-ink"}`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <h2 className="font-bold text-lg mb-1">{L.howItWorks}</h2>
      <p className="mb-4">{L.howItWorksBody}</p>

      <h2 className="font-bold text-lg mb-1">{L.limits}</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>{L.limit1}</li>
        <li>{L.limit2}</li>
        <li>{L.limit3}</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">{L.privacy}</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>{L.privacy1}</li>
        <li>{L.privacy2}</li>
        <li>{L.privacy3}</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">{L.aiUse}</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>{L.aiUse1}</li>
        <li>{L.aiUse2}</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">{L.helplineTitle}</h2>
      <p className="text-lg mb-4">{L.helplineBody}</p>

      <Link href="/test" className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full block text-center" style={{ minHeight: 48 }}>
        {L.testButton}
      </Link>
    </main>
  );
}
