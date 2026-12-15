import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";
import type { Exchange } from "@/types/exchange.types";

import { ExchangeCard } from "./exchange-card";

export function ExchangeList({ exchanges, emptyTitle }: { exchanges: Exchange[]; emptyTitle: string }) {
  if (exchanges.length === 0) {
    return (
      <StatusMessage
        title={emptyTitle}
        description="Your matches are a good place to start."
        linkHref={ROUTES.matches}
        linkLabel="See your matches"
      />
    );
  }

  return (
    <ul className="grid gap-4">
      {exchanges.map((exchange) => (
        <li key={exchange.id}>
          <ExchangeCard exchange={exchange} />
        </li>
      ))}
    </ul>
  );
}
