/**
 * Categories Query Hooks
 *
 * React Query hooks for category data fetching (public routes)
 */

"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getCategories, getCategory, type Category } from "./categories.api";

// ============================================
// Query Keys
// ============================================

export const categoriesKeys = {
  all: ["categories"] as const,
  lists: () => [...categoriesKeys.all, "list"] as const,
  list: (filters?: unknown) => [...categoriesKeys.lists(), filters] as const,
  details: () => [...categoriesKeys.all, "detail"] as const,
  detail: (id: string) => [...categoriesKeys.details(), id] as const,
};

// ============================================
// Queries
// ============================================

/**
 * Fetch all categories (PUBLIC ROUTE)
 *
 * @example
 * ```tsx
 * function CategoriesList() {
 *   const { data: categories, isLoading } = useCategories()
 *
 *   if (isLoading) return <div>Loading...</div>
 *
 *   return (
 *     <ul>
 *       {categories?.map(category => (
 *         <li key={category.id}>{category.name}</li>
 *       ))}
 *     </ul>
 *   )
 * }
 * ```
 */
export function useCategories(
  options?: Omit<
    UseQueryOptions<ApiTypes.ApiResponse<Category[]>, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: categoriesKeys.lists(),
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000, // 5 minutes (categories don't change often)
    ...options,
  });
}

/**
 * Fetch a single category by ID (PUBLIC ROUTE)
 *
 * @param id - Category ID
 *
 * @example
 * ```tsx
 * function CategoryDetails({ categoryId }: { categoryId: string }) {
 *   const { data: response } = useCategory(categoryId)
 *   const category = response?.data
 *
 *   return <div>{category?.name}</div>
 * }
 * ```
 */
export function useCategory(
  id: string,
  options?: Omit<
    UseQueryOptions<ApiTypes.ApiResponse<Category>, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: categoriesKeys.detail(id),
    queryFn: () => getCategory(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}
