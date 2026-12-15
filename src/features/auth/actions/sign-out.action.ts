"use server";

import { signOutSchema } from "@/features/auth/schemas/auth.schema";
import { createPublicAction } from "@/server/http/create-action";
import { signOut } from "@/server/services/auth.service";

export const signOutAction = createPublicAction({ name: "auth.signOut", schema: signOutSchema }, signOut);
