import { SiteShell } from "@/components/layout/SiteShell";
import { PhotographyPageContent } from "@/components/photography/PhotographyPageContent";
import { getAllPhotography } from "@/lib/sanity/fetch";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo/metadata";
import { PageTransition } from "@/components/motion/FadeIn";

export const metadata = buildMetadata({
  title: "Photography",
  description:
    "Editorial photography by Gayathry K Menon — travel, architecture, hospitality, and visual storytelling.",
  path: "/photography",
});

export const revalidate = 60;

export default async function PhotographyPage() {
  const items = await getAllPhotography();

  return (
    <SiteShell transparentHeader>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Photography", url: "/photography" },
            ])
          ),
        }}
      />
      <PageTransition>
        <PhotographyPageContent items={items} />
      </PageTransition>
    </SiteShell>
  );
}
