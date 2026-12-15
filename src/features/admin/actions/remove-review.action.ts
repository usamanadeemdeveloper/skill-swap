"use server";

import { reviewIdSchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { moderateReview } from "@/server/services/admin.service";

export const removeReviewAction = createUserAction(
  { name: "admin.moderateReview", schema: reviewIdSchema },
  ({ id }, admin) => moderateReview(admin, id),
);
