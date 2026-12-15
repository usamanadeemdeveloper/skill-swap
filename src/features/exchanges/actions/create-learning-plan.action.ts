"use server";

import { exchangeIdSchema } from "@/features/exchanges/schemas/exchange.schema";
import { createUserAction } from "@/server/http/create-action";
import { createLearningPlan } from "@/server/services/learning-plan.service";

export const createLearningPlanAction = createUserAction(
  { name: "exchange.learningPlan", schema: exchangeIdSchema, rateLimit: "ai" },
  ({ exchangeId }, user) => createLearningPlan(exchangeId, user),
);
