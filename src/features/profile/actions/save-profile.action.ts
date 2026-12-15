"use server";

import { profileSchema } from "@/features/profile/schemas/profile.schema";
import { createUserAction } from "@/server/http/create-action";
import { saveProfile } from "@/server/services/profile.service";

export const saveProfileAction = createUserAction({ name: "profile.save", schema: profileSchema }, saveProfile);
