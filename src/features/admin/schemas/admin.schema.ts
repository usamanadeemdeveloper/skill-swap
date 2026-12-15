import { z } from "zod";

export const suspensionSchema = z.object({ userId: z.guid(), isSuspended: z.boolean() });
export const roleSchema = z.object({ userId: z.guid(), role: z.enum(["student", "admin"]) });
export const skillSchema = z.object({
  name: z.string().trim().min(2, "Enter a skill name.").max(60),
  categoryId: z.number("Choose a category.").int().positive("Choose a category."),
});
export const categorySchema = z.object({ name: z.string().trim().min(2, "Enter a category name.").max(50) });
export const numericIdSchema = z.object({ id: z.number().int().positive() });
export const reviewIdSchema = z.object({ id: z.guid() });
