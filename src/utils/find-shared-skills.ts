import type { SkillTag } from "@/types/skill.types";

/** Skills that one student offers and the other wants. */
export function findSharedSkills(offered: SkillTag[], wanted: SkillTag[]): SkillTag[] {
  const wantedIds = new Set(wanted.map(({ id }) => id));
  return offered.filter(({ id }) => wantedIds.has(id));
}
