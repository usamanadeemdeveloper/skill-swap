"use client";

import { useState } from "react";

import type { SkillOption } from "@/types/skill.types";

export function useSkillPicker(options: SkillOption[], onSelect: (skillId: number) => void) {
  const [isOpen, setIsOpen] = useState(false);
  const groups = Object.entries(Object.groupBy(options, ({ categoryName }) => categoryName));

  const select = (skillId: number) => {
    onSelect(skillId);
    setIsOpen(false);
  };

  return { isOpen, setIsOpen, groups, select };
}
