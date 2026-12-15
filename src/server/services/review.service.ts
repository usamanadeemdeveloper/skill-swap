import "server-only";

import type { ReviewInput } from "@/features/reviews/schemas/review.schema";
import { getReviewRepository } from "@/server/repositories/review.repository";
import type { Review } from "@/types/review.types";

type ReviewRow = { lesson_id: string; rating: number; comment: string | null; created_at: string };

const toReview = (row: ReviewRow): Review => ({
  id: row.lesson_id,
  rating: row.rating,
  comment: row.comment,
  createdAt: row.created_at,
});

/** Row Level Security only accepts the learner of a completed lesson. */
export async function createReview({ lessonId, rating, comment }: ReviewInput): Promise<void> {
  await (await getReviewRepository()).insert({ lesson_id: lessonId, rating, comment: comment || null });
}

export async function getStudentReviews(profileId: string): Promise<Review[]> {
  return (await (await getReviewRepository()).findByTeacher(profileId)).map(toReview);
}

export async function getLatestReviews(limit = 50): Promise<Review[]> {
  return (await (await getReviewRepository()).findLatest(limit)).map(toReview);
}

export async function removeReview(id: string): Promise<void> {
  await (await getReviewRepository()).deleteById(id);
}
