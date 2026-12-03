import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GetStartedSection() {
  return (
    <section className="bg-surface-cream text-ink-dark py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-border-cream">
      <div className="max-w-6xl mx-auto rounded-3xl border border-ink-dark/15 bg-surface-cream-200/70 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Optimized SVG Illustration */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="rounded-2xl overflow-hidden border border-ink-dark/10 bg-surface-obsidian p-4 shadow-xl w-full max-w-md">
            <Image
              src="/whyimg.svg"
              alt="CodeAYNA dual-panel code conversion preview"
              width={480}
              height={320}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        {/* Copy & CTA */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-brand-crimson font-semibold mb-3">
            Instant Access
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-ink-dark leading-[1.08]">
            Start converting today for{" "}
            <span className="italic text-brand-crimson">free</span>.
          </h2>
          <p className="text-ink-dark-muted mt-4 mb-8 text-base leading-relaxed max-w-md mx-auto lg:mx-0">
            No credit card or account required for instant translations. Sign in
            anytime to save snippets to your personal library.
          </p>

          <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
            <Link
              href="/converter"
              className="inline-flex items-center gap-2 rounded-full bg-brand-crimson px-7 py-3.5 text-sm font-semibold text-surface-cream hover:bg-brand-crimson-deep transition shadow-md"
            >
              Try Studio Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-ink-dark/25 px-6 py-3.5 text-sm font-semibold text-ink-dark hover:bg-ink-dark hover:text-surface-cream transition"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
