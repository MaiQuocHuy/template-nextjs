/**
 * Discounts API Functions
 *
 * Authenticated API endpoints for discounts with pagination support
 */

import { api } from "../core";
import { CreateDiscountDto, UpdateDiscountDto } from "./discounts.dto";

// User information in discount
export interface DiscountOwnerUser {
  id: string;
  name: string;
  email: string;
}

// Discount entity matching backend response
export interface Discount {
  id: string;
  code: string;
  discountPercent: number;
  description?: string;
  type: "REFERRAL" | "GENERAL";
  ownerUser?: DiscountOwnerUser | null;
  startDate?: string | null;
  endDate?: string | null;
  usageLimit?: number | null;
  perUserLimit?: number | null;
  isActive: boolean;
  currentUsageCount: number;
  remainingUsageCount: number;
  createdAt: string;
  updatedAt: string;
}

// // Pagination info matching backend response
// export interface PageInfo {
//   number: number;
//   size: number;
//   totalPages: number;
//   totalElements: number;
//   first: boolean;
//   last: boolean;
// }

// // API response wrapper matching backend format
// export interface ApiResponse<T> {
//   statusCode: number;
//   message: string;
//   data: T;
//   timestamp: string;
// }

// // Paginated data structure
// export interface PaginatedData<T> {
//   content: T[];
//   page: PageInfo;
// }

// // Complete paginated response
// export type ApiTypes.PaginatedResponse<T> = ApiResponse<PaginatedData<T>>;

// Query parameters for pagination
export interface DiscountQueryParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: "ASC" | "DESC";
}

/**
 * Fetch paginated discounts (AUTHENTICATED ROUTE)
 *
 * @param params - Query parameters for pagination and sorting
 *
 * @example
 * ```typescript
 * const response = await getDiscounts({
 *   page: 0,
 *   size: 10,
 *   sortBy: 'createdAt',
 *   sortDir: 'DESC'
 * })
 * // Returns:
 * // {
 * //   statusCode: 200,
 * //   message: "Discounts retrieved successfully",
 * //   data: {
 * //     content: [...],
 * //     page: { number: 0, size: 10, totalPages: 2, ... }
 * //   },
 * //   timestamp: "2025-10-04T16:27:38.717+07:00"
 * // }
 * ```
 */
export async function getDiscounts(
  params: DiscountQueryParams = {}
): Promise<ApiTypes.PaginatedResponse<Discount>> {
  const {
    page = 0,
    size = 10,
    sortBy = "createdAt",
    sortDir = "DESC",
  } = params;

  const queryParams = new URLSearchParams({
    page: page.toString(),
    size: size.toString(),
    sortBy,
    sortDir,
  });

  return api.get<ApiTypes.PaginatedResponse<Discount>>(
    `/discounts?${queryParams.toString()}`
  );
}

/**
 * Fetch a single discount by ID (AUTHENTICATED ROUTE)
 *
 * @param id - Discount ID
 */
export async function getDiscount(
  id: string
): Promise<ApiTypes.ApiResponse<Discount>> {
  return api.get<ApiTypes.ApiResponse<Discount>>(`/discounts/${id}`);
}

/**
 * Create a new discount (AUTHENTICATED ROUTE)
 *
 * @param data - Discount data
 */
export async function createDiscount(
  data: CreateDiscountDto
): Promise<ApiTypes.ApiResponse<Discount>> {
  return api.post<ApiTypes.ApiResponse<Discount>>("/discounts", data);
}

/**
 * Update an existing discount (AUTHENTICATED ROUTE)
 *
 * @param id - Discount ID
 * @param data - Updated discount data
 */
export async function updateDiscount(
  id: string,
  data: UpdateDiscountDto
): Promise<ApiTypes.ApiResponse<Discount>> {
  return api.patch<ApiTypes.ApiResponse<Discount>>(`/discounts/${id}`, data);
}

/**
 * Delete a discount (AUTHENTICATED ROUTE)
 *
 * @param id - Discount ID
 */
export async function deleteDiscount(
  id: string
): Promise<ApiTypes.ApiResponse<null>> {
  return api.delete<ApiTypes.ApiResponse<null>>(`/discounts/${id}`);
}
