import "server-only";

import { CHAT_LIMITS } from "@/features/chat/constants/chat.constants";
import { AppError } from "@/server/errors/app-error";
import { getExchangeRepository } from "@/server/repositories/exchange.repository";
import { getMessageRepository } from "@/server/repositories/message.repository";
import type { ChatMessage } from "@/types/chat.types";
import type { CurrentUser } from "@/types/user.types";

import { notifyLater } from "./notification.service";

type MessageRow = { id: number; sender_id: string; body: string; created_at: string };

const toChatMessage = (row: MessageRow): ChatMessage => ({
  id: row.id,
  senderId: row.sender_id,
  body: row.body,
  createdAt: row.created_at,
});

export async function getMessages(exchangeId: string, before?: number): Promise<ChatMessage[]> {
  const rows = await (await getMessageRepository()).findPage(exchangeId, CHAT_LIMITS.pageSize, before);
  return rows.map(toChatMessage).reverse();
}

export async function sendMessage(exchangeId: string, body: string, user: CurrentUser): Promise<ChatMessage> {
  const repository = await getMessageRepository();
  const [exchange, recent] = await Promise.all([
    (await getExchangeRepository()).findDetails(exchangeId),
    repository.findPage(exchangeId, CHAT_LIMITS.pageSize),
  ]);
  if (!exchange) throw new AppError("NOT_FOUND");
  const message = await repository.create(exchangeId, user.id, body);

  // Email only the first unread message, so a conversation never becomes a flood of emails.
  const recipientIds = exchange.lessons
    .filter(({ teacher_id: memberId, last_read_at: lastReadAt }) => {
      const latest = recent.find(({ sender_id: senderId }) => senderId !== memberId);
      const hasUnread = latest && (!lastReadAt || new Date(latest.created_at) > new Date(lastReadAt));
      return memberId !== user.id && !hasUnread;
    })
    .map(({ teacher_id: memberId }) => memberId);
  notifyLater({ event: "message", exchangeId, recipientIds, actorName: user.profile.full_name });

  return toChatMessage(message);
}

export async function markExchangeRead(exchangeId: string): Promise<void> {
  await (await getExchangeRepository()).markRead(exchangeId);
}
