"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Copy,
  Download,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { auth, db } from "@/firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { getLanguageMeta } from "../lib/languages";
import { useToast } from "../_component/Providers";

export default function Dashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [conversions, setConversions] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!auth) {
      setCheckingAuth(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);

      if (currentUser && db) {
        setLoadingDocs(true);
        try {
          const q = query(
            collection(db, "conversions"),
            where("uid", "==", currentUser.uid),
            orderBy("createdAt", "desc")
          );
          const snapshot = await getDocs(q);
          const data = snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }));
          setConversions(data);
        } catch (err) {
          console.error("Error fetching conversions:", err);
          toast({
            title: "Could not load conversions",
            description: "Check your Firestore index or network connection.",
            type: "error",
          });
        } finally {
          setLoadingDocs(false);
        }
      }
    });

    return () => unsubscribe();
  }, [toast]);

  const filteredConversions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversions;
    return conversions.filter((conv) => {
      const src = (conv.sourceLang || "").toLowerCase();
      const tgt = (conv.targetLang || "").toLowerCase();
      const orig = (conv.original || "").toLowerCase();
      const out = (conv.converted || "").toLowerCase();
      return (
        src.includes(q) || tgt.includes(q) || orig.includes(q) || out.includes(q)
      );
    });
  }, [conversions, search]);

  const handleDelete = async (id) => {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "conversions", id));
      setConversions((prev) => prev.filter((item) => item.id !== id));
      toast({ title: "Snippet deleted", type: "info" });
    } catch (err) {
      console.error("Delete failed:", err);
      toast({ title: "Delete failed", type: "error" });
    }
  };

  const handleReopen = (conv) => {
    try {
      sessionStorage.setItem(
        "codeayna_reopen",
        JSON.stringify({
          sourceLang: conv.sourceLang || "javascript",
          targetLang: conv.targetLang || "python",
          inputCode: conv.original || "",
          outputCode: conv.converted || "",
        })
      );
    } catch {
      // ignore storage errors
    }
    router.push("/converter");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-[70vh] bg-surface-obsidian flex items-center justify-center text-sm font-mono text-ink-muted">
        Checking session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-surface-obsidian text-surface-cream flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl border border-border-dark bg-surface-card p-8 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-crimson-bright">
            Snippet Vault
          </p>
          <h1 className="font-display text-4xl text-surface-cream">
            Sign in to view your conversions.
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            Save, search, and revisit your translated code snippets anytime.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="rounded-full bg-brand-crimson px-6 py-3 text-sm font-semibold text-surface-cream hover:bg-brand-crimson-deep transition"
            >
              Sign in
            </Link>
            <Link
              href="/converter"
              className="rounded-full border border-border-dark px-6 py-3 text-sm font-semibold text-surface-cream hover:border-brand-crimson transition"
            >
              Open Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-obsidian text-surface-cream py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="rounded-2xl border border-border-dark bg-surface-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.photoURL}
                alt={user.displayName || "Avatar"}
                className="w-14 h-14 rounded-full object-cover border-2 border-brand-crimson"
              />
            ) : (
              <span className="w-14 h-14 rounded-full bg-brand-crimson text-surface-cream font-bold text-lg flex items-center justify-center">
                {(user.displayName?.[0] || user.email?.[0] || "U").toUpperCase()}
              </span>
            )}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-brand-crimson-bright">
                Personal Vault · {conversions.length} saved
              </p>
              <h1 className="font-display text-3xl text-surface-cream">
                Welcome back, {user.displayName || "Engineer"}
              </h1>
              <p className="text-xs font-mono text-ink-muted mt-0.5">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved snippets..."
                className="rounded-xl border border-border-dark bg-surface-obsidian pl-9 pr-4 py-2.5 text-sm text-surface-cream placeholder:text-ink-muted focus:outline-none focus:border-brand-crimson"
              />
            </div>

            <Link
              href="/converter"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-crimson px-5 py-2.5 text-sm font-semibold text-surface-cream hover:bg-brand-crimson-deep transition"
            >
              <Plus className="w-4 h-4" />
              New Conversion
            </Link>
          </div>
        </div>

        {/* Saved Snippets Grid */}
        {loadingDocs ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl border border-border-dark bg-surface-card animate-pulse"
              />
            ))}
          </div>
        ) : filteredConversions.length === 0 ? (
          <div className="rounded-2xl border border-border-dark bg-surface-card p-12 text-center space-y-3">
            <p className="font-display text-3xl text-surface-cream">
              {search ? "No matching snippets" : "Your vault is empty"}
            </p>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              {search
                ? "Try clearing your filter or searching another language."
                : "Translate code in the Studio and click Save to Vault to keep it here."}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredConversions.map((conv) => {
              const srcMeta = getLanguageMeta(conv.sourceLang || "text");
              const tgtMeta = getLanguageMeta(conv.targetLang || "text");
              const createdStr = conv.createdAt?.seconds
                ? new Date(conv.createdAt.seconds * 1000).toLocaleDateString()
                : "Recently";

              return (
                <article
                  key={conv.id}
                  className="rounded-2xl border border-border-dark bg-surface-card p-5 flex flex-col gap-4 hover:border-brand-crimson/50 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-crimson/15 border border-brand-crimson/35 px-3 py-1 text-xs font-mono text-surface-cream">
                      {srcMeta.name} → {tgtMeta.name}
                    </span>
                    <span className="text-[11px] font-mono text-ink-muted">
                      {createdStr}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    <div>
                      <p className="text-[11px] font-mono uppercase text-ink-muted mb-1">
                        Original
                      </p>
                      <pre className="font-mono text-xs bg-[#160C0E] border border-border-dark rounded-xl p-3 max-h-24 overflow-hidden text-ink-muted">
                        {conv.original}
                      </pre>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase text-brand-crimson-bright mb-1">
                        Converted
                      </p>
                      <pre className="font-mono text-xs bg-[#160C0E] border border-border-dark rounded-xl p-3 max-h-28 overflow-hidden text-surface-cream">
                        {conv.converted}
                      </pre>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-border-dark">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(conv.converted || "");
                        toast({ title: "Copied output", type: "success" });
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-crimson hover:bg-brand-crimson-deep py-2 text-xs font-semibold text-surface-cream transition"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReopen(conv)}
                      title="Open in Studio"
                      className="p-2 rounded-lg border border-border-dark bg-surface-obsidian text-surface-cream hover:border-brand-crimson transition"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                        conv.converted || ""
                      )}`}
                      download={`codeayna-${conv.id}.${tgtMeta.ext || "txt"}`}
                      title="Download"
                      className="p-2 rounded-lg border border-border-dark bg-surface-obsidian text-surface-cream hover:border-brand-crimson transition"
                    >
                      <Download className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDelete(conv.id)}
                      title="Delete snippet"
                      className="p-2 rounded-lg border border-border-dark bg-surface-obsidian text-ink-muted hover:text-brand-crimson-bright hover:border-brand-crimson transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
