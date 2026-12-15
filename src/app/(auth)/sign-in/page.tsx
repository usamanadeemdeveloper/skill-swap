import type { Metadata } from "next";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { NEXT_PARAM, ROUTES } from "@/constants/routes.constants";
import { AuthCard } from "@/features/auth/components/auth-card";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { isDemoEnabled } from "@/server/services/demo.service";
import { getSafeRedirect } from "@/utils/safe-redirect";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const params = await searchParams;
  const next = params[NEXT_PARAM];
  const redirectTo = getSafeRedirect(typeof next === "string" ? next : null);

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to continue your exchanges."
      redirectTo={redirectTo}
      footer={{ text: "New to SkillSwap?", linkLabel: "Create an account", href: ROUTES.signUp }}
    >
      {params.error === "callback" && (
        <Alert variant="destructive">
          <AlertDescription>{AUTH_MESSAGES.callbackFailed}</AlertDescription>
        </Alert>
      )}
      <SignInForm redirectTo={redirectTo} isDemoEnabled={isDemoEnabled()} />
    </AuthCard>
  );
}
