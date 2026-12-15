"use server";

import { demoSignInSchema } from "@/features/auth/schemas/auth.schema";
import { createPublicAction } from "@/server/http/create-action";
import { signInAsDemo } from "@/server/services/demo.service";

export const demoSignInAction = createPublicAction(
  { name: "auth.demo", schema: demoSignInSchema, rateLimit: "demo" },
  signInAsDemo,
);
