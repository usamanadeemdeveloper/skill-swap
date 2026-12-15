"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { FieldGroup } from "@/components/ui/field";
import { useSignUpForm } from "@/features/auth/hooks/use-sign-up-form";

import { CaptchaField } from "./captcha-field";

export function SignUpForm() {
  const { form, captcha, isPending, onSubmit } = useSignUpForm();
  const { errors } = form.formState;

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <TextField
          id="fullName"
          label="Full name"
          autoComplete="name"
          error={errors.fullName}
          {...form.register("fullName")}
        />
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
          autoComplete="new-password"
          description="At least 8 characters."
          error={errors.password}
          {...form.register("password")}
        />
        <CaptchaField {...captcha} error={errors.captchaToken} />
        <SubmitButton size="lg" isPending={isPending}>
          Create account
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
