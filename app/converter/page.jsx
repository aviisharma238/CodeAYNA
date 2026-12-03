"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeftRight,
  Check,
  Copy,
  Download,
  FileCode2,
  GitCompare,
  Save,
  SlidersHorizontal,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import {
  LANGUAGES,
  SAMPLE_SNIPPETS,
  getLanguageIcon,
  getLanguageMeta,
} from "../lib/languages";
import { auth, db } from "@/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "../_component/Providers";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] w-full bg-[#160C0E] animate-pulse flex items-center justify-center text-xs font-mono text-ink-muted">
        Initializing Monaco Studio...
      </div>
    ),
  }
);

const MonacoDiffEditor = dynamic(
  () => import("@monaco-editor/react").then((mod) => mod.DiffEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] w-full bg-[#160C0E] animate-pulse flex items-center justify-center text-xs font-mono text-ink-muted">
        Loading Diff View...
      </div>
    ),
  }
);

const MODES = [
  { id: "convert", label: "Convert" },
  { id: "explain", label: "Explain" },
  { id: "optimize", label: "Optimize" },
  { id: "tests", label: "Unit Tests" },
];

const MODELS = [
  { id: "fast", label: "Fast · Llama 3.1 8B" },
  { id: "precision", label: "Precision · Llama 3.3 70B" },
];

function defineCrimsonTheme(monaco) {
  monaco.editor.defineTheme("codeayna-crimson", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "8F7A70", fontStyle: "italic" },
      { token: "keyword", foreground: "FF4D6D", fontStyle: "bold" },
      { token: "string", foreground: "F6D38B" },
      { token: "number", foreground: "F29E74" },
      { token: "type", foreground: "FCF0D6" },
      { token: "identifier", foreground: "F5E6CA" },
    ],
    colors: {
      "editor.background": "#160C0E",
      "editor.foreground": "#FCF0D6",
      "editor.lineHighlightBackground": "#241317",
      "editor.selectionBackground": "#B4002355",
      "editorCursor.foreground": "#FCF0D6",
      "editorLineNumber.foreground": "#6E555A",
      "editorLineNumber.activeForeground": "#FCF0D6",
      "editorIndentGuide.background1": "#2C181C",
    },
  });
}

