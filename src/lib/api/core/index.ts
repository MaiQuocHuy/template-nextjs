/**
 * React Query Library Exports
 *
 * Central export point for all React Query utilities
 */

// Client configuration
export { getQueryClient, makeQueryClient } from "./query-client";

// Provider component
export { ReactQueryProvider } from "../providers/react-query-provider";
export type { ReactQueryProviderProps } from "../providers/react-query-provider";

// Re-export commonly used React Query exports
export {
  useQuery,
  useMutation,
  useQueryClient,
  useSuspenseQuery,
  useInfiniteQuery,
  useSuspenseInfiniteQuery,
  useQueries,
  useMutationState,
  useIsFetching,
  useIsMutating,
  QueryClient,
  QueryClientProvider,
  type UseQueryOptions,
  type UseMutationOptions,
  type UseQueryResult,
  type UseMutationResult,
  type QueryKey,
  type MutationKey,
} from "@tanstack/react-query";

export {
  dehydrate,
  hydrate,
  HydrationBoundary,
  type DehydratedState,
} from "@tanstack/react-query";

export {
  api,
  apiFetch,
  ApiRequestError,
  createAuthenticatedClient,
  addRequestInterceptor,
  addResponseInterceptor,
  addErrorInterceptor,
  clearInterceptors,
  setupAuthInterceptor,
  setupLoggingInterceptor,
  setupErrorHandlingInterceptor,
  type ApiError,
  type ApiClientConfig,
  type RequestInterceptor,
  type ResponseInterceptor,
  type ErrorInterceptor,
} from "./api-client"; // Import từ file chính
