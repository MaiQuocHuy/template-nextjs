/**
 * CategorySelect Component
 * Dropdown select for collection category with icons
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { COLLECTION_CATEGORIES } from "../utils/createCollectionSchema";

interface CategorySelectProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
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

export function CategorySelect({
  value,
  onChange,
  error,
  disabled = false,
}: CategorySelectProps) {
  const Icon = value ? categoryIcons[value] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="space-y-2"
    >
      <Label htmlFor="category" className="text-base font-semibold">
        Category <span className="text-destructive">*</span>
      </Label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id="category"
          className={cn(
            "h-12 rounded-xl border-2 transition-all duration-200",
            error && "border-destructive",
            !error && "hover:border-primary/50 focus:border-primary"
          )}
        >
          <SelectValue placeholder="Select a category">
            {value && Icon && (
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <span>{value}</span>
              </div>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="rounded-xl">
          {COLLECTION_CATEGORIES.map((category) => {
            const CategoryIcon = categoryIcons[category.value];
            return (
              <SelectItem
                key={category.value}
                value={category.value}
                className="rounded-lg cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <CategoryIcon className="h-4 w-4" />
                  <span>{category.label}</span>
                </div>
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-destructive"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}
