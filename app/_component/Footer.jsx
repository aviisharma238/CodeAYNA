"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Github, Globe, Mail, Send } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useToast } from "./Providers";
import {
  AUTHOR_GITHUB_HANDLE,
  AUTHOR_GITHUB_URL,
  AUTHOR_NAME,
  AUTHOR_PORTFOLIO_URL,
  REPO_URL,
} from "../lib/site";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: email.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setEmail("");
      toast({
        title: "Subscribed to CodeAYNA Dispatch",
        description: "You will receive release notes and new language drops.",
        type: "success",
      });
    } catch {
      toast({
        title: "Subscription failed",
        description: "Please check your email address and try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-surface-obsidian text-surface-cream border-t border-border-dark px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="inline-block">
            <BrandLogo size="md" />
          </Link>
          <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
            Effortlessly convert, refactor, and understand code across fifty-plus
            languages with real-time AI precision.
          </p>

          <div className="flex items-center gap-3 pt-1">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CodeAYNA GitHub Repository"
              className="w-9 h-9 rounded-lg border border-border-dark bg-surface-card flex items-center justify-center text-ink-muted hover:text-surface-cream hover:border-brand-crimson transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={AUTHOR_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayush Sharma Portfolio"
              className="w-9 h-9 rounded-lg border border-border-dark bg-surface-card flex items-center justify-center text-ink-muted hover:text-surface-cream hover:border-brand-crimson transition"
            >
              <Globe className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              aria-label="Contact CodeAYNA"
              className="w-9 h-9 rounded-lg border border-border-dark bg-surface-card flex items-center justify-center text-ink-muted hover:text-surface-cream hover:border-brand-crimson transition"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-brand-crimson-bright font-semibold mb-4">
            Platform
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li>
              <Link href="/" className="hover:text-surface-cream transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/converter"
                className="hover:text-surface-cream transition"
              >
                Converter Studio
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="hover:text-surface-cream transition"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="hover:text-surface-cream transition"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-surface-cream transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-brand-crimson-bright font-semibold mb-4">
            Dispatch
          </h4>
          <p className="text-sm text-ink-muted mb-4 leading-relaxed">
            New model upgrades, language additions, and developer notes.
          </p>
          <form onSubmit={handleSubscribe} className="flex w-full">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="px-3.5 py-2.5 w-full rounded-l-xl border border-r-0 border-border-dark bg-surface-card text-sm text-surface-cream placeholder:text-ink-muted focus:outline-none focus:border-brand-crimson"
            />
            <button
              type="submit"
              disabled={submitting}
              aria-label="Subscribe to newsletter"
              className="bg-brand-crimson hover:bg-brand-crimson-deep disabled:opacity-60 text-surface-cream px-4 rounded-r-xl transition flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <p>&copy; {new Date().getFullYear()} CodeAYNA. All rights reserved.</p>
        <p className="font-mono">
          Developed by{" "}
          <a
            href={AUTHOR_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-surface-cream hover:text-brand-crimson-bright underline underline-offset-4 transition"
          >
            {AUTHOR_NAME}
          </a>{" "}
          (
          <a
            href={AUTHOR_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-surface-cream transition"
          >
            @{AUTHOR_GITHUB_HANDLE}
          </a>
          )
        </p>
      </div>
    </footer>
  );
}
