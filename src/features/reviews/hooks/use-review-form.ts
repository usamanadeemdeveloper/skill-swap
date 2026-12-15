"use client";

import { useState } from "react";

import { createReviewAction } from "@/features/reviews/actions/create-review.action";
import { useServerAction } from "@/hooks/use-server-action";

export function useReviewForm(lessonId: string) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { execute, isPending, fieldErrors } = useServerAction(createReviewAction, {
    successMessage: "Thanks for your review.",
  });

  return {
    rating,
    setRating,
    comment,
    setComment,
    isPending,
    ratingError: fieldErrors.rating?.[0],
    submit: () => execute({ lessonId, rating, comment }),
  };
}
