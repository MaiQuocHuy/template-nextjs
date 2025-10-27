/**
 * Recent Searches Utility
 * LocalStorage utilities for managing recent search history
 */

import type { RecentSearch } from "@/lib/types/search";

const STORAGE_KEY = "nft_recent_searches";
const MAX_RECENT_SEARCHES = 10;

/**
 * Get recent searches from localStorage
 */
export function getRecentSearches(): RecentSearch[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const searches: RecentSearch[] = JSON.parse(stored);
    // Sort by timestamp descending
    return searches.sort((a, b) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
}

/**
 * Add a search to recent searches
 */
export function addRecentSearch(query: string, type: string): void {
  if (typeof window === "undefined") return;
  if (!query.trim()) return;

  try {
    const searches = getRecentSearches();

    // Remove duplicate if exists
    const filtered = searches.filter(
      (s) => !(s.query.toLowerCase() === query.toLowerCase() && s.type === type)
    );

    // Add new search at the beginning
    const newSearch: RecentSearch = {
      id: `${Date.now()}-${Math.random()}`,
      query,
      type: type as RecentSearch["type"],
      timestamp: Date.now(),
    };

    filtered.unshift(newSearch);

    // Keep only MAX_RECENT_SEARCHES
    const trimmed = filtered.slice(0, MAX_RECENT_SEARCHES);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error("Failed to save recent search:", error);
  }
}

/**
 * Clear all recent searches
 */
export function clearRecentSearches(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear recent searches:", error);
  }
}

/**
 * Remove a specific recent search
 */
export function removeRecentSearch(id: string): void {
  if (typeof window === "undefined") return;

  try {
    const searches = getRecentSearches();
    const filtered = searches.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Failed to remove recent search:", error);
  }
}
