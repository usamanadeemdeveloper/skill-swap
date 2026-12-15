import "server-only";

import { z } from "zod";

import { EXCHANGE_MESSAGE_MAX } from "@/features/exchanges/constants/exchange.constants";
import type { MessageDraftInput } from "@/features/exchanges/schemas/message-draft.schema";
import { PROFILE_LIMITS } from "@/features/profile/constants/profile.constants";
import { profileDraftSchema, type ProfileDraft } from "@/features/profile/schemas/profile-draft.schema";
import { generateStructured } from "@/server/ai/generate-structured";
import { MESSAGE_DRAFT_INSTRUCTIONS, PROFILE_DRAFT_INSTRUCTIONS } from "@/server/ai/prompts";

import { getSkillOptions } from "./skill.service";

/** Returns a draft for the form. Nothing is saved until the student presses save. */
export async function draftProfile(description: string): Promise<ProfileDraft> {
  const options = await getSkillOptions();
  const draft = await generateStructured({
    task: "profileDraft",
    schema: profileDraftSchema,
    instructions: PROFILE_DRAFT_INSTRUCTIONS,
    prompt: JSON.stringify({ skills: options.map(({ id, name }) => ({ id, name })), description }),
  });

  // Models can make up an ID or repeat a skill, so keep only real, unique skills.
  const knownIds = new Set(options.map(({ id }) => id));
  const skills = draft.skills
    .filter(({ skillId }, index, all) => knownIds.has(skillId) && all.findIndex((s) => s.skillId === skillId) === index)
    .slice(0, PROFILE_LIMITS.skillsMax);
  const isValidSemester =
    draft.semester !== null &&
    draft.semester >= PROFILE_LIMITS.semesterMin &&
    draft.semester <= PROFILE_LIMITS.semesterMax;

  return {
    department: draft.department.slice(0, PROFILE_LIMITS.textMax),
    semester: isValidSemester ? draft.semester : null,
    bio: draft.bio.slice(0, PROFILE_LIMITS.bioMax),
    skills,
  };
}

export async function draftRequestMessage(input: MessageDraftInput): Promise<{ message: string }> {
  const { message } = await generateStructured({
    task: "messageDraft",
    schema: z.object({ message: z.string() }),
    instructions: MESSAGE_DRAFT_INSTRUCTIONS,
    prompt: JSON.stringify(input),
  });
  return { message: message.slice(0, EXCHANGE_MESSAGE_MAX) };
}
