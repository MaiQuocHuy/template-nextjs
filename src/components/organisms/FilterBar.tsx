/**
 * FilterBar Organism Component
 * Complete filter interface for marketplace
 */

"use client";

import { X, SlidersHorizontal } from "lucide-react";
import { SearchInput } from "@/components/atoms/SearchInput";
import { FilterDropdown } from "@/components/atoms/FilterDropdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type {
  MarketplaceFilters,
  SortOption,
  PriceRange,
} from "@/lib/types/marketplace";
import { SortSelect } from "../atoms/SortSelect";

interface FilterBarProps {
  filters: MarketplaceFilters;
  onFilterChange: (filters: Partial<MarketplaceFilters>) => void;
  onReset: () => void;
  categories: Array<{ name: string; count: number }>;
  resultCount?: number;
}

const PRICE_RANGE_OPTIONS = [
  { value: "all", label: "All Prices" },
  { value: "0-1", label: "Under 1 ETH" },
  { value: "1-5", label: "1 - 5 ETH" },
  { value: "5-10", label: "5 - 10 ETH" },
  { value: "10", label: "10+ ETH" },
];

export function FilterBar({
  filters,
  onFilterChange,
  onReset,
  categories,
  resultCount,
}: FilterBarProps) {
  const categoryOptions = [
    { value: "all", label: "All Categories" },
    ...categories.map((cat) => ({
      value: cat.name,
      label: `${cat.name} (${cat.count})`,
    })),
  ];

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.priceRange !== "all";

  return (
    <div className="space-y-4">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters & Sort
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-2">
                  Active
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Refine your NFT search</SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              <FilterContent
                filters={filters}
                onFilterChange={onFilterChange}
                categoryOptions={categoryOptions}
              />
              {hasActiveFilters && (
                <Button variant="outline" onClick={onReset} className="w-full">
                  <X className="h-4 w-4 mr-2" />
                  Clear All Filters
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filter Bar */}
      <Card className="hidden lg:block">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search */}
            <SearchInput
              value={filters.search}
              onChange={(value) => onFilterChange({ search: value })}
            />

            <Separator />

            {/* Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FilterDropdown
                label="Category"
                value={filters.category}
                onChange={(value) => onFilterChange({ category: value })}
                options={categoryOptions}
                placeholder="Select category"
              />

              <FilterDropdown
                label="Price Range"
                value={filters.priceRange}
                onChange={(value) =>
                  onFilterChange({ priceRange: value as PriceRange })
                }
                options={PRICE_RANGE_OPTIONS}
                placeholder="Select price range"
              />

              <SortSelect
                value={filters.sortBy as SortOption}
                onChange={(value) => onFilterChange({ sortBy: value })}
              />
            </div>

            {/* Active Filters & Result Count */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 flex-wrap">
                {resultCount !== undefined && (
                  <p className="text-sm text-muted-foreground">
                    {resultCount} {resultCount === 1 ? "NFT" : "NFTs"} found
                  </p>
                )}
                {hasActiveFilters && (
                  <>
                    <Separator orientation="vertical" className="h-4" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onReset}
                      className="h-8 text-xs"
                    >
                      <X className="h-3 w-3 mr-1" />
                      Clear Filters
                    </Button>
                  </>
                )}
              </div>

              {/* Active Filter Badges */}
              {hasActiveFilters && (
                <div className="flex items-center gap-2 flex-wrap">
                  {filters.search && (
                    <Badge variant="secondary">Search: {filters.search}</Badge>
                  )}
                  {filters.category !== "all" && (
                    <Badge variant="secondary">
                      Category: {filters.category}
                    </Badge>
                  )}
                  {filters.priceRange !== "all" && (
                    <Badge variant="secondary">
                      Price:{" "}
                      {
                        PRICE_RANGE_OPTIONS.find(
                          (o) => o.value === filters.priceRange
                        )?.label
                      }
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mobile Result Count */}
      <div className="lg:hidden">
        {resultCount !== undefined && (
          <p className="text-sm text-muted-foreground text-center">
            {resultCount} {resultCount === 1 ? "NFT" : "NFTs"} found
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Filter Content Component (for mobile sheet)
 */
function FilterContent({
  filters,
  onFilterChange,
  categoryOptions,
}: {
  filters: MarketplaceFilters;
  onFilterChange: (filters: Partial<MarketplaceFilters>) => void;
  categoryOptions: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="space-y-6">
      <SearchInput
        value={filters.search}
        onChange={(value) => onFilterChange({ search: value })}
      />

      <FilterDropdown
        label="Category"
        value={filters.category}
        onChange={(value) => onFilterChange({ category: value })}
        options={categoryOptions}
        placeholder="Select category"
      />

      <FilterDropdown
        label="Price Range"
        value={filters.priceRange}
        onChange={(value) =>
          onFilterChange({ priceRange: value as PriceRange })
        }
        options={PRICE_RANGE_OPTIONS}
        placeholder="Select price range"
      />

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Sort By</label>
        <SortSelect
          value={filters.sortBy as SortOption}
          onChange={(value) => onFilterChange({ sortBy: value })}
        />
      </div>
    </div>
  );
}
