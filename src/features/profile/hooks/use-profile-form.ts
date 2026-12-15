"use client";

import { useRouter } from "@bprogress/next/app";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { saveProfileAction } from "@/features/profile/actions/save-profile.action";
import { PROFILE_MESSAGES } from "@/features/profile/constants/profile.constants";
import {
  profileSchema,
  type ProfileDefaults,
  type ProfileFormValues,
  type ProfileInput,
} from "@/features/profile/schemas/profile.schema";
import { useServerAction } from "@/hooks/use-server-action";
import { clearSkillDraft } from "@/utils/skill-draft";

import { useSkillDraft } from "./use-skill-draft";

export function useProfileForm(defaultValues: ProfileDefaults, redirectTo?: string) {
  const router = useRouter();
  const form = useForm<ProfileFormValues, unknown, ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });
  const { execute, isPending } = useServerAction(saveProfileAction, {
    successMessage: redirectTo ? PROFILE_MESSAGES.completed : PROFILE_MESSAGES.saved,
    onSuccess: () => {
      clearSkillDraft();
      if (redirectTo) router.push(redirectTo);
    },
  });

  useSkillDraft(form);

  return { form, isPending, onSubmit: form.handleSubmit(execute) };
}
