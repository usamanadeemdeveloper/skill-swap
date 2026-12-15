import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ProfileFormSkeleton() {
  return (
    <Card aria-hidden>
      <CardContent className="grid gap-6">
        <Skeleton className="h-14" />
        <div className="grid gap-5 sm:grid-cols-2">
          <Skeleton className="h-14" />
          <Skeleton className="h-14" />
        </div>
        <Skeleton className="h-32" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-9 w-36" />
      </CardContent>
    </Card>
  );
}
