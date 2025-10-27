/**
 * CategoryBadge Atom Component
 * Badge for displaying NFT categories
 */

import { Badge } from "@/components/ui/badge";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Art: "bg-purple-500/10 text-purple-700 dark:text-purple-300 hover:bg-purple-500/20",
  Gaming:
    "bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20",
  PFP: "bg-pink-500/10 text-pink-700 dark:text-pink-300 hover:bg-pink-500/20",
  Music:
    "bg-green-500/10 text-green-700 dark:text-green-300 hover:bg-green-500/20",
  Metaverse:
    "bg-orange-500/10 text-orange-700 dark:text-orange-300 hover:bg-orange-500/20",
  Collectibles:
    "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20",
};

export function CategoryBadge({
  category,
  className = "",
}: CategoryBadgeProps) {
  const colorClass =
    CATEGORY_COLORS[category] ||
    "bg-gray-500/10 text-gray-700 dark:text-gray-300";

  return (
    <Badge
      variant="secondary"
      className={`${colorClass} font-medium ${className}`}
    >
      {category}
    </Badge>
  );
}
