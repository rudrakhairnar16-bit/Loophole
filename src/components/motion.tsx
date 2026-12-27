"use client"

import { AnimatePresence, useReducedMotion } from "framer-motion"

// Motion values per PRD §6:
// - button press: 100 ms
// - screen change: 200 ms fade + 8 px rise
// - attack cards reveal: 80 ms apart
// - score count-up: 600 ms
// - reduced motion turns all of this off

export const screenVariant = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

export const screenTransition = { duration: 0.2, ease: "easeOut" }

export const buttonTap = { scale: 0.96, transition: { duration: 0.1 } }

export const cardRevealVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
}

export const cardRevealTransition = (index: number) => ({
  delay: index * 0.08, // 80 ms apart
  duration: 0.2,
  ease: "easeOut",
})

export const countUpTransition = { duration: 0.6, ease: "easeOut" }

export function ReducedMotionGuard({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion()
  return reduced ? <>{children}</> : <AnimatePresence>{children}</AnimatePresence>
}
