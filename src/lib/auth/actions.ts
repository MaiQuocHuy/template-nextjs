"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "./auth";
import { z } from "zod";
import { redirect } from "next/navigation";
import type { BackendAuthResponse } from "./types/auth";
import { api } from "../api/core/api-client";

/**
 * Form state type for authentication actions
 */
export type FormState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
        name?: string[];
      };
      message?: string;
    }
  | undefined;

/**
 * Login Schema
 */
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

/**
 * Signup Schema
 */
const signupSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
});

/**
 * Authenticate user with credentials
 * Used with useActionState hook for form submission
 *
 * @param prevState - Previous form state
 * @param formData - Form data containing email and password
 * @returns Form state with errors or success message
 */
export async function authenticate(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    // Validate form data
    const validatedFields = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { email, password } = validatedFields.data;

    // Attempt sign in
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      return {
        message: "Invalid email or password",
      };
    }

    // Redirect on success
    redirect("/dashboard");
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { message: "Invalid credentials." };
        case "CallbackRouteError":
          return { message: "Authentication failed. Please try again." };
        default:
          return { message: "Something went wrong." };
      }
    }
    throw error;
  }
}

/**
 * Sign up new user
 * Creates user account via backend API
 *
 * @param prevState - Previous form state
 * @param formData - Form data containing name, email, and password
 * @returns Form state with errors or success message
 */
export async function signup(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    // Validate form data
    const validatedFields = signupSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { name, email, password } = validatedFields.data;

    // Call backend API to create user
    const response = await api.post<ApiTypes.ApiResponse<BackendAuthResponse>>(
      "/api/auth/register",
      { name, email, password }
    );

    // Check if registration was successful
    if (response.statusCode === 200 || response.statusCode === 201) {
      // Automatically sign in the user after successful registration
      await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      redirect("/dashboard");
    } else {
      return {
        message: response.message || "Registration failed",
      };
    }
  } catch (error: unknown) {
    console.error("Signup error:", error);

    // Handle backend API errors
    if (typeof error === "object" && error !== null && "response" in error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      if (axiosError.response?.data) {
        return {
          message:
            axiosError.response.data.message ||
            "Registration failed. Please try again.",
        };
      }
    }

    return {
      message: "Something went wrong. Please try again.",
    };
  }
}

/**
 * Sign out user
 * Clears session and redirects to login page
 */
export async function logout() {
  await signOut({ redirectTo: "/login" });
}

/**
 * Sign in with Google OAuth
 */
export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/dashboard" });
}
