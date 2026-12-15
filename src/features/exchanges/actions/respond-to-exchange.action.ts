"use server";

import { respondToExchangeSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { respondToExchange } from "@/server/services/exchange.service";

export const respondToExchangeAction = createUserAction(
  { name: "exchange.respond", schema: respondToExchangeSchema },
  ({ exchangeId, accept }, user) => respondToExchange(exchangeId, accept, user),
);
