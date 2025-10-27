/**
 * Search Component
 * Client-side wrapper for search functionality with state management
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { search } from "@/lib/api/search";
import { useDebounce } from "@/hooks/use-debounce";
import type {
  SearchType,
  SearchResult,
  SearchFilters,
} from "@/lib/types/search";
import { SearchBar } from "../molecules/SearchBar";
import { SearchTabs } from "../molecules/SearchTabs";
import { SearchResults } from "../molecules/SearchResults";

interface SearchProps {
  initialQuery?: string;
  initialType?: SearchType;
  initialResults?: SearchResult[];
  initialTotal?: number;
}

export function SearchForm({
  initialQuery = "",
  initialType = "nft",
  initialResults = [],
  initialTotal = 0,
}: SearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState<SearchType>(initialType);
  const [results, setResults] = useState<SearchResult[]>(initialResults);
  const [total, setTotal] = useState(initialTotal);
  const [isLoading, setIsLoading] = useState(false);
  const [filters] = useState<Partial<SearchFilters>>({});

  // Debounce query for auto-search
  const debouncedQuery = useDebounce(query, 500);

  // Perform search
  const performSearch = useCallback(
    async (searchQuery: string, searchType: SearchType) => {
      if (!searchQuery.trim()) {
        setResults([]);
        setTotal(0);
        return;
      }

      setIsLoading(true);

      try {
        const response = await search(searchQuery, searchType, filters);

        setResults(response.results);
        setTotal(response.total);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
        setTotal(0);
      } finally {
        setIsLoading(false);
      }
    },
    [filters]
  );

  // Update URL params
  const updateURL = useCallback(
    (newQuery: string, newType: SearchType) => {
      const params = new URLSearchParams(searchParams.toString());

      if (newQuery) {
        params.set("query", newQuery);
      } else {
        params.delete("query");
      }

      if (newType !== "nft") {
        params.set("type", newType);
      } else {
        params.delete("type");
      }

      const url = params.toString()
        ? `/search?${params.toString()}`
        : "/search";
      router.push(url, { scroll: false });
    },
    [router, searchParams]
  );

  // Handle search submit (Enter key or button click)
  const handleSearch = useCallback(
    (searchQuery: string) => {
      setQuery(searchQuery);
      updateURL(searchQuery, type);
      performSearch(searchQuery, type);
    },
    [type, updateURL, performSearch]
  );

  // Effect: Auto-search on debounced query change
  useEffect(() => {
    if (debouncedQuery !== initialQuery) {
      updateURL(debouncedQuery, type);
      performSearch(debouncedQuery, type);
    }
  }, [debouncedQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  // Effect: Sync with URL params on back/forward navigation
  useEffect(() => {
    const urlQuery = searchParams.get("query") || "";
    const urlType = (searchParams.get("type") as SearchType) || "nft";

    if (urlQuery !== query) {
      setQuery(urlQuery);
    }
    if (urlType !== type) {
      setType(urlType);
    }

    // Perform search if URL params changed
    if (urlQuery && (urlQuery !== query || urlType !== type)) {
      performSearch(urlQuery, urlType);
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="max-w-4xl mx-auto">
        <SearchBar
          defaultQuery={query}
          defaultType={type}
          onSearch={handleSearch}
        />
      </div>

      {/* Search Tabs */}
      <SearchTabs
        defaultType={type}
        resultCounts={{
          nft: type === "nft" ? total : 0,
          collection: type === "collection" ? total : 0,
          user: type === "user" ? total : 0,
        }}
      />

      {/* Search Results */}
      <SearchResults
        results={results}
        type={type}
        query={query}
        isLoading={isLoading}
      />
    </div>
  );
}
