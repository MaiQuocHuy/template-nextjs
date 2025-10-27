/**
 * SortDropdown Molecule Component
 * Dropdown for sorting collections by volume, newest, or popular
 */

"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowUpDown } from "lucide-react";
import type { CollectionSortOption } from "@/lib/types/collections";

interface SortDropdownProps {
  value: CollectionSortOption;
  onChange: (value: CollectionSortOption) => void;
  className?: string;
}

const SORT_OPTIONS: { value: CollectionSortOption; label: string }[] = [
  { value: "volume-high", label: "Volume (High to Low)" },
  { value: "volume-low", label: "Volume (Low to High)" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Popular" },
];

export function SortDropdown({
  value,
  onChange,
  className,
}: SortDropdownProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={className}
        aria-label="Sort collections"
        role="combobox"
      >
        <ArrowUpDown className="w-4 h-4 mr-2" />
        <SelectValue placeholder="Sort by..." />
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
