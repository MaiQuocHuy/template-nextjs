/**
 * Auth Store Example Component
 *
 * Demonstrates auth store integration with NextAuth
 * Shows user state management
 */

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/lib/auth/providers/auth-store-provider";

export function AuthStoreExample() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Auth Store</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Auth Store Example</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAuthenticated && user ? (
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={user.image || undefined} />
              <AvatarFallback>
                {user.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-medium">{user.name}</p>
                {user.isActive && (
                  <Badge variant="default" className="text-xs">
                    Active
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              {user.bio && (
                <p className="text-xs text-muted-foreground mt-1">{user.bio}</p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              Not authenticated. Please log in.
            </p>
          </div>
        )}

        <div className="text-xs text-muted-foreground pt-4 border-t">
          <p>Synced with NextAuth session</p>
          <p>Persisted in sessionStorage</p>
        </div>
      </CardContent>
    </Card>
  );
}
