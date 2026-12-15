"use server";

import { exchangeIdSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { confirmExchange } from "@/server/services/exchange.service";

export const confirmExchangeAction = createUserAction(
  { name: "exchange.confirm", schema: exchangeIdSchema },
  ({ exchangeId }, user) => confirmExchange(exchangeId, user),
);
