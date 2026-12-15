import "server-only";

import { SEARCH_MAX_LENGTH, STUDENTS_PER_PAGE } from "@/features/marketplace/constants/marketplace.constants";
import type { MarketplaceFilters } from "@/features/marketplace/utils/search-params";
import { toSkillTags, toStudentIdentity } from "@/server/mappers/student.mapper";
import { getStudentRepository } from "@/server/repositories/student.repository";
import type { StudentSummary } from "@/types/student.types";

type StudentFilters = Partial<Pick<MarketplaceFilters, "q" | "category" | "skill" | "page">>;
type StudentPage = { students: StudentSummary[]; total: number; page: number; pageCount: number };

export async function searchStudents(
  { q, category, skill, page = 1 }: StudentFilters,
  limit = STUDENTS_PER_PAGE,
): Promise<StudentPage> {
  const currentPage = Math.max(1, page);
  const rows = await (
    await getStudentRepository()
  ).search({
    search: q?.trim().slice(0, SEARCH_MAX_LENGTH) || undefined,
    category: category || undefined,
    skill: skill || undefined,
    limit,
    offset: (currentPage - 1) * limit,
  });
  const total = rows[0]?.total_count ?? 0;

  return {
    students: rows.map((row) => ({
      ...toStudentIdentity(row),
      department: row.department,
      semester: row.semester,
      bio: row.bio,
      offered: toSkillTags(row.offered),
      wanted: toSkillTags(row.wanted),
    })),
    total,
    page: currentPage,
    pageCount: Math.ceil(total / limit),
  };
}
