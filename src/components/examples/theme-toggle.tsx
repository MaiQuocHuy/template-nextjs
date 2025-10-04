/**
 * Theme Toggle Component
 *
 * Demonstrates using Zustand with direct hook pattern
 * Shows UI store usage for global app state
 */

"use client";

import { useUIStore } from "@/stores";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Monitor } from "lucide-react";
import { useHasHydrated } from "@/hooks/use-store";

export function ThemeToggle() {
  const hasHydrated = useHasHydrated();
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);

  if (!hasHydrated) {
    return (
      <Button variant="outline" size="icon" disabled>
        <Monitor className="h-4 w-4" />
      </Button>
    );
  }

  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <Button variant="outline" size="icon" onClick={cycleTheme}>
      <Icon className="h-4 w-4" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
