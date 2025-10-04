/**
 * Sidebar Toggle Component
 *
 * Demonstrates UI store for layout state management
 */

"use client";

import { useUIStore } from "@/stores";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function SidebarToggle() {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  return (
    <Button variant="outline" size="icon" onClick={toggleSidebar}>
      {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  );
}
