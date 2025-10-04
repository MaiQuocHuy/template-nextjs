/**
 * Discounts Query Hooks
 *
 * React Query hooks for discount data fetching with pagination (authenticated routes)
 */

"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getDiscounts,
  getDiscount,
  createDiscount,
  updateDiscount,
  deleteDiscount,
  type Discount,
  type DiscountQueryParams,
} from "./discounts.api";
import { CreateDiscountDto, UpdateDiscountDto } from "./discounts.dto";

// ============================================
// Query Keys
// ============================================

export const discountsKeys = {
  all: ["discounts"] as const,
  lists: () => [...discountsKeys.all, "list"] as const,
  list: (params?: DiscountQueryParams) =>
    [...discountsKeys.lists(), params] as const,
  details: () => [...discountsKeys.all, "detail"] as const,
  detail: (id: string) => [...discountsKeys.details(), id] as const,
};

// ============================================
// Queries
// ============================================

/**
 * Fetch paginated discounts (AUTHENTICATED ROUTE)
 *
 * Uses keepPreviousData to prevent loading states between pages
 *
 * @param params - Pagination and sorting parameters
 *
 * @example
 * ```tsx
 * function DiscountsList() {
 *   const [page, setPage] = useState(0)
 *   const { data: response, isLoading, isFetching, isPlaceholderData } = useDiscounts({
 *     page,
 *     size: 10,
 *     sortBy: 'createdAt',
 *     sortDir: 'DESC'
 *   })
 *
 *   if (isLoading) return <div>Loading...</div>
 *
 *   const discounts = response?.data.content || []
 *   const pageInfo = response?.data.page
 *
 *   return (
 *     <div>
 *       <p>{response?.message}</p>
 *
 *       {discounts.map(discount => (
 *         <div key={discount.id}>
 *           {discount.code} - {discount.discountPercent}%
 *           {discount.type === 'REFERRAL' && ' (Referral)'}
 *           {discount.ownerUser && ` - Owner: ${discount.ownerUser.name}`}
 *         </div>
 *       ))}
 *
 *       <div>
 *         <button
 *           onClick={() => setPage(p => Math.max(0, p - 1))}
 *           disabled={pageInfo?.first}
 *         >
 *           Previous
 *         </button>
 *
 *         <span>Page {(pageInfo?.number || 0) + 1} of {pageInfo?.totalPages || 1}</span>
 *
 *         <button
 *           onClick={() => setPage(p => p + 1)}
 *           disabled={isPlaceholderData || pageInfo?.last}
 *         >
 *           Next
 *         </button>
 *       </div>
 *
 *       {isFetching && <span>Loading more...</span>}
 *     </div>
 *   )
 * }
 * ```
 */
export function useDiscounts(
  params?: DiscountQueryParams,
  options?: Omit<
    UseQueryOptions<ApiTypes.PaginatedResponse<Discount>, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: discountsKeys.list(params),
    queryFn: () => getDiscounts(params),
    placeholderData: keepPreviousData, // Keep previous page data while fetching
    staleTime: 60 * 1000, // 1 minute
    ...options,
  });
}

/**
 * Fetch a single discount by ID (AUTHENTICATED ROUTE)
 *
 * @param id - Discount ID
 *
 * @example
 * ```tsx
 * function DiscountDetails({ discountId }: { discountId: string }) {
 *   const { data: response, isLoading } = useDiscount(discountId)
 *
 *   if (isLoading) return <div>Loading...</div>
 *
 *   const discount = response?.data
 *
 *   return (
 *     <div>
 *       <h2>{discount?.code}</h2>
 *       <p>{discount?.description}</p>
 *       <p>Discount: {discount?.discountPercent}%</p>
 *       <p>Type: {discount?.type}</p>
 *       <p>Status: {discount?.isActive ? 'Active' : 'Inactive'}</p>
 *       {discount?.ownerUser && (
 *         <p>Owner: {discount.ownerUser.name} ({discount.ownerUser.email})</p>
 *       )}
 *     </div>
 *   )
 * }
 * ```
 */
export function useDiscount(
  id: string,
  options?: Omit<
    UseQueryOptions<ApiTypes.ApiResponse<Discount>, Error>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: discountsKeys.detail(id),
    queryFn: () => getDiscount(id),
    enabled: !!id,
    ...options,
  });
}

// ============================================
// Mutations
// ============================================

/**
 * Create a new discount (AUTHENTICATED ROUTE)
 *
 * Automatically invalidates the discounts list cache
 *
 * @example
 * ```tsx
 * function CreateDiscountForm() {
 *   const createMutation = useCreateDiscount()
 *
 *   const handleSubmit = async (data: CreateDiscountDto) => {
 *     try {
 *       const response = await createMutation.mutateAsync(data)
 *       toast.success(response.message || 'Discount created!')
 *     } catch (error) {
 *       toast.error('Failed to create discount')
 *     }
 *   }
 *
 *   return <form onSubmit={handleSubmit}>...</form>
 * }
 * ```
 */
