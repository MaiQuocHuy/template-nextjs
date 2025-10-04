import NextAuth from "next-auth";
import { authConfig } from "../configs/auth.config";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { z } from "zod";
import { api } from "../api/core/api-client";

/**
 * Backend API Response Type
 * Expected format from your backend:
 * {
 *   statusCode: number,
 *   message: string,
 *   data: { user: {...}, accessToken: string, refreshToken: string }
 * }
 */
interface BackendAuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    thumbnailUrl?: string;
    bio?: string;
    isActive: boolean;
  };
  accessToken: string;
  refreshToken: string;
}

/**
 * Configure NextAuth with providers and callbacks
 * Following Next.js 15 App Router best practices
 */
export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    // Google OAuth Provider
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          bio: "",
          isActive: true,
          accessToken: "",
          refreshToken: "",
        };
      },
    }),

    // Credentials Provider for email/password authentication
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Validate credentials schema
        const parsedCredentials = z
          .object({
            email: z.string().email("Invalid email format"),
            password: z
              .string()
              .min(6, "Password must be at least 6 characters"),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) {
          console.error(
            "Credential validation failed:",
            parsedCredentials.error
          );
          return null;
        }

        const { email, password } = parsedCredentials.data;

        try {
          // Call backend API for authentication
          const response = await api.post<
            ApiTypes.ApiResponse<BackendAuthResponse>
          >("/auth/login", {
            email,
            password,
          });

          // Handle successful authentication
          if (response.statusCode === 200 && response.data?.user) {
            const { user, accessToken, refreshToken } = response.data;

            return {
              id: user.id.toString(),
              email: user.email,
              name: user.name,
              image: user.thumbnailUrl || null,
              bio: user.bio || "",
              isActive: user.isActive,
              accessToken,
              refreshToken,
            };
          }

          console.error("Invalid backend response format:", response.data);
          return null;
        } catch (error: any) {
          console.error("Authentication error:", error);

          // Throw error with user-friendly message
          const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "Invalid credentials";

          throw new Error(errorMessage);
        }
      },
    }),
  ],

  callbacks: {
    /**
     * JWT Callback - runs when JWT is created or updated
     * Store backend tokens and user info in JWT
     */
    async jwt({ token, user, account, trigger, session }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.bio = user.bio;
        token.isActive = user.isActive;
      }

      // OAuth sign in (Google)
      if (account?.provider === "google") {
        try {
          // Send OAuth data to your backend for processing
          const response = await api.post<
            ApiTypes.ApiResponse<BackendAuthResponse>
          >("/auth/google", {
            email: token.email,
            name: token.name,
          });

          if (response.statusCode === 200 && response.data) {
            const { user, accessToken, refreshToken } = response.data;
            token.id = user.id.toString();
            token.accessToken = accessToken;
            token.refreshToken = refreshToken;
            token.bio = user.bio || "";
            token.isActive = user.isActive;
          }
        } catch (error) {
          console.error("OAuth backend sync error:", error);
        }
      }

      // Handle session update (e.g., profile update)
      if (trigger === "update" && session) {
        return { ...token, ...session.user };
      }

      return token;
    },

    /**
     * Session Callback - runs when session is accessed
     * Add JWT data to session object
     */
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email!;
        session.user.name = token.name!;
        session.user.image = token.picture as string;
        session.user.bio = token.bio as string;
        session.user.isActive = token.isActive as boolean;
        session.accessToken = token.accessToken as string;
        session.refreshToken = token.refreshToken as string;
      }
      return session;
    },

    /**
     * Sign In Callback - control if user is allowed to sign in
     */
    async signIn({ user, account, profile }) {
      // Allow OAuth sign-ins
      if (account?.provider === "google") {
        return true;
      }

      // Allow credentials sign-ins
      if (user) {
        return true;
      }

      return false;
    },
  },

  // Session configuration
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // Pages configuration
  pages: {
    signIn: "/login",
    error: "/login",
  },

  // Enable debug in development
  debug: process.env.NODE_ENV === "development",
});
