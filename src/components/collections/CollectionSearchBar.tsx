/**
 * Collection Search Bar Component
 * Elegant search input with debouncing and smooth animations
 */

"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCollectionSearchStore } from "@/stores/collection-search-store";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";

interface CollectionSearchBarProps {
  className?: string;
  placeholder?: string;
}

export function CollectionSearchBar({
  className,
  placeholder = "Search NFTs by name, token ID, or rarity...",
}: CollectionSearchBarProps) {
  const { searchTerm, setSearchTerm, resetSearch, filteredItems, allItems } =
    useCollectionSearchStore();
  const [localValue, setLocalValue] = React.useState(searchTerm);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Debounced search term (300ms delay)
  const debouncedSearchTerm = useDebounce(localValue, 300);

  // Update store when debounced value changes
  React.useEffect(() => {
    setSearchTerm(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchTerm]);

  // Handle input change
  const handleInputChange = (value: string) => {
    setLocalValue(value);
  };

  // Clear search
  const handleClear = () => {
    setLocalValue("");
    setSearchTerm("");
    resetSearch();
    inputRef.current?.focus();
  };

  const showClearButton = localValue.length > 0;
  const resultCount = filteredItems.length;
  const totalCount = allItems.length;

  return (
    <div className={cn("w-full", className)}>
      {/* Search Input Container */}
      <div className="relative group">
        {/* Search Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>

        {/* Input Field */}
        <Input
          ref={inputRef}
          type="text"
          value={localValue}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "pl-12 pr-20 h-12 rounded-2xl",
            "border-muted shadow-sm",
            "focus-visible:ring-2 focus-visible:ring-primary/20",
            "transition-all duration-200",
            "text-base",
            "group-hover:border-primary/50",
          )}
        />

        {/* Clear Button */}
        {showClearButton && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2",
              "h-8 w-8 p-0 rounded-full",
              "hover:bg-muted transition-all duration-200",
              "animate-in fade-in zoom-in duration-150",
            )}
          >
            <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
          </Button>
        )}
      </div>

      {/* Search Results Counter */}
      {searchTerm && (
        <div
          className={cn(
            "mt-3 text-sm text-muted-foreground text-center",
            "animate-in fade-in slide-in-from-top-2 duration-200",
          )}
        >
          {resultCount > 0 ? (
            <span>
              Found{" "}
              <span className="font-semibold text-foreground">
                {resultCount}
              </span>{" "}
              {resultCount === 1 ? "NFT" : "NFTs"} out of {totalCount}
            </span>
          ) : (
            <span className="text-destructive font-medium">
              No NFTs found matching "{searchTerm}"
            </span>
          )}
        </div>
      )}
    </div>
  );
}
