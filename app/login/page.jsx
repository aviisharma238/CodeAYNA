"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Github } from "lucide-react";
import {
  auth,
  googleProvider,
  githubProvider,
  isFirebaseConfigured,
} from "@/firebase";
import { signInWithPopup, onAuthStateChanged } from "firebase/auth";
import BrandLogo from "../_component/BrandLogo";
import { useToast } from "../_component/Providers";

export default function Login() {
  const router = useRouter();
  const { toast } = useToast();
  const [loadingProvider, setLoadingProvider] = useState(null);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/dashboard");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (provider, name) => {
    if (!auth || !isFirebaseConfigured) {
      toast({
        title: "Authentication not configured",
        description:
          "Add NEXT_PUBLIC_FIREBASE_* keys to .env.local to enable sign-in.",
        type: "error",
      });
      return;
    }

    setLoadingProvider(name);
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Signed in successfully", type: "success" });
      router.push("/dashboard");
    } catch (error) {
      console.error("Auth error:", error);
      toast({
        title: `${name} sign-in failed`,
        description: error?.message || "Please try again.",
        type: "error",
      });
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <div className="min-h-[80vh] bg-surface-obsidian editorial-grid-bg text-surface-cream flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-border-dark bg-surface-card p-8 sm:p-10 shadow-2xl space-y-7 text-center">
        <div className="flex justify-center">
          <BrandLogo size="lg" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-4xl text-surface-cream">
            Welcome back.
          </h1>
          <p className="text-sm text-ink-muted">
            Sign in to save conversions, sync your vault, and unlock higher
            limits.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            disabled={Boolean(loadingProvider)}
            onClick={() => handleLogin(googleProvider, "Google")}
            className="w-full flex items-center justify-center gap-3 rounded-xl bg-surface-cream text-ink-dark font-semibold py-3 text-sm hover:bg-surface-cream-200 disabled:opacity-60 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            {loadingProvider === "Google"
              ? "Connecting..."
              : "Continue with Google"}
          </button>

          <button
            type="button"
            disabled={Boolean(loadingProvider)}
            onClick={() => handleLogin(githubProvider, "GitHub")}
            className="w-full flex items-center justify-center gap-3 rounded-xl border border-border-dark bg-surface-obsidian text-surface-cream font-semibold py-3 text-sm hover:border-brand-crimson disabled:opacity-60 transition"
          >
            <Github className="w-4 h-4" />
            {loadingProvider === "GitHub"
              ? "Connecting..."
              : "Continue with GitHub"}
          </button>
        </div>
      </div>
    </div>
  );
}
