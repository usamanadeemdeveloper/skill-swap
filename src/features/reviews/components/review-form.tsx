"use client";

import { Star } from "lucide-react";

import { SubmitButton } from "@/components/shared/submit-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useReviewForm } from "@/features/reviews/hooks/use-review-form";
import { REVIEW_COMMENT_MAX } from "@/features/reviews/schemas/review.schema";
import { cn } from "@/lib/utils";

const RATINGS = [1, 2, 3, 4, 5] as const;

export function ReviewForm({ lessonId, teacherName }: { lessonId: string; teacherName: string }) {
  const form = useReviewForm(lessonId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>How did {teacherName} teach?</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {RATINGS.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={form.rating === value}
              aria-label={value === 1 ? "1 star" : `${value} stars`}
              onClick={() => form.setRating(value)}
              className="rounded-md p-1"
            >
              <Star
                className={cn(
                  "size-7",
                  value <= form.rating ? "fill-paper-learn text-paper-learn" : "text-muted-foreground",
                )}
              />
            </button>
          ))}
        </div>
        <FieldError>{form.ratingError}</FieldError>
        <Textarea
          name="comment"
          aria-label="Comment"
          placeholder="What went well? This is optional."
          rows={3}
          maxLength={REVIEW_COMMENT_MAX}
          value={form.comment}
          onChange={(event) => form.setComment(event.target.value)}
        />
        <SubmitButton type="button" isPending={form.isPending} onClick={form.submit}>
          Share review
        </SubmitButton>
      </CardContent>
    </Card>
  );
}
