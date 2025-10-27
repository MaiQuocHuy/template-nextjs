/**
 * User Profile API Route
 * Returns the currently logged-in user's profile information
 * Route: /api/profile/me
 */

import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";

/**
 * Profile Response Interface
 * Matches the user data structure from NextAuth session
 */
export interface ProfileResponse {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  bio: string;
  isActive: boolean;
  joinedAt: string;
}

/**
 * GET /api/profile/me
 * Fetches the currently authenticated user's profile
 */
export async function GET() {
  try {
    // Get authenticated session - auth() automatically handles cookies
    const session = await auth();

    // Check if user is authenticated
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in to view your profile." },
        { status: 401 }
      );
    }

    // Extract user data from session
    const { user } = session;

    // Construct profile response
    const profile: ProfileResponse = {
      id: user.id,
      email: user.email,
      name: user.name,
      image: user.image || null,
      bio: user.bio || "No bio provided yet.",
      isActive: user.isActive,
      // In a real app, this would come from database
      // For now, generate a mock date
      joinedAt: new Date(
        Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)
      ).toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        data: profile,
        message: "Profile fetched successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch profile. Please try again later.",
        success: false,
      },
      { status: 500 }
    );
  }
}
