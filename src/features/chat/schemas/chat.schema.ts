import { z } from "zod";

import { CHAT_LIMITS } from "@/features/chat/constants/chat.constants";

const exchangeParams = z.object({ id: z.guid() });

export const sendMessageSchema = exchangeParams.extend({
  body: z.string().trim().min(1, "Write a message first.").max(CHAT_LIMITS.messageMax),
});
export const loadMessagesSchema = exchangeParams.extend({ before: z.coerce.number().int().positive().optional() });
