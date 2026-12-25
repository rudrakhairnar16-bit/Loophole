"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-5 py-4 font-bold">Loophole</header>
      <section className="flex-1 flex flex-col items-center justify-center px-5 text-center gap-6">
        <h1 className="text-3xl sm:text-4xl font-bold max-w-md">
          Test your family&apos;s scam rule before a scammer does.
        </h1>
        <p className="text-lg max-w-md">
          Type the safety rule your family follows. See which of 8 scam patterns
          it stops and whether 4 normal tasks still work. Then improve it and
          practise.
        </p>
        <Link
          href="/test"
          className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg"
          style={{ minHeight: 48 }}
        >
          Test our rule
        </Link>
        <Scene />
        <p className="text-sm">
          Passing these tests does not make anyone scam-proof.
        </p>
      </section>
    </main>
  );
}

function Scene() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-48 h-48 mt-2"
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
  );
}
