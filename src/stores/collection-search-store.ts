/**
 * Collection Search Store
 * Manages search state for NFT filtering within collection detail page
 */

import { create } from "zustand";
import type { NFTItem } from "@/app/api/profile/collections/[id]/route";

interface CollectionSearchState {
  // Search term
  searchTerm: string;
  setSearchTerm: (term: string) => void;

  // Original items from API
  allItems: NFTItem[];
  setAllItems: (items: NFTItem[]) => void;

  // Filtered items based on search
  filteredItems: NFTItem[];
  setFilteredItems: (items: NFTItem[]) => void;

  // Search status
  isSearching: boolean;
  setIsSearching: (status: boolean) => void;

  // Reset search
  resetSearch: () => void;

  // Filter items based on search term
  filterItems: () => void;
}

export const useCollectionSearchStore = create<CollectionSearchState>(
  (set, get) => ({
    searchTerm: "",
    setSearchTerm: (term: string) => {
      set({ searchTerm: term });
      // Auto-filter when search term changes
      get().filterItems();
    },

    allItems: [],
    setAllItems: (items: NFTItem[]) => {
      set({ allItems: items, filteredItems: items });
    },

    filteredItems: [],
    setFilteredItems: (items: NFTItem[]) => {
      set({ filteredItems: items });
    },

    isSearching: false,
    setIsSearching: (status: boolean) => {
      set({ isSearching: status });
    },

    resetSearch: () => {
      const { allItems } = get();
      set({
        searchTerm: "",
        filteredItems: allItems,
        isSearching: false,
      });
    },

    filterItems: () => {
      const { searchTerm, allItems } = get();

      // If search is empty, show all items
      if (!searchTerm.trim()) {
        set({ filteredItems: allItems, isSearching: false });
        return;
      }

      set({ isSearching: true });

      // Filter items based on search term (case-insensitive)
      const query = searchTerm.toLowerCase().trim();
      const filtered = allItems.filter((item) => {
        // Search in name
        const matchesName = item.name.toLowerCase().includes(query);

        // Search in ID (token ID)
        const matchesId = item.id.toLowerCase().includes(query);

        // Search in rarity
        const matchesRarity =
          item.rarity?.toLowerCase().includes(query) || false;

        // Search in owner name
        const matchesOwner = item.owner.name.toLowerCase().includes(query);

        return matchesName || matchesId || matchesRarity || matchesOwner;
      });

      set({ filteredItems: filtered, isSearching: false });
    },
  })
);
