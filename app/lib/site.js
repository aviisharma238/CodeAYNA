export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://codeayna.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "CodeAYNA";
export const SITE_TITLE = "CodeAYNA — AI-Powered Code Conversion Studio";
export const SITE_DESCRIPTION =
  "Translate, refactor, optimize, and explain code across 50+ programming languages in real time with streaming AI precision.";

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "";
