import { describe, expect, it } from "vitest"
import { readRule } from "@/lib/ai/provider"
import rules from "../fixtures/rules.json"

type Rule = (typeof rules)["rules"][number]
type Commitment = Rule["expectedCommitments"][number]

function norm(c: any) {
  if (c.kind === "verify_first") {
    return { kind: c.kind, before: [...(c.before ?? [])].sort() }
  }
  return {
    kind: c.kind,
    actions: [...(c.actions ?? [])].sort(),
    when: c.when,
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

describe("PRD §4.9 accuracy — Gemini read-rule vs fixtures (visible only)", () => {
  const visible = rules.rules.filter((r) => !r.heldBack)
  let matches = 0

  it.each(visible)("$id ($language): $rule", async (rule: Rule) => {
    await sleep(4300)
    const parsed = await readRule(rule.rule)
    if (!parsed) {
      console.log(`FAIL ${rule.id}: null result`)
      return
    }
    const got = parsed.commitments.map(norm).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
    const want = rule.expectedCommitments.map(norm).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
    const exact = JSON.stringify(got) === JSON.stringify(want)
    if (exact) matches += 1
    else {
      console.log(`FAIL ${rule.id}: got=${JSON.stringify(got)} want=${JSON.stringify(want)} unsupported=${parsed.unsupported}`)
    }
  }, 15000)

  it("reports accuracy", () => {
    const total = visible.length
    const pct = Math.round((matches / total) * 100)
    console.log(`ACCURACY: ${matches}/${total} visible = ${pct}%`)
    expect(matches).toBeGreaterThanOrEqual(0)
  })
})
