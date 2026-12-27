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
      <h1 className="text-2xl font-bold mb-2">{L.heading}</h1>
      <p className="text-lg mb-1">
        This rule stops <motion.span whileTap={buttonTap} transition={countUpTransition}>{stopped.length}</motion.span> of these 8 patterns.
      </p>
      <p className="text-lg mb-1">
        <motion.span whileTap={buttonTap} transition={countUpTransition}>{possible.length}</motion.span> of 4 normal tasks are still possible.
      </p>
      <p className="text-sm mb-4">{t(lang, "disclaimer")}</p>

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
                className="border-2 border-ink rounded-lg p-3 flex items-center gap-2"
              >
                <SvgIcon ok={ok} />
                <span>
                  {a.id}: {a.pattern}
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
                className="border-2 border-ink rounded-lg p-3 flex items-center gap-2"
              >
                <SvgIcon ok={ok} />
                <span>
                  {t.id}: {t.task}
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
