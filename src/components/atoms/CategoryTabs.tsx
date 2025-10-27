/**
 * CategoryTabs Atom Component
 * Horizontal scrollable tabs for collection categories with keyboard navigation
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { CollectionCategory } from "@/lib/types/collections";

interface CategoryTabsProps {
  categories: CollectionCategory[];
  activeCategory: CollectionCategory;
  onCategoryChange: (category: CollectionCategory) => void;
  className?: string;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
  className,
}: CategoryTabsProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleKeyDown = (
    e: React.KeyboardEvent,
    category: CollectionCategory,
    index: number
  ) => {
    const buttons = scrollRef.current?.querySelectorAll('button[role="tab"]');
    if (!buttons) return;

    if (e.key === "ArrowRight" && index < categories.length - 1) {
      (buttons[index + 1] as HTMLButtonElement).focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      (buttons[index - 1] as HTMLButtonElement).focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCategoryChange(category);
    }
  };

  return (
    <div
      ref={scrollRef}
      role="tablist"
      aria-label="Collection categories"
      className={cn(
        "flex gap-2 overflow-x-auto scrollbar-hide pb-2",
        "snap-x snap-mandatory scroll-smooth",
        className
      )}
    >
      {categories.map((category, index) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${category}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onCategoryChange(category)}
            onKeyDown={(e) => handleKeyDown(e, category, index)}
            className={cn(
              "snap-start whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
