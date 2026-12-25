"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import type { ParsedRule } from "@/lib/engine/score"

export type Store = {
  ruleText: string
  parsed: ParsedRule | null
  setParsed: (ruleText: string, parsed: ParsedRule) => void
  reset: () => void
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [parsed, setParsedState] = useState<ParsedRule | null>(null)
  const [ruleText, setRuleText] = useState("")

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("loophole")
      if (saved) {
        const data = JSON.parse(saved)
        setParsedState(data.parsed ?? null)
        setRuleText(data.ruleText ?? "")
      }
    } catch {
      sessionStorage.removeItem("loophole")
    }
  }, [])

  const setParsed = (text: string, rule: ParsedRule) => {
    setRuleText(text)
    setParsedState(rule)
    try {
      sessionStorage.setItem("loophole", JSON.stringify({ ruleText: text, parsed: rule }))
    } catch {
      // sessionStorage unavailable; memory only
    }
  }

  const reset = () => {
    setRuleText("")
    setParsedState(null)
    try {
      sessionStorage.removeItem("loophole")
    } catch {
      // ignore
    }
  }

  return <StoreContext.Provider value={{ ruleText, parsed, setParsed, reset }}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used within StoreProvider")
  return ctx
}

export function useRedirectIfNoState() {
  const { parsed, reset } = useStore()
  const router = useRouter()
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (!checked) {
      setChecked(true)
      if (!parsed) {
        reset()
        router.replace("/test")
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { parsed, checked }
}
