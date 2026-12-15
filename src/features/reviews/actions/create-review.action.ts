"use server";

import { reviewSchema } from "@/features/reviews/schemas/review.schema";
import { createUserAction } from "@/server/http/create-action";
import { createReview } from "@/server/services/review.service";

export const createReviewAction = createUserAction({ name: "review.create", schema: reviewSchema }, (input) =>
  createReview(input),
);
