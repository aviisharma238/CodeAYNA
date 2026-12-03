"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Terminal, Zap } from "lucide-react";

const ORBIT_BADGES = [
  // Left upper & mid perimeter (visible on xl+)
  {
    id: "python",
    src: "/codeimg/python.svg",
    alt: "Python",
    pos: "top-[7%] left-[4%] animate-float1 hidden xl:flex",
  },
  {
    id: "javascript",
    src: "/codeimg/javascript.svg",
    alt: "JavaScript",
    pos: "top-[16%] left-[12%] animate-float3 hidden xl:flex",
  },
  {
    id: "c++",
    src: "/codeimg/c++.svg",
    alt: "C++",
    pos: "top-[25%] left-[3%] animate-float2 hidden xl:flex",
  },
  {
    id: "rust",
    src: "/codeimg/rust.svg",
    alt: "Rust",
    pos: "top-[34%] left-[10%] animate-float4 hidden xl:flex",
  },
  {
    id: "java",
    src: "/codeimg/java.svg",
    alt: "Java",
    pos: "top-[43%] left-[3%] animate-float1 hidden xl:flex",
  },
  {
    id: "csharp",
    src: "/codeimg/csharp.svg",
    alt: "C#",
    pos: "top-[55%] left-[2%] animate-float2 hidden 2xl:flex",
  },
  {
    id: "swift",
    src: "/codeimg/swift.svg",
    alt: "Swift",
    pos: "top-[68%] left-[3%] animate-float3 hidden 2xl:flex",
  },
  {
    id: "sql",
    src: "/codeimg/sql.svg",
    alt: "SQL",
    pos: "top-[81%] left-[2%] animate-float4 hidden 2xl:flex",
  },

  // Right upper & mid perimeter (visible on xl+)
  {
    id: "typescript",
    src: "/codeimg/typescript.svg",
    alt: "TypeScript",
    pos: "top-[8%] right-[4%] animate-float2 hidden xl:flex",
  },
  {
    id: "golang",
    src: "/codeimg/golang.svg",
    alt: "Go",
    pos: "top-[17%] right-[12%] animate-float4 hidden xl:flex",
  },
  {
    id: "kotlin",
    src: "/codeimg/kotlin.svg",
    alt: "Kotlin",
    pos: "top-[26%] right-[3%] animate-float1 hidden xl:flex",
  },
  {
    id: "ruby",
    src: "/codeimg/ruby.svg",
    alt: "Ruby",
    pos: "top-[35%] right-[10%] animate-float3 hidden xl:flex",
  },
  {
    id: "php",
    src: "/codeimg/php.svg",
    alt: "PHP",
    pos: "top-[44%] right-[3%] animate-float2 hidden xl:flex",
  },
  {
    id: "dart",
    src: "/codeimg/dart.svg",
    alt: "Dart",
    pos: "top-[56%] right-[2%] animate-float4 hidden 2xl:flex",
  },
  {
    id: "scala",
    src: "/codeimg/scala.svg",
    alt: "Scala",
    pos: "top-[69%] right-[3%] animate-float1 hidden 2xl:flex",
  },
  {
    id: "elixir",
    src: "/codeimg/elixir.svg",
    alt: "Elixir",
    pos: "top-[82%] right-[2%] animate-float3 hidden 2xl:flex",
  },
];

const QUICK_LANGUAGES = [
  { id: "python", name: "Python" },
  { id: "typescript", name: "TypeScript" },
  { id: "rust", name: "Rust" },
  { id: "golang", name: "Go" },
  { id: "c++", name: "C++" },
  { id: "java", name: "Java" },
  { id: "swift", name: "Swift" },
  { id: "kotlin", name: "Kotlin" },
  { id: "sql", name: "SQL" },
  { id: "php", name: "PHP" },
];

const HERO_DEMOS = {
  py_to_rs: {
    label: "Python → Rust",
    fromName: "Python",
    toName: "Rust",
    fromCode: `def fibonacci(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a`,
    toCode: `fn fibonacci(n: usize) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        (a, b) = (b, a + b);
    }
    a
}`,
  },
  js_to_ts: {
    label: "JS → TypeScript",
    fromName: "JavaScript",
    toName: "TypeScript",
    fromCode: `export function sumPrices(items) {
  return items.reduce((acc, item) => acc + item.price, 0);
}`,
    toCode: `interface LineItem {
  price: number;
}

export function sumPrices(items: LineItem[]): number {
  return items.reduce((acc, item) => acc + item.price, 0);
}`,
  },
  sql_to_mongo: {
    label: "SQL → MongoDB",
    fromName: "SQL",
    toName: "MongoDB",
    fromCode: `SELECT name, email
FROM users
WHERE active = true
ORDER BY created_at DESC
LIMIT 10;`,
    toCode: `db.users.find(
  { active: true },
  { name: 1, email: 1, _id: 0 }
)
.sort({ created_at: -1 })
.limit(10);`,
  },
};

