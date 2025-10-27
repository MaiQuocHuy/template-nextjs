import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type {
  BackendAuthResponse,
  BackendErrorResponse,
} from "@/lib/auth/types/auth";
import { api } from "@/lib/api/core";

/**
 * User Registration Route Handler
 * Following Next.js 15 App Router best practices
 *
 * Validates user input and proxies request to backend API
 * POST /api/register
 */

// Registration schema with validation rules
const registerSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validationResult = registerSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          statusCode: 400,
          message: "Validation failed",
          data: null,
          errors: validationResult.error.flatten().fieldErrors,
          timestamp: new Date().toISOString(),
        } as BackendErrorResponse,
        { status: 400 }
      );
    }

    const validatedData = validationResult.data;

    // Proxy request to backend API
    const response = await api.post<ApiTypes.ApiResponse<BackendAuthResponse>>(
      "/api/auth/register",
      {
        name: validatedData.name,
        email: validatedData.email,
        password: validatedData.password,
      }
    );

    // Return the backend response
    return NextResponse.json(response.data, {
      status: response.data.statusCode || 201,
    });
  } catch (error: unknown) {
    console.error("Registration error:", error);

    // Handle API errors from backend
    if (typeof error === "object" && error !== null && "response" in error) {
      const axiosError = error as {
        response?: { data?: BackendErrorResponse; status?: number };
      };
      if (axiosError.response?.data) {
        return NextResponse.json(axiosError.response.data, {
          status: axiosError.response.status || 500,
        });
      }
    }

    // Handle other errors
    return NextResponse.json(
      {
        statusCode: 500,
        message:
          error instanceof Error ? error.message : "Internal server error",
        data: null,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
