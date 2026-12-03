"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Sparkles } from "lucide-react";

const PLANS = [
  {
    title: "Starter",
    subtitle: "For exploration and quick syntax checks.",
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      "5 conversions per day",
      "Up to 4,000 characters per request",
      "50+ programming languages",
      "Standard email support",
    ],
    buttonText: "Start Free",
    href: "/converter",
    featured: false,
  },
  {
    title: "Pro Studio",
    subtitle: "For daily engineering and multi-file refactors.",
    priceMonthly: 24,
    priceYearly: 10,
    tag: "Most Popular",
    features: [
      "Unlimited streaming conversions",
      "Up to 25,000 characters per request",
      "Llama 3.3 70B Precision tier",
      "Explain, Optimize & Unit Test modes",
      "Side-by-side Diff View & Vault history",
      "14-day money-back guarantee",
    ],
    buttonText: "Upgrade to Pro",
    href: "/login",
    featured: true,
  },
  {
    title: "Team",
    subtitle: "For engineering squads migrating codebases.",
    priceMonthly: 48,
    priceYearly: 28,
    features: [
      "Everything in Pro Studio",
      "Up to 100,000 characters per request",
      "Shared team snippet vault",
      "Custom style & lint instructions",
      "Priority engineering support",
      "Cancel anytime",
    ],
    buttonText: "Contact Sales",
    href: "/contact",
    featured: false,
  },
];

const REVIEWS = [
  {
    name: "Teffy O.",
    handle: "@teffy_101",
    text: "Flipped a data pipeline from Python to TypeScript in seconds. The types were actually clean.",
  },
  {
    name: "Rohan Mehta",
    handle: "@rohan_builds",
    text: "The diff view and streaming output make CodeAYNA feel like a real IDE plugin rather than a toy.",
  },
  {
    name: "Elena K.",
    handle: "@elena_rust",
    text: "Migrated our legacy Java utilities to Rust idioms without spending an entire weekend on boilerplate.",
  },
  {
    name: "Muna Byte",
    handle: "@muna_dev",
    text: "Custom instructions let me enforce async/await and Zod patterns on every conversion.",
  },
  {
    name: "Sara Script",
    handle: "@scriptingqueen",
    text: "That Crimson & Cream studio theme is genuinely a joy to stare at during late-night refactors.",
  },
  {
    name: "Jem O.",
    handle: "@jemwritescode",
    text: "Converted our SQL analytics queries to PySpark cleanly on the first pass.",
  },
];

