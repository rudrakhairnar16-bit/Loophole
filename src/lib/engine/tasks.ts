import type { Action } from "./actions"

export const TASKS: { id: string; task: string; steps: { action: Action; asked: boolean }[] }[] = [
  { id: "N1", task: "Pay at a shop by QR", steps: [{ action: "ENTER_PIN_PAY", asked: false }] },
  { id: "N2", task: "Log in to your own bank app", steps: [{ action: "ENTER_OWN_CODE", asked: false }] },
  { id: "N3", task: "Install an app you chose from the official store", steps: [{ action: "INSTALL_APP", asked: false }] },
  { id: "N4", task: "Send money to a relative after checking on a saved number", steps: [{ action: "SEND_MONEY", asked: true }] },
]
