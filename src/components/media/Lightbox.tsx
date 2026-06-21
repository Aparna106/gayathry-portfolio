"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { cn, getImageSrc } from "@/lib/utils";
import type { PhotographyItem } from "@/types";

interface LightboxProps {
  items: PhotographyItem[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ items, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const prefersReducedMotion = useReducedMotion();
  const current = items[index];

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, goNext, goPrev]);

  if (!current) return null;

  const imageSrc = getImageSrc(current.image, "");

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Viewing ${current.title}`}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-rich-black/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-10 font-sans text-xs uppercase tracking-[0.2em] text-champagne/70 transition-colors hover:text-gold"
          aria-label="Close lightbox"
        >
          Close
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-4 top-1/2 z-10 -translate-y-1/2 p-4 text-champagne/60 transition-colors hover:text-gold md:left-8"
          aria-label="Previous image"
        >
          ←
        </button>

        <motion.div
          className="relative mx-auto max-h-[85vh] max-w-[90vw]"
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={imageSrc}
            alt={current.alt}
            width={1400}
            height={1000}
            className="max-h-[80vh] w-auto object-contain"
            priority
          />
          <div className="mt-6 text-center">
            <p className="editorial-h3 text-ivory">{current.title}</p>
            {current.caption && (
              <p className="editorial-caption mt-2">{current.caption}</p>
            )}
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.14em] text-forest">
              {current.category}
            </p>
          </div>
        </motion.div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 p-4 text-champagne/60 transition-colors hover:text-gold md:right-8"
          aria-label="Next image"
        >
          →
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
