import "server-only";

import { env } from "@/config/env";
import { DEMO_EMAIL_DOMAIN } from "@/constants/demo.constants";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import type { DemoSignInInput } from "@/features/auth/schemas/auth.schema";
import { AppError } from "@/server/errors/app-error";

import { signIn } from "./auth.service";

/** Demo sign-in only exists where DEMO_PASSWORD is set. */
export function isDemoEnabled(): boolean {
  return Boolean(env.DEMO_PASSWORD);
}

/** Lets a reviewer in without showing the password. The security check still applies. */
export async function signInAsDemo({ account, captchaToken }: DemoSignInInput): Promise<{ isAdmin: boolean }> {
  if (!env.DEMO_PASSWORD) throw new AppError("FORBIDDEN", { message: AUTH_MESSAGES.demoUnavailable });
  await signIn({ email: `${account}@${DEMO_EMAIL_DOMAIN}`, password: env.DEMO_PASSWORD, captchaToken });
  return { isAdmin: account === "admin" };
}
