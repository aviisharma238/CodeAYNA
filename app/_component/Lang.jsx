"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import {
  LANGUAGES,
  LANGUAGE_CATEGORIES,
  getLanguageIcon,
} from "../lib/languages";

export default function ConverterGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANGUAGES.filter((lang) => {
      const matchesCat = category === "All" || lang.category === category;
      const matchesQuery =
        !q ||
        lang.name.toLowerCase().includes(q) ||
        lang.id.toLowerCase().includes(q) ||
        lang.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <section
      id="languages"
      className="bg-surface-obsidian text-surface-cream py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold mb-2">
              Language Directory
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-surface-cream">
              Pick a starting language,{" "}
              <span className="italic text-brand-crimson-bright">
                translate anywhere
              </span>
              .
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 50+ languages..."
              aria-label="Filter supported languages"
              className="w-full rounded-xl border border-border-dark bg-surface-card pl-10 pr-4 py-2.5 text-sm text-surface-cream placeholder:text-ink-muted focus:outline-none focus:border-brand-crimson transition"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {LANGUAGE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                category === cat
                  ? "bg-brand-crimson text-surface-cream"
                  : "border border-border-dark bg-surface-card text-ink-muted hover:text-surface-cream hover:border-brand-crimson/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border-dark bg-surface-card p-10 text-center text-sm text-ink-muted">
            No languages matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filtered.map((lang) => (
              <Link
                key={lang.id}
                href={`/converter?from=${encodeURIComponent(lang.id)}`}
                className="group rounded-xl border border-border-dark bg-surface-card px-4 py-3.5 flex items-center justify-between gap-3 hover:border-brand-crimson hover:bg-surface-elevated transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-surface-cream/95 flex items-center justify-center shrink-0 p-1.5">
                    <Image
                      src={getLanguageIcon(lang.id)}
                      alt={`${lang.name} icon`}
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-surface-cream truncate">
                      {lang.name}
                    </p>
                    <p className="text-[11px] font-mono text-ink-muted truncate">
                      {lang.category}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-brand-crimson-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
