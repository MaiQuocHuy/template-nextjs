/**
 * CategoryCard Component
 * Displays category type for NFT exploration
 * Features icon, name, and item count with hover effects
 */

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Music,
  Gamepad2,
  Camera,
  Trophy,
  Gem,
  LucideIcon,
} from "lucide-react";
import type { Category } from "@/lib/mockData";

interface CategoryCardProps extends Category {
  className?: string;
}

// Map icon names to components
const iconMap: Record<string, LucideIcon> = {
  Palette,
  Music,
  Gamepad2,
  Camera,
  Trophy,
  Gem,
};

export function CategoryCard({
  name,
  icon,
  count,
  className = "",
}: CategoryCardProps) {
  const IconComponent = iconMap[icon] || Palette;

  return (
    <Card
      className={`group cursor-pointer overflow-hidden border-2 border-border bg-gradient-to-br from-card to-card/50 shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary hover:shadow-lg hover:shadow-primary/20 ${className}`}
    >
      <CardContent className="flex flex-col items-center justify-center p-8 text-center">
        {/* Icon with gradient background */}
        <div className="mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30">
          <IconComponent className="h-8 w-8 text-white" strokeWidth={2} />
        </div>

        {/* Category name */}
        <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-primary">
          {name}
        </h3>

        {/* Item count */}
        {count !== undefined && (
          <Badge
            variant="secondary"
            className="text-xs font-semibold transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
          >
            {count.toLocaleString()} items
          </Badge>
        )}

        {/* Decorative glow effect */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
      </CardContent>
    </Card>
  );
}
