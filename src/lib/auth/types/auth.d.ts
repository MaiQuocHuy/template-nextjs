import { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

/**
 * Extended NextAuth type definitions
 * Matches the backend API response format
 * Following Next.js 15 and NextAuth v5 best practices
 */

declare module "next-auth" {
  /**
   * Extended Session interface
   * Contains user data and authentication tokens
   */
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      image?: string | null;
      bio: string;
      isActive: boolean;
    } & DefaultSession["user"];
    accessToken: string;
    refreshToken: string;
  }

  /**
   * Extended User interface
   * Returned from authorize() in credentials provider
   */
  interface User {
    id: string;
    email: string;
    name: string;
    image?: string | null;
    bio: string;
    isActive: boolean;
    accessToken: string;
    refreshToken: string;
  }
}

declare module "next-auth/jwt" {
  /**
   * Extended JWT interface
   * Stored in the JWT token and persisted across requests
   */
  interface JWT {
    id?: string;
    accessToken?: string;
    refreshToken?: string;
    bio?: string;
    isActive?: boolean;
    sub?: string;
    email?: string | null;
    name?: string | null;
    picture?: string | null;
  }
}

/**
 * Backend API Response Types
 * Define expected response structures from your backend
 */

export interface BackendUser {
  id: string | number;
  email: string;
  name: string;
  thumbnailUrl?: string;
  bio?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface BackendAuthResponse {
  statusCode: number;
  message: string;
  data: {
    user: BackendUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp?: string;
}

export interface BackendErrorResponse {
  statusCode: number;
  message: string;
  data: null;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
  timestamp?: string;
}
