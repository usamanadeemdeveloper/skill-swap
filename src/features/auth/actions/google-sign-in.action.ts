"use server";

import { googleSignInSchema } from "@/features/auth/schemas/auth.schema";
import { createPublicAction } from "@/server/http/create-action";
import { startGoogleSignIn } from "@/server/services/auth.service";

export const googleSignInAction = createPublicAction({ name: "auth.google", schema: googleSignInSchema }, ({ next }) =>
  startGoogleSignIn(next),
);