export default function HeroSection() {
  const [activeDemo, setActiveDemo] = useState("py_to_rs");
  const demo = HERO_DEMOS[activeDemo];

  return (
    <section className="relative overflow-hidden bg-surface-obsidian editorial-grid-bg pt-16 pb-24 sm:pt-24 sm:pb-32 border-b border-border-dark">
      {/* Subtle Crimson Radial Glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #B40023 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Floating Language Pills (Desktop Perimeter) */}
      <div className="hidden xl:block">
        {ORBIT_BADGES.map((badge) => (
          <Link
            key={badge.id}
            href={`/converter?from=${encodeURIComponent(badge.id)}`}
            aria-label={`Convert from ${badge.alt}`}
            className={`absolute ${badge.pos} z-20 items-center gap-2 rounded-full border border-border-dark bg-surface-card/90 px-3 py-1.5 shadow-lg backdrop-blur-sm hover:border-brand-crimson hover:bg-surface-elevated hover:scale-105 transition-all`}
          >
            <span className="w-5 h-5 rounded-full bg-surface-cream flex items-center justify-center p-0.5 shrink-0">
              <Image
                src={badge.src}
                alt={badge.alt}
                width={15}
                height={15}
                className="w-3.5 h-3.5 object-contain"
              />
            </span>
            <span className="text-xs font-mono text-surface-cream/90">
              {badge.alt}
            </span>
          </Link>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Eyebrow */}
        <div className="flex justify-center mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-crimson/40 bg-brand-crimson/10 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-surface-cream">
            <Sparkles className="w-3.5 h-3.5 text-brand-crimson-bright" />
            Streaming AI Engine · 50+ Languages
          </span>
        </div>

        {/* Hero Headline */}
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-surface-cream leading-[1.03]">
            Code translation with{" "}
            <span className="italic text-brand-crimson-bright">
              editorial precision
            </span>
            .
          </h1>
          <p className="mt-6 text-base sm:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
            Convert, refactor, and understand code across more than fifty
            programming languages in seconds. Built for engineers who care about
            idiomatic output—not raw syntax swaps.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/converter"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-crimson px-7 py-3.5 text-sm font-semibold text-surface-cream shadow-lg shadow-brand-crimson/25 hover:bg-brand-crimson-deep transition"
            >
              Launch Converter Studio
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#languages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-surface-cream/25 bg-surface-cream/5 px-7 py-3.5 text-sm font-semibold text-surface-cream hover:bg-surface-cream hover:text-ink-dark transition"
            >
              Browse 50+ Languages
            </Link>
          </div>
        </div>

        {/* Responsive Floating Language Strip (Tablet / Mobile) */}
        <div className="mt-10 xl:hidden overflow-hidden pause-on-hover">
          <div className="flex gap-3 w-max animate-marqueeLeft">
            {[...QUICK_LANGUAGES, ...QUICK_LANGUAGES].map((lang, idx) => (
              <Link
                key={`${lang.id}-${idx}`}
                href={`/converter?from=${encodeURIComponent(lang.id)}`}
                className="inline-flex items-center gap-2 rounded-full border border-border-dark bg-surface-card/90 px-3.5 py-1.5 hover:border-brand-crimson transition"
              >
                <span className="w-5 h-5 rounded-full bg-surface-cream flex items-center justify-center p-0.5">
                  <Image
                    src={`/codeimg/${lang.id}.svg`}
                    alt={lang.name}
                    width={14}
                    height={14}
                    className="w-3.5 h-3.5 object-contain"
                  />
                </span>
                <span className="text-xs font-mono text-surface-cream">
                  {lang.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Live Editorial Dual-Pane Preview */}
        <div className="mt-14 rounded-2xl border border-border-dark bg-surface-card/95 shadow-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-dark bg-surface-elevated/80 px-4 sm:px-6 py-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-crimson" />
              <span className="w-2.5 h-2.5 rounded-full bg-surface-cream/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-surface-cream/15" />
              <span className="ml-2 inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                <Terminal className="w-3.5 h-3.5 text-brand-crimson-bright" />
                studio-preview
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {Object.entries(HERO_DEMOS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveDemo(key)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                    activeDemo === key
                      ? "bg-brand-crimson text-surface-cream"
                      : "text-ink-muted hover:text-surface-cream hover:bg-surface-card"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border-dark">
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                  Source · {demo.fromName}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-elevated text-ink-muted">
                  Input
                </span>
              </div>
              <pre className="font-mono text-xs sm:text-sm leading-relaxed text-surface-cream/90 overflow-x-auto">
                <code>{demo.fromCode}</code>
              </pre>
            </div>

            <div className="p-5 sm:p-6 bg-[#160C0E]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-surface-cream">
                  Target · {demo.toName}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-brand-crimson/20 text-surface-cream border border-brand-crimson/40">
                  <Zap className="w-3 h-3 text-brand-crimson-bright" />
                  Idiomatic Output
                </span>
              </div>
              <pre className="font-mono text-xs sm:text-sm leading-relaxed text-surface-cream overflow-x-auto">
                <code>{demo.toCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
