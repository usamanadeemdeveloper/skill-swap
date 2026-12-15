"use client";

import { useRouter } from "@bprogress/next/app";

import type { DemoAccountKey } from "@/constants/demo.constants";
import { ROUTES } from "@/constants/routes.constants";
import { demoSignInAction } from "@/features/auth/actions/demo-sign-in.action";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { useServerAction } from "@/hooks/use-server-action";

type Options = { redirectTo: string; captchaToken: string; onError: () => void };

export function useDemoSignIn({ redirectTo, captchaToken, onError }: Options) {
  const router = useRouter();
  const { execute, isPending } = useServerAction(demoSignInAction, {
    successMessage: AUTH_MESSAGES.signedIn,
    onSuccess: ({ isAdmin }) => router.replace(isAdmin ? ROUTES.admin : redirectTo),
    onError,
  });

  const signInAs = (account: DemoAccountKey) => execute({ account, captchaToken });

  return { signInAs, isDisabled: isPending || !captchaToken };
}
