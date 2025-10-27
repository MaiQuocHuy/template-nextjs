/**
 * Unified API Client
 *
 * Reusable API client for all API requests across the application
 * Combines features from both auth and react-query implementations
 *
 * Features:
 * - Native fetch with proper error handling
 * - Request/response interceptors
 * - Authentication token management
 * - Retry logic with exponential backoff
 * - Request timeout handling
 * - TypeScript generic support
 * - Compatible with React Query and NextAuth
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/v1/api";
const DEFAULT_TIMEOUT = 10000; // 10 seconds

/**
 * API Error Interface
 */
export interface ApiError {
  message: string;
  status: number;
  data?: unknown;
  timestamp?: string;
}

/**
 * Custom error class for API errors
 */
export class ApiRequestError extends Error implements ApiError {
  status: number;
  data?: unknown;
  timestamp: string;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.data = data;
    this.timestamp = new Date().toISOString();
  }
}

/**
 * Request interceptor function type
 */
export type RequestInterceptor = (
  config: RequestInit
) => RequestInit | Promise<RequestInit>;

/**
 * Response interceptor function type
 */
export type ResponseInterceptor = <T>(
  response: Response,
  data: T
) => T | Promise<T>;

/**
 * Error interceptor function type
 */
export type ErrorInterceptor = (
  error: ApiRequestError
) => ApiRequestError | Promise<ApiRequestError>;

/**
 * API Client Configuration
 */
export interface ApiClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  credentials?: RequestCredentials;
  retries?: number;
  retryDelay?: number;
}

/**
 * Global interceptors storage
 */
const interceptors = {
  request: [] as RequestInterceptor[],
  response: [] as ResponseInterceptor[],
  error: [] as ErrorInterceptor[],
};

/**
 * Add request interceptor
 *
 * @example
 * ```typescript
 * addRequestInterceptor(async (config) => {
 *   const token = await getToken()
 *   return {
 *     ...config,
 *     headers: {
 *       ...config.headers,
 *       Authorization: `Bearer ${token}`,
 *     },
 *   }
 * })
 * ```
 */
export function addRequestInterceptor(interceptor: RequestInterceptor): void {
  interceptors.request.push(interceptor);
}

/**
 * Add response interceptor
 *
 * @example
 * ```typescript
 * addResponseInterceptor((response, data) => {
 *   console.log('Response received:', data)
 *   return data
 * })
 * ```
 */
export function addResponseInterceptor(interceptor: ResponseInterceptor): void {
  interceptors.response.push(interceptor);
}

/**
 * Add error interceptor
 *
 * @example
 * ```typescript
 * addErrorInterceptor((error) => {
 *   if (error.status === 401) {
 *     // Handle unauthorized
 *   }
 *   return error
 * })
 * ```
 */
export function addErrorInterceptor(interceptor: ErrorInterceptor): void {
  interceptors.error.push(interceptor);
}

/**
 * Clear all interceptors
 */
export function clearInterceptors(): void {
  interceptors.request = [];
  interceptors.response = [];
  interceptors.error = [];
}

/**
 * Timeout wrapper for fetch
 */
async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout: number
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiRequestError("Request timeout", 408);
    }
    throw error;
  }
}

/**
 * Retry logic with exponential backoff
 */
async function retryRequest<T>(
  fn: () => Promise<T>,
  retries: number,
  delay: number
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) {
      throw error;
    }

    // Don't retry on client errors (4xx) except 408, 429
    if (error instanceof ApiRequestError) {
      const shouldRetry =
        error.status === 408 || // Request Timeout
        error.status === 429 || // Too Many Requests
        error.status >= 500; // Server errors

      if (!shouldRetry) {
        throw error;
      }
    }

    // Wait before retrying (exponential backoff)
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Retry with exponential backoff
    return retryRequest(fn, retries - 1, delay * 2);
  }
}

/**
 * Base fetch wrapper with error handling and interceptors
 *
 * @param endpoint - API endpoint (will be appended to baseURL)
 * @param options - Fetch options
 * @param config - API client configuration
 * @returns Promise with typed response data
 */
export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
  config: ApiClientConfig = {}
): Promise<T> {
  const {
    baseURL = API_BASE_URL,
    timeout = DEFAULT_TIMEOUT,
    headers = {},
    credentials = "include",
    retries = 1,
    retryDelay = 1000,
  } = config;

  const url = `${baseURL}${endpoint}`;

  // Build initial config
  let requestConfig: RequestInit = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...headers,
      ...options.headers,
    },
    credentials,
  };

  // Apply request interceptors
  for (const interceptor of interceptors.request) {
    requestConfig = await interceptor(requestConfig);
  }

  // Execute request with retry logic
  const executeRequest = async (): Promise<T> => {
    try {
      // Fetch with timeout
      const response = await fetchWithTimeout(url, requestConfig, timeout);

      // Handle non-OK responses
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const error = new ApiRequestError(
          errorData?.message || response.statusText,
          response.status,
          errorData
        );

        // Apply error interceptors
        let processedError = error;
        for (const interceptor of interceptors.error) {
          processedError = await interceptor(processedError);
        }

        throw processedError;
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return undefined as T;
      }

      // Parse JSON response
      let data = await response.json();

      // Apply response interceptors
      for (const interceptor of interceptors.response) {
        data = await interceptor(response, data);
      }

      return data as T;
    } catch (error) {
      // Handle network or parsing errors
      if (error instanceof ApiRequestError) {
        throw error;
      }

      const networkError = new ApiRequestError(
        error instanceof Error ? error.message : "Network error",
        0
      );

      // Apply error interceptors
      let processedError = networkError;
      for (const interceptor of interceptors.error) {
        processedError = await interceptor(processedError);
      }

      throw processedError;
    }
  };

  // Execute with retry logic
  return retryRequest(executeRequest, retries, retryDelay);
}

