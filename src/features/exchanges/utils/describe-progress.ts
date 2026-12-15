import type { Exchange } from "@/types/exchange.types";

/** One sentence that tells the student what happens next. */
export function describeProgress(exchange: Exchange): string {
  const waitingFor = exchange.members
    .filter((member) => !member.isYou && !(exchange.status === "pending" ? member.hasAccepted : member.hasCompleted))
    .map(({ fullName }) => fullName)
    .join(" and ");

  switch (exchange.status) {
    case "pending":
      return exchange.needsYourResponse ? "Waiting for your answer" : `Waiting for ${waitingFor} to answer`;
    case "accepted":
      return exchange.needsYourConfirmation ? "In progress" : `Waiting for ${waitingFor} to confirm`;
    case "completed":
      return "Everyone confirmed this exchange";
    case "rejected":
      return "This request was declined";
    case "cancelled":
      return "This request was cancelled";
  }
}
