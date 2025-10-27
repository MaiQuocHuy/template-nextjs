/**
 * NFT Mint Page (Optimized)
 * Server Component wrapper for mint page
 * Follows Next.js 15 best practices
 */

import { Suspense } from "react";
import { Sparkles } from "lucide-react";
import { MintNFT } from "./MintNFT";
import { Skeleton } from "@/components/ui/skeleton";

// Page metadata for SEO
export const metadata = {
  title: "Create NFT | NFT Marketplace",
  description: "Mint your digital masterpiece to the blockchain",
};

export default function MintNFTPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto px-4">
        {/* Page Header - Server Component */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-3 shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Create NFT</h1>
              <p className="text-muted-foreground">
                Mint your digital masterpiece to the blockchain
              </p>
            </div>
          </div>
        </div>

        {/* Client Component with Suspense */}
        <Suspense fallback={<MintNFTSkeleton />}>
          <MintNFT />
        </Suspense>
      </div>
    </div>
  );
}

// Loading skeleton component
function MintNFTSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <Skeleton className="h-[400px] w-full" />
        <Skeleton className="h-[300px] w-full" />
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <Skeleton className="h-[600px] w-full" />
      </div>
    </div>
  );
}
