// src/components/collections/CollectionGridError.tsx
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CollectionGridError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center text-destructive">
      <AlertTriangle className="w-10 h-10 mb-4" />
      <div className="font-semibold text-lg mb-1">
        Failed to load collections
      </div>
      <div className="text-sm mb-4">
        Something went wrong. Please try again.
      </div>
      <Button variant="outline" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
