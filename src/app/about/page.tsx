import { SiteShell } from "@/components/layout/SiteShell";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { getAbout } from "@/lib/sanity/fetch";
import { SITE } from "@/constants/site";
import { buildMetadata, breadcrumbJsonLd, personJsonLd } from "@/lib/seo/metadata";
import { PageTransition } from "@/components/motion/FadeIn";

export const metadata = buildMetadata({
  title: "About",
  description:
    "The professional story of Gayathry K Menon — luxury marketing strategist, writer, and photographer.",
  path: "/about",
});

export default async function AboutPage() {
  const about = await getAbout();

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            personJsonLd(),
            breadcrumbJsonLd([
              { name: "Home", url: SITE.url },
              { name: "About", url: `${SITE.url}/about` },
            ]),
          ]),
        }}
      />
      <PageTransition>
        <AboutPageContent about={about} />
      </PageTransition>
    </SiteShell>
  );
}
