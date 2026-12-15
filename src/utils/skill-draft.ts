import { z } from "zod";

const STORAGE_KEY = "skillswap:skill-draft";
const skillDraftSchema = z.object({ teachId: z.number().int().positive(), learnId: z.number().int().positive() });

type SkillDraft = z.infer<typeof skillDraftSchema>;

/** Remembers a visitor's choices in their own browser until their profile is saved. */
export function saveSkillDraft(draft: SkillDraft): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Storage can be blocked. The visitor simply picks their skills again.
  }
}

export function readSkillDraft(): SkillDraft | null {
  try {
    return skillDraftSchema.safeParse(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null")).data ?? null;
  } catch {
    return null;
  }
}

export function clearSkillDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was stored.
  }
}
