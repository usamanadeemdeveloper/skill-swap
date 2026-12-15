import type { SkillTag } from "@/types/skill.types";

export type StudentIdentity = { id: string; fullName: string; avatarUrl: string | null };

export type StudentSummary = StudentIdentity & {
  department: string | null;
  semester: number | null;
  bio: string | null;
  offered: SkillTag[];
  wanted: SkillTag[];
};
