import { z } from "zod";

export const learningPlanSchema = z.object({
  summary: z.string(),
  sessions: z
    .array(z.object({ title: z.string(), goal: z.string(), activity: z.string() }))
    .min(1)
    .max(6),
});

export type LearningPlan = z.infer<typeof learningPlanSchema>;
