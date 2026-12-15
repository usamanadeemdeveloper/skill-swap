import { z } from "zod";

import { SKILL_LEVELS } from "@/constants/skill.constants";

export const profileDescriptionSchema = z.object({
  description: z.string().trim().min(20, "Write a sentence or two about yourself.").max(1000),
});

export const profileDraftSchema = z.object({
  department: z.string(),
  semester: z.number().int().nullable(),
  bio: z.string(),
  skills: z.array(
    z.object({ skillId: z.number().int(), kind: z.enum(["offered", "wanted"]), level: z.enum(SKILL_LEVELS) }),
  ),
});

export type ProfileDraft = z.infer<typeof profileDraftSchema>;
