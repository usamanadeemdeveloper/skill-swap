"use client";

import { useController, type Control } from "react-hook-form";

import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";
import type { SkillKind, SkillLevel, SkillOption } from "@/types/skill.types";

type Options = {
  control: Control<ProfileFormValues, unknown, ProfileInput>;
  kind: SkillKind;
  skillOptions: SkillOption[];
};

export function useSkillSelection({ control, kind, skillOptions }: Options) {
  const { field } = useController({ control, name: "skills" });
  const chosenIds = new Set(field.value.map(({ skillId }) => skillId));

  const selected = field.value
    .filter((skill) => skill.kind === kind)
    .flatMap((skill) => {
      const option = skillOptions.find(({ id }) => id === skill.skillId);
      return option ? [{ ...option, level: skill.level }] : [];
    });

  const add = (skillId: number) => field.onChange([...field.value, { skillId, kind, level: "beginner" }]);
  const remove = (skillId: number) => field.onChange(field.value.filter((skill) => skill.skillId !== skillId));
  const changeLevel = (skillId: number, level: SkillLevel) =>
    field.onChange(field.value.map((skill) => (skill.skillId === skillId ? { ...skill, level } : skill)));

  return { selected, available: skillOptions.filter(({ id }) => !chosenIds.has(id)), add, remove, changeLevel };
}
