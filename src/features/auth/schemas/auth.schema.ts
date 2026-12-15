import { z } from "zod";

import { DEMO_ACCOUNT_KEYS } from "@/constants/demo.constants";

const email = z.email("Enter a valid email address.").trim().toLowerCase();
const captchaToken = z.string().min(1, "Please complete the security check.");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
  captchaToken,
});

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80, "Use 80 characters or fewer."),
  email,
  password: z.string().min(8, "Use at least 8 characters.").max(72, "Use 72 characters or fewer."),
  captchaToken,
});

export const demoSignInSchema = z.object({ account: z.enum(DEMO_ACCOUNT_KEYS), captchaToken });
export const googleSignInSchema = z.object({ next: z.string().max(500).optional() });
export const signOutSchema = z.object({});

export type SignInInput = z.infer<typeof signInSchema>;
export type DemoSignInInput = z.infer<typeof demoSignInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
