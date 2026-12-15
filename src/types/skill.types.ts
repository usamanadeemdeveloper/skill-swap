import type { Enums } from "@/types/database.types";

export type SkillKind = Enums<"skill_kind">;
export type SkillLevel = Enums<"skill_level">;

export type SkillTag = { id: number; name: string; level?: SkillLevel };

export type SkillOption = { id: number; name: string; slug: string; categoryName: string; categorySlug: string };
export type SkillOverview = SkillOption & { studentCount: number };
export type Category = { id: number; name: string; slug: string };
