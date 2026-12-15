"use client";

import { useState, type FormEvent } from "react";

import { addCategoryAction } from "@/features/admin/actions/add-category.action";
import { addSkillAction } from "@/features/admin/actions/add-skill.action";
import { useServerAction } from "@/hooks/use-server-action";

export function useCatalogueForm() {
  const [skillName, setSkillName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const skill = useServerAction(addSkillAction, { successMessage: "Skill added.", onSuccess: () => setSkillName("") });
  const category = useServerAction(addCategoryAction, {
    successMessage: "Category added.",
    onSuccess: () => setCategoryName(""),
  });

  return {
    skill: {
      name: skillName,
      setName: setSkillName,
      categoryId,
      setCategoryId,
      isPending: skill.isPending,
      errors: skill.fieldErrors,
      onSubmit: (event: FormEvent) => {
        event.preventDefault();
        skill.execute({ name: skillName, categoryId: Number(categoryId) });
      },
    },
    category: {
      name: categoryName,
      setName: setCategoryName,
      isPending: category.isPending,
      errors: category.fieldErrors,
      onSubmit: (event: FormEvent) => {
        event.preventDefault();
        category.execute({ name: categoryName });
      },
    },
  };
}
