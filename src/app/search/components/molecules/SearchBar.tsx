/**
 * SearchBar Component
 * Large centered search input with recent searches dropdown
 */

"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Clock, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
  removeRecentSearch,
} from "@/lib/utils/recent-searches";
import type { RecentSearch } from "@/lib/types/search";

interface SearchBarProps {
  defaultQuery?: string;
  defaultType?: string;
  onSearch?: (query: string) => void;
}

export function SearchBar({
  defaultQuery = "",
  defaultType = "nft",
  onSearch,
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(defaultQuery);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  // Show popover when hovering or typing (if there are recent searches)
  useEffect(() => {
    if (recentSearches.length > 0 && (isHovered || query.length > 0)) {
      setIsOpen(true);
    } else if (!isHovered && query.length === 0) {
      setIsOpen(false);
    }
  }, [isHovered, query, recentSearches.length]);

  // Update query when URL changes
  useEffect(() => {
    const urlQuery = searchParams.get("query") || "";
    setQuery(urlQuery);
  }, [searchParams]);

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query;
    if (!finalQuery.trim()) return;

    // Add to recent searches
    addRecentSearch(finalQuery, defaultType);
    setRecentSearches(getRecentSearches());

    // Update URL
    const params = new URLSearchParams(searchParams);
    params.set("query", finalQuery);
    router.push(`/search?${params.toString()}`);

    // Close popover and reset hover state
    setIsOpen(false);
    setIsHovered(false);

    // Call callback
    onSearch?.(finalQuery);

    // Blur input
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setIsHovered(false);
      inputRef.current?.blur();
    }
  };

  const handleRecentClick = (search: RecentSearch) => {
    setQuery(search.query);
    setIsOpen(false);
    setIsHovered(false);
    handleSearch(search.query);
  };

  const handleRemoveRecent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeRecentSearch(id);
    const updated = getRecentSearches();
    setRecentSearches(updated);
    
    // Close popover if no more recent searches
    if (updated.length === 0) {
      setIsOpen(false);
    }
  };

  const handleClearAll = () => {
    clearRecentSearches();
    setRecentSearches([]);
    setIsOpen(false);
  };

  return (
    <div 
      className="w-full max-w-3xl mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Popover open={isOpen} onOpenChange={setIsOpen} modal={false}>
        <PopoverTrigger asChild>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search NFTs, collections, or users..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="h-14 pl-12 pr-24 text-lg border-2 focus-visible:ring-2"
            />
            {query && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="absolute right-14 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                tabIndex={-1}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSearch();
              }}
              onMouseDown={(e) => {
                // Prevent input blur on button click
                e.preventDefault();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
              tabIndex={-1}
              type="button"
            >
              Search
            </Button>
          </div>
        </PopoverTrigger>

        {recentSearches.length > 0 && (
          <PopoverContent
            className="w-[var(--radix-popover-trigger-width)] p-2"
            align="start"
            onOpenAutoFocus={(e) => e.preventDefault()}
            onCloseAutoFocus={(e) => e.preventDefault()}
            onInteractOutside={(e) => {
              // Don't close when clicking the input or buttons
              const target = e.target as HTMLElement;
              if (target.closest('input') || target.closest('button')) {
                e.preventDefault();
              }
            }}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-sm font-medium text-muted-foreground">
                  Recent Searches
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearAll}
                  className="h-auto px-2 py-1 text-xs"
                >
                  Clear all
                </Button>
              </div>

              <div className="space-y-1">
                {recentSearches.slice(0, 5).map((search) => (
                  <div
                    key={search.id}
                    className="w-full flex items-center gap-2 px-2 py-2 rounded-md hover:bg-muted transition-colors group"
                  >
                    <button
                      onClick={() => handleRecentClick(search)}
                      className="flex items-center gap-2 flex-1 text-left"
                    >
                      <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <span className="flex-1 text-sm truncate">
                        {search.query}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {search.type}
                      </Badge>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveRecent(search.id, e);
                      }}
                      className="h-auto w-auto p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 rounded"
                    >
                      <X className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </PopoverContent>
        )}
      </Popover>

      {/* Search suggestions */}
      {!query && (
        <div className="mt-4 flex items-center gap-2 flex-wrap justify-center">
          <span className="text-sm text-muted-foreground">Try:</span>
          {["art", "dragon", "pixel", "cosmic"].map((suggestion) => (
            <Badge
              key={suggestion}
              variant="outline"
              className="cursor-pointer hover:bg-muted transition-colors"
              onClick={() => {
                setQuery(suggestion);
                handleSearch(suggestion);
              }}
            >
              {suggestion}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
