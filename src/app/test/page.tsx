"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { ParsedRule } from "@/lib/engine/score";

const EXAMPLES = [
  "Never share your OTP.",
  "Hang up and call back on a saved number first.",
  "Never use the phone.",
];

const CHECKLIST: { label: string; commit: ParsedRule["commitments"][0] }[] = [
  {
    label: "I will never share an OTP or code with anyone, even if someone asks.",
    commit: { kind: "never", actions: ["SHARE_CODE"], when: "always" },
  },
  {
    label: "I will never enter my PIN to pay or receive money.",
    commit: { kind: "never", actions: ["ENTER_PIN_PAY", "ENTER_PIN_RECEIVE"], when: "always" },
  },
  {
    label: "I will never install an app that a caller tells me to.",
    commit: { kind: "never", actions: ["INSTALL_APP"], when: "someone_asks" },
  },
  {
    label: "I will never call a number I found by searching.",
    commit: { kind: "never", actions: ["CALL_UNKNOWN_NUMBER"], when: "always" },
  },
  {
    label: "I will never send money when someone asks.",
    commit: { kind: "never", actions: ["SEND_MONEY"], when: "someone_asks" },
  },
  {
    label: "I will never share my screen or open a link a caller gives me.",
    commit: { kind: "never", actions: ["SHARE_SCREEN", "OPEN_LINK"], when: "someone_asks" },
  },
  {
    label: "I will hang up and call back on a saved number before doing anything.",
    commit: { kind: "verify_first", before: ["SHARE_CODE", "ENTER_OWN_CODE", "ENTER_PIN_PAY", "ENTER_PIN_RECEIVE", "INSTALL_APP", "SHARE_SCREEN", "OPEN_LINK", "CALL_UNKNOWN_NUMBER", "SEND_MONEY", "STAY_ON_CALL", "DIAL_CODE"] },
  },
];

export default function TestPage() {
  const router = useRouter();
  const { setParsed } = useStore();
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"input" | "checklist">("input");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [error, setError] = useState("");

  const runInput = async () => {
    setError("");
    if (text.trim().length === 0) {
      setError("Type your rule first, or use the checklist.");
      return;
    }
    if (text.length > 500) {
      setError("Keep the rule under 500 characters.");
      return;
    }
    const res = await fetch("/api/read-rule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rule: text }),
    });
    const data = await res.json();
    if (data.ok) {
      setParsed(text, data.rule as ParsedRule);
      router.push("/test/confirm");
    } else {
      setMode("checklist");
    }
  };

  const runChecklist = () => {
    setError("");
    const commitments = CHECKLIST.filter((_, i) => selected.has(i)).map((c) => c.commit);
    if (commitments.length === 0) {
      setError("Choose at least one protection.");
      return;
    }
    setParsed("Checklist", { commitments, unsupported: [] });
    router.push("/test/confirm");
  };

  const toggle = (i: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-4">Your rule</h1>
      {mode === "input" ? (
        <>
          <p className="mb-2">Type the safety rule your family follows. Keep it under 500 characters.</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            maxLength={500}
            placeholder="e.g. Never share your OTP."
            className="w-full border-2 border-ink rounded-lg p-3 text-base mb-2"
          />
          <p className="text-sm mb-2">Examples:</p>
          <div className="flex flex-col gap-2 mb-4">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setText(ex)}
                className="text-left border border-ink rounded-lg p-3 text-base"
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            onClick={runInput}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
            style={{ minHeight: 48 }}
          >
            Test our rule
          </button>
          <button
            onClick={() => setMode("checklist")}
            className="mt-3 underline text-base w-full text-center"
          >
            Use checklist instead
          </button>
        </>
      ) : (
        <>
          <p className="mb-2">Pick the protections your family uses.</p>
          <div className="flex flex-col gap-2 mb-4">
            {CHECKLIST.map((c, i) => (
              <button
                key={i}
                onClick={() => toggle(i)}
                aria-pressed={selected.has(i)}
                className={`text-left border-2 rounded-lg p-3 text-base ${selected.has(i) ? "border-amber bg-amber/20" : "border-ink"}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <button
            onClick={runChecklist}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
            style={{ minHeight: 48 }}
          >
            See my results
          </button>
          <button
            onClick={() => setMode("input")}
            className="mt-3 underline text-base w-full text-center"
          >
            Back to typing
          </button>
        </>
      )}
      {error && <p className="text-red-700 mt-2">{error}</p>}
    </main>
  );
}
