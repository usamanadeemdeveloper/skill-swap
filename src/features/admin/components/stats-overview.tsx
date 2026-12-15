import { EXCHANGE_STATUS_LABELS } from "@/features/exchanges/constants/exchange.constants";
import type { AdminStats } from "@/types/admin.types";
import type { ExchangeStatus } from "@/types/exchange.types";

export function StatsOverview({ stats }: { stats: AdminStats }) {
  const totals = [
    { label: "Students", value: stats.students },
    { label: "Suspended", value: stats.suspended },
    { label: "Skills", value: stats.skills },
    { label: "Reviews", value: stats.reviews },
  ];
  const statuses = Object.entries(stats.exchanges) as [ExchangeStatus, number][];
  const largest = Math.max(1, ...statuses.map(([, count]) => count));

  return (
    <div className="space-y-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-xl border bg-card md:grid-cols-4 md:divide-x">
        {totals.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse p-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-heading text-4xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Exchanges by status</h2>
        <dl className="space-y-3 rounded-xl border bg-card p-6">
          {statuses.map(([status, count]) => (
            <div key={status} className="grid grid-cols-[6rem_1fr_2rem] items-center gap-3 text-sm">
              <dt>{EXCHANGE_STATUS_LABELS[status]}</dt>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary" style={{ width: `${(count / largest) * 100}%` }} />
              </div>
              <dd className="text-right font-medium tabular-nums">{count}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
