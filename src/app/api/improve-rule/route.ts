import { NextResponse } from "next/server"
import { improveRule } from "@/lib/ai/provider"
import { rateLimit, clientIp } from "@/lib/rateLimit"

export async function POST(request: Request) {
  if (!rateLimit(clientIp(request), 30, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate limited" }, { status: 429 })
  }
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
