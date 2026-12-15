import { z } from "zod";

import { EXCHANGE_MESSAGE_MAX } from "@/features/exchanges/constants/exchange.constants";

const id = z.guid();

const lessonSchema = z.object({ teacherId: id, learnerId: id, skillId: z.number().int().positive() });

export const createExchangeSchema = z.object({
  lessons: z.array(lessonSchema).min(2).max(3),
  message: z.string().trim().max(EXCHANGE_MESSAGE_MAX, "Use 500 characters or fewer."),
});

export const exchangeIdSchema = z.object({ exchangeId: id });
export const respondToExchangeSchema = exchangeIdSchema.extend({ accept: z.boolean() });

export type LessonInput = z.infer<typeof lessonSchema>;
export type CreateExchangeInput = z.infer<typeof createExchangeSchema>;
