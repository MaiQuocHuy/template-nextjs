/**
 * Collection Actions Component
 * Owner-specific actions: Edit, Delete, Share, Favorite
 */

"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Edit,
  Trash2,
  Share2,
  Heart,
  MoreHorizontal,
  ArrowLeft,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface CollectionActionsProps {
  collectionId: string;
  collectionName: string;
  isOwner: boolean;
}

export function CollectionActions({
  collectionId,
  collectionName,
  isOwner,
}: CollectionActionsProps) {
  const router = useRouter();
  const [isFavorited, setIsFavorited] = React.useState(false);

  const handleEdit = () => {
    // TODO: Navigate to edit page
    toast.info("Edit functionality coming soon!");
  };

  const handleDelete = () => {
    // TODO: Implement delete with confirmation
    toast.error("Delete functionality coming soon!");
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy link to clipboard");
    }
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast.success(
      isFavorited
        ? `Removed ${collectionName} from favorites`
        : `Added ${collectionName} to favorites`
    );
  };

  const handleBack = () => {
    router.push("/profile/collections");
  };

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      {/* Back Button */}
      <Button variant="ghost" onClick={handleBack} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Collections
      </Button>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Favorite */}
        <Button
          variant="outline"
          size="icon"
          onClick={handleFavorite}
          className={isFavorited ? "text-red-500 border-red-500" : ""}
        >
          <Heart
            className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`}
          />
        </Button>

        {/* Share */}
        <Button variant="outline" size="icon" onClick={handleShare}>
          <Share2 className="h-4 w-4" />
        </Button>

        {/* Owner Actions */}
        {isOwner && (
          <>
            <Button variant="outline" onClick={handleEdit} className="gap-2">
              <Edit className="h-4 w-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>

            {/* More Actions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleEdit}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Collection
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleDelete}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Collection
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  );
}
