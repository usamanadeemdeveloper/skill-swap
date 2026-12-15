import "server-only";

import { PROFILE_MESSAGES } from "@/features/profile/constants/profile.constants";
import type { ProfileDefaults, ProfileInput } from "@/features/profile/schemas/profile.schema";
import { AppError } from "@/server/errors/app-error";
import { toStudentIdentity } from "@/server/mappers/student.mapper";
import { getProfileRepository } from "@/server/repositories/profile.repository";
import type { StudentSummary } from "@/types/student.types";
import type { CurrentUser } from "@/types/user.types";

export async function getProfileForm(user: CurrentUser): Promise<ProfileDefaults> {
  const profile = await (await getProfileRepository()).findWithSkills(user.id);
  if (!profile) throw new AppError("NOT_FOUND");
  return {
    fullName: profile.full_name,
    department: profile.department ?? "",
    semester: profile.semester ?? undefined,
    bio: profile.bio ?? "",
    skills: profile.profile_skills.map(({ kind, level, skill }) => ({ skillId: skill.id, kind, level })),
  };
}

export async function saveProfile(input: ProfileInput, user: CurrentUser): Promise<void> {
  const repository = await getProfileRepository();
  try {
    // Skills go first: if one is invalid, the rest of the profile stays unchanged.
    await repository.replaceSkills(input.skills);
  } catch (error) {
    if (error instanceof AppError && error.code === "CONFLICT") {
      throw new AppError("CONFLICT", { message: PROFILE_MESSAGES.unknownSkill, cause: error });
    }
    throw error;
  }
  await repository.updateById(user.id, {
    full_name: input.fullName,
    department: input.department,
    semester: input.semester,
    bio: input.bio || null,
  });
}

export async function setEmailNotifications(isEnabled: boolean, user: CurrentUser): Promise<void> {
  await (await getProfileRepository()).updateById(user.id, { email_notifications: isEnabled });
}

/** Returns null for unknown, suspended or unfinished profiles. */
export async function getStudent(id: string): Promise<StudentSummary | null> {
  const profile = await (await getProfileRepository()).findWithSkills(id);
  if (!profile || profile.suspended_at || !profile.department) return null;

  const pickSkills = (kind: "offered" | "wanted") =>
    profile.profile_skills
      .filter((entry) => entry.kind === kind)
      .map(({ skill, level }) => ({ id: skill.id, name: skill.name, level }));

  return {
    ...toStudentIdentity(profile),
    department: profile.department,
    semester: profile.semester,
    bio: profile.bio,
    offered: pickSkills("offered"),
    wanted: pickSkills("wanted"),
  };
}
