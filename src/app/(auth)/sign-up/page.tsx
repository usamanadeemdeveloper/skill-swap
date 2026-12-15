import type { Metadata } from "next";

import { ROUTES } from "@/constants/routes.constants";
import { AuthCard } from "@/features/auth/components/auth-card";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Teach something you know, and learn something new in return."
      redirectTo={ROUTES.onboarding}
      footer={{ text: "Already have an account?", linkLabel: "Sign in", href: ROUTES.signIn }}
    >
      <SignUpForm />
    </AuthCard>
  );
}
