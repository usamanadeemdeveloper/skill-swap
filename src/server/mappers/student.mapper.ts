import "server-only";

import type { Json } from "@/types/database.types";
import type { SkillTag } from "@/types/skill.types";
import type { StudentIdentity } from "@/types/student.types";

type IdentityRow = { id: string; full_name: string; avatar_url: string | null };

export function toStudentIdentity(row: IdentityRow): StudentIdentity {
  return { id: row.id, fullName: row.full_name, avatarUrl: row.avatar_url };
}

/** Our database functions always build this shape. */
export function toSkillTags(value: Json): SkillTag[] {
  return value as SkillTag[];
}
