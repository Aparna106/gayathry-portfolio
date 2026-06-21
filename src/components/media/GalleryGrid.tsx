"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { PhotographyItem } from "@/types";
import { ResponsiveImage } from "./ResponsiveImage";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  items: PhotographyItem[];
  columns?: 2 | 3 | 4;
}

const aspectClasses: Record<string, string> = {
  portrait: "row-span-2",
  landscape: "col-span-2",
  wide: "col-span-2 row-span-1",
  square: "",
};

export function GalleryGrid({ items, columns = 4 }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  };

  return (
    <>
      <div
        className={cn(
          "grid auto-rows-[180px] gap-3 md:auto-rows-[220px] md:gap-4",
          gridCols[columns]
        )}
      >
        {items.map((item, index) => (
          <button
            key={item._id}
            type="button"
            className={cn(
              "group relative overflow-hidden bg-charcoal text-left",
              aspectClasses[item.aspectRatio || "square"]
            )}
            onClick={() => setLightboxIndex(index)}
            aria-label={`View ${item.title}`}
          >
            <div className="relative h-full w-full">
              <ResponsiveImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                <p className="font-serif text-lg text-ivory">{item.title}</p>
                <p className="editorial-caption">{item.category}</p>
              </div>
              <span className="absolute right-4 top-4 font-sans text-[10px] uppercase tracking-[0.2em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={items}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
