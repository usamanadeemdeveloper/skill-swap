"use client";

import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { draftProfileAction } from "@/features/profile/actions/draft-profile.action";
import { PROFILE_MESSAGES } from "@/features/profile/constants/profile.constants";
import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";
import { useServerAction } from "@/hooks/use-server-action";

export function useProfileDraft({ setValue }: UseFormReturn<ProfileFormValues, unknown, ProfileInput>) {
  const [description, setDescription] = useState("");
  const { execute, isPending, fieldErrors } = useServerAction(draftProfileAction, {
    successMessage: PROFILE_MESSAGES.drafted,
    onSuccess: ({ department, semester, bio, skills }) => {
      if (department) setValue("department", department);
      if (semester !== null) setValue("semester", semester);
      if (bio) setValue("bio", bio);
      if (skills.length > 0) setValue("skills", skills);
    },
  });

  return {
    description,
    setDescription,
    isPending,
    error: fieldErrors.description?.[0],
    fillForm: () => execute({ description }),
  };
}
