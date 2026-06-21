"use client";

import { useMemo, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { GalleryGrid } from "@/components/media/GalleryGrid";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { FALLBACK_PHOTO_STORY } from "@/constants/content";
import type { PhotographyItem } from "@/types";

interface PhotographyPageContentProps {
  items: PhotographyItem[];
}

export function PhotographyPageContent({ items }: PhotographyPageContentProps) {
  const [filter, setFilter] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);
  const heroImage = items.find((i) => i.featured) || items[0];

  return (
    <>
      <section className="relative h-[70vh] min-h-[480px] bg-rich-black">
        {heroImage && (
          <div className="absolute inset-0">
            <ResponsiveImage
              src={heroImage.image}
              alt={heroImage.alt}
              fill
              priority
              sizes="100vw"
              className="opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/30 to-rich-black/50" />
          </div>
        )}
        <Container className="relative flex h-full items-end pb-16 pt-32">
          <FadeIn>
            <p className="editorial-kicker mb-4">Photography</p>
            <h1 className="editorial-display text-ivory">Visual storytelling.</h1>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-rich-black py-8">
        <Container>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`border px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ${
                  filter === cat
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-forest/40 bg-forest/10 text-champagne/80 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-rich-black pb-[var(--spacing-section)]">
        <Container>
          <GalleryGrid items={filtered} columns={4} />
        </Container>
      </section>

      <EditorialSection
        eyebrow="Featured Story"
        title={FALLBACK_PHOTO_STORY.title}
        subtitle={FALLBACK_PHOTO_STORY.excerpt}
        background="charcoal"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {FALLBACK_PHOTO_STORY.images.slice(0, 4).map((img, i) => (
            <FadeIn key={img._id} delay={i * 0.08}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <ResponsiveImage
                  src={img.image}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn className="mt-12">
          <Button
            href={`/writing/${FALLBACK_PHOTO_STORY.relatedWritingSlug}`}
            variant="text"
          >
            Read Related Writing
          </Button>
        </FadeIn>
      </EditorialSection>
    </>
  );
}
