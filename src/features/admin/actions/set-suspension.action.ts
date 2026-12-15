"use server";

import { suspensionSchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { setSuspension } from "@/server/services/admin.service";

export const setSuspensionAction = createUserAction(
  { name: "admin.setSuspension", schema: suspensionSchema },
  ({ userId, isSuspended }, admin) => setSuspension(admin, userId, isSuspended),
);
