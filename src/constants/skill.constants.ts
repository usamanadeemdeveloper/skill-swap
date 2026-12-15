import type { SkillLevel } from "@/types/skill.types";

export const SKILL_LEVELS = ["beginner", "intermediate", "advanced"] as const satisfies readonly SkillLevel[];

export const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
