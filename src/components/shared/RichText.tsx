import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { cn } from "@/lib/utils";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 leading-[1.7] last:mb-0">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="editorial-h2 mb-6 mt-10 text-ivory">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="editorial-h3 mb-4 mt-8 text-ivory">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="pull-quote my-10">{children}</blockquote>
    ),
  },
  marks: {
    em: ({ children }) => <em className="italic">{children}</em>,
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    link: ({ children, value }) => (
      <a href={value?.href} className="editorial-link" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
};

interface RichTextProps {
  value?: PortableTextBlock[];
  plainText?: string;
  className?: string;
  dropCap?: boolean;
  poetry?: boolean;
}

export function RichText({ value, plainText, className, dropCap, poetry }: RichTextProps) {
  if (value?.length) {
    return (
      <div className={cn("max-w-[var(--max-width-measure)]", dropCap && "drop-cap", className)}>
        <PortableText value={value} components={components} />
      </div>
    );
  }

  if (plainText) {
    if (poetry) {
      return (
        <div className={cn("poetry-measure whitespace-pre-line text-center", className)}>
          {plainText}
        </div>
      );
    }

    const paragraphs = plainText.split("\n\n").filter(Boolean);
    return (
      <div className={cn("max-w-[var(--max-width-measure)]", className)}>
        {paragraphs.map((para, i) => (
          <p
            key={i}
            className={cn(
              "mb-6 leading-[1.7] text-ivory/85 last:mb-0",
              i === 0 && dropCap && "drop-cap"
            )}
          >
            {para}
          </p>
        ))}
      </div>
    );
  }

  return null;
}
