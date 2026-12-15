import type { SkillTag } from "@/types/skill.types";
import type { StudentIdentity, StudentSummary } from "@/types/student.types";

export type Match = Omit<StudentSummary, "offered" | "wanted"> & {
  theyTeach: SkillTag[];
  youTeach: SkillTag[];
  /** Set when you already have a pending or accepted exchange together. */
  openExchangeId: string | null;
};

export type ThreeWayMatch = {
  second: StudentIdentity;
  third: StudentIdentity;
  youTeach: SkillTag;
  secondTeaches: SkillTag;
  thirdTeaches: SkillTag;
};
