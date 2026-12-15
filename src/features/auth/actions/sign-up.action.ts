"use server";

import { signUpSchema } from "@/features/auth/schemas/auth.schema";
import { createPublicAction } from "@/server/http/create-action";
import { signUp } from "@/server/services/auth.service";

export const signUpAction = createPublicAction({ name: "auth.signUp", schema: signUpSchema }, signUp);
