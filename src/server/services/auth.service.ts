import "server-only";

import { env } from "@/config/env";
import { NEXT_PARAM, ROUTES } from "@/constants/routes.constants";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import type { SignInInput, SignUpInput } from "@/features/auth/schemas/auth.schema";
import { AppError } from "@/server/errors/app-error";
import * as authRepository from "@/server/repositories/auth.repository";
import { getSafeRedirect } from "@/utils/safe-redirect";

function getCallbackUrl(next: string): string {
  const url = new URL(ROUTES.authCallback, env.NEXT_PUBLIC_APP_URL);
  url.searchParams.set(NEXT_PARAM, getSafeRedirect(next));
  return url.toString();
}

export async function signIn(input: SignInInput): Promise<void> {
  const { error } = await authRepository.signInWithPassword(input);
  if (!error) return;

  if (error.code === "captcha_failed") {
    throw new AppError("VALIDATION_ERROR", { message: AUTH_MESSAGES.captchaFailed });
  }
  if (error.code === "email_not_confirmed") {
    throw new AppError("FORBIDDEN", { message: AUTH_MESSAGES.emailNotConfirmed });
  }
  if (error.code === "invalid_credentials") {
    throw new AppError("UNAUTHENTICATED", { message: AUTH_MESSAGES.invalidCredentials });
  }
  throw new AppError("INTERNAL_ERROR", { cause: error });
}

/** Returns whether the student must confirm their email before they can sign in. */
export async function signUp(input: SignUpInput): Promise<{ needsConfirmation: boolean }> {
  const { data, error } = await authRepository.signUpWithPassword(input, getCallbackUrl(ROUTES.onboarding));
  if (error) {
    const message = error.code === "captcha_failed" ? AUTH_MESSAGES.captchaFailed : AUTH_MESSAGES.signUpFailed;
    throw new AppError("VALIDATION_ERROR", { message, cause: error });
  }
  return { needsConfirmation: !data.session };
}

export async function startGoogleSignIn(next?: string): Promise<{ url: string }> {
  const { data, error } = await authRepository.createGoogleSignInUrl(getCallbackUrl(next ?? ROUTES.dashboard));
  if (error || !data.url) {
    throw new AppError("INTERNAL_ERROR", { message: AUTH_MESSAGES.googleFailed, cause: error });
  }
  return { url: data.url };
}

export async function completeSignIn(code: string | null): Promise<boolean> {
  if (!code) return false;
  const { error } = await authRepository.exchangeCodeForSession(code);
  return !error;
}

export async function signOut(): Promise<void> {
  const { error } = await authRepository.signOut();
  if (error) throw new AppError("INTERNAL_ERROR", { cause: error });
}
