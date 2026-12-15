import type { ExchangeStatus } from "@/types/exchange.types";

export const EXCHANGE_MESSAGE_MAX = 500;

export const EXCHANGE_MESSAGES = {
  sent: "Your request is on its way.",
  accepted: "You accepted. Your exchange can begin.",
  waitingForOthers: "You accepted. We're waiting for the others.",
  rejected: "You declined this request.",
  cancelled: "Your request is cancelled.",
  confirmed: "Marked as done. We're waiting for the others to confirm.",
  completed: "Exchange completed. Well done!",
  planReady: "Your learning plan is ready.",
} as const;

export const EXCHANGE_STATUS_LABELS: Record<ExchangeStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  completed: "Completed",
  rejected: "Declined",
  cancelled: "Cancelled",
};

export const EXCHANGE_TABS = [
  { value: "pending", label: "Pending", statuses: ["pending"], empty: "No pending requests right now." },
  { value: "accepted", label: "Accepted", statuses: ["accepted"], empty: "No exchanges in progress." },
  { value: "completed", label: "Completed", statuses: ["completed"], empty: "You haven't completed an exchange yet." },
  {
    value: "closed",
    label: "Closed",
    statuses: ["rejected", "cancelled"],
    empty: "No declined or cancelled requests.",
  },
] as const satisfies readonly { value: string; label: string; statuses: readonly ExchangeStatus[]; empty: string }[];

export type ExchangeTab = (typeof EXCHANGE_TABS)[number]["value"];
export const EXCHANGE_TAB_VALUES = EXCHANGE_TABS.map(({ value }) => value);
