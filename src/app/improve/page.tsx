"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import { score } from "@/lib/engine/score";
import { builtInCommitments } from "@/lib/ai/prompts";
import { t, type Lang } from "@/lib/i18n";

const CANDIDATE_RULE = "Hang up and call back on a saved number. Take help numbers only from your card or official app.";

const IMPROVE_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    heading: "Improve your rule",
    oldRule: "Your old rule:",
    oldScore: "Old score: {fmt}",
    alreadyBest: "Your rule already stops all 8 patterns and keeps all 4 tasks.",
    goPractice: "Go to practice",
    betterRule: "A better rule to try:",
    confirmRule: "Confirm this rule",
    newRule: "New rule:",
    newScore: "New score: {fmt}",
    useNewRule: "Use this new rule",
    backToResults: "Back to results",
  },
  hi: {
    heading: "अपना नियम सुधारें",
    oldRule: "आपका पुराना नियम:",
    oldScore: "पुराना स्कोर: {fmt}",
    alreadyBest: "आपका नियम पहले से ही सभी 8 पैटर्न को रोकता है और सभी 4 कार्य बनाए रखता है।",
    goPractice: "अभ्यास पर जाएं",
    betterRule: "आजमाने के लिए एक बेहतर नियम:",
    confirmRule: "इस नियम की पुष्टि करें",
    newRule: "नया नियम:",
    newScore: "नया स्कोर: {fmt}",
    useNewRule: "इस नए नियम का उपयोग करें",
    backToResults: "परिणाम पर वापस जाएं",
  },
};

function fmt(s: { attacksStopped: number; tasksPossible: number }): string {
  return `${s.attacksStopped} of 8 patterns stopped, ${s.tasksPossible} of 4 tasks possible`;
}

export default function ImprovePage() {
  const { parsed, setParsed, reset, ruleText } = useStore();
  useRedirectIfNoState();
  const [confirmed, setConfirmed] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  if (!parsed) return null;

  const old = score(parsed.commitments);
  const fresh = score(builtInCommitments().commitments);
  const oldIsBest = old.attacksStopped === 8 && old.tasksPossible === 4;
  const L = IMPROVE_LABELS[lang];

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
      <p className="mb-2 text-sm">{L.oldRule}:</p>
      <p className="border-2 border-ink rounded-lg p-3 mb-3">
        {ruleText || "Checklist rule"}
      </p>
      <p className="mb-4">Old score: {t(lang, "oldScore", { fmt: fmt(old) })}</p>

      {oldIsBest ? (
        <>
          <p className="mb-4">{L.alreadyBest}</p>
          <Link href="/practice" className="bg-ink text-background font-bold px-6 py-3 rounded-full text-lg text-center block" style={{ minHeight: 48 }}>
            {L.goPractice}
          </Link>
        </>
      ) : !confirmed ? (
        <>
          <p className="mb-2 text-sm">{L.betterRule}</p>
          <p className="border-2 border-amber rounded-lg p-3 mb-3">{CANDIDATE_RULE}</p>
          <p className="text-sm mb-4">
            This new rule will be scored only after you confirm how we read it.
          </p>
          <button
            onClick={() => setConfirmed(true)}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
            style={{ minHeight: 48 }}
          >
            {L.confirmRule}
          </button>
        </>
      ) : (
        <>
          <p className="mb-2 text-sm">{L.newRule}</p>
          <p className="border-2 border-amber rounded-lg p-3 mb-3">{CANDIDATE_RULE}</p>
          <p className="mb-1">{t(lang, "newScore", { fmt: fmt(fresh) })}</p>
          <p className="text-sm mb-4">
            Passing these tests does not make anyone scam-proof.
          </p>
          <div className="flex flex-col gap-2">
            <Link href="/practice" className="bg-ink text-background font-bold px-6 py-3 rounded-full text-lg text-center" style={{ minHeight: 48 }}>
              Practice a call
            </Link>
            <button
              onClick={() => {
                setParsed(ruleText, builtInCommitments());
                reset();
              }}
              className="underline text-base text-center"
            >
              {L.useNewRule}
            </button>
          </div>
        </>
      )}

      <Link href="/results" className="block mt-4 text-center underline">
        {L.backToResults}
      </Link>
    </main>
  );
}
