import React from "react";

export function BrandMark({ className = "w-7 h-7", badge = false }) {
  if (badge) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-brand-crimson text-surface-cream shadow-sm ring-1 ring-white/10 ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 50 50"
          fill="currentColor"
          className="w-[58%] h-[58%]"
        >
          <path d="M20 0 H30 V10 H20 Z" />
          <path d="M20 40 H30 V50 H20 Z" />
          <path d="M0 20 H10 V30 H0 Z" />
          <path d="M40 20 H50 V30 H40 Z" />
          <path d="M10 10 H20 V16 A4 4 0 0 1 16 20 H10 Z" />
          <path d="M30 10 H40 V20 H34 A4 4 0 0 1 30 16 Z" />
          <path d="M10 30 H16 A4 4 0 0 1 20 34 V40 H10 Z" />
          <path d="M34 30 H40 V40 H30 V34 A4 4 0 0 1 34 30 Z" />
        </svg>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 50 50"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 0 H30 V10 H20 Z" />
      <path d="M20 40 H30 V50 H20 Z" />
      <path d="M0 20 H10 V30 H0 Z" />
      <path d="M40 20 H50 V30 H40 Z" />
      <path d="M10 10 H20 V16 A4 4 0 0 1 16 20 H10 Z" />
      <path d="M30 10 H40 V20 H34 A4 4 0 0 1 30 16 Z" />
      <path d="M10 30 H16 A4 4 0 0 1 20 34 V40 H10 Z" />
      <path d="M34 30 H40 V40 H30 V34 A4 4 0 0 1 34 30 Z" />
    </svg>
  );
}

export default function BrandLogo({
  size = "md",
  showWordmark = true,
  tone = "dark",
}) {
  const sizes = {
    sm: { box: "w-8 h-8 rounded-lg", text: "text-xl" },
    md: { box: "w-9 h-9 rounded-xl", text: "text-2xl" },
    lg: { box: "w-11 h-11 rounded-xl", text: "text-3xl" },
  };
  const cfg = sizes[size] || sizes.md;

  const primaryText =
    tone === "light" ? "text-ink-dark" : "text-surface-cream";

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <BrandMark
        badge
        className={`${cfg.box} transition-transform duration-300 group-hover:scale-105`}
      />
      {showWordmark && (
        <span
          className={`font-sans font-bold tracking-tight ${cfg.text} ${primaryText} leading-none`}
        >
          Code
          <span className="font-display italic font-normal text-brand-crimson text-[1.12em] ml-0.5">
            AYNA
          </span>
        </span>
      )}
    </span>
  );
}
