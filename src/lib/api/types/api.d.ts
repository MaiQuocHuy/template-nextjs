export {};

declare global {
  namespace ApiTypes {
    interface PageInfo {
      number: number;
      size: number;
      totalPages: number;
      totalElements: number;
      first: boolean;
      last: boolean;
    }

    // API response wrapper matching backend format
    interface ApiResponse<T> {
      statusCode: number;
      message: string;
      data: T;
      timestamp: string;
    }

    // Paginated data structure
    interface PaginatedData<T> {
      content: T[];
      page: PageInfo;
    }

    // Complete paginated response
    type PaginatedResponse<T> = ApiResponse<PaginatedData<T>>;
  }
}
