import { PageHeaderSkeleton } from "@/components/shared/page-header-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { ExchangeListSkeleton } from "@/features/exchanges/components/exchange-list-skeleton";

export default function Loading() {
  return (
    <div className="space-y-8">
      <PageHeaderSkeleton />
      <Skeleton className="h-10" />
      <ExchangeListSkeleton />
    </div>
  );
}
