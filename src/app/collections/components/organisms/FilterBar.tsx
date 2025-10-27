/**
 * FilterBar Organism Component
 * Complete filter interface for collections with categories, toggles, and sorting
 */

"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CategoryTabs } from "@/components/atoms/CategoryTabs";
import { FilterToggle } from "@/components/atoms/FilterToggle";
import { SortDropdown } from "../molecules/SortDropdown";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  CollectionCategory,
  CollectionSortOption,
} from "@/lib/types/collections";

const CATEGORIES: CollectionCategory[] = [
  "All",
  "Art",
  "Photography",
  "Gaming",
  "Music",
  "Sports",
  "Utility",
];

interface FilterBarProps {
  category: CollectionCategory;
  trending: boolean;
  verified: boolean;
  sortBy: CollectionSortOption;
  onCategoryChange: (category: CollectionCategory) => void;
  onTrendingChange: (trending: boolean) => void;
  onVerifiedChange: (verified: boolean) => void;
  onSortChange: (sortBy: CollectionSortOption) => void;
  onReset: () => void;
  className?: string;
}

export function FilterBar({
  category,
  trending,
  verified,
  sortBy,
  onCategoryChange,
  onTrendingChange,
  onVerifiedChange,
  onSortChange,
  onReset,
  className,
}: FilterBarProps) {
  const hasActiveFilters = category !== "All" || trending || verified;

  return (
    <div className={cn("space-y-4 p-4 bg-card rounded-lg border", className)}>
      {/* Category Tabs */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Categories</h3>
        <CategoryTabs
          categories={CATEGORIES}
          activeCategory={category}
          onCategoryChange={onCategoryChange}
        />
      </div>

      {/* Filters and Sort Row */}
      <div className="flex flex-wrap items-center gap-4 pt-4 border-t">
        {/* Filter Toggles */}
        <div className="flex flex-wrap items-center gap-4 flex-1">
          <FilterToggle
            id="trending-toggle"
            label="Trending"
            checked={trending}
            onCheckedChange={onTrendingChange}
            tooltip="Show collections with rising popularity and high trading activity"
          />
          <FilterToggle
            id="verified-toggle"
            label="Verified"
            checked={verified}
            onCheckedChange={onVerifiedChange}
            tooltip="Show only verified collections with blue checkmark authentication"
          />
        </div>

        {/* Sort Dropdown */}
        <SortDropdown
          value={sortBy}
          onChange={onSortChange}
          className="w-[200px]"
        />

        {/* Reset Button */}
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onReset} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
