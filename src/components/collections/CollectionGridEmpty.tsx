// src/components/collections/CollectionGridEmpty.tsx
import { Ban } from "lucide-react";

export function CollectionGridEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
      <Ban className="w-10 h-10 mb-4 text-muted" />
      <div className="font-semibold text-lg mb-1">No collections found</div>
      <div className="text-sm">
        Try adjusting your filters or check back later.
      </div>
    </div>
  );
}
