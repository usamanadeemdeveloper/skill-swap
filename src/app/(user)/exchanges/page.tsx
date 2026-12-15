import type { Metadata } from "next";

import { LinkTabs } from "@/components/shared/link-tabs";
import { PageHeader } from "@/components/shared/page-header";
import { ROUTES } from "@/constants/routes.constants";
import { ExchangeList } from "@/features/exchanges/components/exchange-list";
import { EXCHANGE_TABS } from "@/features/exchanges/constants/exchange.constants";
import { getExchangeCounts, getExchanges } from "@/server/services/exchange.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Exchanges" };

export default async function ExchangesPage({ searchParams }: PageProps<"/exchanges">) {
  const user = await requireOnboardedPageUser();
  const { status } = await searchParams;
  const activeTab = EXCHANGE_TABS.find(({ value }) => value === status) ?? EXCHANGE_TABS[0];
  const [exchanges, counts] = await Promise.all([getExchanges(user, activeTab.statuses), getExchangeCounts(user)]);

  const tabs = EXCHANGE_TABS.map(({ value, label, statuses }) => ({
    label,
    href: `${ROUTES.exchanges}?status=${value}`,
    isActive: value === activeTab.value,
    count: statuses.reduce((total, item) => total + counts[item], 0),
  }));

  return (
    <div className="space-y-8">
      <PageHeader title="Exchanges" description="Follow every swap from first request to finished." />
      <LinkTabs label="Exchange status" tabs={tabs} />
      <ExchangeList exchanges={exchanges} emptyTitle={activeTab.empty} />
    </div>
  );
}
