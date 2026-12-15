"use server";

import { exchangeIdSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { cancelExchange } from "@/server/services/exchange.service";

export const cancelExchangeAction = createUserAction(
  { name: "exchange.cancel", schema: exchangeIdSchema },
  ({ exchangeId }) => cancelExchange(exchangeId),
);
