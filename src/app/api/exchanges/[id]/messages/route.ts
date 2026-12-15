import { loadMessagesSchema, sendMessageSchema } from "@/features/chat/schemas/chat.schema";
import { createUserRoute } from "@/server/http/create-route";
import { getMessages, sendMessage } from "@/server/services/chat.service";

export const GET = createUserRoute({ name: "chat.load", schema: loadMessagesSchema }, ({ id, before }) =>
  getMessages(id, before),
);

export const POST = createUserRoute(
  { name: "chat.send", schema: sendMessageSchema, rateLimit: "chat" },
  ({ id, body }, user) => sendMessage(id, body, user),
);
