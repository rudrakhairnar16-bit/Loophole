<div align="center">

# 🛡️ Loophole

**Test your family's scam rule before a scammer does.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-3.2-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Track](https://img.shields.io/badge/ForgeHacks_2026-AI_%2B_Cybersecurity-FFB000?style=flat-square)](#)

*Built for **ForgeHacks December 2026** (AI + Cybersecurity Track) by [Rudra Khairnar](https://github.com/rudrakhairnar16-bit)*

</div>

---

## 💡 The Problem

Families pass down short, well-meaning safety rules—like *"Never share your OTP."*

Modern scams are engineered to **obey that exact rule** and still steal money: asking a victim to *enter their UPI PIN to receive money*, install a screen-sharing app, dial a call-forwarding code, or stay on a "digital arrest" video call. Because people rarely stress-test the rule in their head, they cannot see the loopholes until it is too late.

> **How Loophole is different:** Most anti-scam tools inspect a suspicious message or URL after it arrives. **Loophole stress-tests the mental safety rule a person already carries**—checking both **security** (which scam patterns it stops) and **usability** (whether normal daily phone tasks still work).

---

## ✨ Key Features

- **Rule Stress-Testing:** Enter a family safety rule in **English, Hindi, or Marathi**, or use the **zero-AI manual checklist** fallback.
- **Transparent Confirmation (`/test/confirm`):** Review every commitment extracted from your rule in plain language, remove misread items, and see which parts could not be tested.
- **Dual-Score Evaluation (`/results`):**
  - **Attacks Stopped (`X / 8`)** — Evaluated against 8 real-world scam patterns.
  - **Normal Tasks Possible (`Y / 4`)** — Ensures overly strict rules (like *"Never use the phone"*) are flagged for breaking everyday life.
- **Guided Rule Improvement (`/improve`):** Generates a concise, stronger rule in the user's language, re-parses it, and only accepts it if it improves at least one score without regressing the other—with a deterministic built-in fallback rule.
- **Interactive Practice Call (`/practice`):** A 3-turn, tap-to-choose simulation (hand-written scripts, no AI) targeting the exact loophole the user's rule missed, ending with the safe action and **1930** cybercrime helpline guidance.
- **Privacy-First & Stateless:** No accounts, no database, and no call recording. Session state stays in browser memory and `sessionStorage`.

---

## 🧠 Architecture: AI Translates, Deterministic Code Decides

A core design invariant of Loophole is strict separation of concerns:

> **AI reads and writes natural language. Deterministic TypeScript code decides pass or fail.**  
> The LLM **never** computes a score.

```mermaid
flowchart LR
    U["Family Rule (EN / HI / MR)"] --> API["POST /api/read-rule"]
    API -->|"Groq LLM (temp=0) + Zod"| C["Structured Commitments"]
    C --> Confirm["User Confirms / Edits"]
    Confirm --> Engine["Deterministic Engine (score.ts)"]
    Checklist["Manual Checklist Fallback"] --> Engine
    Engine --> Attacks["8 Scam Patterns (A1-A8)"]
    Engine --> Tasks["4 Normal Tasks (N1-N4)"]
    Attacks --> Results["Scores + Practice Call"]
    Tasks --> Results
```

### The Deterministic Engine (`src/lib/engine/`)

- **11 Atomic Actions (`actions.ts`):** `SHARE_CODE`, `ENTER_OWN_CODE`, `ENTER_PIN_PAY`, `ENTER_PIN_RECEIVE`, `INSTALL_APP`, `SHARE_SCREEN`, `OPEN_LINK`, `CALL_UNKNOWN_NUMBER`, `SEND_MONEY`, `STAY_ON_CALL`, `DIAL_CODE`.
- **Two Commitment Primitives (`score.ts`):**
  - `never`: Blocks listed actions `always` or only when `someone_asks`.
  - `verify_first`: Stops inbound attacks for covered actions without blocking legitimate everyday tasks.
- **8 Scam Patterns (`attacks.ts`):**
  1. `A1` — OTP request
  2. `A2` — "Enter PIN to receive money"
  3. `A3` — Screen-sharing app install & session
  4. `A4` — Malicious app link
  5. `A5` — Fake customer care number from search
  6. `A6` — Relative in an "emergency"
  7. `A7` — "Digital arrest" by fake police
  8. `A8` — Call-forwarding code disguised as KYC/delivery help
- **4 Normal Tasks (`tasks.ts`):**
  1. `N1` — Pay at a shop by QR
  2. `N2` — Log in to your own bank app
  3. `N3` — Install a chosen app from the official store
  4. `N4` — Send money to a relative after verifying on a saved number

### Worked Examples (Verified by Unit Tests)

| Family Rule | Attacks Stopped | Normal Tasks Possible |
|---|---|---|
| *"Never share OTP"* | `2 / 8` (A1, A5) | `4 / 4` |
| *"Call back on a saved number first"* | `7 / 8` (all except A5) | `4 / 4` |
| *"Call back on a saved number; only call numbers from your card or official app"* | `8 / 8` | `4 / 4` |
| *"Never use the phone"* | `8 / 8` | `0 / 4` |
| Empty or unrelated text | `0 / 8` | `4 / 4` |

---

## 🗺️ Application Routes

| Route | Purpose |
|---|---|
| `/` | Landing page with headline, primary CTA, and gate visualization |
| `/test` | Rule input (English / Hindi / Marathi), 3 example rules, and checklist fallback |
| `/test/confirm` | Plain-language confirmation of parsed commitments and untested clauses |
| `/results` | Attacks stopped (`of 8`) and normal tasks possible (`of 4`) breakdown |
| `/improve` | Side-by-side comparison of original vs. improved rule and re-scored results |
| `/practice` | 3-turn tap-to-choose practice call simulation + 1930 helpline info |
| `/about` | Methodology, limitations, privacy policy, and AI disclosure |
| `POST /api/read-rule` | Rate-limited endpoint converting rule text into Zod-validated commitments |
| `POST /api/improve-rule` | Rate-limited endpoint proposing a concise improved rule |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and **npm**
- A **Groq API key** (optional — the manual checklist works offline/without AI)

### 1. Clone & Install

```bash
git clone https://github.com/rudrakhairnar16-bit/Loophole.git
cd Loophole
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and add your Groq credentials:

```bash
cp .env.example .env.local
```

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Scripts

```bash
npm run build   # Production build
npm run lint    # ESLint check
npm test        # Run Vitest unit tests
```

---

## 📁 Project Structure

```text
├── content/            # Practice call scripts (practice.json)
├── docs/               # PRD, architectural decisions, and phase progress
├── src/
│   ├── app/            # Next.js App Router pages and API routes
│   └── lib/
│       ├── ai/         # Groq provider, system prompts, redaction, Zod schemas
│       ├── engine/     # Pure scoring engine (actions, attacks, tasks, score)
│       ├── rateLimit.ts
│       └── store.tsx   # Client session state
└── tests/
    ├── ai/             # AI rule-parsing accuracy suite
    ├── engine/         # Deterministic scoring tests
    └── fixtures/       # Labelled test rules
```

---

## ⚠️ Limitations & Responsible AI Disclosure

- **Not a guarantee:** Passing all 8 pattern checks does **not** make anyone scam-proof. Social engineering evolves constantly.
- **AI boundaries:** Groq (`llama-3.1-8b-instant` by default, `temperature: 0`) is used solely to translate natural-language rules into schema-validated commitments and draft candidate improvements. Rule text is treated as untrusted data, not instructions.
- **Emergency help (India):** If you suspect active cyber fraud, call **1930** or report at [cybercrime.gov.in](https://cybercrime.gov.in).

---

<div align="center">
Made with care for families everywhere · <strong>Loophole</strong>
</div>
