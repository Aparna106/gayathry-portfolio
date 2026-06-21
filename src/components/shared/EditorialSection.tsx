import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { FadeIn } from "../motion/FadeIn";

type BackgroundVariant = "dark" | "charcoal" | "ivory" | "burgundy" | "plum";

interface EditorialSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  background?: BackgroundVariant;
  id?: string;
  align?: "left" | "center";
}

const bgMap: Record<BackgroundVariant, string> = {
  dark: "bg-rich-black",
  charcoal: "bg-charcoal",
  ivory: "reading-surface",
  burgundy: "bg-burgundy",
  plum: "bg-plum",
};

export function EditorialSection({
  eyebrow,
  title,
  subtitle,
  children,
  className,
  background = "dark",
  id,
  align = "left",
}: EditorialSectionProps) {
  const isLight = background === "ivory";

  return (
    <section
      id={id}
      className={cn("py-[var(--spacing-section)]", bgMap[background], className)}
    >
      <Container>
        {(eyebrow || title || subtitle) && (
          <FadeIn className={cn("mb-12 md:mb-16", align === "center" && "text-center")}>
            {eyebrow && <p className="editorial-kicker mb-4">{eyebrow}</p>}
            {title && (
              <h2
                className={cn(
                  "editorial-h1 text-balance",
                  isLight ? "text-rich-black" : "text-ivory"
                )}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  "editorial-body-lg mt-6 max-w-[var(--max-width-measure)]",
                  isLight ? "text-rich-black/75" : "text-ivory/70",
                  align === "center" && "mx-auto"
                )}
              >
                {subtitle}
              </p>
            )}
          </FadeIn>
        )}
        {children}
      </Container>
    </section>
  );
}
