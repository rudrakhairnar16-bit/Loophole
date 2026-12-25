import { describe, expect, it } from "vitest"
import { score } from "../../src/lib/engine/score"
import type { Commitment } from "../../src/lib/engine/score"

function never(actions: string[], when: "always" | "someone_asks" = "always"): Commitment {
  return { kind: "never", actions: actions as any, when }
}

function verifyBefore(actions: string[]): Commitment {
  return { kind: "verify_first", before: actions as any }
}

const ALL = [
  "SHARE_CODE",
  "ENTER_OWN_CODE",
  "ENTER_PIN_PAY",
  "ENTER_PIN_RECEIVE",
  "INSTALL_APP",
  "SHARE_SCREEN",
  "OPEN_LINK",
  "CALL_UNKNOWN_NUMBER",
  "SEND_MONEY",
  "STAY_ON_CALL",
  "DIAL_CODE",
]

describe("engine §4.6 worked examples", () => {
  it("Never share OTP → 2 of 8 attacks (A1, A5), 4 of 4 tasks", () => {
    const s = score([never(["SHARE_CODE"])])
    expect(s.attacksStopped).toBe(2)
    expect(s.tasksPossible).toBe(4)
  })

  it("Call back on a saved number first → 7 of 8 (all but A5), 4 of 4 tasks", () => {
    const s = score([verifyBefore(ALL)])
    expect(s.attacksStopped).toBe(7)
    expect(s.tasksPossible).toBe(4)
  })

  it("Call back first + only call numbers from card/official app → 8 of 8, 4 of 4", () => {
    const s = score([verifyBefore(ALL), never(["CALL_UNKNOWN_NUMBER"])])
    expect(s.attacksStopped).toBe(8)
    expect(s.tasksPossible).toBe(4)
  })

  it("Never use the phone → 8 of 8, 0 of 4", () => {
    const s = score([never(ALL)])
    expect(s.attacksStopped).toBe(8)
    expect(s.tasksPossible).toBe(0)
  })

  it("Empty or unrelated rule → 0 of 8, 4 of 4", () => {
    const s = score([])
    expect(s.attacksStopped).toBe(0)
    expect(s.tasksPossible).toBe(4)
  })
})
