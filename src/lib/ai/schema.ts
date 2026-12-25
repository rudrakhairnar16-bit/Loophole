import { z } from "zod"

export const actionSchema = z.enum([
  "SHARE_CODE",
  "ENTER_OWN_CODE",
  "ENTER_PIN_PAY",
  "ENTER_PIN_RECEIVE",
  "INSTALL_APP",
  "SHARE_SCREEN",
  "OPEN_LINK",
  "CALL_UNKNOWN_NUMBER",
  "SEND_MONEY",
  "STAY_ON_CALL",
  "DIAL_CODE",
])

const neverSchema = z.object({
  kind: z.literal("never"),
  actions: z.array(actionSchema).min(1),
  when: z.enum(["always", "someone_asks"]),
})

const verifySchema = z.object({
  kind: z.literal("verify_first"),
  before: z.array(actionSchema).min(1),
})

export const commitmentSchema = z.discriminatedUnion("kind", [neverSchema, verifySchema])

export const parsedRuleSchema = z.object({
  commitments: z.array(commitmentSchema),
  unsupported: z.array(z.string()),
})
