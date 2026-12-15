import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes.constants";
import { serializeMarketplace, type MarketplaceFilters } from "@/features/marketplace/utils/search-params";

type MarketplacePaginationProps = { page: number; pageCount: number; filters: MarketplaceFilters };

export function MarketplacePagination({ page, pageCount, filters }: MarketplacePaginationProps) {
  const hrefFor = (target: number) => serializeMarketplace(ROUTES.marketplace, { ...filters, page: target });

  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-4">
      {page > 1 && (
        <Button asChild variant="outline">
          <Link href={hrefFor(page - 1)}>Previous</Link>
        </Button>
      )}
      <span className="text-sm text-muted-foreground tabular-nums">
        Page {page} of {pageCount}
      </span>
      {page < pageCount && (
        <Button asChild variant="outline">
          <Link href={hrefFor(page + 1)}>Next</Link>
        </Button>
      )}
    </nav>
  );
}
