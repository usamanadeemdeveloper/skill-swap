"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { ALL_CATEGORIES, SEARCH_MAX_LENGTH } from "@/features/marketplace/constants/marketplace.constants";
import { useMarketplaceFilters } from "@/features/marketplace/hooks/use-marketplace-filters";
import type { Category } from "@/types/skill.types";

export function MarketplaceFilters({ categories }: { categories: Category[] }) {
  const { filters, isLoading, hasFilters, changeSearch, changeCategory, clearFilters } = useMarketplaceFilters();

  return (
    <search className="flex flex-col gap-3 sm:flex-row">
      <InputGroup className="sm:max-w-sm">
        <InputGroupInput
          type="search"
          name="search"
          aria-label="Search by skill or student name"
          placeholder="Search by skill or name"
          maxLength={SEARCH_MAX_LENGTH}
          value={filters.q}
          onChange={(event) => changeSearch(event.target.value)}
        />
        <InputGroupAddon>{isLoading ? <Spinner /> : <Search />}</InputGroupAddon>
      </InputGroup>
      <Select name="category" value={filters.category || ALL_CATEGORIES} onValueChange={changeCategory}>
        <SelectTrigger className="w-full sm:w-52" aria-label="Category">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_CATEGORIES}>All categories</SelectItem>
          {categories.map(({ slug, name }) => (
            <SelectItem key={slug} value={slug}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters && (
        <Button variant="ghost" onClick={clearFilters}>
          Clear filters
        </Button>
      )}
    </search>
  );
}
