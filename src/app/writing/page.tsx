import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/shared/Container";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { WritingArchive } from "@/components/writing/ArticleContent";
import { getAllWriting } from "@/lib/sanity/fetch";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";
import { PageTransition } from "@/components/motion/FadeIn";

export const metadata = buildMetadata({
  title: "Writing",
  description:
    "Essays, poetry, and luxury marketing thought pieces by Gayathry K Menon — literary content with professional authority.",
  path: "/writing",
});

export const revalidate = 60;

export default async function WritingPage() {
  const pieces = await getAllWriting();
  const featured = pieces.find((p) => p.featured) || pieces[0];

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Writing", url: "/writing" },
            ])
          ),
        }}
      />
      <PageTransition>
        <section className="reading-surface pt-32 pb-12">
          <Container>
            <FadeIn>
              <p className="editorial-kicker mb-4">Writing</p>
              <h1 className="editorial-display text-rich-black">Literary craft. Professional voice.</h1>
              <p className="editorial-body-lg mt-6 max-w-2xl text-rich-black/70">
                Essays, poetry, reflections, and luxury marketing perspectives — written with the same editorial discipline brought to every brand engagement.
              </p>
            </FadeIn>
          </Container>
        </section>

        {featured && (
          <section className="reading-surface pb-12">
            <Container>
              <FadeIn>
                <Link href={`/writing/${featured.slug}`} className="group block">
                  <div className="relative aspect-[21/9] overflow-hidden bg-charcoal">
                    <ResponsiveImage
                      src={featured.coverImage}
                      alt={featured.title}
                      fill
                      sizes="100vw"
                      priority
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-8 max-w-3xl">
                    <p className="editorial-kicker">{featured.category}</p>
                    <h2 className="editorial-h1 mt-3 text-rich-black transition-colors group-hover:text-burgundy">
                      {featured.title}
                    </h2>
                    <p className="editorial-body-lg mt-4 text-rich-black/70">{featured.excerpt}</p>
                    <p className="editorial-caption mt-4">
                      {featured.readTime} min read · {formatDate(featured.publishedAt)}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            </Container>
          </section>
        )}

        <EditorialSection
          eyebrow="Archive"
          title="All writing"
          background="ivory"
          className="!text-rich-black"
        >
          <WritingArchive pieces={pieces} />
        </EditorialSection>
      </PageTransition>
    </SiteShell>
  );
}
