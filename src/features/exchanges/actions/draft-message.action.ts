"use server";

import { messageDraftSchema } from "@/features/exchanges/schemas/message-draft.schema";
import { createUserAction } from "@/server/http/create-action";
import { draftRequestMessage } from "@/server/services/draft.service";

export const draftMessageAction = createUserAction(
  { name: "exchange.draftMessage", schema: messageDraftSchema, rateLimit: "ai" },
  (input) => draftRequestMessage(input),
);
