"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/shared/Container";
import { Divider } from "@/components/shared/Divider";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { RichText } from "@/components/shared/RichText";
import { WritingCard } from "@/components/writing/FeaturedWriting";
import { formatDate } from "@/lib/utils";
import type { WritingPiece } from "@/types";

interface ArticleContentProps {
  piece: WritingPiece;
  related: WritingPiece[];
}

export function ArticleContent({ piece, related }: ArticleContentProps) {
  const [progress, setProgress] = useState(0);
  const isPoetry = piece.category === "Poetry";
  const isLight = !isPoetry;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <article className={isLight ? "reading-surface min-h-screen" : "bg-rich-black min-h-screen"}>
      <div
        className="fixed inset-x-0 top-0 z-50 h-px bg-gold/20"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gold transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <Container className="pt-32 pb-8" narrow>
        <FadeIn>
          <header className="mb-12 text-center md:mb-16">
            <h1
              className={`editorial-display text-balance ${isLight ? "text-rich-black" : "text-ivory"}`}
            >
              {piece.title}
            </h1>
          </header>
        </FadeIn>
      </Container>

      {!isPoetry && piece.coverImage && (
        <div className="relative mx-auto mb-12 aspect-[21/9] max-w-[var(--max-width-editorial)] overflow-hidden px-6 md:px-10 lg:px-16">
          <ResponsiveImage
            src={piece.coverImage}
            alt={piece.title}
            fill
            sizes="100vw"
            priority
          />
        </div>
      )}

      <Container narrow className="pb-[var(--spacing-section)]">
        <FadeIn>
          <div
            className={`mx-auto max-w-[var(--max-width-reading)] ${isLight ? "text-rich-black/80" : "text-ivory/85"}`}
          >
            <RichText
              value={piece.body}
              plainText={piece.bodyPlain}
              dropCap={!isPoetry}
              poetry={isPoetry}
            />
          </div>

          {!isPoetry && (
            <blockquote className="pull-quote mx-auto mt-16 max-w-[var(--max-width-reading)]">
              &ldquo;The best brand voice does not announce itself. It arrives the way good conversation does.&rdquo;
            </blockquote>
          )}

          <Divider className="mx-auto mt-16 max-w-[var(--max-width-reading)]" variant="gold" />

          <div className="mx-auto mt-8 flex max-w-[var(--max-width-reading)] flex-wrap gap-4">
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold">
              {piece.category}
            </span>
            <span className="editorial-caption">
              {piece.readTime} min read · {formatDate(piece.publishedAt)}
            </span>
            {piece.tags?.map((tag) => (
              <span
                key={tag}
                className="border border-forest/30 px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.1em] text-forest"
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>

        {related.length > 0 && (
          <div className="mx-auto mt-20 max-w-[var(--max-width-editorial)]">
            <p className="editorial-kicker mb-8 text-center">Continue Reading</p>
            <div className="grid gap-8 md:grid-cols-2">
              {related.map((r) => (
            <WritingCard key={r._id} piece={r} light={isLight} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}

export function WritingArchive({ pieces }: { pieces: WritingPiece[] }) {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", ...Array.from(new Set(pieces.map((p) => p.category)))];

  const filtered =
    filter === "All" ? pieces : pieces.filter((p) => p.category === filter);

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`border px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ${
              filter === cat
                ? "border-gold bg-gold/10 text-gold"
                : "border-rich-black/15 text-rich-black/50 hover:border-gold/40 hover:text-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((piece, i) => (
          <FadeIn key={piece._id} delay={i * 0.05}>
            <WritingCard piece={piece} light />
          </FadeIn>
        ))}
      </div>
    </>
  );
}
