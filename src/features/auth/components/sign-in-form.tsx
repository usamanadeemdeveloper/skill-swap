"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { FieldGroup } from "@/components/ui/field";
import { useSignInForm } from "@/features/auth/hooks/use-sign-in-form";

import { CaptchaField } from "./captcha-field";

export function SignInForm({ redirectTo }: { redirectTo: string }) {
  const { form, captcha, isPending, onSubmit } = useSignInForm(redirectTo);
  const { errors } = form.formState;

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          {...form.register("email")}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
          {...form.register("password")}
        />
        <CaptchaField {...captcha} error={errors.captchaToken} />
        <SubmitButton size="lg" isPending={isPending}>
          Sign in
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
