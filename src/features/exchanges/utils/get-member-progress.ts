import type { ExchangeMember, ExchangeStatus } from "@/types/exchange.types";

export function getMemberProgress(member: ExchangeMember, status: ExchangeStatus) {
  if (status === "pending") {
    return { isDone: member.hasAccepted, label: member.hasAccepted ? "Agreed" : "Not answered yet" };
  }
  if (status === "accepted" || status === "completed") {
    return { isDone: member.hasCompleted, label: member.hasCompleted ? "Confirmed" : "In progress" };
  }
  return null;
}
