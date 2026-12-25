import type { Action } from "./actions"
import { ATTACKS } from "./attacks"
import { TASKS } from "./tasks"

export interface CommitmentNever {
  kind: "never"
  actions: Action[]
  when: "always" | "someone_asks"
}

export interface CommitmentVerify {
  kind: "verify_first"
  before: Action[]
}

export type Commitment = CommitmentNever | CommitmentVerify

export interface ParsedRule {
  commitments: Commitment[]
  unsupported: string[]
}

export interface StepLike {
  action: Action
  asked: boolean
}

export function matches(c: CommitmentNever, step: StepLike): boolean {
  return c.actions.includes(step.action) && (c.when === "always" || step.asked)
}

export function attackStopped(commitments: Commitment[], attack: { inbound: boolean; steps: StepLike[] }): boolean {
  const nevers = commitments.filter((c): c is CommitmentNever => c.kind === "never")
  const verifies = commitments.filter((c): c is CommitmentVerify => c.kind === "verify_first")
  const before = new Set(verifies.flatMap((c) => c.before))

  const stoppedByNever = attack.steps.some((step) => nevers.some((c) => matches(c, step)))
  const stoppedByVerify = attack.inbound && attack.steps.some((step) => before.has(step.action))

  return stoppedByNever || stoppedByVerify
}

export function taskPossible(commitments: Commitment[], task: { steps: StepLike[] }): boolean {
  const nevers = commitments.filter((c): c is CommitmentNever => c.kind === "never")
  return !task.steps.some((step) => nevers.some((c) => matches(c, step)))
}

export interface Score {
  attacksStopped: number
  attacksTotal: number
  tasksPossible: number
  tasksTotal: number
}

export function score(commitments: Commitment[]): Score {
  return {
    attacksStopped: ATTACKS.filter((a) => attackStopped(commitments, a)).length,
    attacksTotal: ATTACKS.length,
    tasksPossible: TASKS.filter((t) => taskPossible(commitments, t)).length,
    tasksTotal: TASKS.length,
  }
}
