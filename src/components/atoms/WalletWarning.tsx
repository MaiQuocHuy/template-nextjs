/**
 * WalletWarning Component
 * Displays warning banner when wallet is not connected
 * Client-only component to prevent hydration issues
 */

"use client";

import { useAccount } from "wagmi";
import { Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import MetaMaskConnectButton from "@/components/atoms/MetaMaskConnectButton";

export function WalletWarning() {
  const { isConnected } = useAccount();

  if (isConnected) {
    return null;
  }

  return (
    <Card className="border-amber-500/50 bg-amber-50 dark:bg-amber-950/20">
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Wallet className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            Connect your wallet to mint NFTs
          </p>
        </div>
        <MetaMaskConnectButton />
      </CardContent>
    </Card>
  );
}
