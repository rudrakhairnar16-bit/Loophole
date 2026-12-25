export function redactRuleText(text: string): string {
  return text
    .replace(/\+?\d[\d\s-]{3,}\d/g, "[hidden]")
    .replace(/\S+@\S+\.\S+/g, "[hidden]")
    .replace(/\b\d{2}\/\d{2}\/\d{4}\b/g, "[hidden]")
}
