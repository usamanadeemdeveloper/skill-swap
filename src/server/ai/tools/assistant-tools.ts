import "server-only";

import { tool, type InferUITools, type UIMessage } from "ai";
import { z } from "zod";

import { EXCHANGE_MESSAGE_MAX } from "@/features/exchanges/constants/exchange.constants";
import { getExchanges } from "@/server/services/exchange.service";
import { searchStudents } from "@/server/services/marketplace.service";
import { getMatches } from "@/server/services/match.service";
import { getSkillOverview } from "@/server/services/skill.service";
import type { CurrentUser } from "@/types/user.types";

const RESULT_LIMIT = 6;

/** Every tool calls a service as the signed-in student. None of them can save or send anything. */
export function createAssistantTools(user: CurrentUser) {
  return {
    listSkills: tool({
      description: "List every skill on SkillSwap with how many students teach it.",
      inputSchema: z.object({}),
      execute: async () =>
        (await getSkillOverview()).map(({ name, categoryName, studentCount }) => ({
          name,
          category: categoryName,
          students: studentCount,
        })),
    }),
    searchStudents: tool({
      description: "Find students by a skill they teach or by name.",
      inputSchema: z.object({ search: z.string().max(60).describe("A skill or a student's name") }),
      execute: async ({ search }) => {
        const { students, total } = await searchStudents({ q: search }, RESULT_LIMIT);
        return {
          total,
          students: students.map(({ fullName, department, semester, offered, wanted }) => ({
            fullName,
            department,
            semester,
            teaches: offered.map(({ name }) => name),
            wantsToLearn: wanted.map(({ name }) => name),
          })),
        };
      },
    }),
    findMatches: tool({
      description: "Find students who teach what this student wants and want what this student teaches.",
      inputSchema: z.object({}),
      execute: async () =>
        (await getMatches(user, RESULT_LIMIT)).map(
          ({ id, fullName, department, theyTeach, youTeach, openExchangeId }) => ({
            studentId: id,
            fullName,
            department,
            theyTeach,
            youTeach,
            alreadySwapping: openExchangeId !== null,
          }),
        ),
    }),
    listMyExchanges: tool({
      description: "List this student's own exchange requests and exchanges with their status.",
      inputSchema: z.object({}),
      execute: async () =>
        (await getExchanges(user, ["pending", "accepted", "completed"], RESULT_LIMIT)).map((exchange) => ({
          status: exchange.status,
          with: exchange.members.filter(({ isYou }) => !isYou).map(({ fullName }) => fullName),
          youLearn: exchange.youLearn.skill.name,
          youTeach: exchange.youTeach.skill.name,
          needsYourResponse: exchange.needsYourResponse,
          needsYourConfirmation: exchange.needsYourConfirmation,
        })),
    }),
    prepareRequest: tool({
      description: "Prepare a swap request for the student to review. It is not sent until they confirm it.",
      inputSchema: z.object({
        studentId: z.string().describe("studentId from findMatches"),
        learnSkillId: z.number().int().describe("ID of a skill from theyTeach"),
        teachSkillId: z.number().int().describe("ID of a skill from youTeach"),
        message: z.string().max(EXCHANGE_MESSAGE_MAX).describe("A short, friendly message from the student"),
      }),
      execute: async ({ studentId, learnSkillId, teachSkillId, message }) => {
        const match = (await getMatches(user)).find(({ id }) => id === studentId);
        const learn = match?.theyTeach.find(({ id }) => id === learnSkillId);
        const teach = match?.youTeach.find(({ id }) => id === teachSkillId);
        if (!match || !learn || !teach) return { isReady: false as const, reason: "That is not a current match." };
        if (match.openExchangeId) return { isReady: false as const, reason: "You already have an open swap together." };
        return { isReady: true as const, userId: user.id, studentId, fullName: match.fullName, learn, teach, message };
      },
    }),
  };
}

export type AssistantTools = InferUITools<ReturnType<typeof createAssistantTools>>;
export type AssistantMessage = UIMessage<never, never, AssistantTools>;
