"use server";

import { categorySchema } from "@/features/admin/schemas/admin.schema";
import { createUserAction } from "@/server/http/create-action";
import { addCategory } from "@/server/services/admin.service";

export const addCategoryAction = createUserAction(
  { name: "admin.addCategory", schema: categorySchema },
  ({ name }, admin) => addCategory(admin, name),
);
