import { assistantRequestSchema } from "@/features/assistant/schemas/assistant.schema";
import { createUserRoute } from "@/server/http/create-route";
import { streamAssistantReply } from "@/server/services/assistant.service";

export const maxDuration = 60;

export const POST = createUserRoute(
  { name: "assistant.reply", schema: assistantRequestSchema, rateLimit: "ai" },
  streamAssistantReply,
);
