# Loophole

Test your family's scam rule before a scammer does.

**ForgeHacks December 2026 · AI + Cybersecurity track · Deadline: 27 December 2026**

## Problem

Families pass down short safety rules like "Never share your OTP." But a scam can follow that rule and still succeed — for example, by asking the person to approve a payment request. People cannot see the gaps in their own rule. Loophole tests the rule a person carries in their head, not the message a scammer sends.

## Demo (20 seconds)

Type your family's rule → see which of 8 scam patterns it stops → see whether 4 normal tasks still work → improve it → practise a call.

[Demo image placeholder — screenshot of the results page showing 8 attack cards and 4 task cards with pass/fail icons]

## How it works

1. **You type a rule** in English, Hindi, or Marathi (under 500 characters).
2. **AI reads the rule** into plain commitments — "never share an OTP," "verify first before entering PIN," etc. Numbers, emails, and UPI IDs are replaced with `[hidden]` before the AI call. The AI never decides a score.
3. **Fixed code decides pass or fail** — a deterministic engine checks the commitments against 8 scam patterns (A1–A8) and 4 normal tasks (N1–N4) using PRD §4.5 matching logic.
4. **You confirm** what was understood — each commitment is shown as a plain sentence, removable. Parts the system can't express are listed as "not tested."
5. **Results** — attacks stopped (of 8) and normal tasks still possible (of 4), with pass/fail icons and colours.
6. **Improve** — see a suggested better rule with its score, confirm before using it.
7. **Practise** — a 3-turn tap-to-choose chat for the first attack your rule failed to stop. Ends with the safe action and the 1930 helpline.

### AI reads, code decides

```
┌─────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   Your rule │────→│   AI (Groq)      │────→│   Commitments   │
│  (text)     │     │  reads language  │     │  (JSON schema)  │
└─────────────┘      └──────────────────┘      └────────┬────────┘
                                                        │
                                                        ▼
                                              ┌─────────────────┐
                                              │ Deterministic   │
                                              │ engine (code)   │
                                              │ decides score   │
                                              └────────┬────────┘
                                                        │
                                                        ▼
                                              ┌─────────────────┐
                                              │ Results: pass/f │
                                              │ per attack/task │
                                              └─────────────────┘
```

## Run steps

```bash
# 1. Clone
git clone https://github.com/rudrakhairnar16-bit/Loophole.git
cd Loophole

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local
# Add your GROQ_API_KEY and GROQ_MODEL to .env.local

# 4. Run the dev server
npm run dev

# 5. Open http://localhost:3000 on a phone at 360 px width
```

## Test results

| Measure | Target | Result |
|---------|--------|--------|
| Engine tests (§4.6 worked examples) | 100% | 5/5 pass |
| AI reading accuracy vs visible fixtures | Report real number | Run `npx vitest run tests/ai/accuracy.test.ts` |
| Lighthouse accessibility | 95+ | Pending audit |
| Time from typing a rule to results | < 10 s on mobile data | Not yet measured |

Run the engine tests:
```bash
npx vitest run tests/engine/score.test.ts
```

Run the e2e flow test:
```bash
npx playwright test tests/e2e/flow.spec.ts
```

## Limits

- This is a test, not a guarantee. Passing these tests does not make anyone scam-proof.
- It cannot see a live call or a real message.
- It only understands what it can express; other parts are listed as "not tested."
- The AI reads and writes language — it never decides a score.
- If the AI is unavailable, a checklist path works without it.

## Privacy

- Your rule text is never stored. It lives in memory and sessionStorage only during your visit.
- Numbers, emails, and UPI IDs are replaced with `[hidden]` before any AI call. Do not type names or numbers.
- Rule text is sent to the AI provider (Groq). No logging or storage by this app.
- No analytics or trackers.
- Practice content never contains working links, real numbers (except 1930), or real brand logos.

## AI tools used for building

- **Claude Code** (Anthropic) — implementation, refactoring, test writing, README draft
- **Groq** (llama-3.1-8b-instant) — AI rule reading in production (`read-rule` and `improve-rule` API routes)
- No code was copied from older projects; the engine and scoring logic were written fresh per PRD §4.5.

## Credits

- Owner: Rudra Khairnar
- India cyber fraud helpline: **1930**
- Font: Mukta (Google Fonts)
- Icons/labels: plain text plus colour — no emoji as icons

## What comes next

- [ ] Record real accuracy against Groq (§4.9)
- [ ] Hindi string check before release (§7)
- [ ] Phone testing on a real low-cost Android at 360 px, slow network (§13)
- [ ] 5 user tests, results reported honestly (§13)
- [ ] Accessibility audit — Lighthouse 95+ (§5)
- [ ] Demo video (~2 minutes) and Devpost submission by 6 PM IST 27 Dec 2026 (§14)

## Definition of done (§15)

- [ ] Live link works in a private window on a phone
- [ ] All tests pass and the §4.6 table matches
- [ ] Works with the AI turned off (checklist path)
- [ ] No keys in the repo
- [ ] Every number in the README and video was measured
- [ ] Devpost submission confirmed

---

*Built for ForgeHacks December 2026 · AI + Cybersecurity track*
