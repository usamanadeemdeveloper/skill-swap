import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";
import { DashboardSection } from "@/features/dashboard/components/dashboard-section";
import { ExchangeSummary } from "@/features/dashboard/components/exchange-summary";
import { describeRequests } from "@/features/dashboard/utils/describe-requests";
import { ExchangeList } from "@/features/exchanges/components/exchange-list";
import { MatchGrid } from "@/features/matching/components/match-grid";
import { getDashboard } from "@/server/services/dashboard.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireOnboardedPageUser();
  const { counts, exchanges, matches, requestCount } = await getDashboard(user);

  return (
    <div className="space-y-10">
      <PageHeader
        title={`Hello, ${user.profile.full_name.split(" ")[0]}`}
        description={describeRequests(requestCount)}
      />
      <ExchangeSummary counts={counts} />
      <DashboardSection title="Open exchanges" href={ROUTES.exchanges} linkLabel="See all exchanges">
        <ExchangeList exchanges={exchanges} emptyTitle="No open exchanges" />
      </DashboardSection>
      <DashboardSection title="Best matches" href={ROUTES.matches} linkLabel="See all matches">
        {matches.length > 0 ? (
          <MatchGrid matches={matches} userId={user.id} />
        ) : (
          <StatusMessage
            title="No matches yet"
            description="Add more skills to your profile to find someone."
            linkHref={ROUTES.profile}
            linkLabel="Add skills"
          />
        )}
      </DashboardSection>
    </div>
  );
}
