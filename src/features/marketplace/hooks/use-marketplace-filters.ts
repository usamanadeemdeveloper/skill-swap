"use client";

import { debounce, useQueryStates } from "nuqs";
import { useTransition } from "react";

import { ALL_CATEGORIES, SEARCH_DELAY_MS } from "@/features/marketplace/constants/marketplace.constants";
import { marketplaceParsers } from "@/features/marketplace/utils/search-params";

export function useMarketplaceFilters() {
  const [isLoading, startTransition] = useTransition();
  const [filters, setFilters] = useQueryStates(marketplaceParsers, { shallow: false, startTransition });

  const changeSearch = (q: string) =>
    setFilters({ q, page: 1 }, { limitUrlUpdates: q ? debounce(SEARCH_DELAY_MS) : undefined });
  const changeCategory = (value: string) =>
    setFilters({ category: value === ALL_CATEGORIES ? "" : value, skill: "", page: 1 });
  const clearFilters = () => setFilters({ q: "", category: "", skill: "", page: 1 });

  return {
    filters,
    isLoading,
    hasFilters: Boolean(filters.q || filters.category || filters.skill),
    changeSearch,
    changeCategory,
    clearFilters,
  };
}
