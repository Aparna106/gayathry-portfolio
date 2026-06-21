"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SEARCH_SUGGESTIONS } from "@/lib/search";
import type { SearchResult } from "@/types";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const grouped = {
    writing: results.filter((r) => r.type === "writing"),
    photography: results.filter((r) => r.type === "photography"),
    resume: results.filter((r) => r.type === "resume"),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search the archive"
          className="fixed inset-0 z-[70] overflow-y-auto bg-rich-black/98"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
            <div className="mb-12 flex items-center justify-between">
              <p className="editorial-kicker">Search the Archive</p>
              <button
                onClick={onClose}
                className="font-sans text-[11px] uppercase tracking-[0.16em] text-champagne/60 hover:text-gold"
              >
                Close
              </button>
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search writing, photography, resume…"
              className="w-full border-0 border-b border-champagne/30 bg-transparent py-4 font-serif text-3xl text-ivory placeholder:text-champagne/30 focus:border-gold focus:outline-none md:text-4xl"
              autoFocus
              aria-label="Search query"
            />

            {!query && (
              <div className="mt-8 flex flex-wrap gap-3">
                {SEARCH_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="border border-champagne/20 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.12em] text-champagne/60 transition-colors hover:border-gold hover:text-gold"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="mt-12 h-px w-full overflow-hidden bg-charcoal">
                <motion.div
                  className="h-full bg-gold"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
            )}

            {query.length >= 2 && !loading && results.length === 0 && (
              <p className="mt-12 font-serif text-xl italic text-champagne/60">
                No pieces found. Try another path.
              </p>
            )}

            <div className="mt-12 space-y-12">
              {(["writing", "photography", "resume"] as const).map((type) => {
                const items = grouped[type];
                if (!items.length) return null;
                return (
                  <div key={type}>
                    <p className="editorial-kicker mb-6">{type}</p>
                    <ul className="space-y-6">
                      {items.map((result) => (
                        <li key={result.id}>
                          <Link
                            href={result.href}
                            onClick={onClose}
                            className="group flex gap-4 border-b border-champagne/10 pb-6 transition-colors hover:border-gold/30"
                          >
                            {result.thumbnail && (
                              <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-charcoal">
                                <Image
                                  src={result.thumbnail}
                                  alt=""
                                  fill
                                  className="object-cover"
                                  sizes="64px"
                                />
                              </div>
                            )}
                            <div>
                              {result.category && (
                                <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-forest">
                                  {result.category}
                                </p>
                              )}
                              <p className="font-serif text-xl text-ivory transition-colors group-hover:text-gold">
                                {result.title}
                              </p>
                              <p className="editorial-caption mt-1 line-clamp-2">
                                {result.excerpt}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
