import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { PERMISSIONS } from "@/constants/permissions.constants";
import { StatsOverview } from "@/features/admin/components/stats-overview";
import { getAdminStats } from "@/server/services/admin.service";
import { requirePagePermission } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const admin = await requirePagePermission(PERMISSIONS.viewAdmin);

  return (
    <div className="space-y-8">
      <PageHeader title="Overview" description="How SkillSwap is doing right now." />
      <StatsOverview stats={await getAdminStats(admin)} />
    </div>
  );
}
