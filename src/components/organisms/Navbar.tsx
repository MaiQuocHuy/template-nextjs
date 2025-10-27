/**
 * Navbar Component
 * Fixed top navigation with logo, links, and wallet connect button
 * Features blur effect on scroll
 */

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Menu, X, Sparkles, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/api";
import ProfileDropDown from "../molecules/ProfileDropDown";

export function Navbar() {
  const { data: session, isLoading: isSessionLoading } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/marketplace", label: "Marketplace" },
    { href: "/collection/create", label: "Create" },
    { href: "/profile/nfts", label: "My NFTs" },
    { href: "/collections", label: "Collections" },
  ];

  return (
    <nav
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 shadow-md backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/home"
            className="group flex items-center gap-2 transition-transform hover:scale-105"
          >
            <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-2 shadow-lg transition-shadow group-hover:shadow-xl group-hover:shadow-primary/50">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-xl font-bold text-transparent">
              NFTMarket
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink
                      href={link.href}
                      className={navigationMenuTriggerStyle()}
                    >
                      {link.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Auth Button */}
            {isSessionLoading ? (
              <Button
                size="default"
                disabled
                className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold"
              >
                Loading...
              </Button>
            ) : session?.metadata?.authenticated ? (
              <ProfileDropDown />
            ) : (
              <Button
                size="default"
                asChild
                className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/50"
              >
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="rounded-lg p-2 transition-colors hover:bg-accent md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-4 py-2 transition-colors hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {isSessionLoading ? (
                <Button
                  size="default"
                  disabled
                  className="mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold"
                >
                  Loading...
                </Button>
              ) : session ? (
                <>
                  {/* <Button
                    size="default"
                    className="mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold"
                  >
                    <Wallet className="mr-2 h-4 w-4" />
                    Connect Wallet
                  </Button> */}
                  {/* <MetaMaskConnectButton />
                  <Link
                    href="/profile"
                    className="mt-2 flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={session.user?.avatar || ""}
                        alt={session.user?.name || "User"}
                      />
                      <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-sm text-white">
                        {session.user?.name?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span>{session.user?.name || "Profile"}</span>
                  </Link>
                  <Link
                    href="/api/auth/signout"
                    className="rounded-lg px-4 py-2 text-sm transition-colors hover:bg-accent"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Out
                  </Link> */}
                </>
              ) : (
                <Button
                  size="default"
                  asChild
                  className="mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold"
                >
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
