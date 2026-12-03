"use client";

import React, { useState } from "react";
import { Mail, Send } from "lucide-react";
import { useToast } from "../_component/Providers";

export default function ContactForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to send");

      setName("");
      setEmail("");
      setMessage("");
      toast({
        title: "Message received",
        description: "Thanks for reaching out — we will reply shortly.",
        type: "success",
      });
    } catch {
      toast({
        title: "Could not send message",
        description: "Please verify all fields and try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-surface-obsidian editorial-grid-bg text-surface-cream flex items-center justify-center px-4 py-16">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
        {/* Left Copy */}
        <div className="md:col-span-2 space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl text-surface-cream leading-tight">
            Let&apos;s talk{" "}
            <span className="italic text-brand-crimson-bright">code</span>.
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            Questions about team plans, new language requests, or custom model
            integrations? Send us a note directly.
          </p>
          <div className="pt-2 inline-flex items-center gap-2 text-sm font-mono text-surface-cream">
            <Mail className="w-4 h-4 text-brand-crimson-bright" />
            contact@codeayna.ai
          </div>
        </div>

        {/* Cream Editorial Form Card (#FCF0D6 + #B40023) */}
        <div className="md:col-span-3 rounded-3xl bg-surface-cream text-ink-dark p-7 sm:p-9 shadow-2xl border-2 border-brand-crimson/30">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider font-semibold text-ink-dark mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ayush Sharma"
                className="w-full rounded-xl border border-ink-dark/20 bg-white/70 px-4 py-2.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:outline-none focus:border-brand-crimson"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider font-semibold text-ink-dark mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-ink-dark/20 bg-white/70 px-4 py-2.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 focus:outline-none focus:border-brand-crimson"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider font-semibold text-ink-dark mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your migration or feedback..."
                className="w-full rounded-xl border border-ink-dark/20 bg-white/70 px-4 py-2.5 text-sm text-ink-dark placeholder:text-ink-dark-muted/60 resize-none focus:outline-none focus:border-brand-crimson"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-deep disabled:opacity-60 text-surface-cream font-semibold py-3 text-sm transition shadow-md"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
