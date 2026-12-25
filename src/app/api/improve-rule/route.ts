import { NextResponse } from "next/server"
import { improveRule } from "@/lib/ai/provider"

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const commitmentsJson = JSON.stringify(body?.commitments ?? [])
    const result = await improveRule(commitmentsJson)
    if (!result) return NextResponse.json({ ok: false, candidate: null })
    return NextResponse.json({ ok: true, candidate: result })
  } catch {
    return NextResponse.json({ ok: false, candidate: null })
  }
}
