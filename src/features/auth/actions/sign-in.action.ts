"use server";

import { signInSchema } from "@/features/auth/schemas/auth.schema";
import { createPublicAction } from "@/server/http/create-action";
import { signIn } from "@/server/services/auth.service";

export const signInAction = createPublicAction({ name: "auth.signIn", schema: signInSchema }, signIn);
