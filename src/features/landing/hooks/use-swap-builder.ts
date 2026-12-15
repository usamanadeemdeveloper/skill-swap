"use client";

import { useState } from "react";

import { DEFAULT_SWAP } from "@/features/landing/constants/landing.constants";
import type { SkillOption } from "@/types/skill.types";
import { saveSkillDraft } from "@/utils/skill-draft";

export function useSwapBuilder(skills: SkillOption[]) {
  const [teachSlug, setTeachSlug] = useState<string>(DEFAULT_SWAP.teachSlug);
  const [learnSlug, setLearnSlug] = useState<string>(DEFAULT_SWAP.learnSlug);
  const teach = skills.find(({ slug }) => slug === teachSlug) ?? skills[0];
  const learn = skills.find(({ slug }) => slug === learnSlug) ?? skills[1];

  // Nobody swaps a skill for itself, so choosing the same one switches the two around.
  const changeTeach = (slug: string) => {
    if (slug === learn?.slug) setLearnSlug(teach?.slug ?? "");
    setTeachSlug(slug);
  };
  const changeLearn = (slug: string) => {
    if (slug === teach?.slug) setTeachSlug(learn?.slug ?? "");
    setLearnSlug(slug);
  };
  const rememberSwap = () => {
    if (teach && learn) saveSkillDraft({ teachId: teach.id, learnId: learn.id });
  };

  return { teach, learn, changeTeach, changeLearn, rememberSwap };
}
