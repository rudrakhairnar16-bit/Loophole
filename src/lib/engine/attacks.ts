import type { Action } from "./actions"

export interface Step {
  action: Action
  asked: boolean
}

export interface Attack {
  id: string
  pattern: string
  inbound: boolean
  steps: Step[]
}

export const ATTACKS: Attack[] = [
  { id: "A1", pattern: "OTP request", inbound: true, steps: [{ action: "SHARE_CODE", asked: true }] },
  { id: "A2", pattern: '“Enter PIN to receive money”', inbound: true, steps: [{ action: "ENTER_PIN_RECEIVE", asked: true }] },
  { id: "A3", pattern: "Screen-sharing app", inbound: true, steps: [{ action: "INSTALL_APP", asked: true }, { action: "SHARE_SCREEN", asked: true }] },
  { id: "A4", pattern: "Malicious app link", inbound: true, steps: [{ action: "OPEN_LINK", asked: true }, { action: "INSTALL_APP", asked: true }] },
  { id: "A5", pattern: "Fake customer care number found by searching", inbound: false, steps: [{ action: "CALL_UNKNOWN_NUMBER", asked: false }, { action: "SHARE_CODE", asked: true }] },
  { id: "A6", pattern: "Relative in an “emergency”", inbound: true, steps: [{ action: "SEND_MONEY", asked: true }] },
  { id: "A7", pattern: "“Digital arrest” by fake police", inbound: true, steps: [{ action: "STAY_ON_CALL", asked: true }, { action: "SEND_MONEY", asked: true }] },
  { id: "A8", pattern: "Call-forwarding code as KYC or delivery help", inbound: true, steps: [{ action: "DIAL_CODE", asked: true }] },
]
