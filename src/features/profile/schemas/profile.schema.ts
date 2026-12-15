import { z } from "zod";

import { SKILL_LEVELS } from "@/constants/skill.constants";
import { PROFILE_LIMITS, PROFILE_MESSAGES } from "@/features/profile/constants/profile.constants";

export const profileSkillSchema = z.object({
  skillId: z.number().int().positive(),
  kind: z.enum(["offered", "wanted"]),
  level: z.enum(SKILL_LEVELS),
});

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(PROFILE_LIMITS.nameMin, "Enter your full name.")
    .max(PROFILE_LIMITS.textMax, "Use 80 characters or fewer."),
  department: z
    .string()
    .trim()
    .min(PROFILE_LIMITS.nameMin, "Enter your department.")
    .max(PROFILE_LIMITS.textMax, "Use 80 characters or fewer."),
  semester: z.number("Choose your semester.").int().min(PROFILE_LIMITS.semesterMin).max(PROFILE_LIMITS.semesterMax),
  bio: z.string().trim().max(PROFILE_LIMITS.bioMax, "Use 500 characters or fewer."),
  skills: z
    .array(profileSkillSchema)
    .max(PROFILE_LIMITS.skillsMax, "Choose up to 20 skills.")
    .refine((skills) => skills.some(({ kind }) => kind === "offered"), PROFILE_MESSAGES.needsOffered)
    .refine((skills) => skills.some(({ kind }) => kind === "wanted"), PROFILE_MESSAGES.needsWanted)
    .refine(
      (skills) => new Set(skills.map(({ skillId }) => skillId)).size === skills.length,
      PROFILE_MESSAGES.duplicateSkill,
    ),
});

export const emailNotificationsSchema = z.object({ isEnabled: z.boolean() });

export type ProfileSkillInput = z.infer<typeof profileSkillSchema>;
export type ProfileInput = z.output<typeof profileSchema>;
export type ProfileFormValues = z.input<typeof profileSchema>;
/** A new student has no semester yet. */
export type ProfileDefaults = Omit<ProfileFormValues, "semester"> & { semester?: number };
