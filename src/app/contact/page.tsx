import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/contact/ContactForm";
import { getContact } from "@/lib/sanity/fetch";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo/metadata";
import { PageTransition } from "@/components/motion/FadeIn";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Gayathry K Menon for luxury marketing, brand strategy, writing, and consulting opportunities.",
  path: "/contact",
});

export default async function ContactPage() {
  const contact = await getContact();

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Contact", url: "/contact" },
            ])
          ),
        }}
      />
      <PageTransition>
        <ContactForm contact={contact} />
      </PageTransition>
    </SiteShell>
  );
}
