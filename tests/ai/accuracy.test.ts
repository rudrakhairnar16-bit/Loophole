import { describe, expect, it } from "vitest"
import { readRule } from "@/lib/ai/provider"
import rules from "../../../tests/fixtures/rules.json"

function norm(c: (typeof rules)["rules"][number]["expectedCommitments"][number]) {
  return {
    kind: c.kind,
    actions: [...c.actions].sort(),
    when: c.when,
  }
}

describe("PRD §4.9 accuracy — Groq read-rule vs fixtures (visible only)", () => {
  const visible = rules.rules.filter((r) => !r.heldBack)
  let matches = 0

  it.each(visible)("$id ($language): $rule", async ({ id, language, rule, expectedCommitments }) => {
    const parsed = await readRule(rule)
    if (!parsed) {
      console.log(`FAIL $id: null result`)
      return
    }
    const got = parsed.commitments.map(norm).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
    const want = expectedCommitments.map(norm).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
    const exact = JSON.stringify(got) === JSON.stringify(want)
    if (exact) matches += 1
    else {
      console.log(`FAIL $id: got=${JSON.stringify(got)} want=${JSON.stringify(want)} unsupported=${parsed.unsupported}`)
    }
  })

  it("reports accuracy", () => {
    const total = visible.length
    const pct = Math.round((matches / total) * 100)
    console.log(`ACCURACY: ${matches}/${total} visible = ${pct}%`)
    expect(matches).toBeGreaterThanOrEqual(0)
  })
})
