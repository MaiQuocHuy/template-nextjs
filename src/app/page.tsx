import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Lock, Zap, Shield, Code, CheckCircle } from "lucide-react";
import { isAuthenticated } from "@/lib/auth/utils";

/**
 * Home Page
 * Landing page with authentication features showcase
 * Following Next.js 15 App Router best practices
 */
export default async function Home() {
  const authenticated = await isAuthenticated();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4" variant="secondary">
            Next.js 15 + NextAuth v5
          </Badge>
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">
            Modern Authentication
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            A production-ready Next.js template with NextAuth v5, backend API
            integration, and comprehensive authentication flows.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            {authenticated ? (
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <>
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/login">Sign In</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="mx-auto mt-24 max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Everything You Need
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Lock className="mb-2 h-8 w-8 text-blue-600" />
                <CardTitle>Secure Authentication</CardTitle>
                <CardDescription>
                  JWT-based sessions with NextAuth v5 and backend API
                  integration
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="mb-2 h-8 w-8 text-yellow-600" />
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Edge-compatible middleware with optimized session management
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="mb-2 h-8 w-8 text-green-600" />
                <CardTitle>Production Ready</CardTitle>
                <CardDescription>
                  CSRF protection, secure cookies, and comprehensive error
                  handling
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Code className="mb-2 h-8 w-8 text-purple-600" />
                <CardTitle>Type Safe</CardTitle>
                <CardDescription>
                  Full TypeScript support with typed sessions and API responses
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="mb-2 h-8 w-8 text-blue-600" />
                <CardTitle>Multiple Providers</CardTitle>
                <CardDescription>
                  Email/password and OAuth (Google) authentication out of the
                  box
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <ArrowRight className="mb-2 h-8 w-8 text-red-600" />
                <CardTitle>Easy Setup</CardTitle>
                <CardDescription>
                  Comprehensive documentation and examples to get started
                  quickly
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mx-auto mt-24 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">
                Built With Modern Technologies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {[
                  "Next.js 15",
                  "React 19",
                  "NextAuth v5",
                  "TypeScript",
                  "Tailwind CSS",
                  "React Hook Form",
                  "Zod Validation",
                  "Shadcn/ui",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center justify-center rounded-lg border bg-background p-4 text-sm font-medium"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mx-auto mt-24 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Create your account now and experience modern authentication.
          </p>
          {!authenticated && (
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Create Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
