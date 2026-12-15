import { ROLE_PERMISSIONS, type Permission } from "@/constants/permissions.constants";
import type { UserRole } from "@/types/user.types";

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
