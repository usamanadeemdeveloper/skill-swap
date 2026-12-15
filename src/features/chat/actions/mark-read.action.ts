"use server";

import { exchangeIdSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { markExchangeRead } from "@/server/services/chat.service";

export const markReadAction = createUserAction({ name: "chat.markRead", schema: exchangeIdSchema }, ({ exchangeId }) =>
  markExchangeRead(exchangeId),
);
