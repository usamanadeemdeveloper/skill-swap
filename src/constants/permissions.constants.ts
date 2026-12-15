import type { UserRole } from "@/types/user.types";

export const PERMISSIONS = {
  viewAdmin: "admin:view",
  manageStudents: "students:manage",
  manageCatalogue: "catalogue:manage",
  manageReviews: "reviews:manage",
  manageAdmins: "admins:manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

const ADMIN_PERMISSIONS: readonly Permission[] = [
  PERMISSIONS.viewAdmin,
  PERMISSIONS.manageStudents,
  PERMISSIONS.manageCatalogue,
  PERMISSIONS.manageReviews,
];

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  student: [],
  admin: ADMIN_PERMISSIONS,
  super_admin: [...ADMIN_PERMISSIONS, PERMISSIONS.manageAdmins],
};
