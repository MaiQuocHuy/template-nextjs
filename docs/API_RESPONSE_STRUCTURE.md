# API Response Structure - Visual Documentation

This document visualizes how the backend API responses are structured and how to access data in your application.

## Response Format Diagram

```mermaid
sequenceDiagram
    participant Client as React Component
    participant Hook as useCategories()
    participant API as API Client
    participant Backend as Backend API

    Client->>Hook: Call useCategories()
    Hook->>API: getCategories()
    API->>Backend: GET /categories
    
    Note over Backend: Process Request
    
    Backend-->>API: ApiResponse<Category[]>
    
    rect rgb(240, 248, 255)
        Note over API: Response Structure
        Note over API: {<br/>  statusCode: 200,<br/>  message: "Success",<br/>  data: [...],<br/>  timestamp: "2025-..."<br/>}
    end
    
    API-->>Hook: ApiResponse<Category[]>
    Hook-->>Client: response
    
    Client->>Client: Access response.data
    Note over Client: categories = response?.data
```

## Standard Response Structure

### Single Item Response

```typescript
interface ApiResponse<T> {
  statusCode: number      // HTTP status code (200, 201, 400, etc.)
  message: string         // Human-readable message
  data: T                 // Actual data (can be any type)
  timestamp: string       // ISO timestamp
}
```

**Example - Single Category:**
```json
{
  "statusCode": 200,
  "message": "Category retrieved successfully",
  "data": {
    "id": "cat-001",
    "name": "Web Development",
    "description": "Learn to build modern web applications",
    "slug": "web-development",
    "courseCount": 4
  },
  "timestamp": "2025-10-04T19:16:17.188+07:00"
}
```

### Array Response

**Example - Multiple Categories:**
```json
{
  "statusCode": 200,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": "cat-001",
      "name": "Web Development",
      "slug": "web-development",
      "courseCount": 4
    },
    {
      "id": "cat-002",
      "name": "Mobile Development",
      "slug": "mobile-development",
      "courseCount": 3
    }
  ],
  "timestamp": "2025-10-04T19:16:17.188+07:00"
}
```

### Paginated Response

```typescript
interface PaginatedResponse<T> {
  statusCode: number
  message: string
  data: {
    content: T[]           // Array of items
    page: {
      number: number       // Current page (0-based)
      size: number         // Items per page
      totalPages: number   // Total number of pages
      totalElements: number // Total items
      first: boolean       // Is first page?
      last: boolean        // Is last page?
    }
  }
  timestamp: string
}
```

**Example - Paginated Discounts:**
```json
{
  "statusCode": 200,
  "message": "Discounts retrieved successfully",
  "data": {
    "content": [
      {
        "id": "disc-001",
        "code": "SAVE20",
        "discountPercent": 20,
        "type": "GENERAL",
        "isActive": true
      }
    ],
    "page": {
      "number": 0,
      "size": 10,
      "totalPages": 5,
      "totalElements": 47,
      "first": true,
      "last": false
    }
  },
  "timestamp": "2025-10-04T19:16:17.188+07:00"
}
```

## Data Access Patterns

### Pattern 1: Single Item

```mermaid
flowchart LR
    A[useCategory\nid] --> B[API Call]
    B --> C{ApiResponse}
    C --> D[response.data]
    D --> E[Category Object]
    
    style C fill:#e1f5ff
    style E fill:#c8e6c9
```

**Code:**
```typescript
function CategoryDetails({ id }: { id: string }) {
  const { data: response } = useCategory(id)
  const category = response?.data  // ← Access data property
  
  return <div>{category?.name}</div>
}
```

### Pattern 2: Array of Items

```mermaid
flowchart LR
    A[useCategories] --> B[API Call]
    B --> C{ApiResponse}
    C --> D[response.data]
    D --> E[Category[]]
    E --> F[.map/.filter/.sort]
    
    style C fill:#e1f5ff
    style E fill:#c8e6c9
```

**Code:**
```typescript
function CategoriesList() {
  const { data: response } = useCategories()
  const categories = response?.data || []  // ← Extract array
  
  return (
    <ul>
      {categories.map(cat => (
        <li key={cat.id}>{cat.name}</li>
      ))}
    </ul>
  )
}
```

### Pattern 3: Paginated Data

```mermaid
flowchart TD
    A[useDiscounts\npage, size] --> B[API Call]
    B --> C{PaginatedResponse}
    C --> D[response.data]
    D --> E[data.content]
    D --> F[data.page]
    E --> G[Discount[]]
    F --> H[PageInfo]
    
    style C fill:#e1f5ff
    style G fill:#c8e6c9
    style H fill:#fff9c4
```

**Code:**
```typescript
function DiscountsList() {
  const [page, setPage] = useState(0)
  const { data: response } = useDiscounts({ page, size: 10 })
  
  const discounts = response?.data.content || []  // ← Array of items
  const pageInfo = response?.data.page            // ← Pagination info
  
  return (
    <div>
      {discounts.map(disc => (
        <div key={disc.id}>{disc.code}</div>
      ))}
      
      <button 
        onClick={() => setPage(p => p - 1)} 
        disabled={pageInfo?.first}
      >
        Previous
      </button>
      
      <span>Page {(pageInfo?.number ?? 0) + 1}</span>
      
      <button 
        onClick={() => setPage(p => p + 1)} 
        disabled={pageInfo?.last}
      >
        Next
      </button>
    </div>
  )
}
```

