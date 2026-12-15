"use client";

import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";

import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";
import { readSkillDraft } from "@/utils/skill-draft";

/** Fills an empty profile with the two skills chosen on the landing page. */
export function useSkillDraft({ getValues, setValue }: UseFormReturn<ProfileFormValues, unknown, ProfileInput>) {
  useEffect(() => {
    const draft = readSkillDraft();
    if (!draft || getValues("skills").length > 0) return;
    setValue("skills", [
      { skillId: draft.teachId, kind: "offered", level: "beginner" },
      { skillId: draft.learnId, kind: "wanted", level: "beginner" },
    ]);
  }, [getValues, setValue]);
}
