/**
 * Collection Tabs Component
 * Navigation tabs for Items, Activity, Analytics
 * Includes integrated search bar for Items tab
 */

"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Package, Activity, BarChart3 } from "lucide-react";
import { CollectionSearchBar } from "./CollectionSearchBar";

interface CollectionTabsProps {
  itemsContent: React.ReactNode;
  activityContent: React.ReactNode;
  analyticsContent?: React.ReactNode;
  defaultTab?: string;
}

export function CollectionTabs({
  itemsContent,
  activityContent,
  analyticsContent,
  defaultTab = "items",
}: CollectionTabsProps) {
  const [activeTab, setActiveTab] = React.useState(defaultTab);

  return (
    <Tabs
      defaultValue={defaultTab}
      value={activeTab}
      onValueChange={setActiveTab}
      className="w-full"
    >
      <TabsList className="grid w-full grid-cols-3 max-w-md">
        <TabsTrigger value="items" className="gap-2">
          <Package className="h-4 w-4" />
          Items
        </TabsTrigger>
        <TabsTrigger value="activity" className="gap-2">
          <Activity className="h-4 w-4" />
          Activity
        </TabsTrigger>
        <TabsTrigger value="analytics" className="gap-2">
          <BarChart3 className="h-4 w-4" />
          Analytics
        </TabsTrigger>
      </TabsList>

      <TabsContent value="items" className="mt-6 space-y-6">
        {/* Search Bar - Only visible on Items tab */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <CollectionSearchBar />
          </div>
        </div>

        {/* Items Grid */}
        {itemsContent}
      </TabsContent>

      <TabsContent value="activity" className="mt-6">
        {activityContent}
      </TabsContent>

      <TabsContent value="analytics" className="mt-6">
        {analyticsContent || (
          <div className="flex items-center justify-center py-12 text-gray-500">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-semibold">Analytics Coming Soon</p>
              <p className="text-sm">
                Detailed analytics and insights will be available here
              </p>
            </div>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
