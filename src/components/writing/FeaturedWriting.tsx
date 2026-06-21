import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { formatDate, getImageSrc } from "@/lib/utils";
import type { WritingPiece } from "@/types";

interface FeaturedWritingProps {
  pieces: WritingPiece[];
}

export function FeaturedWriting({ pieces }: FeaturedWritingProps) {
  const [featured, ...rest] = pieces;

  if (!featured) return null;

  return (
    <EditorialSection eyebrow="Featured Writing" title="Words worth lingering over.">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <FadeIn className="lg:col-span-7">
          <Link href={`/writing/${featured.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
              <ResponsiveImage
                src={featured.coverImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/15" />
            </div>
            <div className="mt-6">
              <p className="editorial-kicker">{featured.category}</p>
              <h3 className="editorial-h2 mt-3 text-ivory transition-colors group-hover:text-gold">
                {featured.title}
              </h3>
              <p className="editorial-body-lg mt-4 text-ivory/65">{featured.excerpt}</p>
              <p className="editorial-caption mt-4">
                {featured.readTime} min read · {formatDate(featured.publishedAt)}
              </p>
            </div>
          </Link>
        </FadeIn>

        <StaggerContainer className="flex flex-col gap-8 lg:col-span-5">
          {rest.map((piece) => (
            <StaggerItem key={piece._id}>
              <Link href={`/writing/${piece.slug}`} className="group block border-t border-champagne/10 pt-8 first:border-0 first:pt-0 lg:first:border-t lg:first:pt-8">
                <p className="editorial-kicker">{piece.category}</p>
                <h3 className="editorial-h3 mt-2 text-ivory transition-colors group-hover:text-gold">
                  {piece.title}
                </h3>
                <p className="mt-3 text-ivory/60 line-clamp-2">{piece.excerpt}</p>
                <p className="editorial-caption mt-3">{piece.readTime} min read</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <FadeIn className="mt-12">
        <Button href="/writing" variant="secondary">
          View All Writing
        </Button>
      </FadeIn>
    </EditorialSection>
  );
}

export function WritingCard({ piece, light = false }: { piece: WritingPiece; light?: boolean }) {
  const cover = getImageSrc(piece.coverImage, "");

  return (
    <Link href={`/writing/${piece.slug}`} className="group block">
      {cover && (
        <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-charcoal">
          <ResponsiveImage
            src={piece.coverImage}
            alt={piece.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <p className="editorial-kicker">{piece.category}</p>
      <h3
        className={`editorial-h3 mt-2 transition-colors group-hover:text-gold ${
          light ? "text-rich-black" : "text-ivory"
        }`}
      >
        {piece.title}
      </h3>
      <p className={`mt-2 text-sm line-clamp-3 ${light ? "text-rich-black/60" : "text-ivory/60"}`}>
        {piece.excerpt}
      </p>
      <p className="editorial-caption mt-3">{piece.readTime} min read</p>
    </Link>
  );
}
