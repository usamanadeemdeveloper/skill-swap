import { z } from "zod";

export const REVIEW_COMMENT_MAX = 500;

export const reviewSchema = z.object({
  lessonId: z.guid(),
  rating: z.number("Choose a rating.").int().min(1, "Choose a rating.").max(5),
  comment: z.string().trim().max(REVIEW_COMMENT_MAX),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
