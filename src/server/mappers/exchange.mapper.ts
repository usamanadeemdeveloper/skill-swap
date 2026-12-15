import "server-only";

import { learningPlanSchema } from "@/schemas/learning-plan.schema";
import { toStudentIdentity } from "@/server/mappers/student.mapper";
import type { ExchangeRow } from "@/server/repositories/exchange.repository";
import type { Exchange } from "@/types/exchange.types";

export function toExchange(row: ExchangeRow, userId: string, unreadCount = 0): Exchange {
  const nameOf = (id: string) => row.lessons.find((lesson) => lesson.teacher_id === id)?.teacher.full_name ?? "";
  const taught = row.lessons.find((lesson) => lesson.teacher_id === userId);
  const learned = row.lessons.find((lesson) => lesson.learner_id === userId);
  if (!taught || !learned) throw new Error(`Exchange ${row.id} does not include this member`);

  return {
    id: row.id,
    status: row.status,
    message: row.message,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isSender: row.created_by === userId,
    members: row.lessons.map((lesson) => ({
      ...toStudentIdentity(lesson.teacher),
      lessonId: lesson.id,
      teaches: lesson.skill,
      learnerName: nameOf(lesson.learner_id),
      hasAccepted: lesson.accepted_at !== null,
      hasCompleted: lesson.completed_at !== null,
      isYou: lesson.teacher_id === userId,
    })),
    youTeach: { skill: taught.skill, learnerName: nameOf(taught.learner_id) },
    youLearn: {
      lessonId: learned.id,
      skill: learned.skill,
      teacher: toStudentIdentity(learned.teacher),
      plan: learningPlanSchema.safeParse(learned.learning_plan).data ?? null,
      isReviewed: learned.review !== null,
    },
    unreadCount,
    needsYourResponse: row.status === "pending" && taught.accepted_at === null,
    needsYourConfirmation: row.status === "accepted" && taught.completed_at === null,
  };
}
