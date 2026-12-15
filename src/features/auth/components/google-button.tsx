"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { useGoogleSignIn } from "@/features/auth/hooks/use-google-sign-in";

import { GoogleIcon } from "./google-icon";

export function GoogleButton({ redirectTo }: { redirectTo: string }) {
  const { signInWithGoogle, isPending } = useGoogleSignIn(redirectTo);

  return (
    <SubmitButton type="button" variant="outline" size="lg" isPending={isPending} onClick={signInWithGoogle}>
      <GoogleIcon />
      Continue with Google
    </SubmitButton>
  );
}
