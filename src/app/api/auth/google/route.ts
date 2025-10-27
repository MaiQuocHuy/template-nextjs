// app/api/auth/google/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  // Redirect user to backend to initiate Google OAuth
  const backendURL = process.env.API_URL || "http://localhost:8080/v1/api";

  // Use 307 redirect to ensure proper HTTP redirect (not fetch)
  return NextResponse.redirect(`${backendURL}/auth/google`);
}
