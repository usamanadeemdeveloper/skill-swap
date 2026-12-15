"use server";

import { createExchangeSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { createExchange } from "@/server/services/exchange.service";

export const createExchangeAction = createUserAction(
  { name: "exchange.create", schema: createExchangeSchema, rateLimit: "exchangeRequest" },
  (input, user) => createExchange(input, user),
);
