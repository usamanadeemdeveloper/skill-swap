import "server-only";

import type { CreateExchangeInput } from "@/features/exchanges/schemas/exchange.schema";
import type { NotificationEvent } from "@/server/email/email-templates";
import { toExchange } from "@/server/mappers/exchange.mapper";
import { getExchangeRepository } from "@/server/repositories/exchange.repository";
import type { Exchange, ExchangeCounts, ExchangeStatus } from "@/types/exchange.types";
import type { CurrentUser } from "@/types/user.types";

import { notifyLater } from "./notification.service";

const LIST_LIMIT = 50;

export async function getExchanges(
  user: CurrentUser,
  statuses: readonly ExchangeStatus[],
  limit = LIST_LIMIT,
): Promise<Exchange[]> {
  const repository = await getExchangeRepository();
  const [rows, unreadRows] = await Promise.all([
    repository.findByMember(user.id, statuses, limit),
    repository.countUnread(),
  ]);
  const unread = new Map(unreadRows.map((row) => [row.exchange_id, row.unread]));
  return rows.map((row) => toExchange(row, user.id, unread.get(row.id)));
}

/** Maps each partner's ID to the open exchange you share, so nobody is asked twice. */
export async function getOpenExchangesByPartner(user: CurrentUser): Promise<Map<string, string>> {
  const exchanges = await getExchanges(user, ["pending", "accepted"]);
  return new Map(
    exchanges.flatMap(({ id, members }) =>
      members.filter(({ isYou }) => !isYou).map((member) => [member.id, id] as const),
    ),
  );
}

export async function getExchange(id: string, user: CurrentUser): Promise<Exchange | null> {
  const row = await (await getExchangeRepository()).findDetails(id);
  return row ? toExchange(row, user.id) : null;
}

export async function getExchangeCounts(user: CurrentUser): Promise<ExchangeCounts> {
  const statuses = await (await getExchangeRepository()).findStatusesByMember(user.id);
  const counts: ExchangeCounts = { pending: 0, accepted: 0, rejected: 0, cancelled: 0, completed: 0 };
  statuses.forEach((status) => counts[status]++);
  return counts;
}

/** The database checks membership, skills and duplicates in one transaction. */
export async function createExchange(
  { lessons, message }: CreateExchangeInput,
  user: CurrentUser,
): Promise<{ exchangeId: string }> {
  const exchangeId = await (await getExchangeRepository()).create(lessons, message);
  await notifyPartners(exchangeId, "requested", user);
  return { exchangeId };
}

export async function respondToExchange(
  exchangeId: string,
  accept: boolean,
  user: CurrentUser,
): Promise<{ status: ExchangeStatus }> {
  const status = await (await getExchangeRepository()).respond(exchangeId, accept);
  if (status === "accepted" || status === "rejected") await notifyPartners(exchangeId, status, user);
  return { status };
}

export async function cancelExchange(exchangeId: string): Promise<void> {
  await (await getExchangeRepository()).cancel(exchangeId);
}

export async function confirmExchange(exchangeId: string, user: CurrentUser): Promise<{ status: ExchangeStatus }> {
  const status = await (await getExchangeRepository()).confirmCompletion(exchangeId);
  if (status === "completed") await notifyPartners(exchangeId, status, user);
  return { status };
}

async function notifyPartners(exchangeId: string, event: NotificationEvent, user: CurrentUser) {
  const exchange = await getExchange(exchangeId, user);
  const recipientIds = exchange?.members.filter(({ isYou }) => !isYou).map(({ id }) => id) ?? [];
  notifyLater({ event, exchangeId, recipientIds, actorName: user.profile.full_name });
}