function ConverterWorkbench() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  const abortRef = useRef(null);

  const [user, setUser] = useState(null);
  const [sourceLang, setSourceLang] = useState("javascript");
  const [targetLang, setTargetLang] = useState("python");
  const [mode, setMode] = useState("convert");
  const [modelTier, setModelTier] = useState("fast");
  const [instructions, setInstructions] = useState("");
  const [showInstructions, setShowInstructions] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  const [inputCode, setInputCode] = useState(SAMPLE_SNIPPETS.javascript);
  const [outputCode, setOutputCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    if (fromParam && LANGUAGES.some((l) => l.id === fromParam)) {
      setSourceLang(fromParam);
      if (SAMPLE_SNIPPETS[fromParam]) {
        setInputCode(SAMPLE_SNIPPETS[fromParam]);
      }
    }
    if (toParam && LANGUAGES.some((l) => l.id === toParam)) {
      setTargetLang(toParam);
    }
    try {
      const staged = sessionStorage.getItem("codeayna_reopen");
      if (staged) {
        const parsed = JSON.parse(staged);
        if (parsed.sourceLang) setSourceLang(parsed.sourceLang);
        if (parsed.targetLang) setTargetLang(parsed.targetLang);
        if (parsed.inputCode) setInputCode(parsed.inputCode);
        if (parsed.outputCode) setOutputCode(parsed.outputCode);
        sessionStorage.removeItem("codeayna_reopen");
      }
    } catch {
      // ignore storage errors
    }
  }, [searchParams]);

  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const sourceMeta = getLanguageMeta(sourceLang);
  const targetMeta = getLanguageMeta(targetLang);

  const readSelectedFile = (file) => {
    if (!file) return;
    if (file.size > 512 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload source files under 512 KB.",
        type: "error",
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setInputCode(String(event.target?.result || ""));
      toast({
        title: "File loaded",
        description: `${file.name} is ready in the input editor.`,
        type: "success",
      });
    };
    reader.readAsText(file);
  };

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (outputCode) {
      setInputCode(outputCode);
      setOutputCode("");
    }
  };

  const handleLoadSample = () => {
    const sample =
      SAMPLE_SNIPPETS[sourceLang] ||
      `// Sample ${sourceMeta.name} snippet\n// Paste your ${sourceMeta.name} code here and click Run.`;
    setInputCode(sample);
    toast({
      title: `Loaded ${sourceMeta.name} sample`,
      type: "info",
    });
  };

  const handleStop = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
      setLoading(false);
    }
  };

  const handleConvert = async () => {
    if (!inputCode.trim()) {
      toast({
        title: "Input code is empty",
        description: "Paste code, load a sample, or drop a file first.",
        type: "error",
      });
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setOutputCode("");

    try {
      const res = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          sourceLang,
          targetLang,
          inputCode,
          mode,
          modelTier,
          instructions: instructions.trim(),
        }),
      });

      if (!res.ok) {
        const errPayload = await res.json().catch(() => ({}));
        throw new Error(errPayload.error || `Request failed (${res.status})`);
      }

      const contentType = res.headers.get("content-type") || "";

      if (contentType.includes("text/plain") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          const cleanedLive = accumulated
            .replace(/^```[a-zA-Z0-9+#-]*\r?\n/, "")
            .replace(/\r?\n```\s*$/, "");
          setOutputCode(cleanedLive);
        }
      } else {
        const data = await res.json();
        const cleaned = (data.convertedCode || "")
          .replace(/^```[\s\S]*?\n/, "")
          .replace(/```$/, "")
          .trim();
        setOutputCode(cleaned);
      }

      toast({
        title: "Conversion complete",
        description: `${sourceMeta.name} → ${targetMeta.name}`,
        type: "success",
      });
    } catch (error) {
      if (error.name === "AbortError") {
        toast({ title: "Generation stopped", type: "info" });
        return;
      }
      toast({
        title: "Conversion failed",
        description: error.message || "Unable to reach AI service.",
        type: "error",
      });
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  };

  const handleCopy = async () => {
    if (!outputCode) return;
    await navigator.clipboard.writeText(outputCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    toast({ title: "Copied to clipboard", type: "success" });
  };

  const handleDownload = () => {
    if (!outputCode) return;
    const ext = mode === "explain" ? "md" : targetMeta.ext || "txt";
    const blob = new Blob([outputCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `codeayna_${targetLang}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSave = async () => {
    if (!inputCode.trim() || !outputCode.trim()) {
      toast({
        title: "Nothing to save yet",
        description: "Run a conversion before saving to your dashboard.",
        type: "error",
      });
      return;
    }

    if (!user || !db) {
      toast({
        title: "Sign in required",
        description: "Sign in to save snippets to your personal vault.",
        type: "info",
      });
      return;
    }

    setSaving(true);
    try {
      await addDoc(collection(db, "conversions"), {
        uid: user.uid,
        sourceLang,
        targetLang,
        mode,
        original: inputCode,
        converted: outputCode,
        createdAt: serverTimestamp(),
      });
      toast({
        title: "Saved to Dashboard",
        description: "Your conversion is now stored in your vault.",
        type: "success",
      });
    } catch (err) {
      console.error("Save error:", err);
      toast({
        title: "Save failed",
        description: "Could not write to Firestore. Check permissions.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditorKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleConvert();
    }
  };

  const lineCount = inputCode ? inputCode.split("\n").length : 0;

  return (
    <div
      className="min-h-screen bg-surface-obsidian text-surface-cream py-8 sm:py-10 px-4 sm:px-6 lg:px-8"
      onKeyDown={handleEditorKeyDown}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Studio Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border-dark pb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-brand-crimson-bright font-semibold mb-1.5">
              AI Workbench
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-surface-cream">
              {sourceMeta.name} to{" "}
              <span className="italic text-brand-crimson-bright">
                {targetMeta.name}
              </span>{" "}
              Studio
            </h1>
          </div>

          {/* Mode Tabs & Model Tier */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-border-dark bg-surface-card p-1">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    mode === m.id
                      ? "bg-brand-crimson text-surface-cream"
                      : "text-ink-muted hover:text-surface-cream"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <select
              value={modelTier}
              onChange={(e) => setModelTier(e.target.value)}
              aria-label="Select AI model tier"
              className="rounded-xl border border-border-dark bg-surface-card px-3 py-2 text-xs font-medium text-surface-cream focus:outline-none focus:border-brand-crimson"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Language & Toolbar Bar */}
        <div className="rounded-2xl border border-border-dark bg-surface-card p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 flex-1">
            {/* Source Language */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto flex-1">
              <span className="w-9 h-9 rounded-lg bg-surface-cream flex items-center justify-center shrink-0 p-1.5">
                <Image
                  src={getLanguageIcon(sourceLang)}
                  alt={sourceMeta.name}
                  width={24}
                  height={24}
                />
              </span>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                aria-label="Source language"
                className="w-full rounded-xl border border-border-dark bg-surface-obsidian px-3.5 py-2.5 text-sm font-medium text-surface-cream focus:outline-none focus:border-brand-crimson"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <button
              type="button"
              onClick={handleSwap}
              title="Swap source and target languages"
              aria-label="Swap languages"
              className="p-2.5 rounded-full border border-border-dark bg-surface-elevated text-surface-cream hover:bg-brand-crimson hover:border-brand-crimson transition active:scale-95"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            {/* Target Language */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto flex-1">
              <span className="w-9 h-9 rounded-lg bg-surface-cream flex items-center justify-center shrink-0 p-1.5">
                <Image
                  src={getLanguageIcon(targetLang)}
                  alt={targetMeta.name}
                  width={24}
                  height={24}
                />
              </span>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                aria-label="Target language"
                className="w-full rounded-xl border border-border-dark bg-surface-obsidian px-3.5 py-2.5 text-sm font-medium text-surface-cream focus:outline-none focus:border-brand-crimson"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Utility Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-dark bg-surface-obsidian px-3 py-2 text-xs font-medium text-ink-muted hover:text-surface-cream hover:border-brand-crimson/50 transition"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              Sample
            </button>

            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                showInstructions || instructions
                  ? "border-brand-crimson bg-brand-crimson/15 text-surface-cream"
                  : "border-border-dark bg-surface-obsidian text-ink-muted hover:text-surface-cream"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Instructions
            </button>

            <button
              type="button"
              onClick={() => setShowDiff((v) => !v)}
              disabled={!outputCode}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition disabled:opacity-40 ${
                showDiff
                  ? "border-brand-crimson bg-brand-crimson/15 text-surface-cream"
                  : "border-border-dark bg-surface-obsidian text-ink-muted hover:text-surface-cream"
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              Diff View
            </button>
          </div>
        </div>

        {/* Optional Custom Instructions Bar */}
        {showInstructions && (
          <div className="rounded-xl border border-border-dark bg-surface-card p-3.5 animate-fade-in">
            <label
              htmlFor="custom-instructions"
              className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
            >
              Optional AI Guidance
            </label>
            <input
              id="custom-instructions"
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g., Use async/await, preserve docstrings, avoid external libraries..."
              className="w-full rounded-lg border border-border-dark bg-surface-obsidian px-3.5 py-2 text-sm text-surface-cream placeholder:text-ink-muted focus:outline-none focus:border-brand-crimson"
            />
          </div>
        )}

        {/* Editor Area */}
        {showDiff && outputCode ? (
          <div className="rounded-2xl border border-border-dark bg-[#160C0E] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-dark bg-surface-elevated px-4 py-2.5 text-xs font-mono text-ink-muted">
              <span>
                Diff · {sourceMeta.name} (left) vs {targetMeta.name} (right)
              </span>
              <button
                type="button"
                onClick={() => setShowDiff(false)}
                className="text-surface-cream hover:text-brand-crimson-bright"
              >
                Exit Diff
              </button>
            </div>
            <MonacoDiffEditor
              height="440px"
              original={inputCode}
              modified={outputCode}
              language={targetMeta.monaco}
              theme="codeayna-crimson"
              beforeMount={defineCrimsonTheme}
              options={{
                readOnly: true,
                fontSize: 13.5,
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontLigatures: true,
                minimap: { enabled: false },
                renderSideBySide: true,
              }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Input Panel */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                readSelectedFile(e.dataTransfer.files?.[0]);
              }}
              className={`rounded-2xl border overflow-hidden bg-[#160C0E] transition-colors ${
                isDragging
                  ? "border-brand-crimson ring-2 ring-brand-crimson/40"
                  : "border-border-dark"
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-border-dark bg-surface-card px-4 py-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 text-xs font-medium text-surface-cream hover:text-brand-crimson-bright transition"
                >
                  <Upload className="w-3.5 h-3.5 text-brand-crimson-bright" />
                  Upload or drop a file
                </button>
                <span className="text-[11px] font-mono text-ink-muted">
                  {lineCount} lines · {inputCode.length.toLocaleString()} chars
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.cs,.go,.rs,.rb,.php,.sql,.swift,.kt,.dart,.scala,.lua,.sh"
                  className="hidden"
                  onChange={(e) => readSelectedFile(e.target.files?.[0])}
                />
              </div>

              <MonacoEditor
                height="390px"
                language={sourceMeta.monaco}
                value={inputCode}
                theme="codeayna-crimson"
                beforeMount={defineCrimsonTheme}
                onChange={(val) => setInputCode(val || "")}
                options={{
                  fontSize: 13.5,
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontLigatures: true,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 14, bottom: 14 },
                  wordWrap: "on",
                  smoothScrolling: true,
                }}
              />
            </div>

            {/* Output Panel */}
            <div className="rounded-2xl border border-border-dark bg-[#160C0E] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between gap-3 border-b border-border-dark bg-surface-card px-4 py-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      loading
                        ? "bg-brand-crimson-bright animate-pulse"
                        : outputCode
                        ? "bg-emerald-400"
                        : "bg-ink-muted/40"
                    }`}
                  />
                  <span className="text-xs font-mono text-surface-cream">
                    {loading
                      ? "Streaming output..."
                      : outputCode
                      ? `${targetMeta.name} Output`
                      : "Output ready"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!outputCode}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-dark bg-surface-obsidian px-2.5 py-1 text-xs text-surface-cream hover:border-brand-crimson disabled:opacity-40 transition"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={!outputCode || loading}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-dark bg-surface-obsidian px-2.5 py-1 text-xs text-surface-cream hover:border-brand-crimson disabled:opacity-40 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </button>
                </div>
              </div>

              <MonacoEditor
                height="390px"
                language={mode === "explain" ? "markdown" : targetMeta.monaco}
                value={
                  outputCode ||
                  (loading
                    ? "// Streaming response from CodeAYNA..."
                    : "// Converted code will stream here. Press Ctrl/Cmd + Enter to run.")
                }
                theme="codeayna-crimson"
                beforeMount={defineCrimsonTheme}
                options={{
                  readOnly: true,
                  fontSize: 13.5,
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontLigatures: true,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 14, bottom: 14 },
                  wordWrap: "on",
                  smoothScrolling: true,
                }}
              />
            </div>
          </div>
        )}

        {/* Primary Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs font-mono text-ink-muted hidden sm:block">
            Tip: Press{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-surface-card border border-border-dark text-surface-cream">
              Ctrl / ⌘ + Enter
            </kbd>{" "}
            to run conversion.
          </p>

          <div className="flex flex-wrap items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={() => {
                setInputCode("");
                setOutputCode("");
                setShowDiff(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-border-dark bg-surface-card px-5 py-3 text-sm font-medium text-ink-muted hover:text-surface-cream hover:border-brand-crimson/50 transition"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !outputCode || loading}
              className="inline-flex items-center gap-2 rounded-xl border border-surface-cream/25 bg-surface-cream/10 px-5 py-3 text-sm font-semibold text-surface-cream hover:bg-surface-cream hover:text-ink-dark disabled:opacity-40 transition"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save to Vault"}
            </button>

            {loading ? (
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-2 rounded-xl bg-surface-elevated border border-brand-crimson px-7 py-3 text-sm font-semibold text-surface-cream hover:bg-brand-crimson/20 transition"
              >
                <Square className="w-4 h-4 fill-current text-brand-crimson-bright" />
                Stop Streaming
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConvert}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-crimson px-7 py-3 text-sm font-semibold text-surface-cream shadow-lg shadow-brand-crimson/25 hover:bg-brand-crimson-deep transition"
              >
                {mode === "convert" ? (
                  <Sparkles className="w-4 h-4" />
                ) : (
                  <Wand2 className="w-4 h-4" />
                )}
                {mode === "convert"
                  ? "Convert Code"
                  : mode === "explain"
                  ? "Explain Code"
                  : mode === "optimize"
                  ? "Optimize Code"
                  : "Generate Tests"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConverterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface-obsidian flex items-center justify-center text-sm font-mono text-ink-muted">
          Loading CodeAYNA Studio...
        </div>
      }
    >
      <ConverterWorkbench />
    </Suspense>
  );
}
