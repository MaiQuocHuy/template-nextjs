/**
 * CategoryCheckboxGroup Component
 * Multi-select checkbox group for collection categories (max 3)
 */

"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Camera,
  Gamepad2,
  Music,
  Trophy,
  Zap,
  Package,
  Globe,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { COLLECTION_CATEGORIES } from "../utils/createCollectionSchema";

interface CategoryCheckboxGroupProps {
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
  disabled?: boolean;
  maxSelections?: number;
}

const categoryIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Art: Palette,
  Photography: Camera,
  Gaming: Gamepad2,
  Music: Music,
  Sports: Trophy,
  Utility: Zap,
  Collectibles: Package,
  "Virtual Worlds": Globe,
};

export function CategoryCheckboxGroup({
  value = [],
  onChange,
  error,
  disabled = false,
  maxSelections = 3,
}: CategoryCheckboxGroupProps) {
  const handleCheckedChange = (categoryValue: string, checked: boolean) => {
    if (checked) {
      // Add category if not already selected and under max limit
      if (!value.includes(categoryValue) && value.length < maxSelections) {
        onChange([...value, categoryValue]);
      }
    } else {
      // Remove category
      onChange(value.filter((v) => v !== categoryValue));
    }
  };

  const isMaxReached = value.length >= maxSelections;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <Label className="text-base font-semibold">
          Categories <span className="text-destructive">*</span>
        </Label>
        <span className="text-sm text-muted-foreground">
          {value.length}/{maxSelections} selected
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4 bg-muted/30 rounded-xl border-2 border-muted">
        {COLLECTION_CATEGORIES.map((category) => {
          const CategoryIcon = categoryIcons[category.value];
          const isChecked = value.includes(category.value);
          const isDisabledCheckbox = disabled || (!isChecked && isMaxReached);

          return (
            <motion.div
              key={category.value}
              whileHover={{ scale: isDisabledCheckbox ? 1 : 1.02 }}
              whileTap={{ scale: isDisabledCheckbox ? 1 : 0.98 }}
              className={cn(
                "flex items-start space-x-3 p-3 rounded-lg border-2 transition-all duration-200",
                isChecked
                  ? "bg-primary/10 border-primary shadow-sm"
                  : "bg-background border-transparent hover:border-muted-foreground/20",
                isDisabledCheckbox &&
                  !isChecked &&
                  "opacity-50 cursor-not-allowed"
              )}
            >
              <Checkbox
                id={`category-${category.value}`}
                checked={isChecked}
                onCheckedChange={(checked) =>
                  handleCheckedChange(category.value, checked as boolean)
                }
                disabled={isDisabledCheckbox}
                className="mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <Label
                  htmlFor={`category-${category.value}`}
                  className={cn(
                    "flex items-center gap-2 cursor-pointer font-medium",
                    isDisabledCheckbox && !isChecked && "cursor-not-allowed"
                  )}
                >
                  <CategoryIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{category.label}</span>
                </Label>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Helper text */}
      <div className="text-sm text-muted-foreground">
        {isMaxReached ? (
          <span className="text-orange-500">
            ⚠️ Maximum {maxSelections} categories selected
          </span>
        ) : (
          <span>
            Select up to {maxSelections} categories that best describe your
            collection
          </span>
        )}
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
