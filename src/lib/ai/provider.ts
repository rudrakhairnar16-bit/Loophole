import type { ParsedRule } from "@/lib/engine/score"

export async function readRule(ruleText: string): Promise<ParsedRule | null> {
  if (!process.env.AI_API_KEY || !process.env.AI_MODEL) return null
  throw new Error(`AI provider not wired — choose a provider before Phase 3 (PRD §5). Rule length: ${ruleText.length}`)
}

export async function improveRule(commitmentsJson: string): Promise<string | null> {
  if (!process.env.AI_API_KEY || !process.env.AI_MODEL) return null
  throw new Error(`AI provider not wired — choose a provider before Phase 3 (PRD §5). Commitments length: ${commitmentsJson.length}`)
}
