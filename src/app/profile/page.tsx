/**
 * User Profile Page
 * Displays the currently logged-in user's profile information
 * Route: /profile
 *
 * Features:
 * - Server-side data fetching using Next.js 15 App Router
 * - ShadCN UI components for elegant design
 * - Responsive layout with TailwindCSS
 * - Error handling and loading states
 * - Fade-in animations
 */

import * as React from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Calendar,
  Mail,
  User,
  CheckCircle2,
  AlertCircle,
  Settings,
  Edit,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

/**
 * Profile Response Interface
 */
interface ProfileResponse {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  bio: string;
  isActive: boolean;
  joinedAt: string;
}

interface ApiResponse {
  success: boolean;
  data: ProfileResponse;
  message: string;
}

/**
 * Metadata for SEO
 */
export const metadata: Metadata = {
  title: "My Profile | NFT Marketplace",
  description:
    "View and manage your NFT marketplace profile. See your information, bio, and account details.",
};

/**
 * Fetch User Profile Data
 * Server-side data fetching with proper error handling
 */
async function fetchUserProfile(): Promise<ProfileResponse | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Get cookies to forward in the request (important for SSR in Next.js 15)
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const response = await fetch(`${baseUrl}/api/profile/me`, {
      cache: "no-store", // Always fetch fresh data for user profile
      headers: {
        Cookie: cookieHeader, // Forward cookies for authentication
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        // User is not authenticated
        return null;
      }
      const errorData = await response.json().catch(() => ({}));
      console.error("API Error:", response.status, errorData);
      throw new Error(errorData.error || "Failed to fetch profile");
    }

    const data: ApiResponse = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw error;
  }
}

/**
 * Format date to readable string
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Profile Page Component
 * Server Component with data fetching
 */
export default async function ProfilePage() {
  // Check authentication
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  // Fetch user profile
  let profile: ProfileResponse | null = null;
  let error: string | null = null;

  try {
    profile = await fetchUserProfile();
  } catch (err) {
    error = err instanceof Error ? err.message : "An unexpected error occurred";
  }

  // Error State
  if (error || !profile) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Alert
          variant="destructive"
          className="animate-in fade-in duration-500"
        >
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>Error Loading Profile</AlertTitle>
          <AlertDescription>
            {error || "Failed to load your profile. Please try again later."}
          </AlertDescription>
        </Alert>
        <div className="mt-6 flex justify-center">
          <Button asChild>
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Success State - Display Profile
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Page Header */}
      <div className="mb-8 animate-in fade-in duration-500">
        <h1 className="text-4xl font-bold tracking-tight mb-2">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your account information and preferences
        </p>
      </div>

      {/* Profile Card */}
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-700 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <Avatar className="h-24 w-24 sm:h-28 sm:w-28 ring-4 ring-primary/10 transition-all hover:ring-primary/30">
              <AvatarImage
                src={profile.image || ""}
                alt={profile.name || "User"}
              />
              <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-2xl">
                {profile.name?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h2 className="text-3xl font-bold tracking-tight">
                  {profile.name}
                </h2>
                {profile.isActive && (
                  <Badge
                    variant="default"
                    className="bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20 w-fit mx-auto sm:mx-0"
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Active
                  </Badge>
                )}
              </div>

              {/* Bio */}
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl">
                {profile.bio}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
                <Button variant="default" size="sm" asChild>
                  <Link href="/profile/edit">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/settings">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>

        <Separator className="my-4" />

        <CardContent className="space-y-6">
          {/* Profile Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 transition-colors hover:bg-muted">
              <div className="mt-0.5">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Email Address
                </p>
                <p className="text-sm font-semibold truncate">
                  {profile.email}
                </p>
              </div>
            </div>

            {/* User ID */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 transition-colors hover:bg-muted">
              <div className="mt-0.5">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  User ID
                </p>
                <p className="text-sm font-mono font-semibold truncate">
                  {profile.id}
                </p>
              </div>
            </div>

            {/* Joined Date */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 transition-colors hover:bg-muted md:col-span-2">
              <div className="mt-0.5">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Member Since
                </p>
                <p className="text-sm font-semibold">
                  {formatDate(profile.joinedAt)}
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/my-nfts">My NFTs</Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/profile/collections">My Collections</Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/marketplace">Marketplace</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info Card */}
      <Card className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium mb-1">Account Information</p>
              <p className="text-sm text-muted-foreground">
                Your profile information is securely stored and only visible to
                you. Update your details in the settings to keep your account
                current.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