/**
 * API client methods
 */
export const api = {
  /**
   * GET request
   */
  get: <T>(endpoint: string, options?: RequestInit, config?: ApiClientConfig) =>
    apiFetch<T>(endpoint, { ...options, method: "GET" }, config),

  /**
   * POST request
   */
  post: <T>(
    endpoint: string,
    data?: unknown,
    options?: RequestInit,
    config?: ApiClientConfig
  ) =>
    apiFetch<T>(
      endpoint,
      {
        ...options,
        method: "POST",
        body: data ? JSON.stringify(data) : undefined,
      },
      config
    ),

  /**
   * PUT request
   */
  put: <T>(
    endpoint: string,
    data?: unknown,
    options?: RequestInit,
    config?: ApiClientConfig
  ) =>
    apiFetch<T>(
      endpoint,
      {
        ...options,
        method: "PUT",
        body: data ? JSON.stringify(data) : undefined,
      },
      config
    ),

  /**
   * PATCH request
   */
  patch: <T>(
    endpoint: string,
    data?: unknown,
    options?: RequestInit,
    config?: ApiClientConfig
  ) =>
    apiFetch<T>(
      endpoint,
      {
        ...options,
        method: "PATCH",
        body: data ? JSON.stringify(data) : undefined,
      },
      config
    ),

  /**
   * DELETE request
   */
  delete: <T>(
    endpoint: string,
    options?: RequestInit,
    config?: ApiClientConfig
  ) => apiFetch<T>(endpoint, { ...options, method: "DELETE" }, config),
};

/**
 * Create authenticated API client
 *
 * @param accessToken - JWT access token
 * @returns API client with authorization header
 *
 * @example
 * ```typescript
 * const authApi = createAuthenticatedClient(token)
 * const user = await authApi.get<User>('/user/profile')
 * ```
 */
export function createAuthenticatedClient(accessToken: string) {
  return {
    get: <T>(endpoint: string, options?: RequestInit) =>
      api.get<T>(endpoint, options, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),

    post: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
      api.post<T>(endpoint, data, options, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),

    put: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
      api.put<T>(endpoint, data, options, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),

    patch: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
      api.patch<T>(endpoint, data, options, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),

    delete: <T>(endpoint: string, options?: RequestInit) =>
      api.delete<T>(endpoint, options, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
  };
}

/**
 * Setup authentication interceptor
 * Automatically adds auth token to requests
 *
 * @param getToken - Function to get current auth token
 *
 * @example
 * ```typescript
 * setupAuthInterceptor(async () => {
 *   const session = await getSession()
 *   return session?.accessToken
 * })
 * ```
 */
export function setupAuthInterceptor(
  getToken: () => Promise<string | null | undefined>
): void {
  addRequestInterceptor(async (config) => {
    const token = await getToken();
    if (token) {
      return {
        ...config,
        headers: {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        },
      };
    }
    return config;
  });
}

/**
 * Setup logging interceptor
 * Logs all requests and responses in development
 */
export function setupLoggingInterceptor(): void {
  if (process.env.APP_ENV === "development") {
    addRequestInterceptor((config) => {
      console.log("[API Request]", config.method, config);
      return config;
    });

    addResponseInterceptor((response, data) => {
      console.log("[API Response]", response.status, data);
      return data;
    });

    addErrorInterceptor((error) => {
      console.error("[API Error]", error);
      return error;
    });
  }
}

/**
 * Setup error handling interceptor
 * Centralized error handling for common HTTP errors
 *
 * @param onUnauthorized - Callback for 401 errors
 * @param onForbidden - Callback for 403 errors
 * @param onServerError - Callback for 5xx errors
 */
export function setupErrorHandlingInterceptor(options?: {
  onUnauthorized?: () => void | Promise<void>;
  onForbidden?: () => void | Promise<void>;
  onServerError?: (error: ApiRequestError) => void | Promise<void>;
}): void {
  addErrorInterceptor(async (error) => {
    if (error.status === 401 && options?.onUnauthorized) {
      await options.onUnauthorized();
    }

    if (error.status === 403 && options?.onForbidden) {
      await options.onForbidden();
    }

    if (error.status >= 500 && options?.onServerError) {
      await options.onServerError(error);
    }

    return error;
  });
}
