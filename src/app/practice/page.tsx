"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import { ATTACKS } from "@/lib/engine/attacks";
import { attackStopped } from "@/lib/engine/score";
import practiceData from "../../../content/practice.json";
import { t, type Lang } from "@/lib/i18n";

type Choice = { text: string; feedback: string };
type Turn = { script: string; choices: Choice[] };
type Practice = { attack: string; pattern: string; turns: Turn[]; safeAction: string; helpline: string };

export default function PracticePage() {
  const { parsed, reset } = useStore();
  useRedirectIfNoState();
  const [turnIndex, setTurnIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  const practice = useMemo(() => {
    if (!parsed) return null;
    const failed = ATTACKS.filter((a) => !attackStopped(parsed.commitments, a));
    const id = failed.length > 0 ? failed[0].id : ATTACKS[Math.floor(Math.random() * ATTACKS.length)].id;
    return (practiceData as Practice[]).find((p) => p.attack === id) ?? (practiceData as Practice[])[0] ?? null;
  }, [parsed]);

  if (!parsed || !practice) return null;

  if (done) {
    return (
      <main className="max-w-md mx-auto px-5 py-8">
        <div className="flex justify-end gap-2 mb-4">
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
        <h1 className="text-2xl font-bold mb-2">{t(lang, "whatHappened")}</h1>
        <p className="mb-2">
          {practice.pattern} ({practice.attack}): you handled it.
        </p>
        <p className="mb-2">{t(lang, "safeAction", { action: practice.safeAction })}</p>
        <p className="mb-4">{t(lang, "helpline")}</p>
        <div className="flex flex-col gap-2">
          <Link href="/results" className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg text-center" style={{ minHeight: 48 }}>
            {t(lang, "backToResults")}
          </Link>
          <button onClick={reset} className="underline text-base text-center">
            {t(lang, "startOver")}
          </button>
        </div>
      </main>
    );
  }

  const turn = practice.turns[Math.min(turnIndex, practice.turns.length - 1)];

  const choose = () => {
    if (turnIndex >= practice.turns.length - 1) {
      setDone(true);
      return;
    }
    setTurnIndex((i) => i + 1);
  };

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <div className="flex justify-end gap-2 mb-4">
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
      <p className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber/20 border border-amber/50 text-ink mb-3">
        {t(lang, "practiceHeading")}
      </p>
      <h1 className="text-2xl font-bold mb-1">
        {t(lang, "practiceLabel", { pattern: practice.pattern })}
      </h1>
      <p className="text-sm text-ink/70 mb-4">
        {t(lang, "stepLabel", { i: String(turnIndex + 1), n: String(practice.turns.length) })}
      </p>
      <div className="bg-white border-2 border-ink rounded-2xl rounded-tl-sm p-4 mb-4 shadow-sm">{turn.script}</div>
      <div className="flex flex-col gap-2.5 mb-4">
        {turn.choices.map((c, i) => (
          <button
            key={i}
            onClick={choose}
            className="text-left bg-white border-2 border-ink rounded-xl p-3.5 text-base font-medium hover:bg-amber/15 active:scale-[0.99] transition-all shadow-sm"
            style={{ minHeight: 48 }}
          >
            {c.text}
          </button>
        ))}
      </div>
      <p className="text-sm"></p>
    </main>
  );
}
