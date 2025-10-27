// app/auth/success/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useQueryClient } from "@tanstack/react-query";
import { authKeys } from "@/lib/api/auth/auth.queries";

export default function AuthSuccessPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    // Invalidate auth query to refetch user data with new authentication
    queryClient.invalidateQueries({ queryKey: authKeys.auth });

    // Show success message
    toast.success("Login successful!", {
      description: "Redirecting to homepage...",
    });

    // Redirect to homepage after a short delay
    const timer = setTimeout(() => {
      router.replace("/");
    }, 1500);

    return () => clearTimeout(timer);
  }, [router, queryClient]);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Authentication Successful</CardTitle>
          <CardDescription className="text-center">
            You have been logged in successfully
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </CardContent>
      </Card>
    </div>
  );
}
