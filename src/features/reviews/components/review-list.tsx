import { StarRating } from "@/components/shared/star-rating";
import type { Review } from "@/types/review.types";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((total, { rating }) => total + rating, 0) / reviews.length;

  return (
    <section className="space-y-4">
      <div className="flex items-baseline gap-3">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <p className="text-sm text-muted-foreground">
          {average.toFixed(1)} out of 5, from {reviews.length === 1 ? "1 swap" : `${reviews.length} swaps`}
        </p>
      </div>
      <ul className="divide-y rounded-xl border bg-card">
        {reviews.map(({ id, rating, comment }) => (
          <li key={id} className="space-y-2 p-4">
            <StarRating rating={rating} />
            {comment && <p>{comment}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
