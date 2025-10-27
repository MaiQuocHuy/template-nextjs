/**
 * LoadMoreButton Molecule Component
 * Button to load more collections with loading state and result summary
 */

"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadMoreButtonProps {
  onClick: () => void;
  isLoading: boolean;
  showingFrom: number;
  showingTo: number;
  total: number;
  hasMore: boolean;
  className?: string;
}

export function LoadMoreButton({
  onClick,
  isLoading,
  showingFrom,
  showingTo,
  total,
  hasMore,
  className,
}: LoadMoreButtonProps) {
  if (total === 0) return null;

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      {/* Result Summary */}
      <p className="text-sm text-muted-foreground">
        Showing {showingFrom}–{showingTo} of {total} collection
        {total !== 1 ? "s" : ""}
      </p>

      {/* Load More Button or End Message */}
      {hasMore ? (
        <Button
          onClick={onClick}
          disabled={isLoading}
          size="lg"
          variant="outline"
          className="min-w-[200px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Loading...
            </>
          ) : (
            "Load More Collections"
          )}
        </Button>
      ) : (
        <div className="text-center py-4">
          <p className="text-sm font-medium text-muted-foreground">
            🎉 You've seen all collections!
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Check back later for new additions
          </p>
        </div>
      )}
    </div>
  );
}
