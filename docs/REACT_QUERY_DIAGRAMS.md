# React Query Architecture Diagrams

Complete visual documentation of the React Query implementation in Next.js 15.

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Request Flow](#2-request-flow)
3. [Authentication Flow](#3-authentication-flow)
4. [Query Lifecycle](#4-query-lifecycle)
5. [Mutation with Cache Update](#5-mutation-with-cache-update)
6. [Optimistic Updates](#6-optimistic-updates)
7. [Server-Side Prefetching](#7-server-side-prefetching)
8. [Error Handling Flow](#8-error-handling-flow)
9. [Interceptor Pipeline](#9-interceptor-pipeline)
10. [Cache Invalidation Strategy](#10-cache-invalidation-strategy)

---

## 1. System Architecture

High-level overview of the React Query implementation structure.

```mermaid
flowchart TD
    Start([Next.js 15 App]) --> Layout[App Layout]

    Layout --> RQProvider[ReactQueryProvider]
    RQProvider --> QueryClient[QueryClient]
    RQProvider --> Hydration[Streaming Hydration]
    RQProvider --> DevTools[DevTools - Dev Only]

    QueryClient --> ServerClient{Environment?}
    ServerClient -->|Server| FreshInstance[Fresh Instance<br/>Per Request]
    ServerClient -->|Browser| Singleton[Singleton Instance]

    RQProvider --> Components[Client Components]

    Components --> QueryHooks[Query Hooks]
    Components --> MutationHooks[Mutation Hooks]
    Components --> CustomHooks[Custom Hooks]

    QueryHooks --> UseUsers[useUsers]
    QueryHooks --> UseUser[useUser]
    QueryHooks --> UsePosts[usePosts]
    QueryHooks --> UsePost[usePost]

    MutationHooks --> CreateMutation[useCreateUser/Post]
    MutationHooks --> UpdateMutation[useUpdateUser/Post]
    MutationHooks --> DeleteMutation[useDeleteUser/Post]
    MutationHooks --> OptimisticMutation[useOptimisticUpdate]

    CustomHooks --> Prefetch[usePrefetch]

    UseUsers --> QueryKeys[Query Key Factory]
    UseUser --> QueryKeys
    UsePosts --> QueryKeys
    UsePost --> QueryKeys

    QueryKeys --> Cache[(Query Cache)]

    CreateMutation --> API[Unified API Client]
    UpdateMutation --> API
    DeleteMutation --> API
    OptimisticMutation --> API
    UseUsers --> API
    UseUser --> API
    UsePosts --> API
    UsePost --> API

    API --> Interceptors[Interceptors]
    Interceptors --> ReqInt[Request Interceptors]
    Interceptors --> ResInt[Response Interceptors]
    Interceptors --> ErrInt[Error Interceptors]

    ReqInt --> Auth[Auth Token Injection]
    ReqInt --> Logging[Logging - Dev]

    API --> Backend[Backend API]

    Cache --> Invalidation[Cache Invalidation]
    CreateMutation --> Invalidation
    UpdateMutation --> Invalidation
    DeleteMutation --> Invalidation
```

---

## 2. Request Flow

Complete flow from component to backend API and back.

```mermaid
sequenceDiagram
    actor User
    participant Component as Client Component
    participant Hook as Query Hook
    participant QueryClient
    participant Cache
    participant API as Unified API Client
    participant Interceptors
    participant Backend

    User->>Component: Render Component
    Component->>Hook: useUsers()

    Hook->>QueryClient: Check Cache
    QueryClient->>Cache: Query ['users', 'list']

    alt Cache Hit (Fresh)
        Cache-->>Hook: Return Cached Data
        Hook-->>Component: { data, isLoading: false }
        Component-->>User: Display Data
    else Cache Miss or Stale
        Cache-->>Hook: No Fresh Data
        Hook->>QueryClient: Fetch Data
        QueryClient->>API: api.get('/users')

        Note over API: Apply Request Interceptors
        API->>Interceptors: Process Request
        Interceptors->>Interceptors: Add Auth Token
        Interceptors->>Interceptors: Add Logging (dev)
        Interceptors->>Interceptors: Add Custom Headers

        API->>Backend: GET /users
        Backend-->>API: 200 OK + Data

        Note over API: Apply Response Interceptors
        API->>Interceptors: Process Response
        Interceptors->>Interceptors: Transform Data
        Interceptors->>Interceptors: Log Response (dev)

        API-->>QueryClient: Return Users[]
        QueryClient->>Cache: Update Cache
        QueryClient-->>Hook: { data, isLoading: false }
        Hook-->>Component: Users Data
        Component-->>User: Display Data
    end

```

---

## 3. Authentication Flow

How authentication tokens are injected into API requests.

```mermaid
sequenceDiagram
    actor User
    participant Component
    participant Hook as useCreateUser()
    participant QueryClient
    participant API as Unified API Client
    participant ReqInt as Request Interceptor
    participant Auth as Auth Service
    participant Backend

    User->>Component: Click Create User
    Component->>Hook: mutate(userData)

    Hook->>QueryClient: Execute Mutation
    QueryClient->>API: api.post('/users', data)

    Note over API: Interceptor Pipeline Starts

    API->>ReqInt: Process Request Config
    ReqInt->>Auth: getToken()

    alt Token Available
        Auth-->>ReqInt: Return JWT Token
        ReqInt->>ReqInt: Add Authorization Header
        ReqInt-->>API: config + Bearer Token
    else No Token
        Auth-->>ReqInt: null
        ReqInt-->>API: config (unchanged)
    end

    API->>Backend: POST /users<br/>Authorization: Bearer xxx

    alt Success
        Backend-->>API: 201 Created + User
        API-->>QueryClient: Return User
        QueryClient->>QueryClient: Invalidate Lists
        QueryClient->>QueryClient: Update Detail Cache
        QueryClient-->>Hook: Success
        Hook-->>Component: Show Success
        Component-->>User: User Created
    else Unauthorized
        Backend-->>API: 401 Unauthorized
        API->>API: Throw ApiRequestError(401)
        API-->>QueryClient: Error
        QueryClient-->>Hook: Error State
        Hook-->>Component: Show Error
        Component-->>User: Authentication Failed
    end

```

---

## 4. Query Lifecycle

Complete lifecycle of a React Query query.

```mermaid
stateDiagram-v2
    [*] --> Idle: Component Mount

    Idle --> Fetching: Initial Fetch
    Fetching --> Success: Data Received
    Fetching --> Error: Request Failed

    Success --> Stale: staleTime Expired
    Stale --> Refetching: Refetch Triggered
    Refetching --> Success: New Data
    Refetching --> Error: Refetch Failed

    Success --> Idle: Component Unmount<br/>(keep in cache)
    Error --> Idle: Component Unmount

    state Success {
        [*] --> Fresh
        Fresh --> Stale: Time Elapsed
        Stale --> [*]
    }

    state Refetching {
        [*] --> BackgroundFetch
        BackgroundFetch --> [*]: Complete
        note right of BackgroundFetch: Old data still available<br/>during refetch
    }

    state Error {
        [*] --> Retry1
        Retry1 --> Retry2: Attempt 2
        Retry2 --> Failed: Max Retries
        Failed --> [*]
    }

    note right of Idle
        Query is registered
        but not fetching
    end note

    note right of Fetching
        isLoading: true
        isFetching: true
    end note

    note right of Success
        data available
        isSuccess: true
    end note

    note right of Stale
        Can be refetched
        on window focus
    end note
```

---

## 5. Mutation with Cache Update

How mutations update the cache automatically.

```mermaid
sequenceDiagram
    actor User
    participant Component
    participant Mutation as useCreateUser()
    participant QueryClient
    participant Cache
    participant API
    participant Backend

    User->>Component: Submit Form
    Component->>Mutation: mutate(newUser)

    Note over Mutation: Mutation Lifecycle Starts

    Mutation->>QueryClient: Execute mutationFn
    QueryClient->>API: createUser(data)
    API->>Backend: POST /users

    Backend-->>API: 201 Created + User
    API-->>QueryClient: Return newUser

    Note over QueryClient: onSuccess Callback

    QueryClient->>Cache: invalidateQueries(['users', 'list'])
    Note over Cache: Marks list queries as stale<br/>Triggers refetch if active

    QueryClient->>Cache: setQueryData(['users', 'detail', id], newUser)
    Note over Cache: Optimistically sets detail cache<br/>Prevents additional fetch

    Cache-->>QueryClient: Cache Updated
    QueryClient-->>Mutation: Mutation Complete

    Mutation->>Component: Update State
    Component->>Component: Re-render
    Component-->>User: Show Success + New Data

    rect rgb(200, 220, 250)
        Note over QueryClient,Cache: Automatic Refetch
        Cache->>QueryClient: Stale Query Detected
        QueryClient->>API: Refetch Users List
        API->>Backend: GET /users
        Backend-->>API: Latest Users[]
        API-->>QueryClient: Updated Data
        QueryClient->>Cache: Update Cache
        Cache-->>Component: Notify Subscribers
        Component-->>User: UI Auto-Updates
    end
```

---

## 6. Optimistic Updates

How optimistic updates work with rollback on error.

```mermaid
sequenceDiagram
    actor User
    participant Component
    participant Mutation as useOptimisticUpdateUser()
    participant QueryClient
    participant Cache
    participant API
    participant Backend

    User->>Component: Edit User Name
    Component->>Mutation: mutate({ id, data })

    rect rgb(200, 250, 200)
        Note over Mutation,Cache: onMutate - Optimistic Update

        Mutation->>QueryClient: Cancel Outgoing Queries
        QueryClient->>Cache: cancelQueries(['users'])

        Mutation->>Cache: Get Current Data<br/>queryClient.getQueryData(['users', 'detail', id])
        Cache-->>Mutation: previousUser (snapshot)

        Mutation->>Cache: Set Optimistic Data<br/>queryClient.setQueryData(['users', 'detail', id], newUser)
        Cache-->>Component: Notify Update
        Component-->>User: 🚀 Instant UI Update

        Note over Mutation: Return context { previousUser }
    end

    Mutation->>API: updateUser(id, data)
    API->>Backend: PATCH /users/123

    alt Success Case
        Backend-->>API: 200 OK + updatedUser
        API-->>Mutation: Server Response

        rect rgb(200, 220, 250)
            Note over Mutation,Cache: onSuccess - Confirm Update

            Mutation->>Cache: setQueryData(['users', 'detail', id], updatedUser)
            Note over Cache: Replace optimistic data<br/>with server response
        end

        rect rgb(230, 230, 250)
            Note over Mutation,Cache: onSettled - Refetch

            Mutation->>Cache: invalidateQueries(['users'])
            Cache->>API: Refetch to sync
        end

        Mutation-->>User: ✅ Success Confirmed

    else Error Case
        Backend-->>API: 400 Bad Request
        API-->>Mutation: Error

        rect rgb(250, 200, 200)
            Note over Mutation,Cache: onError - Rollback

            Mutation->>Cache: setQueryData(['users', 'detail', id], context.previousUser)
            Note over Cache: Restore snapshot<br/>Undo optimistic update

            Cache-->>Component: Notify Rollback
            Component-->>User: ⏮️ UI Reverted
        end

        rect rgb(230, 230, 250)
            Note over Mutation,Cache: onSettled - Refetch

            Mutation->>Cache: invalidateQueries(['users'])
            Cache->>API: Refetch to ensure consistency
        end

        Mutation-->>User: ❌ Show Error Message
    end
```

---

## 7. Server-Side Prefetching

SSR with prefetching and hydration in Next.js 15 App Router.

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant ServerPage as Server Component<br/>(page.tsx)
    participant QueryClient as Server QueryClient
    participant API
    participant Backend
    participant ClientPage as Client Component<br/>(UsersList)
    participant BrowserQC as Browser QueryClient
    participant Cache

    User->>Browser: Navigate to /users
    Browser->>ServerPage: Request Page

    Note over ServerPage: Server-Side Rendering

    ServerPage->>QueryClient: getQueryClient()
    Note over QueryClient: Fresh instance per request<br/>Prevents data leaking

    ServerPage->>QueryClient: prefetchQuery({ queryKey, queryFn })
    QueryClient->>API: getUsers()
    API->>Backend: GET /users
    Backend-->>API: Users[]
    API-->>QueryClient: Data
    QueryClient->>QueryClient: Store in cache

    ServerPage->>QueryClient: dehydrate(queryClient)
    QueryClient-->>ServerPage: DehydratedState

    ServerPage->>ServerPage: Generate HTML with<br/>HydrationBoundary

    ServerPage-->>Browser: HTML + Dehydrated State

    rect rgb(200, 220, 250)
        Note over Browser,Cache: Client-Side Hydration

        Browser->>ClientPage: Mount Component
        ClientPage->>BrowserQC: getQueryClient()
        Note over BrowserQC: Singleton instance<br/>Reused across app

        ClientPage->>BrowserQC: ReactQueryStreamedHydration
        BrowserQC->>Cache: Hydrate dehydrated state
        Cache->>Cache: Populate with server data

        ClientPage->>ClientPage: useUsers()
        ClientPage->>Cache: Check cache
        Cache-->>ClientPage: Data available (no fetch)

        ClientPage-->>User: 🚀 Instant Render<br/>(No loading state)
    end

    rect rgb(230, 250, 230)
        Note over ClientPage,Backend: Background Refetch

        alt Data is Stale
            ClientPage->>BrowserQC: Refetch in background
            BrowserQC->>API: GET /users
            API->>Backend: Request
            Backend-->>API: Updated Data
            API-->>Cache: Update
            Cache-->>ClientPage: Notify
            ClientPage-->>User: UI Updates if changed
        end
    end

```

---

## 8. Error Handling Flow

Complete error handling with interceptors and retry logic.

```mermaid
flowchart TD
    Start([API Request]) --> API[Unified API Client]

    API --> ReqInt[Request Interceptors]
    ReqInt --> Timeout{Timeout<br/>Check}

    Timeout -->|Within Limit| Fetch[Execute Fetch]
    Timeout -->|Exceeded| TimeoutErr[408 Request Timeout]

    Fetch --> Response{Response<br/>Status}

    Response -->|200-299| Success[Parse JSON]
    Response -->|204| NoContent[Return undefined]
    Response -->|400-499| ClientErr[Client Error]
    Response -->|500-599| ServerErr[Server Error]
    Response -->|Network Fail| NetworkErr[Network Error]

    Success --> ResInt[Response Interceptors]
    ResInt --> Return([Return Data])

    NoContent --> Return

    ClientErr --> ParseErr[Parse Error Body]
    ServerErr --> ParseErr
    NetworkErr --> CreateErr[Create ApiRequestError]
    TimeoutErr --> CreateErr

    ParseErr --> CreateErr
    CreateErr --> ErrInt[Error Interceptors]

    ErrInt --> CheckStatus{Error<br/>Status}

    CheckStatus -->|401| OnUnauth[onUnauthorized<br/>Callback]
    CheckStatus -->|403| OnForbid[onForbidden<br/>Callback]
    CheckStatus -->|500+| OnServer[onServerError<br/>Callback]
    CheckStatus -->|Other| CheckRetry{Should<br/>Retry?}

    OnUnauth --> CheckRetry
    OnForbid --> CheckRetry
    OnServer --> CheckRetry

    CheckRetry -->|408, 429, 5xx<br/>& retries > 0| Retry[Wait with<br/>Exponential Backoff]
    CheckRetry -->|4xx or<br/>no retries| ThrowErr([Throw Error])

    Retry --> DecRetry[retries - 1<br/>delay * 2]
    DecRetry --> API

    ThrowErr --> Component[Component Error State]
    Component --> User([Show Error UI])

```

---

## 9. Interceptor Pipeline

How the interceptor pipeline processes requests and responses.

```mermaid
flowchart LR
    subgraph Request Pipeline
        direction TB
        ReqStart([Request Config]) --> ReqInt1[Interceptor 1:<br/>Auth Token]
        ReqInt1 --> ReqInt2[Interceptor 2:<br/>Logging Dev]
        ReqInt2 --> ReqInt3[Interceptor 3:<br/>Custom Headers]
        ReqInt3 --> ReqFinal([Modified Config])
    end

    ReqFinal --> Fetch[Fetch API]

    Fetch --> RespCheck{Success?}

    RespCheck -->|Yes| Response Pipeline
    RespCheck -->|No| Error Pipeline

    subgraph Response Pipeline
        direction TB
        RespStart([Response + Data]) --> RespInt1[Interceptor 1:<br/>Transform Data]
        RespInt1 --> RespInt2[Interceptor 2:<br/>Log Response]
        RespInt2 --> RespInt3[Interceptor 3:<br/>Custom Processing]
        RespInt3 --> RespFinal([Final Data])
    end

    subgraph Error Pipeline
        direction TB
        ErrStart([Error]) --> ErrInt1[Interceptor 1:<br/>Handle 401]
        ErrInt1 --> ErrInt2[Interceptor 2:<br/>Handle 403]
        ErrInt2 --> ErrInt3[Interceptor 3:<br/>Log Error]
        ErrInt3 --> ErrFinal([Processed Error])
    end

    RespFinal --> Return([Return to Component])
    ErrFinal --> Throw([Throw to Component])

```

---

## 10. Cache Invalidation Strategy

How query key factories enable intelligent cache invalidation.

```mermaid
flowchart TD
    Start([Mutation Success]) --> Check{Mutation<br/>Type}

    Check -->|Create User| CreateFlow[useCreateUser]
    Check -->|Update User| UpdateFlow[useUpdateUser]
    Check -->|Delete User| DeleteFlow[useDeleteUser]

    subgraph CreateUserFlow ["Create User Flow"]
        CreateFlow --> InvList1["Invalidate Lists<br/>queryKey: ['users', 'list']"]
        InvList1 --> SetDetail1["Set Detail Cache<br/>queryKey: ['users', 'detail', id]"]
        SetDetail1 --> Result1(["List refetches<br/>Detail cached"])
    end

    subgraph UpdateUserFlow ["Update User Flow"]
        UpdateFlow --> SetDetail2["Update Detail Cache<br/>queryKey: ['users', 'detail', id]"]
        SetDetail2 --> InvList2["Invalidate Lists<br/>queryKey: ['users', 'list']"]
        InvList2 --> Result2(["Detail updated<br/>List refetches"])
    end

    subgraph DeleteUserFlow ["Delete User Flow"]
        DeleteFlow --> RemoveDetail["Remove from Cache<br/>queryKey: ['users', 'detail', id]"]
        RemoveDetail --> InvList3["Invalidate Lists<br/>queryKey: ['users', 'list']"]
        InvList3 --> Result3(["Detail removed<br/>List refetches"])
    end

    Result1 --> KeyFactory[Query Key Factory]
    Result2 --> KeyFactory
    Result3 --> KeyFactory

    subgraph QueryKeyHierarchy ["Query Key Hierarchy"]
        KeyFactory --> AllKey["['users']<br/>All queries"]
        AllKey --> ListsKey["['users', 'list']<br/>List queries"]
        AllKey --> DetailsKey["['users', 'detail']<br/>Detail queries"]
        ListsKey --> FilterKey["['users', 'list', filters]<br/>Filtered lists"]
        DetailsKey --> IdKey["['users', 'detail', id]<br/>Specific user"]
    end

    subgraph InvalidationExamples ["Invalidation Examples"]
        Ex1["invalidate(['users'])<br/>❌ Invalidates ALL user queries"]
        Ex2["invalidate(['users', 'list'])<br/>❌ Invalidates ALL lists<br/>✅ Keeps details"]
        Ex3["invalidate(['users', 'detail', '123'])<br/>❌ Invalidates user 123<br/>✅ Keeps other users"]
    end

```

---

## Summary

These diagrams document:

1. **System Architecture** - Overall structure and components
2. **Request Flow** - Complete data flow from component to backend
3. **Authentication Flow** - Token injection via interceptors
4. **Query Lifecycle** - State transitions and caching
5. **Mutation with Cache** - Automatic cache updates
6. **Optimistic Updates** - UI updates before server confirmation
7. **Server-Side Prefetching** - SSR with hydration
8. **Error Handling** - Retry logic and error interceptors
9. **Interceptor Pipeline** - Request/response processing
10. **Cache Invalidation** - Smart cache management with query keys

All diagrams follow the Mermaid diagram best practices and provide comprehensive visual documentation of the React Query implementation.
