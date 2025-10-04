import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/session-provider";
import { ReactQueryProvider } from "@/lib/api/core";
import { Toaster } from "@/components/ui/sonner";
import { auth } from "@/lib/auth/auth";
import { APISetup } from "@/lib/api/core/api-setup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js App - Authentication Template",
  description: "Next.js 15 with NextAuth v5 and Backend API Integration",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Get session on server for initial render
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          <SessionProvider session={session}>
            <APISetup />
            {children}
            <Toaster />
          </SessionProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
