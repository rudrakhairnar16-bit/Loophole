import { NextResponse } from "next/server"
import { readRule } from "@/lib/ai/provider"
import { redactRuleText } from "@/lib/ai/redact"

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const text = String(body?.rule ?? "")
    if (text.length > 500) return NextResponse.json({ ok: false, fallback: "checklist" }, { status: 400 })
    if (!text.trim()) return NextResponse.json({ ok: false, fallback: "checklist" }, { status: 400 })

    const result = await readRule(redactRuleText(text))
    if (!result) return NextResponse.json({ ok: false, fallback: "checklist" })
    return NextResponse.json({ ok: true, rule: result })
  } catch {
    return NextResponse.json({ ok: false, fallback: "checklist" })
  }
}
