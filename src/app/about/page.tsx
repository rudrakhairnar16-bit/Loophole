import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-md mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold mb-4">About Loophole</h1>

      <h2 className="font-bold text-lg mb-1">How it works</h2>
      <p className="mb-4">
        You type a safety rule. An AI reads it into plain commitments. Fixed code then checks
        it against 8 scam patterns and 4 normal tasks and decides pass or fail. The AI never
        decides a score.
      </p>

      <h2 className="font-bold text-lg mb-1">Limits</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>This is a test, not a guarantee. Passing these tests does not make anyone scam-proof.</li>
        <li>It cannot see a live call or a real message.</li>
        <li>It only understands what it can express; other parts are listed as not tested.</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">Privacy</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>Your rule text is never stored.</li>
        <li>Numbers, emails and UPI IDs are replaced with [hidden] before any AI call.</li>
        <li>No analytics or trackers.</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">AI use</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>The AI reads and writes language. It does not score.</li>
        <li>If the AI is unavailable, a checklist path works without it.</li>
      </ul>

      <h2 className="font-bold text-lg mb-1">Helpline</h2>
      <p className="text-lg mb-4">Call 1930 (India, cyber fraud helpline).</p>

      <Link href="/test" className="bg-amber text-ink font-bold px-6 py-3 rounded-full text-lg w-full block text-center" style={{ minHeight: 48 }}>
        Test our rule
      </Link>
    </main>
  );
}
