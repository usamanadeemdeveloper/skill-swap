"use server";

import { profileDescriptionSchema } from "@/features/profile/schemas/profile-draft.schema";
import { createUserAction } from "@/server/http/create-action";
import { draftProfile } from "@/server/services/draft.service";

export const draftProfileAction = createUserAction(
  { name: "profile.draft", schema: profileDescriptionSchema, rateLimit: "ai" },
  ({ description }) => draftProfile(description),
);
