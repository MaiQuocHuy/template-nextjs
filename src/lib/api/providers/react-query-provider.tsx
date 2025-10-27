/**
 * React Query + Web3 Provider
 *
 * Combines:
 * - React Query (with streaming hydration)
 * - wagmi (Ethereum client)
 * - RainbowKit (Wallet UI)
 *
 * Features:
 * ✅ SSR-safe QueryClient initialization
 * ✅ Compatible with Next.js 15 App Router
 * ✅ No MetaMask SDK or React Native deps
 * ✅ Works seamlessly with RainbowKit + WalletConnect
 */
"use client";

import * as React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReactQueryStreamedHydration } from "@tanstack/react-query-next-experimental";

import "@rainbow-me/rainbowkit/styles.css";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { getQueryClient } from "../core/query-client";
import { getConfig, appInfo } from "@/lib/configs/wagmi.config";

export interface ReactQueryProviderProps {
  children: React.ReactNode;
  initialState?: any;
}

export function ReactQueryProvider({
  children,
  initialState,
}: ReactQueryProviderProps) {
  // Use useState to ensure QueryClient and Config are created only once per client-side mount
  // This prevents issues with SSR/hydration when using wagmi
  const [config] = React.useState(() => getConfig());
  const [queryClient] = React.useState(() => getQueryClient());

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <ReactQueryStreamedHydration>
          <RainbowKitProvider appInfo={appInfo}>{children}</RainbowKitProvider>
        </ReactQueryStreamedHydration>

        {process.env.APP_ENV === "development" && (
          <ReactQueryDevtools
            initialIsOpen={false}
            buttonPosition="bottom-left"
          />
        )}
      </QueryClientProvider>
    </WagmiProvider>
  );
}