const FAQ_LIST = [
  {
    question: "Can I try CodeAYNA for free?",
    answer:
      "Yes. Starter gives you 5 free conversions per day across all 50+ languages with no credit card required.",
  },
  {
    question: "How fast are streamed conversions?",
    answer:
      "Tokens begin streaming directly into the output Monaco editor in under half a second using low-latency inference.",
  },
  {
    question: "Do you store my source or converted code?",
    answer:
      "No. Conversions are processed ephemerally unless you sign in and explicitly click Save to Vault.",
  },
  {
    question: "Can I guide how the AI writes the converted code?",
    answer:
      "Yes. Open the Instructions bar in the Converter Studio to specify coding conventions, libraries, or strict typing rules.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "All paid plans include a 14-day money-back guarantee and can be canceled anytime from your account.",
  },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(true);
  const [openIndex, setOpenIndex] = useState(0);

  const repeatedReviews = [...REVIEWS, ...REVIEWS];

  return (
    <div className="bg-surface-obsidian text-surface-cream">
      {/* Pricing Hero & Cards */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-border-dark editorial-grid-bg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold mb-2">
              Simple Plans
            </p>
            <h1 className="font-display text-5xl sm:text-6xl text-surface-cream">
              Transparent pricing for{" "}
              <span className="italic text-brand-crimson-bright">every</span>{" "}
              codebase.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-ink-muted">
              14-day money-back guarantee on all paid plans. Switch or cancel
              anytime.
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border-dark bg-surface-card px-4 py-2">
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={`text-xs font-semibold transition ${
                  !isYearly ? "text-surface-cream" : "text-ink-muted"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsYearly((v) => !v)}
                aria-label="Toggle yearly billing"
                className={`w-11 h-6 rounded-full flex items-center px-1 transition-colors ${
                  isYearly ? "bg-brand-crimson" : "bg-surface-elevated"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-surface-cream transition-transform ${
                    isYearly ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={`text-xs font-semibold transition ${
                  isYearly ? "text-surface-cream" : "text-ink-muted"
                }`}
              >
                Yearly
              </button>
              <span className="rounded-full bg-surface-cream text-ink-dark px-2.5 py-0.5 text-[11px] font-bold">
                Save 58%
              </span>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => {
              const price = isYearly ? plan.priceYearly : plan.priceMonthly;
              return (
                <div
                  key={plan.title}
                  className={`rounded-3xl p-8 flex flex-col justify-between transition ${
                    plan.featured
                      ? "bg-surface-cream text-ink-dark border-2 border-brand-crimson shadow-[0_24px_60px_-20px_rgba(180,0,35,0.45)]"
                      : "bg-surface-card text-surface-cream border border-border-dark"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="font-display text-3xl">{plan.title}</h2>
                      {plan.tag && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-crimson px-3 py-1 text-[11px] font-semibold text-surface-cream">
                          <Sparkles className="w-3 h-3" />
                          {plan.tag}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm mb-6 ${
                        plan.featured ? "text-ink-dark-muted" : "text-ink-muted"
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-current/10">
                      <span className="font-display text-5xl tabular-nums">
                        ${price}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.featured
                            ? "text-ink-dark-muted"
                            : "text-ink-muted"
                        }`}
                      >
                        / month
                      </span>
                    </div>

                    <ul className="space-y-3 text-sm mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.featured
                                ? "text-brand-crimson"
                                : "text-brand-crimson-bright"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.href}
                    className={`w-full text-center rounded-full py-3.5 text-sm font-semibold transition ${
                      plan.featured
                        ? "bg-brand-crimson text-surface-cream hover:bg-brand-crimson-deep"
                        : "border border-border-dark bg-surface-obsidian text-surface-cream hover:border-brand-crimson"
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CSS-Only Marquee Reviews */}
      <section className="py-20 overflow-hidden bg-surface-cream text-ink-dark border-b border-border-cream">
        <div className="max-w-6xl mx-auto px-4 mb-10 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson font-semibold mb-2">
            Community
          </p>
          <h2 className="font-display text-4xl sm:text-5xl">
            Trusted by{" "}
            <span className="italic text-brand-crimson">builders</span>{" "}
            worldwide.
          </h2>
        </div>

        <div className="space-y-5">
          <div className="overflow-hidden pause-on-hover">
            <div className="flex gap-5 w-max animate-marqueeLeft">
              {repeatedReviews.map((review, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="w-80 shrink-0 rounded-2xl border border-ink-dark/15 bg-surface-cream-200/70 p-5"
                >
                  <p className="text-sm leading-relaxed text-ink-dark mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink-dark">
                      {review.name}
                    </span>
                    <span className="font-mono text-brand-crimson">
                      {review.handle}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden pause-on-hover">
            <div className="flex gap-5 w-max animate-marqueeRight">
              {repeatedReviews.map((review, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="w-80 shrink-0 rounded-2xl border border-ink-dark/15 bg-surface-obsidian text-surface-cream p-5"
                >
                  <p className="text-sm leading-relaxed text-surface-cream/90 mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-surface-cream">
                      {review.name}
                    </span>
                    <span className="font-mono text-brand-crimson-bright">
                      {review.handle}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold mb-2">
              Questions
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-surface-cream">
              Frequently asked.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_LIST.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-border-dark bg-surface-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-base font-semibold text-surface-cream hover:bg-surface-elevated transition"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-brand-crimson-bright shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-ink-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
