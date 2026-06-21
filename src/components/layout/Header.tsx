"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_ITEMS, SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onSearchOpen: () => void;
  transparent?: boolean;
}

export function Header({ onSearchOpen, transparent = false }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSearch = useCallback(() => {
    setMenuOpen(false);
    onSearchOpen();
  }, [onSearchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onSearchOpen();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onSearchOpen]);

  const showSolid = scrolled || !transparent;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          showSolid
            ? "bg-charcoal/80 backdrop-blur-md border-b border-champagne/10"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-[var(--max-width-editorial)] items-center justify-between px-6 py-5 md:px-10 lg:px-16">
          <Link
            href="/"
            className="font-serif text-sm uppercase tracking-[0.18em] text-ivory transition-colors hover:text-gold md:text-base"
            aria-label={`${SITE.name} — Home`}
          >
            {SITE.name}
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-sans text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                  pathname === item.href ? "text-gold" : "text-champagne/80 hover:text-gold"
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleSearch}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne/80 transition-colors hover:text-gold"
              aria-label="Search the archive"
            >
              Search
            </button>
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={handleSearch}
              className="font-sans text-[11px] uppercase tracking-[0.14em] text-champagne/80"
              aria-label="Search"
            >
              Search
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="font-sans text-[11px] uppercase tracking-[0.14em] text-ivory"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-rich-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-sm uppercase tracking-[0.18em] text-ivory">
                {SITE.name}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="font-sans text-[11px] uppercase tracking-[0.14em] text-champagne/70"
                aria-label="Close menu"
              >
                Close
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-6 px-8" aria-label="Mobile">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className="font-serif text-4xl text-ivory transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
