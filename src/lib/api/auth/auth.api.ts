/**
 * Auth API module for handling authentication-related API calls.
 * This module provides functions to authenticate users, manage sessions,
 * and handle user-related operations.
 *
 * @module auth.api
 */

import { api } from "../core";

export interface AuthenticatedResponse {
  status: number;
  message: string;
  metadata: {
    authenticated: boolean;
  };
}

export interface AuthResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    provider: string;
    createdAt: string;
    lastLogin: string;
  };
}

export async function authenticateUser(): Promise<AuthenticatedResponse | null> {
  try {
    const response: any = await api.get("/auth/check", {
      credentials: "include",
    });

    console.log("Auth check response:", response);

    if (response.status === 200) {
      return response;
    }

    throw new Error("Request failed");
  } catch (error) {
    console.error("Authentication failed:", error);
    return null;
  }
}

export async function getCurrentUser(): Promise<AuthResponse | null> {
  try {
    const response: any = await api.get("/user/me", {
      credentials: "include",
    });
    return response;
  } catch (error) {
    console.error("Failed to fetch current user:", error);
    return null;
  }
}
