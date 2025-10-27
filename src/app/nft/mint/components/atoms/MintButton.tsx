/**
 * MintButton Component
 * Submit button with wallet connection state and flow step display
 * Client-only component for proper wallet integration
 * Optimized for Next.js 15 with proper memoization
 */

"use client";

import { memo } from "react";
import { useAccount } from "wagmi";
import { CheckCircle2, Loader2, Sparkles, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

type FlowStep = "idle" | "minting" | "approving" | "listing" | "completed";

interface MintButtonProps {
  currentStep: FlowStep;
  isProcessing: boolean;
  disabled?: boolean;
}

function MintButtonComponent({
  currentStep,
  isProcessing,
  disabled = false,
}: MintButtonProps) {
  const { isConnected } = useAccount();

  const getButtonContent = () => {
    if (!isConnected) {
      return {
        icon: <Wallet className="mr-2 h-5 w-5" />,
        text: "Connect Wallet to Mint",
      };
    }

    switch (currentStep) {
      case "completed":
        return {
          icon: <CheckCircle2 className="mr-2 h-5 w-5" />,
          text: "Minted Successfully!",
        };
      case "listing":
        return {
          icon: <Loader2 className="mr-2 h-5 w-5 animate-spin" />,
          text: "Listing on Marketplace...",
        };
      case "approving":
        return {
          icon: <Loader2 className="mr-2 h-5 w-5 animate-spin" />,
          text: "Approving for Marketplace...",
        };
      case "minting":
        return {
          icon: <Loader2 className="mr-2 h-5 w-5 animate-spin" />,
          text: "Minting...",
        };
      default:
        return {
          icon: <Sparkles className="mr-2 h-5 w-5" />,
          text: "Mint NFT",
        };
    }
  };

  const { icon, text } = getButtonContent();
  const isDisabled =
    !isConnected || isProcessing || currentStep === "completed" || disabled;

  return (
    <Button
      type="submit"
      size="lg"
      disabled={isDisabled}
      className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-lg font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {icon}
      {text}
    </Button>
  );
}

// Memoize to prevent unnecessary re-renders
export const MintButton = memo(MintButtonComponent);
