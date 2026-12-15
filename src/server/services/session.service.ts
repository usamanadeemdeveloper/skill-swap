import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import type { Permission } from "@/constants/permissions.constants";
import { ROUTES } from "@/constants/routes.constants";
import { AppError } from "@/server/errors/app-error";
import { findSessionClaims } from "@/server/repositories/auth.repository";
import { getProfileRepository } from "@/server/repositories/profile.repository";
import type { CurrentUser } from "@/types/user.types";
import { hasPermission } from "@/utils/permissions";

/** React's cache only shares the result within one request, so the layout and page do not both query it. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const claims = await findSessionClaims();
  if (!claims) return null;

  const profile = await (await getProfileRepository()).findById(claims.sub);
  return profile ? { id: claims.sub, email: claims.email ?? "", profile } : null;
});

export async function requireActiveUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) throw new AppError("UNAUTHENTICATED");
  if (user.profile.suspended_at) {
    throw new AppError("FORBIDDEN", { message: "Your account is suspended. Please contact an admin." });
  }
  return user;
}

export function assertPermission(user: CurrentUser, permission: Permission): void {
  if (!hasPermission(user.profile.role, permission)) throw new AppError("FORBIDDEN");
}

/** A profile counts as set up once the student has chosen a department. */
export function isOnboarded(user: CurrentUser): boolean {
  return Boolean(user.profile.department);
}

/** For pages: sends visitors to sign in instead of failing. */
export async function requirePageUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.signIn);
  return user;
}

export async function requireOnboardedPageUser(): Promise<CurrentUser> {
  const user = await requirePageUser();
  if (!isOnboarded(user)) redirect(ROUTES.onboarding);
  return user;
}

export async function requirePagePermission(permission: Permission): Promise<CurrentUser> {
  const user = await requirePageUser();
  if (user.profile.suspended_at || !hasPermission(user.profile.role, permission)) redirect(ROUTES.dashboard);
  return user;
}
