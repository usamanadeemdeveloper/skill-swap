import { callApi } from "@/lib/api-client";
import type { ChatMessage } from "@/types/chat.types";

const pathFor = (exchangeId: string) => `/api/exchanges/${exchangeId}/messages`;

export const postMessage = (exchangeId: string, body: string) =>
  callApi<ChatMessage>(pathFor(exchangeId), { method: "POST", body: { body } });

export const fetchEarlierMessages = (exchangeId: string, before: number) =>
  callApi<ChatMessage[]>(`${pathFor(exchangeId)}?before=${before}`);
