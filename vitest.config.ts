import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"
import { readFileSync } from "node:fs"

// vitest doesn't load .env.local like Next.js does; load it so readRule reaches Groq.
try {
  const envPath = path.resolve(process.cwd(), ".env.local")
  const env = readFileSync(envPath, "utf8")
  for (const line of env.split("\n")) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const val = trimmed.slice(eq + 1).trim()
    if (!process.env[key]) process.env[key] = val
  }
} catch {
  // .env.local may not exist; that's OK
}

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
