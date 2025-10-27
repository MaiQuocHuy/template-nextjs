import { cookieStorage, createStorage, http } from "wagmi";
import { mainnet, polygon, optimism, arbitrum, base } from "wagmi/chains";
import { createConfig } from "wagmi";
import { defineChain } from "viem";
import { injected, walletConnect } from "wagmi/connectors";

// Define Ganache local chain for development
export const ganache = defineChain({
  id: 1337,
  name: "Ganache Local",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: {
      http: ["http://127.0.0.1:7545"],
    },
  },
  testnet: true,
});

// Get WalletConnect project ID from environment
const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || "demo-project-id";

// Include ganache chain for local development
const chains =
  process.env.NEXT_PUBLIC_APP_ENV === "development"
    ? [ganache, mainnet, polygon, optimism, arbitrum, base]
    : [mainnet, polygon, optimism, arbitrum, base];

/**
 * Get Wagmi Configuration with SSR Support
 *
 * This function creates the wagmi config, preventing issues with
 * indexedDB access during server-side rendering.
 *
 * Features:
 * - Uses cookie storage for SSR hydration
 * - Supports multiple chains including local development
 * - Compatible with Next.js 15 App Router
 * - Only initializes connectors on client side
 */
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
        : [],
    ssr: true,
    storage: createStorage({
      storage: cookieStorage,
    }),
    transports:
      process.env.NEXT_PUBLIC_APP_ENV === "development"
        ? {
            [ganache.id]: http(),
            [mainnet.id]: http(),
            [polygon.id]: http(),
            [optimism.id]: http(),
            [arbitrum.id]: http(),
            [base.id]: http(),
          }
        : {
            [mainnet.id]: http(),
            [polygon.id]: http(),
            [optimism.id]: http(),
            [arbitrum.id]: http(),
            [base.id]: http(),
          },
  });
}

/**
 * Metadata for the NFT Marketplace application
 */
export const appInfo = {
  appName: "NFT Marketplace",
};

/**
 * Backward compatible wagmiConfig export
 * Only evaluated on client side to prevent SSR indexedDB errors
 *
 * @deprecated Use getConfig() function or useConfig() hook instead
 */
let _configInstance: ReturnType<typeof getConfig> | undefined;

export const wagmiConfig =
  typeof window !== "undefined"
    ? (() => {
        if (!_configInstance) {
          _configInstance = getConfig();
        }
        return _configInstance;
      })()
    : ({} as ReturnType<typeof getConfig>);
