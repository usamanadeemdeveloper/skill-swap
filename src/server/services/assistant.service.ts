import "server-only";

import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

import { DEFAULT_ERROR_MESSAGES } from "@/constants/error.constants";
import type { AssistantRequest } from "@/features/assistant/schemas/assistant.schema";
import { AI_LIMITS } from "@/server/ai/ai.constants";
import { getModel } from "@/server/ai/get-model";
import { ASSISTANT_INSTRUCTIONS } from "@/server/ai/prompts";
import { createAssistantTools } from "@/server/ai/tools/assistant-tools";
import { logger } from "@/server/logger/logger";
import type { CurrentUser } from "@/types/user.types";

export async function streamAssistantReply({ messages }: AssistantRequest, user: CurrentUser): Promise<Response> {
  const tools = createAssistantTools(user);
  const result = streamText({
    model: getModel("assistant"),
    temperature: AI_LIMITS.assistantTemperature,
    instructions: ASSISTANT_INSTRUCTIONS,
    messages: await convertToModelMessages(messages as unknown as UIMessage[], { tools }),
    tools,
    stopWhen: isStepCount(AI_LIMITS.steps),
    maxOutputTokens: AI_LIMITS.outputTokens,
    maxRetries: 0,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        logger.error({ err: error }, "Assistant reply failed");
        return DEFAULT_ERROR_MESSAGES.AI_UNAVAILABLE;
      },
    }),
  });
}
