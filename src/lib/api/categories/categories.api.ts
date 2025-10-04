/**
 * Categories API Functions
 *
 * Public API endpoints for categories
 */

import { api } from "../core/api-client";

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  courseCount: number;
}

/**
 * Fetch all categories (PUBLIC ROUTE)
 *
 * @example
 * ```typescript
 * const categories = await getCategories()
 * ```
 */
export async function getCategories(): Promise<
  ApiTypes.ApiResponse<Category[]>
> {
  return api.get<ApiTypes.ApiResponse<Category[]>>("/categories");
}

/**
 * Fetch a single category by ID (PUBLIC ROUTE)
 *
 * @param id - Category ID
 */
export async function getCategory(
  id: string
): Promise<ApiTypes.ApiResponse<Category>> {
  return api.get<ApiTypes.ApiResponse<Category>>(`/admin/categories/${id}`);
}
