import "server-only";

import { getCategoryRepository } from "@/server/repositories/category.repository";
import { getSkillRepository } from "@/server/repositories/skill.repository";
import type { Category, SkillOption, SkillOverview } from "@/types/skill.types";

export async function getSkillOverview(): Promise<SkillOverview[]> {
  const rows = await (await getSkillRepository()).findAllWithStudentCount();
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    categoryName: row.category_name,
    categorySlug: row.category_slug,
    studentCount: row.student_count,
  }));
}

/** For visitors who have not signed in yet. */
export async function getSkillCatalogue(): Promise<SkillOption[]> {
  const rows = await (await getSkillRepository()).findAllWithCategory();
  return rows.map(({ id, name, slug, category }) => ({
    id,
    name,
    slug,
    categoryName: category.name,
    categorySlug: category.slug,
  }));
}

export async function getSkillOptions(): Promise<SkillOption[]> {
  const skills = await getSkillOverview();
  return skills.toSorted((a, b) => a.categoryName.localeCompare(b.categoryName) || a.name.localeCompare(b.name));
}

export async function getCategories(): Promise<Category[]> {
  return (await getCategoryRepository()).findAll();
}
