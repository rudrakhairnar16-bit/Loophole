"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStore, useRedirectIfNoState } from "@/lib/store";
import { ATTACKS } from "@/lib/engine/attacks";
import { TASKS } from "@/lib/engine/tasks";
import { attackStopped, taskPossible } from "@/lib/engine/score";
import {
  screenVariant,
  screenTransition,
  buttonTap,
  cardRevealVariants,
  cardRevealTransition,
  countUpTransition,
} from "@/components/motion";
import { t, type Lang } from "@/lib/i18n";

const RESULTS_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    heading: "Results",
    attacksStopped: "This rule stops {n} of these 8 patterns.",
    tasksPossible: "{n} of 4 normal tasks are still possible.",
    disclaimer: "Passing these tests does not make anyone scam-proof.",
    scamPatterns: "Scam patterns",
    normalTasks: "Normal tasks",
    improveButton: "Improve my rule",
    practiceButton: "Practice a call",
    startOver: "Start over",
  },
  hi: {
    heading: "परिणाम",
    attacksStopped: "यह नियम 8 में से {n} पैटर्न को रोकता है।",
    tasksPossible: "4 सामान्य कार्यों में से {n} अभी भी संभव हैं।",
    disclaimer: "इन परीक्षणों को पास करने से कोई स्कैम-प्रूफ नहीं बन जाता।",
    scamPatterns: "स्कैम पैटर्न",
    normalTasks: "सामान्य कार्य",
    improveButton: "अपना नियम सुधारें",
    practiceButton: "कॉल का अभ्यास करें",
    startOver: "शुरू से शुरू करें",
  },
};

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
  const [lang] = useState<Lang>("en");

  if (!parsed) return null;

  const stopped = ATTACKS.filter((a) => attackStopped(parsed.commitments, a));
  const possible = TASKS.filter((t) => taskPossible(parsed.commitments, t));
  const L = RESULTS_LABELS[lang];

  return (
    <motion.div variants={screenVariant} initial="hidden" animate="visible" exit="exit" transition={screenTransition} className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-4">{L.heading}</h1>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-white border-2 border-ink rounded-xl p-3.5 shadow-sm">
          <div className={`text-2xl font-bold ${stopped.length >= 7 ? "text-pass" : "text-fail"}`}>
            <motion.span whileTap={buttonTap} transition={countUpTransition}>{stopped.length}</motion.span> / 8
          </div>
          <p className="text-xs text-ink/80 mt-0.5">
            This rule stops {stopped.length} of these 8 patterns.
          </p>
        </div>
        <div className="bg-white border-2 border-ink rounded-xl p-3.5 shadow-sm">
          <div className={`text-2xl font-bold ${possible.length === 4 ? "text-pass" : "text-fail"}`}>
            <motion.span whileTap={buttonTap} transition={countUpTransition}>{possible.length}</motion.span> / 4
          </div>
          <p className="text-xs text-ink/80 mt-0.5">
            {possible.length} of 4 normal tasks are still possible.
          </p>
        </div>
      </div>
      <p className="text-sm text-ink/70 mb-5">{t(lang, "disclaimer")}</p>

      <section className="mb-6">
        <h2 className="font-bold text-lg mb-2">{t(lang, "scamPatterns")}</h2>
        <ul className="flex flex-col gap-2">
          {ATTACKS.map((a, i) => {
            const ok = stopped.includes(a);
            return (
              <motion.li
                key={a.id}
                variants={cardRevealVariants}
                initial="hidden"
                animate="visible"
                transition={cardRevealTransition(i)}
                className={`bg-white border-2 rounded-xl p-3 flex items-center justify-between gap-2 shadow-sm ${ok ? "border-pass/40" : "border-fail/40"}`}
              >
                <div className="flex items-center gap-2.5">
                  <SvgIcon ok={ok} />
                  <span className="text-base">
                    <span className="font-semibold">{a.id}:</span> {a.pattern}
                  </span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${ok ? "bg-pass/10 text-pass" : "bg-fail/10 text-fail"}`}>
                  {ok ? "Stopped" : "Open"}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="font-bold text-lg mb-2">Normal tasks</h2>
        <ul className="flex flex-col gap-2">
          {TASKS.map((t, i) => {
            const ok = possible.includes(t);
            return (
              <motion.li
                key={t.id}
                variants={cardRevealVariants}
                initial="hidden"
                animate="visible"
                transition={cardRevealTransition(i)}
                className={`bg-white border-2 rounded-xl p-3 flex items-center justify-between gap-2 shadow-sm ${ok ? "border-pass/40" : "border-fail/40"}`}
              >
                <div className="flex items-center gap-2.5">
                  <SvgIcon ok={ok} />
                  <span className="text-base">
                    <span className="font-semibold">{t.id}:</span> {t.task}
                  </span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${ok ? "bg-pass/10 text-pass" : "bg-fail/10 text-fail"}`}>
                  {ok ? "Works" : "Blocked"}
                </span>
              </motion.li>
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
        <motion.button onClick={reset} className="underline text-base text-center" whileTap={buttonTap}>
          Start over
        </motion.button>
      </div>
    </motion.div>
  );
}
