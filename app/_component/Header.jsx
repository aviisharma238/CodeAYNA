"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, LogOut, LayoutDashboard } from "lucide-react";
import { auth } from "@/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import BrandLogo from "./BrandLogo";
import { useToast } from "./Providers";

const NAV_LINKS = [
  { href: "/converter", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { toast } = useToast();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    toast({
      title: "Signed out",
      description: "You have been logged out of CodeAYNA.",
      type: "info",
    });
  };

  const userInitial = (
    user?.displayName?.[0] ||
    user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-border-dark/80 bg-surface-obsidian/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="focus:outline-none">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "text-surface-cream bg-surface-elevated border border-border-dark"
                    : "text-ink-muted hover:text-surface-cream hover:bg-surface-card"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {user && (
            <Link
              href="/dashboard"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/dashboard"
                  ? "text-surface-cream bg-surface-elevated border border-border-dark"
                  : "text-ink-muted hover:text-surface-cream hover:bg-surface-card"
              }`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-medium text-surface-cream border border-border-dark hover:border-brand-crimson/60 hover:bg-surface-card transition"
            >
              Sign in
            </Link>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-border-dark bg-surface-card p-1 pr-3 hover:border-brand-crimson transition"
                aria-expanded={isDropdownOpen}
                aria-label="User account menu"
              >
                {user.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User avatar"}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-brand-crimson text-surface-cream text-xs font-bold flex items-center justify-center">
                    {userInitial}
                  </span>
                )}
                <span className="text-xs font-medium text-surface-cream max-w-[110px] truncate">
                  {user.displayName || user.email}
                </span>
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border-dark bg-surface-card p-1.5 shadow-2xl animate-fade-in">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-cream hover:bg-surface-elevated transition"
                  >
                    <LayoutDashboard className="w-4 h-4 text-brand-crimson-bright" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-ink-muted hover:text-surface-cream hover:bg-surface-elevated transition text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}

          <Link
            href="/converter"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-brand-crimson text-surface-cream hover:bg-brand-crimson-deep transition shadow-sm"
          >
            Open Studio
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg border border-border-dark text-surface-cream hover:bg-surface-card transition"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border-dark bg-surface-obsidian px-4 py-4 space-y-2 animate-fade-in">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-surface-cream hover:bg-surface-card"
          >
            Home
          </Link>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-surface-cream hover:bg-surface-card"
            >
              {item.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-surface-cream hover:bg-surface-card"
            >
              Dashboard
            </Link>
          )}
          <div className="pt-2 border-t border-border-dark flex flex-col gap-2">
            {!user ? (
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium border border-border-dark text-surface-cream hover:bg-surface-card"
              >
                Sign in
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-ink-muted hover:bg-surface-card"
              >
                Sign out
              </button>
            )}
            <Link
              href="/converter"
              onClick={() => setIsMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-crimson text-surface-cream hover:bg-brand-crimson-deep"
            >
              Open Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