## TypeScript Types

### Global Type Definitions

Located in: `src/lib/react-query/api/api.d.ts`

```typescript
declare global {
  namespace ApiTypes {
    // Page metadata
    interface PageInfo {
      number: number
      size: number
      totalPages: number
      totalElements: number
      first: boolean
      last: boolean
    }

    // Standard API response wrapper
    interface ApiResponse<T> {
      statusCode: number
      message: string
      data: T
      timestamp: string
    }

    // Paginated data structure
    interface PaginatedData<T> {
      content: T[]
      page: PageInfo
    }

    // Paginated response
    type PaginatedResponse<T> = ApiResponse<PaginatedData<T>>
  }
}
```

### Usage in API Functions

```typescript
// Single item
export async function getCategory(
  id: string
): Promise<ApiTypes.ApiResponse<Category>> {
  return api.get<ApiTypes.ApiResponse<Category>>(`/categories/${id}`)
}

// Array of items
export async function getCategories(): Promise<
  ApiTypes.ApiResponse<Category[]>
> {
  return api.get<ApiTypes.ApiResponse<Category[]>>('/categories')
}

// Paginated items
export async function getDiscounts(
  params: DiscountQueryParams = {}
): Promise<ApiTypes.PaginatedResponse<Discount>> {
  return api.get<ApiTypes.PaginatedResponse<Discount>>('/discounts?...')
}
```

### Usage in React Query Hooks

```typescript
// Single item hook
export function useCategory(
  id: string,
  options?: UseQueryOptions<ApiTypes.ApiResponse<Category>, Error>
) {
  return useQuery({
    queryKey: categoriesKeys.detail(id),
    queryFn: () => getCategory(id),
    ...options,
  })
}

// Paginated hook
export function useDiscounts(
  params?: DiscountQueryParams,
  options?: UseQueryOptions<ApiTypes.PaginatedResponse<Discount>, Error>
) {
  return useQuery({
    queryKey: discountsKeys.list(params),
    queryFn: () => getDiscounts(params),
    ...options,
  })
}
```

## Complete Flow Diagram

```mermaid
graph TB
    subgraph Client["React Component"]
        A[Component Call] --> B{Hook Type?}
        B -->|Single| C[useCategory]
        B -->|Array| D[useCategories]
        B -->|Paginated| E[useDiscounts]
    end
    
    subgraph Hooks["React Query Hooks"]
        C --> F[getCategory]
        D --> G[getCategories]
        E --> H[getDiscounts]
    end
    
    subgraph API["API Client"]
        F --> I[api.get]
        G --> I
        H --> I
        I --> J{Interceptors}
        J -->|Auth| K[Add Bearer Token]
        J -->|Logging| L[Log Request]
        J -->|Error| M[Handle Errors]
    end
    
    subgraph Backend["Backend API"]
        K --> N[Process Request]
        N --> O[Build Response]
    end
    
    subgraph Response["Response Flow"]
        O --> P{ApiResponse}
        P -->|Single| Q["{ data: Item }"]
        P -->|Array| R["{ data: Item[] }"]
        P -->|Paginated| S["{ data: { content, page } }"]
    end
    
    subgraph Access["Data Access"]
        Q --> T[response.data]
        R --> U[response.data]
        S --> V[response.data.content]
        S --> W[response.data.page]
    end
    
    style P fill:#e1f5ff
    style T fill:#c8e6c9
    style U fill:#c8e6c9
    style V fill:#c8e6c9
    style W fill:#fff9c4
```

## Best Practices

### ✅ DO: Access data through response wrapper

```typescript
const { data: response } = useCategories()
const categories = response?.data  // ← Correct
```

### ❌ DON'T: Expect direct data access

```typescript
const { data: categories } = useCategories()
categories.map(...)  // ← Wrong! categories is ApiResponse<Category[]>
```

### ✅ DO: Use optional chaining

```typescript
const categories = response?.data || []
const pageInfo = response?.data.page
```

### ✅ DO: Handle loading states

```typescript
if (isLoading) return <Spinner />
if (error) return <Error message={error.message} />
if (!response?.data) return <Empty />

const items = response.data  // Safe to access
```

### ✅ DO: Use TypeScript for safety

```typescript
const { data: response } = useCategories()
// TypeScript knows: response is ApiResponse<Category[]> | undefined
// TypeScript knows: response.data is Category[] | undefined
```

## Quick Reference

| Hook | Response Type | Access Pattern |
|------|--------------|----------------|
| `useCategory(id)` | `ApiResponse<Category>` | `response?.data` |
| `useCategories()` | `ApiResponse<Category[]>` | `response?.data` |
| `useDiscount(id)` | `ApiResponse<Discount>` | `response?.data` |
| `useDiscounts(params)` | `PaginatedResponse<Discount>` | `response?.data.content` + `response?.data.page` |

## Error Response Format

Even errors follow the same structure:

```json
{
  "statusCode": 400,
  "message": "Invalid category ID",
  "data": null,
  "timestamp": "2025-10-04T19:16:17.188+07:00"
}
```

```json
{
  "statusCode": 401,
  "message": "Unauthorized - Please login",
  "data": null,
  "timestamp": "2025-10-04T19:16:17.188+07:00"
}
```

---

*Last Updated: 2025-01-10*
*Backend API Format: Standardized ApiResponse wrapper*
