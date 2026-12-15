"use server";

import { roleSchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { setRole } from "@/server/services/admin.service";

export const setRoleAction = createUserAction(
  { name: "admin.setRole", schema: roleSchema },
  ({ userId, role }, admin) => setRole(admin, userId, role),
);
