"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import type { Commitment } from "@/lib/engine/score";
import { t, type Lang } from "@/lib/i18n";

const CONFIRM_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    heading: "Did we understand you?",
    sub: "Plain sentences of what we understood. Tap one to remove it.",
    notTested: "Not tested: {u}",
    nothingLeft: "Nothing left to test. Add a rule or use the checklist.",
    seeResults: "See results",
    backToTyping: "Back to typing",
    removedAria: "Remove this point",
  },
  hi: {
    heading: "क्या हमने आपको सही समझा?",
    sub: "समझे गए वाक्यों के सादे वाक्य। हटाने के लिए एक पर टैप करें।",
    notTested: "परीक्षण नहीं: {u}",
    nothingLeft: "कुछ भी शेष नहीं है। एक नियम जोड़ें या चेकलिस्ट का उपयोग करें।",
    seeResults: "परिणाम देखें",
    backToTyping: "टाइपिंग पर वापस जाएं",
    removedAria: "यह बिंदु हटाएं",
  },
};

function plainSentence(lang: Lang, c: Commitment): string {
  if (c.kind === "verify_first") {
    return "You will hang up and call back on a saved number before doing anything.";
  }
  const when = c.when === "always" ? "even if someone asks" : "when someone asks";
  if (c.actions.includes("SHARE_CODE")) return `You will never share an OTP or code with anyone, ${when}.`;
  if (c.actions.includes("ENTER_PIN_PAY") || c.actions.includes("ENTER_PIN_RECEIVE"))
    return "You will never enter your PIN to pay or receive money, " + when + ".";
  if (c.actions.includes("INSTALL_APP")) return `You will never install an app that a caller tells you to, ${when}.`;
  if (c.actions.includes("CALL_UNKNOWN_NUMBER")) return `You will never call a number you found by searching, ${when}.`;
  if (c.actions.includes("SEND_MONEY")) return `You will never send money, ${when}.`;
  if (c.actions.includes("SHARE_SCREEN") || c.actions.includes("OPEN_LINK"))
    return "You will never share your screen or open a link a caller gives you, " + when + ".";
  return "You will not do this, " + when + ".";
}

export default function ConfirmPage() {
  const router = useRouter();
  const { parsed, ruleText, setParsed } = useStore();
  useRedirectIfNoState();
  const [removed, setRemoved] = useState<number[]>([]);
  const [lang, setLang] = useState<Lang>("en");

  if (!parsed) return null;

  const visible = parsed.commitments.filter((_, i) => !removed.includes(i));
  const L = CONFIRM_LABELS[lang];

  const remove = (i: number) => {
    setRemoved((prev) => [...prev, i]);
    const nextCommitments = parsed.commitments.filter((_, j) => j !== i);
    setParsed(ruleText, { commitments: nextCommitments, unsupported: parsed.unsupported });
  };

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
      <p className="mb-4 text-sm">{L.sub}</p>
      {parsed.unsupported.length > 0 && (
        <ul className="mb-4">
          {parsed.unsupported.map((u, i) => (
            <li key={i} className="text-sm">{t(lang, "notTested", { u })}</li>
          ))}
        </ul>
      )}
      <ul className="flex flex-col gap-2 mb-4">
        {visible.map((c, i) => (
          <li key={i} className="border-2 border-ink rounded-lg p-3 flex justify-between items-start gap-2">
            <span>{plainSentence(lang, c)}</span>
            <button
              onClick={() => remove(i)}
              className="text-sm underline shrink-0"
              aria-label={L.removedAria}
            >
              {t(lang, "removedAria")}
            </button>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="mb-4">{L.nothingLeft}</p>
      )}
      <button
        onClick={() => router.push("/results")}
        className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
        style={{ minHeight: 48 }}
      >
        {L.seeResults}
      </button>
      <Link href="/test" className="block mt-3 text-center underline">
        {L.backToTyping}
      </Link>
    </main>
  );
}
