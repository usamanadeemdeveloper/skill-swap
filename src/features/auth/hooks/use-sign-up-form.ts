"use client";

import { useRouter } from "@bprogress/next/app";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ROUTES } from "@/constants/routes.constants";
import { signUpAction } from "@/features/auth/actions/sign-up.action";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { signUpSchema, type SignUpInput } from "@/features/auth/schemas/auth.schema";
import { useServerAction } from "@/hooks/use-server-action";

import { useCaptcha } from "./use-captcha";

export function useSignUpForm() {
  const router = useRouter();
  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "", captchaToken: "" },
  });
  const { captcha, resetCaptcha } = useCaptcha((token) =>
    form.setValue("captchaToken", token, { shouldValidate: form.formState.isSubmitted }),
  );
  const { execute, isPending } = useServerAction(signUpAction, {
    successMessage: (data) => (data.needsConfirmation ? AUTH_MESSAGES.confirmEmail : AUTH_MESSAGES.signedUp),
    onSuccess: (data) => router.replace(data.needsConfirmation ? ROUTES.signIn : ROUTES.onboarding),
    onError: resetCaptcha,
  });

  return { form, captcha, isPending, onSubmit: form.handleSubmit(execute) };
}
