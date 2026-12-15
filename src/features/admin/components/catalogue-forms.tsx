"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCatalogueForm } from "@/features/admin/hooks/use-catalogue-form";
import type { Category } from "@/types/skill.types";

export function CatalogueForms({ categories }: { categories: Category[] }) {
  const { skill, category } = useCatalogueForm();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <form onSubmit={skill.onSubmit} className="space-y-3 rounded-xl border bg-card p-4">
        <h2 className="font-semibold">Add a skill</h2>
        <Input
          name="skill-name"
          aria-label="Skill name"
          placeholder="Skill name"
          value={skill.name}
          onChange={(event) => skill.setName(event.target.value)}
        />
        <Select name="skill-category" value={skill.categoryId} onValueChange={skill.setCategoryId}>
          <SelectTrigger className="w-full" aria-label="Category">
            <SelectValue placeholder="Choose a category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(({ id, name }) => (
              <SelectItem key={id} value={String(id)}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>{skill.errors.name?.[0] ?? skill.errors.categoryId?.[0]}</FieldError>
        <SubmitButton isPending={skill.isPending}>Add skill</SubmitButton>
      </form>
      <form onSubmit={category.onSubmit} className="space-y-3 rounded-xl border bg-card p-4">
        <h2 className="font-semibold">Add a category</h2>
        <Input
          name="category-name"
          aria-label="Category name"
          placeholder="Category name"
          value={category.name}
          onChange={(event) => category.setName(event.target.value)}
        />
        <FieldError>{category.errors.name?.[0]}</FieldError>
        <SubmitButton isPending={category.isPending}>Add category</SubmitButton>
      </form>
    </div>
  );
}
