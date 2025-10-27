/**
 * SuccessDialog Component
 * Shows success message after NFT is listed with navigation options
 */

"use client";

import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Wallet, Store, ArrowRight } from "lucide-react";

interface SuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nftTitle: string;
  price: string;
}

export function SuccessDialog({
  open,
  onOpenChange,
  nftTitle,
  price,
}: SuccessDialogProps) {
  const router = useRouter();

  const handleViewMyNFTs = () => {
    onOpenChange(false);
    router.push("/profile/nfts");
  };

  const handleViewMarketplace = () => {
    onOpenChange(false);
    router.push("/marketplace");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {/* Success Icon */}
        <div className="flex justify-center py-4">
          <div className="relative">
            <div className="absolute inset-0 animate-ping rounded-full bg-green-500/30" />
            <div className="relative rounded-full bg-gradient-to-br from-green-500 to-emerald-500 p-4">
              <CheckCircle2 className="h-12 w-12 text-white" />
            </div>
          </div>
        </div>

        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl font-bold">
            NFT Listed Successfully! 🎉
          </DialogTitle>
          <DialogDescription className="text-base">
            Your NFT is now available on the marketplace and ready for purchase
          </DialogDescription>
        </DialogHeader>

        {/* NFT Details */}
        <div className="space-y-4 py-4">
          <div className="rounded-lg border-2 border-dashed border-green-500/30 bg-gradient-to-br from-green-50 to-emerald-50 p-4 dark:from-green-950/20 dark:to-emerald-950/20">
            <div className="space-y-3">
              {/* NFT Title */}
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  NFT Name
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {nftTitle}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Listed Price
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {price} ETH
                  </p>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                    For Sale
                  </Badge>
                </div>
              </div>

              {/* You'll Receive */}
              <div className="flex items-center justify-between border-t pt-3">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  You&apos;ll Receive
                </p>
                <p className="font-semibold text-green-600 dark:text-green-400">
                  {(parseFloat(price) * 0.975).toFixed(3)} ETH
                </p>
              </div>
            </div>
          </div>

          {/* Info Message */}
          <div className="rounded-lg bg-blue-50 p-3 dark:bg-blue-950/20">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              💡 Your NFT is now visible to all marketplace visitors.
              You&apos;ll be notified when someone purchases it.
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          {/* Primary Action */}
          <Button
            onClick={handleViewMyNFTs}
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl"
            size="lg"
          >
            <Wallet className="mr-2 h-5 w-5" />
            View My NFTs
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          {/* Secondary Action */}
          <Button
            onClick={handleViewMarketplace}
            variant="outline"
            className="w-full"
            size="lg"
          >
            <Store className="mr-2 h-5 w-5" />
            Browse Marketplace
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
