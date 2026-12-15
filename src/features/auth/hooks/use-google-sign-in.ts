"use client";

import { googleSignInAction } from "@/features/auth/actions/google-sign-in.action";
import { useServerAction } from "@/hooks/use-server-action";

export function useGoogleSignIn(redirectTo: string) {
  const { execute, isPending } = useServerAction(googleSignInAction, {
    onSuccess: ({ url }) => window.location.assign(url),
  });
  return { isPending, signInWithGoogle: () => execute({ next: redirectTo }) };
}
