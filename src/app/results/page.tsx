"use client";

import Link from "next/link";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import { ATTACKS } from "@/lib/engine/attacks";
import { TASKS } from "@/lib/engine/tasks";
import { attackStopped, taskPossible } from "@/lib/engine/score";

const SvgIcon = ({ ok }: { ok: boolean }) => (
  <span
    aria-hidden
    className={`inline-block w-5 h-5 rounded-full text-center text-white text-sm font-bold leading-5 shrink-0 ${ok ? "bg-pass" : "bg-fail"}`}
  >
    {ok ? "✓" : "✗"}
  </span>
);

export default function ResultsPage() {
  const { parsed, reset } = useStore();
  useRedirectIfNoState();

  if (!parsed) return null;

  const stopped = ATTACKS.filter((a) => attackStopped(parsed.commitments, a));
  const possible = TASKS.filter((t) => taskPossible(parsed.commitments, t));

  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-2">Results</h1>
      <p className="text-lg mb-1">
        This rule stops {stopped.length} of these 8 patterns.
      </p>
      <p className="text-lg mb-1">
        {possible.length} of 4 normal tasks are still possible.
      </p>
      <p className="text-sm mb-4">Passing these tests does not make anyone scam-proof.</p>

      <section className="mb-6">
        <h2 className="font-bold text-lg mb-2">Scam patterns</h2>
        <ul className="flex flex-col gap-2">
          {ATTACKS.map((a) => {
            const ok = stopped.includes(a);
            return (
              <li key={a.id} className="border-2 border-ink rounded-lg p-3 flex items-center gap-2">
                <SvgIcon ok={ok} />
                <span>
                  {a.id}: {a.pattern}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="font-bold text-lg mb-2">Normal tasks</h2>
        <ul className="flex flex-col gap-2">
          {TASKS.map((t) => {
            const ok = possible.includes(t);
            return (
              <li key={t.id} className="border-2 border-ink rounded-lg p-3 flex items-center gap-2">
                <SvgIcon ok={ok} />
                <span>
                  {t.id}: {t.task}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex flex-col gap-2 mt-6">
        <Link href="/improve" className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg text-center" style={{ minHeight: 48 }}>
          Improve my rule
        </Link>
        <Link href="/practice" className="bg-ink text-background font-bold px-6 py-3 rounded-full text-lg text-center" style={{ minHeight: 48 }}>
          Practice a call
        </Link>
        <button onClick={reset} className="underline text-base text-center">
          Start over
        </button>
      </div>
    </main>
  );
}
