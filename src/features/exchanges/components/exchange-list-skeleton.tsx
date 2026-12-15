import { Skeleton } from "@/components/ui/skeleton";

export function ExchangeListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4" aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-32 rounded-xl" />
      ))}
    </div>
  );
}
