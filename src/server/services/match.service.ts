import "server-only";

import { toSkillTags, toStudentIdentity } from "@/server/mappers/student.mapper";
import { getStudentRepository } from "@/server/repositories/student.repository";
import type { CurrentUser } from "@/types/user.types";
import type { SkillTag } from "@/types/skill.types";
import type { Match, ThreeWayMatch } from "@/types/match.types";

import { getOpenExchangesByPartner } from "./exchange.service";

export async function getMatches(user: CurrentUser, limit = 24): Promise<Match[]> {
  const repository = await getStudentRepository();
  const [rows, openExchanges] = await Promise.all([repository.findMatches(limit), getOpenExchangesByPartner(user)]);
  return rows.map((row) => ({
    ...toStudentIdentity(row),
    department: row.department,
    semester: row.semester,
    bio: row.bio,
    theyTeach: toSkillTags(row.they_teach),
    youTeach: toSkillTags(row.you_teach),
    openExchangeId: openExchanges.get(row.id) ?? null,
  }));
}

export async function getThreeWayMatches(limit = 6): Promise<ThreeWayMatch[]> {
  const rows = await (await getStudentRepository()).findThreeWayMatches(limit);
  return rows.map((row) => ({
    second: { id: row.second_id, fullName: row.second_name, avatarUrl: row.second_avatar },
    third: { id: row.third_id, fullName: row.third_name, avatarUrl: row.third_avatar },
    youTeach: row.you_teach as SkillTag,
    secondTeaches: row.second_teaches as SkillTag,
    thirdTeaches: row.third_teaches as SkillTag,
  }));
}
