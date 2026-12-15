import { Skeleton } from "@/components/ui/skeleton";

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-2">
      <span role="status" className="sr-only">
        Loading
      </span>
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-5 w-full max-w-sm" />
    </div>
  );
}
