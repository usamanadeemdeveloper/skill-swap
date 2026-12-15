import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { StarRating } from "@/components/shared/star-rating";
import { StatusMessage } from "@/components/shared/status-message";
import { PERMISSIONS } from "@/constants/permissions.constants";
import { removeReviewAction } from "@/features/admin/actions/remove-review.action";
import { RemoveButton } from "@/features/admin/components/remove-button";
import { getLatestReviews } from "@/server/services/review.service";
import { requirePagePermission } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Reviews" };

export default async function AdminReviewsPage() {
  await requirePagePermission(PERMISSIONS.manageReviews);
  const reviews = await getLatestReviews();

  return (
    <div className="space-y-8">
      <PageHeader title="Reviews" description="Remove reviews that are abusive or share private details." />
      {reviews.length === 0 ? (
        <StatusMessage title="No reviews yet" description="Reviews appear here after students complete an exchange." />
      ) : (
        <ul className="divide-y rounded-xl border bg-card">
          {reviews.map(({ id, rating, comment }) => (
            <li key={id} className="flex items-center gap-4 p-4">
              <div className="flex-1 space-y-1">
                <StarRating rating={rating} />
                <p className={comment ? undefined : "text-muted-foreground"}>{comment ?? "No comment"}</p>
              </div>
              <RemoveButton
                id={id}
                label="this review"
                description="This permanently deletes the review."
                action={removeReviewAction}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
