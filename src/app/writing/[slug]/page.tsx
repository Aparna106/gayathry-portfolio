import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ArticleContent } from "@/components/writing/ArticleContent";
import { getRelatedArticles, getWriting, getWritingSlugs } from "@/lib/sanity/fetch";
import { articleJsonLd, buildMetadata, breadcrumbJsonLd } from "@/lib/seo/metadata";
import { SITE } from "@/constants/site";
import { PageTransition } from "@/components/motion/FadeIn";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getWritingSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const piece = await getWriting(slug);
  if (!piece) return {};

  return buildMetadata({
    title: piece.title,
    description: piece.excerpt,
    path: `/writing/${slug}`,
    type: "article",
    publishedTime: piece.publishedAt,
  });
}

export default async function WritingArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const [piece, related] = await Promise.all([
    getWriting(slug),
    getRelatedArticles(slug),
  ]);

  if (!piece) notFound();

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd({
              title: piece.title,
              description: piece.excerpt,
              url: `${SITE.url}/writing/${slug}`,
              publishedAt: piece.publishedAt,
            }),
            breadcrumbJsonLd([
              { name: "Home", url: SITE.url },
              { name: "Writing", url: `${SITE.url}/writing` },
              { name: piece.title, url: `${SITE.url}/writing/${slug}` },
            ]),
          ]),
        }}
      />
      <PageTransition>
        <ArticleContent piece={piece} related={related} />
      </PageTransition>
    </SiteShell>
  );
}
