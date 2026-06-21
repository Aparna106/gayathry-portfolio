"use client";

import { useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { Lightbox } from "@/components/media/Lightbox";
import type { PhotographyItem } from "@/types";

interface FeaturedPhotographyProps {
  items: PhotographyItem[];
}

export function FeaturedPhotography({ items }: FeaturedPhotographyProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const layout = items.slice(0, 6);
  const spans = [
    "col-span-2 row-span-2",
    "",
    "",
    "col-span-2",
    "",
    "col-span-2 row-span-1",
  ];

  return (
    <EditorialSection
      eyebrow="Featured Photography"
      title="Seeing the world with editorial restraint."
      background="charcoal"
    >
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
        {layout.map((item, index) => (
          <FadeIn key={item._id} delay={index * 0.08}>
            <button
              type="button"
              className={`group relative h-full w-full overflow-hidden bg-rich-black ${spans[index] || ""}`}
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${item.title}`}
            >
              <ResponsiveImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
              <span className="absolute right-3 top-3 font-sans text-[10px] uppercase tracking-[0.18em] text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                View
              </span>
            </button>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12">
        <Button href="/photography" variant="text">
          View Photography Archive
        </Button>
      </FadeIn>

      {lightboxIndex !== null && (
        <Lightbox
          items={layout}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </EditorialSection>
  );
}

export function PhotoMosaicPreview({ items }: { items: PhotographyItem[] }) {
  return <FeaturedPhotography items={items} />;
}
