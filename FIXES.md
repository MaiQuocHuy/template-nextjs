# SSR Configuration Fix for indexedDB Error

## Problem
The application was throwing `ReferenceError: indexedDB is not defined` errors during server-side rendering (SSR). This occurred because wagmi/RainbowKit libraries were trying to access browser-only APIs (`indexedDB`) on the server.

## Root Cause Analysis

1. **Module-level config evaluation** - The wagmi config was being created at module import time, causing it to execute on the server
2. **Direct config imports in Server Components** - The `layout.tsx` (Server Component) was importing the config, triggering evaluation during SSR
3. **No factory pattern** - Config was created immediately rather than lazily when needed
4. **Connector initialization on server** - Wallet connectors (MetaMask, WalletConnect) were being initialized during module load, accessing `indexedDB`

## Solution Applied

### 1. Factory Function Pattern (`src/lib/configs/wagmi.config.ts`)

**Key Changes:**
- ✅ Created `getConfig()` factory function instead of exporting direct config
- ✅ Conditional connector initialization - only creates connectors when `typeof window !== "undefined"`
- ✅ Proper cookie storage configuration for SSR persistence
- ✅ Support for multiple chains including local Ganache development network
- ✅ Backward compatible `wagmiConfig` export with lazy evaluation

```typescript
export function getConfig() {
  return createConfig({
    chains: chains as any,
    connectors:
      typeof window !== "undefined"
        ? [
            injected({ target: "metaMask" }),
            walletConnect({
              projectId,
              showQrModal: true,
            }),
          ]
        : [], // Empty array on server prevents connector initialization
    ssr: true,
    storage: createStorage({
      storage: cookieStorage,
    }),
    transports: {
      // HTTP transports for each chain
    },
  });
}
```

**Why this works:**
- The function is called, not evaluated at module load
- Connectors only initialize in browser context
- No browser APIs accessed during server-side module evaluation

### 2. Updated Root Layout (`src/app/layout.tsx`)

**Changes:**
- ✅ Calls `getConfig()` function instead of importing static config
- ✅ Hydrates wagmi state from cookies for SSR
- ✅ Passes `initialState` to providers

```typescript
const initialState = cookieToInitialState(
  getConfig(), // Factory function call
  (await headers()).get("cookie"),
);

<ApiClientProvider initialState={initialState}>
  {children}
</ApiClientProvider>
```

### 3. Updated ApiClientProvider (`src/lib/api/providers/api-client-provider.tsx`)

**Changes:**
- ✅ Added `initialState` prop with proper typing
- ✅ Passes state through to `ReactQueryProvider`

```typescript
interface ApiClientProviderProps {
  children: React.ReactNode;
  initialState?: State;
}

const ApiClientProvider = ({ children, initialState }: ApiClientProviderProps) => {
  return (
    <ReactQueryProvider initialState={initialState}>
      {/* ... */}
    </ReactQueryProvider>
  );
};
```

### 4. Updated ReactQueryProvider (`src/lib/api/providers/react-query-provider.tsx`)

**Changes:**
- ✅ Uses `useState` to create config instance once on client
- ✅ Calls `getConfig()` inside `useState` initializer
- ✅ Passes `initialState` to `WagmiProvider`
- ✅ Added `appInfo` to `RainbowKitProvider`

```typescript
export function ReactQueryProvider({
  children,
  initialState,
}: ReactQueryProviderProps) {
  const [config] = React.useState(() => getConfig());
  const [queryClient] = React.useState(() => getQueryClient());

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <ReactQueryStreamedHydration>
          <RainbowKitProvider appInfo={appInfo}>
            {children}
          </RainbowKitProvider>
        </ReactQueryStreamedHydration>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
```

### 5. Updated Components Using wagmi Actions

**Example: CreateCollectionForm**

**Changes:**
- ✅ Replaced direct `wagmiConfig` import with `useConfig()` hook
- ✅ Uses config from React context instead of module import

```typescript
export function CreateCollectionForm() {
  const config = useConfig(); // Get config from context
  
  // Use config with wagmi actions
  const receipt = await waitForTransactionReceipt(config, {
    hash: txHash,
  });
}
```

## How It Works

### SSR Flow:

1. **Server (layout.tsx):**
   - Calls `getConfig()` function (returns config with empty connectors array)
   - Reads cookies from request headers
   - Converts cookies to initial wagmi state using `cookieToInitialState`
   - Passes state down through component tree

