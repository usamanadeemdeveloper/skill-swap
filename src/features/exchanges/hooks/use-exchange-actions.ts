"use client";

import { cancelExchangeAction } from "@/features/exchanges/actions/cancel-exchange.action";
import { confirmExchangeAction } from "@/features/exchanges/actions/confirm-exchange.action";
import { respondToExchangeAction } from "@/features/exchanges/actions/respond-to-exchange.action";
import { EXCHANGE_MESSAGES } from "@/features/exchanges/constants/exchange.constants";
import { useServerAction } from "@/hooks/use-server-action";
import type { ExchangeStatus } from "@/types/exchange.types";

const RESPONSE_MESSAGES: Partial<Record<ExchangeStatus, string>> = {
  accepted: EXCHANGE_MESSAGES.accepted,
  pending: EXCHANGE_MESSAGES.waitingForOthers,
  rejected: EXCHANGE_MESSAGES.rejected,
};

export function useExchangeActions(exchangeId: string) {
  const response = useServerAction(respondToExchangeAction, {
    successMessage: ({ status }) => RESPONSE_MESSAGES[status],
  });
  const cancellation = useServerAction(cancelExchangeAction, { successMessage: EXCHANGE_MESSAGES.cancelled });
  const confirmation = useServerAction(confirmExchangeAction, {
    successMessage: ({ status }) =>
      status === "completed" ? EXCHANGE_MESSAGES.completed : EXCHANGE_MESSAGES.confirmed,
  });

  return {
    isPending: response.isPending || cancellation.isPending || confirmation.isPending,
    accept: () => response.execute({ exchangeId, accept: true }),
    reject: () => response.execute({ exchangeId, accept: false }),
    cancel: () => cancellation.execute({ exchangeId }),
    confirm: () => confirmation.execute({ exchangeId }),
  };
}
