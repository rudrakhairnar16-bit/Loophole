"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import type { Commitment } from "@/lib/engine/score";

function plainSentence(c: Commitment): string {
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

  if (!parsed) return null;

  const visible = parsed.commitments.filter((_, i) => !removed.includes(i));

  const remove = (i: number) => {
    setRemoved((prev) => [...prev, i]);
    const nextCommitments = parsed.commitments.filter((_, j) => j !== i);
    setParsed(ruleText, { commitments: nextCommitments, unsupported: parsed.unsupported });
  };

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-2">Did we understand you?</h1>
      <p className="mb-4 text-sm">Plain sentences of what we understood. Tap one to remove it.</p>
      {parsed.unsupported.length > 0 && (
        <ul className="mb-4">
          {parsed.unsupported.map((u, i) => (
            <li key={i} className="text-sm">Not tested: {u}</li>
          ))}
        </ul>
      )}
      <ul className="flex flex-col gap-2 mb-4">
        {visible.map((c, i) => (
          <li key={i} className="border-2 border-ink rounded-lg p-3 flex justify-between items-start gap-2">
            <span>{plainSentence(c)}</span>
            <button
              onClick={() => remove(i)}
              className="text-sm underline shrink-0"
              aria-label="Remove this point"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="mb-4">Nothing left to test. Add a rule or use the checklist.</p>
      )}
      <button
        onClick={() => router.push("/results")}
        className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
        style={{ minHeight: 48 }}
      >
        See results
      </button>
      <Link href="/test" className="block mt-3 text-center underline">
        Back to typing
      </Link>
    </main>
  );
}
