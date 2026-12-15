"use server";

import { numericIdSchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { removeSkill } from "@/server/services/admin.service";

export const removeSkillAction = createUserAction(
  { name: "admin.removeSkill", schema: numericIdSchema },
  ({ id }, admin) => removeSkill(admin, id),
);
