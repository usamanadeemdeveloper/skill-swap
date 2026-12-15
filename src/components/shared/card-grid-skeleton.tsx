import { Skeleton } from "@/components/ui/skeleton";

export function CardGridSkeleton({ count = 6, cardClassName = "h-56" }: { count?: number; cardClassName?: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className={`rounded-xl ${cardClassName}`} />
      ))}
    </div>
  );
}
