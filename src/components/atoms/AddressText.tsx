/**
 * AddressText Atom Component
 * Displays shortened wallet address with copy functionality
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, ExternalLink } from "lucide-react";
import { toast } from "sonner";

interface AddressTextProps {
  address: string;
  label?: string;
  showCopy?: boolean;
  showLink?: boolean;
  variant?: "default" | "badge";
  className?: string;
}

export function AddressText({
  address,
  label,
  showCopy = true,
  showLink = true,
  variant = "default",
  className = "",
}: AddressTextProps) {
  const [copied, setCopied] = useState(false);

  const shortenAddress = (addr: string) => {
    if (addr.length < 12) return addr;
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      toast.success("Address copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy address");
    }
  };

  const handleViewExplorer = () => {
    // In real implementation, this would open etherscan/etc
    window.open(`https://etherscan.io/address/${address}`, "_blank");
  };

  if (variant === "badge") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {label && <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>}
        <Badge variant="outline" className="font-mono text-xs">
          {shortenAddress(address)}
        </Badge>
        {showCopy && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-3 w-3 text-green-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {label && (
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {label}:
        </span>
      )}
      <code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm dark:bg-gray-800">
        {shortenAddress(address)}
      </code>
      <div className="flex gap-1">
        {showCopy && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleCopy}
            title="Copy address"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        )}
        {showLink && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleViewExplorer}
            title="View on Etherscan"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
