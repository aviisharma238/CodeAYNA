<div align="center">
  <br />
  <a href="https://codeayna.vercel.app" target="_blank">
    <img src="public/readme/hero.png" alt="CodeAYNA Banner" width="840" />
  </a>
  <br />
  <br />
  <div>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js_15-120A0C?style=for-the-badge&logo=next.js&logoColor=FCF0D6">
    <img alt="React" src="https://img.shields.io/badge/React_19-B40023?style=for-the-badge&logo=react&logoColor=FCF0D6">
    <img alt="TailwindCSS" src="https://img.shields.io/badge/Tailwind_CSS-1B1013?style=for-the-badge&logo=tailwind-css&logoColor=FCF0D6">
    <img alt="Firebase" src="https://img.shields.io/badge/Firebase-B40023?style=for-the-badge&logo=firebase&logoColor=FCF0D6">
    <img alt="Groq AI" src="https://img.shields.io/badge/Groq_Streaming_AI-120A0C?style=for-the-badge&logoColor=FCF0D6">
  </div>
  <h1>CodeAYNA</h1>
  <h3>AI-Powered Code Conversion, Optimization &amp; Explanation Studio</h3>
  <p>
    <a href="https://codeayna.vercel.app" target="_blank"><b>Live App</b></a>
    &nbsp;·&nbsp;
    <a href="https://aviisharma.vercel.app" target="_blank"><b>Developer Portfolio</b></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/aviisharma238/CodeAYNA" target="_blank"><b>GitHub Repository</b></a>
  </p>
</div>

---

## Table of Contents

1. [Introduction](#introduction)
2. [Screenshots](#screenshots)
3. [Features](#features)
4. [Tech Stack](#tech-stack)
5. [System Architecture](#system-architecture)
6. [API Design](#api-design)
7. [Environment Setup](#environment-setup)
8. [Author &amp; Contributors](#author--contributors)

---

## Introduction

**CodeAYNA** is an editorial-grade **AI code studio** built with **Next.js 15** and **React 19** that translates, optimizes, explains, and generates unit tests across **50+ programming languages** in real time via streaming inference.

Designed around a high-contrast **Crimson Red (`#B40023`) &amp; Warm Cream (`#FCF0D6`)** aesthetic with `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`, it pairs a custom-themed dual-panel Monaco workbench with side-by-side Diff View and a personal Firebase snippet vault.

---

## Screenshots

### Editorial Landing &amp; Live Hero Preview
![CodeAYNA Homepage](public/readme/home.png)

### Streaming AI Workbench (Monaco Studio)
![CodeAYNA Converter Studio](public/readme/converter.png)

### Transparent Pricing &amp; Plans
![CodeAYNA Pricing](public/readme/pricing.png)

---

## Features

- **Real-Time Streaming AI Conversions** across **52 programming languages** (`Python`, `TypeScript`, `Rust`, `Go`, `C++`, `Java`, `Swift`, `Kotlin`, `SQL`, `Elixir`, and more).
- **4 Studio Modes**: `Convert`, `Explain`, `Optimize`, and `Unit Tests` with optional custom AI instructions.
- **Selectable Model Tiers**: Fast (`llama-3.1-8b-instant`) and Precision (`llama-3.3-70b-versatile`).
- **Custom Monaco Workbench**: `codeayna-crimson` theme, reactive syntax highlighting, drag-and-drop file upload, sample snippet loader, `Ctrl/Cmd + Enter` shortcut, and **Side-by-Side Diff View**.
- **Personal Snippet Vault**: Firebase Auth (Google &amp; GitHub) + Firestore persistence on `/dashboard` with search, export, delete, and one-click **Re-open in Studio**.
- **SEO &amp; Discoverability**: Dynamic `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, JSON-LD Schema.org metadata, and Google Search Console verification.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 15 (App Router) &amp; React 19 | SSR/SSG routing, API routes, dynamic OG &amp; sitemap generation |
| **Styling &amp; Fonts** | Tailwind CSS, `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` | Crimson (`#B40023`), Cream (`#FCF0D6`), and Obsidian (`#120A0C`) editorial system |
| **Code Editor** | `@monaco-editor/react` (lazy-loaded) | Custom dark theme, multi-language highlighting, and `DiffEditor` |
| **AI Inference** | Groq Chat Completions API (Streaming SSE) | Low-latency streamed code conversion, refactoring, explanation, and tests |
| **Auth &amp; Storage** | Firebase Authentication &amp; Cloud Firestore | Google/GitHub sign-in, saved snippet vault, and contact/newsletter storage |
| **Deployment** | Vercel + Analytics + Speed Insights | Production hosting and Core Web Vitals telemetry |

---

## System Architecture

```mermaid
flowchart TD
    User["Developer Browser"] --> NextApp["Next.js 15 App Router"]
    NextApp --> Studio["Monaco Workbench (/converter)"]
    Studio -->|POST stream| ConvertAPI["/api/convert (Rate-limited Stream)"]
    ConvertAPI -->|SSE Tokens| Groq["Groq LLM API"]
    NextApp --> Auth["Firebase Auth (Google & GitHub)"]
    NextApp --> Vault["Firestore Snippet Vault (/dashboard)"]
```

---

## API Design

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/convert` | `POST` | Validates input, applies rate limiting, and streams converted/optimized/explained code from Groq |
| `/api/saveConversion` | `POST` | Persists authenticated user snippets to Firestore |
| `/api/contact` | `POST` | Validates and stores contact inquiries and newsletter signups |

### Example Request (`POST /api/convert`)

```json
{
  "sourceLang": "python",
  "targetLang": "rust",
  "inputCode": "def add(a: int, b: int) -> int:\n    return a + b",
  "mode": "convert",
  "modelTier": "fast",
  "instructions": "Keep it concise and idiomatic"
}
```

---

## Environment Setup

1. **Clone &amp; Install**
   ```bash
   git clone https://github.com/aviisharma238/CodeAYNA.git
   cd CodeAYNA
   npm install
   ```

2. **Configure `.env.local`** (see `.env.example`)
   ```env
   NEXT_PUBLIC_SITE_URL=https://codeayna.vercel.app
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-token
   GROQ_API_KEY=your-groq-api-key
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```

3. **Run Locally or Build**
   ```bash
   npm run dev
   # or production check
   npm run lint && npm run build
   ```

---

## Author &amp; Contributors

Developed by **[Ayush Sharma](https://aviisharma.vercel.app)** ([@aviisharma238](https://github.com/aviisharma238)).

<a href="https://github.com/aviisharma238/CodeAYNA/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=aviisharma238/CodeAYNA" alt="Contributors" />
</a>
