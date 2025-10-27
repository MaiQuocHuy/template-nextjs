/**
 * PriceTag Atom Component
 * Displays NFT price with currency in a styled format
 */

import { Badge } from "@/components/ui/badge";
import { Coins } from "lucide-react";

interface PriceTagProps {
  price: string;
  currency?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "gradient";
  className?: string;
}

export function PriceTag({
  price,
  currency = "ETH",
  size = "md",
  variant = "default",
  className = "",
}: PriceTagProps) {
  const sizeClasses = {
    sm: "text-base",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const baseClasses =
    variant === "gradient"
      ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
      : "text-gray-900 dark:text-white";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Coins className="h-5 w-5 text-amber-500" />
      <div className="flex items-baseline gap-2">
        <span className={`font-bold ${sizeClasses[size]} ${baseClasses}`}>
          {price}
        </span>
        <Badge variant="secondary" className="text-xs font-semibold">
          {currency}
        </Badge>
      </div>
    </div>
  );
}
