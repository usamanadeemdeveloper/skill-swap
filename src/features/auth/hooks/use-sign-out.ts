"use client";

import { useRouter } from "@bprogress/next/app";

import { ROUTES } from "@/constants/routes.constants";
import { signOutAction } from "@/features/auth/actions/sign-out.action";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { useServerAction } from "@/hooks/use-server-action";

export function useSignOut() {
  const router = useRouter();
  const { execute, isPending } = useServerAction(signOutAction, {
    successMessage: AUTH_MESSAGES.signedOut,
    onSuccess: () => router.replace(ROUTES.home),
  });
  return { isPending, signOut: () => execute({}) };
}