export function useCreateDiscount(
  options?: Omit<
    UseMutationOptions<
      ApiTypes.ApiResponse<Discount>,
      Error,
      CreateDiscountDto
    >,
    "mutationFn"
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDiscount,
    onSuccess: (response) => {
      // Invalidate all discount lists
      queryClient.invalidateQueries({ queryKey: discountsKeys.lists() });

      // Optionally cache the new discount
      if (response.data) {
        queryClient.setQueryData(
          discountsKeys.detail(response.data.id),
          response
        );
      }
    },
    ...options,
  });
}

/**
 * Update an existing discount (AUTHENTICATED ROUTE)
 *
 * Automatically updates the cache
 *
 * @example
 * ```tsx
 * function EditDiscountForm({ discountId }: { discountId: string }) {
 *   const updateMutation = useUpdateDiscount()
 *
 *   const handleSubmit = async (data: UpdateDiscountDto) => {
 *     const response = await updateMutation.mutateAsync({ id: discountId, data })
 *     toast.success(response.message || 'Discount updated!')
 *   }
 *
 *   return <form onSubmit={handleSubmit}>...</form>
 * }
 * ```
 */
export function useUpdateDiscount(
  options?: Omit<
    UseMutationOptions<
      ApiTypes.ApiResponse<Discount>,
      Error,
      { id: string; data: UpdateDiscountDto }
    >,
    "mutationFn"
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateDiscount(id, data),
    onSuccess: (response, variables) => {
      // Update the detail cache
      if (response.data) {
        queryClient.setQueryData(discountsKeys.detail(variables.id), response);
      }

      // Invalidate lists to refetch with updated data
      queryClient.invalidateQueries({ queryKey: discountsKeys.lists() });
    },
    ...options,
  });
}

/**
 * Delete a discount (AUTHENTICATED ROUTE)
 *
 * Automatically removes from cache
 *
 * @example
 * ```tsx
 * function DeleteDiscountButton({ discountId }: { discountId: string }) {
 *   const deleteMutation = useDeleteDiscount()
 *
 *   const handleDelete = async () => {
 *     if (confirm('Are you sure?')) {
 *       const response = await deleteMutation.mutateAsync(discountId)
 *       toast.success(response.message || 'Discount deleted!')
 *     }
 *   }
 *
 *   return (
 *     <button
 *       onClick={handleDelete}
 *       disabled={deleteMutation.isPending}
 *     >
 *       Delete
 *     </button>
 *   )
 * }
 * ```
 */
export function useDeleteDiscount(
  options?: Omit<
    UseMutationOptions<ApiTypes.ApiResponse<null>, Error, string>,
    "mutationFn"
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDiscount,
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: discountsKeys.detail(deletedId) });

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: discountsKeys.lists() });
    },
    ...options,
  });
}

/**
 * Optimistic update for discount
 *
 * Updates UI immediately, rolls back on error
 *
 * @example
 * ```tsx
 * function ToggleDiscountStatus({ discount }: { discount: Discount }) {
 *   const optimisticUpdate = useOptimisticUpdateDiscount()
 *
 *   const handleToggle = () => {
 *     optimisticUpdate.mutate({
 *       id: discount.id,
 *       data: { isActive: !discount.isActive }
 *     })
 *   }
 *
 *   return (
 *     <button onClick={handleToggle}>
 *       {discount.isActive ? 'Deactivate' : 'Activate'}
 *     </button>
 *   )
 * }
 * ```
 */
export function useOptimisticUpdateDiscount(
  options?: Omit<
    UseMutationOptions<
      ApiTypes.ApiResponse<Discount>,
      Error,
      { id: string; data: UpdateDiscountDto },
      { previousResponse: ApiTypes.ApiResponse<Discount> | undefined }
    >,
    "mutationFn"
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateDiscount(id, data),

    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: discountsKeys.detail(id) });

      // Snapshot the previous value
      const previousResponse = queryClient.getQueryData<
        ApiTypes.ApiResponse<Discount>
      >(discountsKeys.detail(id));

      // Optimistically update to the new value
      if (previousResponse?.data) {
        const optimisticResponse: ApiTypes.ApiResponse<Discount> = {
          ...previousResponse,
          data: {
            ...previousResponse.data,
            ...data,
          },
        };

        queryClient.setQueryData(discountsKeys.detail(id), optimisticResponse);
      }

      // Return context with snapshot
      return { previousResponse };
    },

    onError: (error, variables, context) => {
      // Rollback to previous value on error
      if (context?.previousResponse) {
        queryClient.setQueryData(
          discountsKeys.detail(variables.id),
          context.previousResponse
        );
      }
    },

    onSettled: (data, error, variables) => {
      // Refetch to ensure consistency
      queryClient.invalidateQueries({
        queryKey: discountsKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: discountsKeys.lists() });
    },

    ...options,
  });
}
