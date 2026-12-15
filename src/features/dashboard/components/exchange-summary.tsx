import Link from "next/link";

import { ROUTES } from "@/constants/routes.constants";
import { EXCHANGE_TABS } from "@/features/exchanges/constants/exchange.constants";
import type { ExchangeCounts } from "@/types/exchange.types";

const SUMMARY_TABS = EXCHANGE_TABS.filter(({ value }) => value !== "closed");

export function ExchangeSummary({ counts }: { counts: ExchangeCounts }) {
  return (
    <nav aria-label="Exchanges by status">
      <ul className="grid grid-cols-3 divide-x rounded-xl border bg-card">
        {SUMMARY_TABS.map(({ value, label, statuses }) => (
          <li key={value}>
            <Link
              href={`${ROUTES.exchanges}?status=${value}`}
              className="block p-4 transition-colors hover:bg-accent sm:p-6"
            >
              <span className="block font-heading text-3xl font-bold tabular-nums sm:text-4xl">
                {statuses.reduce((total, status) => total + counts[status], 0)}
              </span>
              <span className="text-sm text-muted-foreground">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
