"use server";

import { skillSchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { addSkill } from "@/server/services/admin.service";

export const addSkillAction = createUserAction(
  { name: "admin.addSkill", schema: skillSchema },
  ({ name, categoryId }, admin) => addSkill(admin, name, categoryId),
);
