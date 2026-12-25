"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import { score } from "@/lib/engine/score";
import { builtInCommitments } from "@/lib/ai/prompts";

const CANDIDATE_RULE = "Hang up and call back on a saved number. Take help numbers only from your card or official app.";

function fmt(s: { attacksStopped: number; tasksPossible: number }): string {
  return `${s.attacksStopped} of 8 patterns stopped, ${s.tasksPossible} of 4 tasks possible`;
}

export default function ImprovePage() {
  const { parsed, setParsed, reset, ruleText } = useStore();
  useRedirectIfNoState();
  const [confirmed, setConfirmed] = useState(false);

  if (!parsed) return null;

  const old = score(parsed.commitments);
  const fresh = score(builtInCommitments().commitments);
  const oldIsBest = old.attacksStopped === 8 && old.tasksPossible === 4;

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-2">Improve your rule</h1>
      <p className="mb-2 text-sm">Your old rule:</p>
      <p className="border-2 border-ink rounded-lg p-3 mb-3">
        {ruleText || "Checklist rule"}
      </p>
      <p className="mb-4">Old score: {fmt(old)}</p>

      {oldIsBest ? (
        <>
          <p className="mb-4">Your rule already stops all 8 patterns and keeps all 4 tasks.</p>
          <Link href="/practice" className="bg-ink text-background font-bold px-6 py-3 rounded-full text-lg text-center block" style={{ minHeight: 48 }}>
            Go to practice
          </Link>
        </>
      ) : !confirmed ? (
        <>
          <p className="mb-2 text-sm">A better rule to try:</p>
          <p className="border-2 border-amber rounded-lg p-3 mb-3">{CANDIDATE_RULE}</p>
          <p className="text-sm mb-4">
            This new rule will be scored only after you confirm how we read it.
          </p>
          <button
            onClick={() => setConfirmed(true)}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
            style={{ minHeight: 48 }}
          >
            Confirm this rule
          </button>
        </>
      ) : (
        <>
          <p className="mb-2 text-sm">New rule:</p>
          <p className="border-2 border-amber rounded-lg p-3 mb-3">{CANDIDATE_RULE}</p>
          <p className="mb-1">New score: {fmt(fresh)}</p>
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
              Use this new rule
            </button>
          </div>
        </>
      )}

      <Link href="/results" className="block mt-4 text-center underline">
        Back to results
      </Link>
    </main>
  );
}
