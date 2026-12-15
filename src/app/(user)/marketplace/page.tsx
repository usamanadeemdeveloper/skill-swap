import type { Metadata } from "next";

import { LinkTabs } from "@/components/shared/link-tabs";
import { PageHeader } from "@/components/shared/page-header";
import { ROUTES } from "@/constants/routes.constants";
import { MarketplaceFilters } from "@/features/marketplace/components/marketplace-filters";
import { SkillDirectory } from "@/features/marketplace/components/skill-directory";
import { StudentResults } from "@/features/marketplace/components/student-results";
import { loadMarketplaceFilters, serializeMarketplace } from "@/features/marketplace/utils/search-params";
import { searchStudents } from "@/server/services/marketplace.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";
import { getCategories, getSkillOverview } from "@/server/services/skill.service";

export const metadata: Metadata = { title: "Marketplace" };

export default async function MarketplacePage({ searchParams }: PageProps<"/marketplace">) {
  await requireOnboardedPageUser();
  const filters = await loadMarketplaceFilters(searchParams);
  const isSkillView = filters.view === "skills";

  const tabs = [
    { label: "Students", href: ROUTES.marketplace, isActive: !isSkillView },
    { label: "All skills", href: serializeMarketplace(ROUTES.marketplace, { view: "skills" }), isActive: isSkillView },
  ];

  return (
    <div className="space-y-8">
      <PageHeader title="Marketplace" description="Browse what other students can teach you." />
      <LinkTabs label="Marketplace view" tabs={tabs} />
      {isSkillView ? <SkillView /> : <StudentView filters={filters} />}
    </div>
  );
}

async function SkillView() {
  return <SkillDirectory skills={await getSkillOverview()} />;
}

async function StudentView({ filters }: { filters: Awaited<ReturnType<typeof loadMarketplaceFilters>> }) {
  const [categories, results] = await Promise.all([getCategories(), searchStudents(filters)]);
  return (
    <>
      <MarketplaceFilters categories={categories} />
      <StudentResults {...results} filters={filters} />
    </>
  );
}
