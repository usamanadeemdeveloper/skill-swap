import { CardGridSkeleton } from "@/components/shared/card-grid-skeleton";
import { PageHeaderSkeleton } from "@/components/shared/page-header-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-8">
      <PageHeaderSkeleton />
      <Skeleton className="h-10" />
      <Skeleton className="h-8 max-w-xl" />
      <CardGridSkeleton cardClassName="h-72" />
    </div>
  );
}
