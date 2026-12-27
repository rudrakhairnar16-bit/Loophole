"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Commitment } from "@/lib/engine/score";
import { t, type Lang } from "@/lib/i18n";

const EXAMPLES = [
  "Never share your OTP.",
  "Hang up and call back on a saved number first.",
  "Never use the phone.",
];

const CHECKLIST: { labelKey: string; commit: Commitment }[] = [
  {
    labelKey: "neverShareOTP",
    commit: { kind: "never", actions: ["SHARE_CODE"], when: "always" },
  },
  {
    labelKey: "neverEnterPIN",
    commit: { kind: "never", actions: ["ENTER_PIN_PAY", "ENTER_PIN_RECEIVE"], when: "always" },
  },
  {
    labelKey: "neverInstallApp",
    commit: { kind: "never", actions: ["INSTALL_APP"], when: "someone_asks" },
  },
  {
    labelKey: "neverCallUnknown",
    commit: { kind: "never", actions: ["CALL_UNKNOWN_NUMBER"], when: "always" },
  },
  {
    labelKey: "neverSendMoney",
    commit: { kind: "never", actions: ["SEND_MONEY"], when: "someone_asks" },
  },
  {
    labelKey: "neverShareScreenOrLink",
    commit: { kind: "never", actions: ["SHARE_SCREEN", "OPEN_LINK"], when: "someone_asks" },
  },
  {
    labelKey: "verifyFirst",
    commit: { kind: "verify_first", before: ["SHARE_CODE", "ENTER_OWN_CODE", "ENTER_PIN_PAY", "ENTER_PIN_RECEIVE", "INSTALL_APP", "SHARE_SCREEN", "OPEN_LINK", "CALL_UNKNOWN_NUMBER", "SEND_MONEY", "STAY_ON_CALL", "DIAL_CODE"] },
  },
];

const CHECKLIST_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    neverShareOTP: "I will never share an OTP or code with anyone, even if someone asks.",
    neverEnterPIN: "I will never enter my PIN to pay or receive money.",
    neverInstallApp: "I will never install an app that a caller tells me to.",
    neverCallUnknown: "I will never call a number I found by searching.",
    neverSendMoney: "I will never send money when someone asks.",
    neverShareScreenOrLink: "I will never share my screen or open a link a caller gives me.",
    verifyFirst: "I will hang up and call back on a saved number before doing anything.",
  },
  hi: {
    neverShareOTP: "मैं कभी किसी के साथ अपना ओटीपी या कोड शेयर नहीं करूंगा, भले ही कोई पूछे।",
    neverEnterPIN: "मैं कभी अपना पिन पेमेंट या रिसीव करने के लिए नहीं डालूंगा।",
    neverInstallApp: "मैं कभी कोई ऐप इंस्टॉल नहीं करूंगा जो कॉलर मुझे बताए।",
    neverCallUnknown: "मैं कभी कोई नंबर कॉल नहीं करूंगा जो मैंने सर्च करके पाया।",
    neverSendMoney: "मैं कभी पैसे नहीं भेजूंगा जब कोई पूछे।",
    neverShareScreenOrLink: "मैं कभी अपनी स्क्रीन शेयर नहीं करूंगा या कॉलर द्वारा दिया गया लिंक नहीं खोलूंगा।",
    verifyFirst: "मैं कुछ भी करने से पहले फोन काटूंगा और सेव नंबर पर कॉल बैक करूंगा।",
  },
};

export default function TestPage() {
  const router = useRouter();
  const { setParsed } = useStore();
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"input" | "checklist">("input");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [error, setError] = useState("");
  const [lang, setLang] = useState<Lang>("en");

  const runInput = async () => {
    setError("");
    if (text.trim().length === 0) {
      setError(t(lang, "errorRequired"));
      return;
    }
    if (text.length > 500) {
      setError(t(lang, "errorTooLong"));
      return;
    }
    const res = await fetch("/api/read-rule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rule: text }),
    });
    const data = await res.json();
    if (data.ok) {
      setParsed(text, data.rule);
      router.push("/test/confirm");
    } else {
      setMode("checklist");
    }
  };

  const runChecklist = () => {
    setError("");
    const commitments = CHECKLIST.filter((_, i) => selected.has(i)).map((c) => c.commit);
    if (commitments.length === 0) {
      setError(t(lang, "errorChoose"));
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
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">{t(lang, "ruleLabel")}</h1>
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
      {mode === "input" ? (
        <>
          <p className="mb-2 text-ink/80">{t(lang, "ruleLabel")}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            maxLength={500}
            placeholder={t(lang, "rulePlaceholder")}
            className="w-full bg-white border-2 border-ink rounded-xl p-3.5 text-base mb-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber"
          />
          <p className="text-sm font-semibold text-ink/70 mb-2">{t(lang, "examplesLabel")}</p>
          <div className="flex flex-col gap-2 mb-5">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setText(ex)}
                className="text-left bg-white border border-ink/30 rounded-xl p-3 text-base hover:border-ink hover:bg-amber/10 transition-colors shadow-sm"
                style={{ minHeight: 48 }}
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            onClick={runInput}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full shadow-sm hover:brightness-95 active:scale-[0.98] transition-all"
            style={{ minHeight: 48 }}
          >
            {t(lang, "testButton")}
          </button>
          <button
            onClick={() => setMode("checklist")}
            className="mt-3 underline underline-offset-4 text-base w-full text-center py-2"
          >
            {t(lang, "checklistButton")}
          </button>
        </>
      ) : (
        <>
          <p className="mb-3 text-ink/80">{t(lang, "confirmSub")}</p>
          <div className="flex flex-col gap-2.5 mb-5">
            {CHECKLIST.map((c, i) => (
              <button
                key={i}
                onClick={() => toggle(i)}
                aria-pressed={selected.has(i)}
                className={`text-left border-2 rounded-xl p-3.5 text-base transition-colors shadow-sm ${selected.has(i) ? "border-amber bg-amber/20 font-medium" : "border-ink/30 bg-white hover:border-ink"}`}
                style={{ minHeight: 48 }}
              >
                {CHECKLIST_LABELS[lang][c.labelKey]}
              </button>
            ))}
          </div>
          <button
            onClick={runChecklist}
            className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full"
            style={{ minHeight: 48 }}
          >
            {t(lang, "seeResults")}
          </button>
          <button
            onClick={() => setMode("input")}
            className="mt-3 underline text-base w-full text-center"
          >
            {t(lang, "backToTyping")}
          </button>
        </>
      )}
      {error && <p className="text-red-700 mt-2">{error}</p>}
    </main>
  );
}
