import type { ParsedRule } from "@/lib/engine/score"

export function builtInCommitments(): ParsedRule {
  return {
    commitments: [
      { kind: "verify_first", before: ["SHARE_CODE", "ENTER_OWN_CODE", "ENTER_PIN_PAY", "ENTER_PIN_RECEIVE", "INSTALL_APP", "SHARE_SCREEN", "OPEN_LINK", "CALL_UNKNOWN_NUMBER", "SEND_MONEY", "STAY_ON_CALL", "DIAL_CODE"] },
      { kind: "never", actions: ["CALL_UNKNOWN_NUMBER"], when: "always" },
    ],
    unsupported: [],
  }
}
