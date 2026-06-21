import type { Metadata } from "next";
import { SITE } from "@/constants/site";

interface MetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description = SITE.description,
  path = "",
  image,
  type = "website",
  publishedTime,
  noIndex = false,
}: MetadataOptions): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.title;
  const url = `${SITE.url}${path}`;
  const ogImage = image || `${SITE.url}/og-default.jpg`;

  return {
    title: fullTitle,
    description,
    keywords: [...SITE.keywords],
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: "en_GB",
      type,
      ...(publishedTime && type === "article" ? { publishedTime } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    jobTitle: "Luxury Marketing Professional",
    description: SITE.description,
    sameAs: [SITE.linkedin],
    knowsAbout: SITE.keywords,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.publishedAt,
    author: { "@type": "Person", name: SITE.name },
    publisher: { "@type": "Person", name: SITE.name },
    ...(article.image ? { image: article.image } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function imageObjectJsonLd(image: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: image.name,
    description: image.description,
    contentUrl: image.url,
    creator: { "@type": "Person", name: SITE.name },
  };
}