2. **Client (providers):**
   - Calls `getConfig()` inside `useState` (returns config with full connectors)
   - `WagmiProvider` receives `initialState` from server
   - Hydrates client-side state with server data
   - Wallet connectors initialize only on client
   - No browser APIs accessed during SSR

3. **Cookie Storage:**
   - Wallet connection state persisted in cookies
   - Available on both server and client
   - Seamless hydration without `indexedDB`
   - No flash of disconnected state

### Factory Pattern Benefits:

- **Lazy Evaluation** - Config only created when function is called
- **Conditional Logic** - Different behavior for server vs client
- **No Side Effects** - Module import doesn't trigger browser API access
- **Type Safety** - Full TypeScript support maintained

## Benefits

✅ **No more indexedDB errors** - Browser APIs only accessed on client  
✅ **Proper SSR support** - Full Next.js 15 App Router compatibility  
✅ **Better UX** - No flash of disconnected state on page load  
✅ **Following best practices** - Matches official wagmi documentation patterns  
✅ **TypeScript safe** - Proper typing throughout the chain  
✅ **Backward compatible** - Legacy imports still work (with deprecation warning)  
✅ **Testable** - Factory function can be easily mocked  

## Testing Checklist

To verify the fix works:

1. **Clear browser cache and cookies**
2. **Stop any running dev servers**
3. **Delete `.next` build cache:** `rm -rf .next`
4. **Restart development server:** `npm run dev`
5. **Open browser console** - Should see no indexedDB errors
6. **Check server logs** - No unhandledRejection errors
7. **Test wallet connection** - Should connect without errors
8. **Refresh page while connected** - State should persist
9. **Check Network tab** - Cookie should be set with wagmi state

## Key Architectural Decisions

### Why Factory Function Instead of Direct Export?

```typescript
// ❌ BAD - Executes at module load time (both server and client)
export const wagmiConfig = createConfig({...});

// ✅ GOOD - Only executes when called
export function getConfig() {
  return createConfig({...});
}
```

### Why Conditional Connectors?

```typescript
connectors:
  typeof window !== "undefined"
    ? [injected(...), walletConnect(...)] // Client only
    : [], // Server returns empty array
```

This prevents:
- `indexedDB` access during connector initialization
- `localStorage` access attempts
- Browser-specific API calls during SSR

### Why useState for Config?

```typescript
// ✅ CORRECT - Single instance per component mount
const [config] = React.useState(() => getConfig());

// ❌ WRONG - New instance on every render
const config = getConfig();
```

Benefits:
- Ensures single config instance per client session
- Prevents re-initialization on re-renders
- Works with React's Suspense boundaries
- Recommended by wagmi docs for SSR

## Environment Variables Required

Ensure these are set in `.env.local`:

```bash
NEXT_PUBLIC_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_APP_ENV=development # or production
```

## References

- [wagmi SSR Guide](https://wagmi.sh/react/guides/ssr)
- [wagmi createConfig](https://wagmi.sh/react/api/createConfig)
- [RainbowKit Documentation](https://www.rainbowkit.com/docs/installation)
- [Next.js 15 App Router](https://nextjs.org/docs/app)
- [React Query SSR](https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr)

## Migration Guide for Similar Issues

If you encounter similar indexedDB errors in other projects:

1. **Identify the source** - Check which library is accessing browser APIs
2. **Use factory functions** - Wrap config creation in functions
3. **Conditional initialization** - Use `typeof window !== "undefined"` checks
4. **Lazy evaluation** - Use `useState` for one-time initialization in React
5. **Cookie storage** - Prefer cookies over localStorage for SSR
6. **Hydrate properly** - Pass initial state from server to client

## Common Pitfalls to Avoid

❌ Don't import configs directly in Server Components  
❌ Don't initialize connectors at module level  
❌ Don't access browser APIs outside `useEffect` or event handlers  
❌ Don't forget to pass `initialState` through provider chain  
❌ Don't create new config instances on every render  

## Additional Notes

- Cookie storage is the recommended approach for SSR with wagmi v2+
- The `useState` pattern prevents issues with React suspense boundaries
- All changes follow official documentation from wagmi v2+ and RainbowKit
- The solution is compatible with Next.js 13, 14, and 15 App Router
- Local development chain (Ganache) only included in development mode
- RainbowKit automatically handles wallet modal and UI components