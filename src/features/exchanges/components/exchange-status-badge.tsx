import { Badge } from "@/components/ui/badge";
import { EXCHANGE_STATUS_LABELS } from "@/features/exchanges/constants/exchange.constants";
import type { ExchangeStatus } from "@/types/exchange.types";

const STATUS_VARIANTS = {
  pending: "secondary",
  accepted: "default",
  completed: "default",
  rejected: "outline",
  cancelled: "outline",
} as const satisfies Record<ExchangeStatus, string>;

export function ExchangeStatusBadge({ status }: { status: ExchangeStatus }) {
  return <Badge variant={STATUS_VARIANTS[status]}>{EXCHANGE_STATUS_LABELS[status]}</Badge>;
}
