/**
 * Collections Store
 * Zustand store for managing collections state with filters, sorting, and pagination
 */

import { create } from "zustand";
import type {
  Collection,
  CollectionCategory,
  CollectionSortOption,
} from "@/lib/types/collections";

interface CollectionsState {
  // Data
  collections: Collection[];
  featuredCollections: Collection[];
  totalCount: number;

  // Filters
  category: CollectionCategory;
  trending: boolean;
  verified: boolean;

  // Sorting
  sortBy: CollectionSortOption;

  // Pagination
  offset: number;
  limit: number;
  hasMore: boolean;

  // UI State
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;

  // Result summary
  showingFrom: number;
  showingTo: number;
}

interface CollectionsActions {
  // Data actions
  setCollections: (collections: Collection[]) => void;
  appendCollections: (collections: Collection[]) => void;
  setFeaturedCollections: (collections: Collection[]) => void;
  setTotalCount: (count: number) => void;

  // Filter actions
  setCategory: (category: CollectionCategory) => void;
  setTrending: (trending: boolean) => void;
  setVerified: (verified: boolean) => void;

  // Sort actions
  setSortBy: (sortBy: CollectionSortOption) => void;

  // Pagination actions
  loadMore: () => void;
  resetPagination: () => void;

  // UI actions
  setLoading: (loading: boolean) => void;
  setLoadingMore: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Reset
  resetFilters: () => void;
  reset: () => void;
}

type CollectionsStore = CollectionsState & CollectionsActions;

const initialState: CollectionsState = {
  collections: [],
  featuredCollections: [],
  totalCount: 0,
  category: "All",
  trending: false,
  verified: false,
  sortBy: "volume-high",
  offset: 0,
  limit: 20,
  hasMore: true,
  isLoading: false,
  isLoadingMore: false,
  error: null,
  showingFrom: 0,
  showingTo: 0,
};

export const useCollectionsStore = create<CollectionsStore>((set, get) => ({
  ...initialState,

  // Data actions
  setCollections: (collections) => {
    const { offset, limit, totalCount } = get();
    set({
      collections,
      showingFrom: collections.length > 0 ? 1 : 0,
      showingTo: Math.min(offset + collections.length, totalCount),
      hasMore: offset + collections.length < totalCount,
    });
  },

  appendCollections: (newCollections) => {
    const { collections, offset, totalCount } = get();
    const updatedCollections = [...collections, ...newCollections];
    set({
      collections: updatedCollections,
      showingTo: Math.min(offset + updatedCollections.length, totalCount),
      hasMore: offset + updatedCollections.length < totalCount,
    });
  },

  setFeaturedCollections: (collections) =>
    set({ featuredCollections: collections }),

  setTotalCount: (count) => set({ totalCount: count }),

  // Filter actions
  setCategory: (category) => {
    set({ category, offset: 0, collections: [] });
  },

  setTrending: (trending) => {
    set({ trending, offset: 0, collections: [] });
  },

  setVerified: (verified) => {
    set({ verified, offset: 0, collections: [] });
  },

  // Sort actions
  setSortBy: (sortBy) => {
    set({ sortBy, offset: 0, collections: [] });
  },

  // Pagination actions
  loadMore: () => {
    const { offset, limit, collections } = get();
    set({ offset: offset + collections.length });
  },

  resetPagination: () => {
    set({ offset: 0, collections: [], hasMore: true });
  },

  // UI actions
  setLoading: (loading) => set({ isLoading: loading }),
  setLoadingMore: (loading) => set({ isLoadingMore: loading }),
  setError: (error) => set({ error }),

  // Reset actions
  resetFilters: () => {
    set({
      category: "All",
      trending: false,
      verified: false,
      sortBy: "volume-high",
      offset: 0,
      collections: [],
    });
  },

  reset: () => set(initialState),
}));
