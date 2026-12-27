"use client";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { t, type Lang } from "@/lib/i18n";

const LoopholeScene = dynamic(
  () => import("@/components/scene/LoopholeScene").then((mod) => mod.LoopholeScene),
  { ssr: false, loading: () => null }
);

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const reducedMotion = useReducedMotion();
  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-5 py-4 flex justify-between items-center border-b border-ink/10 bg-white/70 backdrop-blur-sm">
        <span className="font-bold text-xl tracking-tight">{t(lang, "appName")}</span>
        <div className="flex items-center gap-3">
          <Link href="/about" className="text-sm underline underline-offset-4 hover:text-amber transition-colors">
            {lang === "hi" ? "जानकारी" : "About"}
          </Link>
          <div className="flex gap-1.5">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${lang === "en" ? "border-ink bg-ink text-background" : "border-ink/30 text-ink bg-white"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${lang === "hi" ? "border-ink bg-ink text-background" : "border-ink/30 text-ink bg-white"}`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </header>
      <section className="flex-1 flex flex-col items-center justify-center px-5 py-8 text-center gap-5">
        <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-amber/20 text-ink border border-amber/40">
          {lang === "hi" ? "स्कैम नियम जांच · EN / हिंदी / मराठी" : "Scam Rule Stress-Test · EN / हिंदी / मराठी"}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold max-w-md leading-tight">{t(lang, "tagline")}</h1>
        <p className="text-base sm:text-lg max-w-md text-ink/80">{t(lang, "ruleLabel")}</p>
        <Link
          href="/test"
          className="bg-amber text-ink font-bold px-8 py-3.5 rounded-full text-lg shadow-sm hover:brightness-95 active:scale-[0.98] transition-all inline-flex items-center justify-center"
          style={{ minHeight: 48 }}
        >
          {t(lang, "testButton")}
        </Link>
        <div className="bg-white border border-ink/15 rounded-2xl p-4 shadow-sm mt-1">
          {!reducedMotion ? (
            <LoopholeScene className="w-48 h-48" role="img" aria-label="A phone inside a ring of 8 gates; a small dot passes one gate" />
          ) : (
            <svg
              viewBox="0 0 200 200"
              className="w-48 h-48"
              role="img"
              aria-label="A phone inside a ring of 8 gates; a small dot passes one gate"
            >
              <circle cx="100" cy="100" r="80" fill="none" stroke="#14213d" strokeWidth="4" />
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 45 * Math.PI) / 180;
                const x1 = 100 + 68 * Math.cos(angle);
                const y1 = 100 + 68 * Math.sin(angle);
                return <rect key={i} x={x1 - 4} y={y1 - 14} width="8" height="28" fill="#14213d" />;
              })}
              <rect x="90" y="80" width="20" height="40" rx="4" fill="none" stroke="#ffb000" strokeWidth="3" />
              <circle cx="100" cy="100" r="6" fill="#ffb000" />
            </svg>
          )}
        </div>
        <p className="text-sm text-ink/70 max-w-sm">{t(lang, "disclaimer")}</p>
      </section>
    </main>
  );
}
