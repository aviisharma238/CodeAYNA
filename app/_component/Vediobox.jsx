"use client";

import React, { useEffect, useRef, useState } from "react";
import { Infinity as InfinityIcon, Award, Wrench, ShieldCheck, Play } from "lucide-react";

const PILLARS = [
  {
    icon: InfinityIcon,
    title: "Unlimited Pro Throughput",
    description:
      "Translate snippets or entire modules with streamed token delivery and zero artificial pauses.",
  },
  {
    icon: Award,
    title: "Idiomatic, Production Code",
    description:
      "Preserves type safety, error handling, and language-native conventions instead of literal line swaps.",
  },
  {
    icon: Wrench,
    title: "Zero Local Setup",
    description:
      "Upload files, edit in our custom Monaco studio, inspect side-by-side diffs, and export in one click.",
  },
  {
    icon: ShieldCheck,
    title: "Private by Default",
    description:
      "Conversions stay ephemeral unless you explicitly save a snippet to your personal Firebase dashboard.",
  },
];

export default function FeatureSection() {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Editorial Warm Cream Showcase Band (#FCF0D6 + #B40023) */}
      <section className="bg-surface-cream text-ink-dark cream-grid-bg py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-border-cream">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson font-semibold mb-2">
                In Motion
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink-dark leading-tight">
                Built for speed,{" "}
                <span className="italic text-brand-crimson">crafted</span> for
                clarity.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ink-dark-muted max-w-md leading-relaxed">
              Watch how CodeAYNA converts complex logic across Python, Rust,
              Go, TypeScript, and SQL inside a distraction-free workspace.
            </p>
          </div>

          <div
            ref={videoRef}
            className="relative rounded-2xl border-2 border-ink-dark/15 bg-surface-obsidian overflow-hidden shadow-[0_24px_70px_-20px_rgba(180,0,35,0.35)] aspect-video"
          >
            {shouldLoadVideo ? (
              <video
                src="/video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover pointer-events-none select-none"
              >
                <source src="/video.mp4" type="video/mp4" />
              </video>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-surface-cream gap-3">
                <span className="w-14 h-14 rounded-full bg-brand-crimson flex items-center justify-center">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
                <p className="text-sm font-mono text-ink-muted">
                  Loading CodeAYNA studio preview...
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why CodeAYNA Bento Section */}
      <section className="bg-surface-obsidian text-surface-cream py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-border-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold mb-2">
              Why CodeAYNA
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-surface-cream">
              Skip manual rewrites.{" "}
              <span className="italic text-brand-crimson-bright">
                Ship faster.
              </span>
            </h2>
            <p className="text-ink-muted mt-4 text-sm sm:text-base leading-relaxed">
              Whether migrating legacy services or learning a new ecosystem,
              CodeAYNA pairs low-latency inference with an intentional developer
              interface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-border-dark bg-surface-card p-7 hover:border-brand-crimson/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-xl bg-brand-crimson/15 border border-brand-crimson/35 flex items-center justify-center text-brand-crimson-bright group-hover:bg-brand-crimson group-hover:text-surface-cream transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-surface-cream mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
