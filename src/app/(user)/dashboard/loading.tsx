import { CardGridSkeleton } from "@/components/shared/card-grid-skeleton";
import { PageHeaderSkeleton } from "@/components/shared/page-header-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { ExchangeListSkeleton } from "@/features/exchanges/components/exchange-list-skeleton";

export default function Loading() {
  return (
    <div className="space-y-10">
      <PageHeaderSkeleton />
      <Skeleton className="h-28 rounded-xl" />
      <ExchangeListSkeleton count={2} />
      <CardGridSkeleton count={3} cardClassName="h-80" />
    </div>
  );
}
