import "server-only";

import { PERMISSIONS, type Permission } from "@/constants/permissions.constants";
import { logger } from "@/server/logger/logger";
import { toStudentIdentity } from "@/server/mappers/student.mapper";
import { getAdminRepository } from "@/server/repositories/admin.repository";
import { getCategoryRepository } from "@/server/repositories/category.repository";
import { getSkillRepository } from "@/server/repositories/skill.repository";
import type { AdminStats, AdminStudent } from "@/types/admin.types";
import type { CurrentUser } from "@/types/user.types";
import { slugify } from "@/utils/slugify";

import { removeReview } from "./review.service";
import { assertPermission } from "./session.service";

const STUDENT_LIMIT = 50;

/** Every change checks the permission first and is written to the log. */
async function runAdminChange(
  admin: CurrentUser,
  permission: Permission,
  details: Record<string, unknown>,
  change: () => Promise<void>,
) {
  assertPermission(admin, permission);
  await change();
  logger.info({ adminId: admin.id, ...details }, "Admin change");
}

export async function getAdminStats(admin: CurrentUser): Promise<AdminStats> {
  assertPermission(admin, PERMISSIONS.viewAdmin);
  return (await (await getAdminRepository()).getStats()) as AdminStats;
}

export async function getAdminStudents(admin: CurrentUser, search: string): Promise<AdminStudent[]> {
  assertPermission(admin, PERMISSIONS.manageStudents);
  const rows = await (await getAdminRepository()).findStudents(search.trim().slice(0, 60), STUDENT_LIMIT);
  return rows.map((row) => ({
    ...toStudentIdentity(row),
    department: row.department,
    role: row.role,
    isSuspended: row.suspended_at !== null,
  }));
}

export async function setSuspension(admin: CurrentUser, userId: string, isSuspended: boolean) {
  await runAdminChange(admin, PERMISSIONS.manageStudents, { change: "suspension", userId, isSuspended }, async () =>
    (await getAdminRepository()).setSuspension(userId, isSuspended),
  );
}

export async function setRole(admin: CurrentUser, userId: string, role: "student" | "admin") {
  await runAdminChange(admin, PERMISSIONS.manageAdmins, { change: "role", userId, role }, async () =>
    (await getAdminRepository()).setRole(userId, role),
  );
}

export async function addSkill(admin: CurrentUser, name: string, categoryId: number) {
  await runAdminChange(admin, PERMISSIONS.manageCatalogue, { change: "addSkill", name }, async () =>
    (await getSkillRepository()).insert({ name, slug: slugify(name), category_id: categoryId }),
  );
}

export async function removeSkill(admin: CurrentUser, id: number) {
  await runAdminChange(admin, PERMISSIONS.manageCatalogue, { change: "removeSkill", id }, async () =>
    (await getSkillRepository()).deleteById(id),
  );
}

export async function addCategory(admin: CurrentUser, name: string) {
  await runAdminChange(admin, PERMISSIONS.manageCatalogue, { change: "addCategory", name }, async () =>
    (await getCategoryRepository()).insert({ name, slug: slugify(name) }),
  );
}

export async function moderateReview(admin: CurrentUser, id: string) {
  await runAdminChange(admin, PERMISSIONS.manageReviews, { change: "removeReview", id }, () => removeReview(id));
}
