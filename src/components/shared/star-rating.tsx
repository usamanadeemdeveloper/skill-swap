import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={cn("size-4", value <= rating ? "fill-paper-learn text-paper-learn" : "text-muted-foreground/40")}
        />
      ))}
    </span>
  );
}
