"use server";

import { emailNotificationsSchema } from "@/features/profile/schemas/profile.schema";
import { createUserAction } from "@/server/http/create-action";
import { setEmailNotifications } from "@/server/services/profile.service";

export const setEmailNotificationsAction = createUserAction(
  { name: "profile.emailNotifications", schema: emailNotificationsSchema },
  ({ isEnabled }, user) => setEmailNotifications(isEnabled, user),
);
