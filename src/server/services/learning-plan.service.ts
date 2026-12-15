import "server-only";

import { learningPlanSchema, type LearningPlan } from "@/schemas/learning-plan.schema";
import { createFallbackLearningPlan } from "@/server/ai/fallback-learning-plan";
import { generateStructured } from "@/server/ai/generate-structured";
import { LEARNING_PLAN_INSTRUCTIONS } from "@/server/ai/prompts";
import { AppError } from "@/server/errors/app-error";
import { logger } from "@/server/logger/logger";
import { getExchangeRepository } from "@/server/repositories/exchange.repository";
import type { CurrentUser } from "@/types/user.types";

import { getExchange } from "./exchange.service";
import { getStudent } from "./profile.service";

/** Creates and saves the plan for what the signed-in student is learning. */
export async function createLearningPlan(exchangeId: string, user: CurrentUser): Promise<{ lessonId: string }> {
  const exchange = await getExchange(exchangeId, user);
  if (!exchange) throw new AppError("NOT_FOUND");
  const { lessonId, skill, teacher } = exchange.youLearn;

  const [learner, teacherProfile] = await Promise.all([getStudent(user.id), getStudent(teacher.id)]);
  const plan = await writePlan(skill.name, {
    learnerLevel: learner?.wanted.find(({ id }) => id === skill.id)?.level ?? "beginner",
    teacherLevel: teacherProfile?.offered.find(({ id }) => id === skill.id)?.level ?? "intermediate",
  });
  await (await getExchangeRepository()).saveLearningPlan(lessonId, plan);
  return { lessonId };
}

async function writePlan(skill: string, levels: Record<string, string>): Promise<LearningPlan> {
  try {
    return await generateStructured({
      task: "learningPlan",
      schema: learningPlanSchema,
      instructions: LEARNING_PLAN_INSTRUCTIONS,
      prompt: JSON.stringify({ skill, ...levels }),
    });
  } catch (error) {
    logger.warn({ reason: error instanceof Error ? error.message : "unknown" }, "Using the standard learning plan");
    return createFallbackLearningPlan(skill);
  }
}
