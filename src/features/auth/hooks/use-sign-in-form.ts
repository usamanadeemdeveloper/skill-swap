"use client";

import { useRouter } from "@bprogress/next/app";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { signInAction } from "@/features/auth/actions/sign-in.action";
import { AUTH_MESSAGES } from "@/features/auth/constants/auth-messages.constants";
import { signInSchema, type SignInInput } from "@/features/auth/schemas/auth.schema";
import { useServerAction } from "@/hooks/use-server-action";

import { useCaptcha } from "./use-captcha";
import { useDemoSignIn } from "./use-demo-sign-in";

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

  const captchaToken = useWatch({ control: form.control, name: "captchaToken" });
  const demo = useDemoSignIn({ redirectTo, captchaToken, onError: resetCaptcha });

  return { form, captcha, demo, isPending, onSubmit: form.handleSubmit(execute) };
}
