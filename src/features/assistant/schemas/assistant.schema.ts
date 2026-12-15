import { z } from "zod";

import { ASSISTANT_LIMITS } from "@/features/assistant/constants/assistant.constants";

/** Only these two roles are accepted, so nobody can send their own system instructions. */
const messageSchema = z.looseObject({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(z.looseObject({ type: z.string() })),
});

export const assistantRequestSchema = z.object({
  messages: z
    .array(messageSchema)
    .min(1)
    .max(ASSISTANT_LIMITS.historyMax, "This conversation is long. Start a new one to continue.")
    .refine((messages) => JSON.stringify(messages).length <= ASSISTANT_LIMITS.historyCharactersMax),
});

export type AssistantRequest = z.infer<typeof assistantRequestSchema>;
