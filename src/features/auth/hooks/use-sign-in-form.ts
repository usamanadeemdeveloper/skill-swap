"use client";

import { useRouter } from "@bprogress/next/app";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { signInAction } from "@/features/auth/actions/sign-in.action";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { signInSchema, type SignInInput } from "@/features/auth/schemas/auth.schema";
import { useServerAction } from "@/hooks/use-server-action";

import { useCaptcha } from "./use-captcha";

export function useSignInForm(redirectTo: string) {
  const router = useRouter();
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "", captchaToken: "" },
  });
  const { captcha, resetCaptcha } = useCaptcha((token) =>
    form.setValue("captchaToken", token, { shouldValidate: form.formState.isSubmitted }),
  );
  const { execute, isPending } = useServerAction(signInAction, {
    successMessage: AUTH_MESSAGES.signedIn,
    onSuccess: () => router.replace(redirectTo),
    onError: resetCaptcha,
  });

  return { form, captcha, isPending, onSubmit: form.handleSubmit(execute) };
}
