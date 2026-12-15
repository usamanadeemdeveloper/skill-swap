import { CardGridSkeleton } from "@/components/shared/card-grid-skeleton";
import { PageHeaderSkeleton } from "@/components/shared/page-header-skeleton";

export default function Loading() {
  return (
    <div className="space-y-8">
      <PageHeaderSkeleton />
      <CardGridSkeleton cardClassName="h-80" />
    </div>
  );
}
