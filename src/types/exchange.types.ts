import type { LearningPlan } from "@/schemas/learning-plan.schema";
import type { Enums } from "@/types/database.types";
import type { SkillTag } from "@/types/skill.types";
import type { StudentIdentity } from "@/types/student.types";

export type ExchangeStatus = Enums<"exchange_status">;

export type ExchangeMember = StudentIdentity & {
  lessonId: string;
  teaches: SkillTag;
  learnerName: string;
  hasAccepted: boolean;
  hasCompleted: boolean;
  isYou: boolean;
};

export type Exchange = {
  id: string;
  status: ExchangeStatus;
  message: string | null;
  createdAt: string;
  updatedAt: string;
  isSender: boolean;
  members: ExchangeMember[];
  youTeach: { skill: SkillTag; learnerName: string };
  youLearn: {
    lessonId: string;
    skill: SkillTag;
    teacher: StudentIdentity;
    plan: LearningPlan | null;
    isReviewed: boolean;
  };
  unreadCount: number;
  needsYourResponse: boolean;
  needsYourConfirmation: boolean;
};

export type ExchangeCounts = Record<ExchangeStatus, number>;
