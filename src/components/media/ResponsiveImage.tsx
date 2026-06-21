"use client";

import Image from "next/image";
import { useState } from "react";
import { cn, getImageSrc } from "@/lib/utils";

interface ResponsiveImageProps {
  src: string | { asset?: { _ref?: string } } | undefined;
  alt: string;
  fallback?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
  caption?: string;
}

export function ResponsiveImage({
  src,
  alt,
  fallback = "/images/placeholder.jpg",
  width,
  height,
  fill,
  priority = false,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  caption,
}: ResponsiveImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imageSrc = getImageSrc(src, fallback);

  const imageEl = fill ? (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn(
        "object-cover transition-opacity duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
      onLoad={() => setLoaded(true)}
    />
  ) : (
    <Image
      src={imageSrc}
      alt={alt}
      width={width || 800}
      height={height || 600}
      priority={priority}
      sizes={sizes}
      className={cn(
        "h-auto w-full object-cover transition-opacity duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
      onLoad={() => setLoaded(true)}
    />
  );

  return (
    <figure className={cn(fill && "relative h-full w-full")}>
      {!loaded && (
        <div
          className={cn(
            "absolute inset-0 animate-pulse bg-charcoal",
            !fill && "aspect-[4/5] w-full"
          )}
          aria-hidden="true"
        />
      )}
      {imageEl}
      {caption && (
        <figcaption className="editorial-caption mt-3">{caption}</figcaption>
      )}
    </figure>
  );
}
