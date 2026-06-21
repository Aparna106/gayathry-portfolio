import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Divider } from "@/components/shared/Divider";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import type { AboutData } from "@/types";

export function AboutPageContent({ about }: { about: AboutData }) {
  return (
    <>
      <section className="relative min-h-[70vh] bg-rich-black pt-32">
        <Container>
          <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <p className="editorial-kicker mb-4">{about.heroHeadline}</p>
              <h1 className="editorial-display text-ivory">{about.heroHeadline}</h1>
              <p className="editorial-body-lg mt-6 text-ivory/70">{about.heroSubheadline}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <ResponsiveImage
                  src={FALLBACK_ABOUT_PORTRAIT}
                  alt="Gayathry K Menon — editorial portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-rich-black py-[var(--spacing-section)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="editorial-kicker mb-4">Biography</p>
              <h2 className="editorial-h2 text-ivory">The person behind the work.</h2>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-7 lg:col-start-6">
              {about.biography.split("\n\n").map((para, i) => (
                <p key={i} className="editorial-body-lg mb-6 text-ivory/75 last:mb-0">
                  {para}
                </p>
              ))}
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-charcoal py-[var(--spacing-section)]">
        <Container>
          <FadeIn>
            <p className="editorial-kicker mb-12 text-center">Philosophy</p>
          </FadeIn>
          <div className="grid gap-12 md:grid-cols-3">
            {about.philosophy.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <blockquote className="pull-quote border-l-2 border-burgundy pl-6 text-lg">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-rich-black py-[var(--spacing-section)]">
        <Container>
          <FadeIn>
            <p className="editorial-kicker mb-4">Timeline</p>
            <h2 className="editorial-h2 mb-16 text-ivory">A career shaped by luxury.</h2>
          </FadeIn>
          <div className="relative space-y-12 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gold/30 md:before:left-[140px]">
            {about.timeline.map((entry, i) => (
              <FadeIn key={entry._id} delay={i * 0.08}>
                <div className="grid gap-4 md:grid-cols-[140px_1fr] md:gap-12">
                  <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold">{entry.year}</p>
                  <div>
                    <h3 className="editorial-h3 text-ivory">{entry.title}</h3>
                    <p className="mt-1 text-champagne/70">{entry.organization}</p>
                    <p className="mt-3 text-ivory/65 leading-relaxed">{entry.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-plum py-[var(--spacing-section)]">
        <Container>
          <FadeIn>
            <p className="editorial-kicker mb-12 text-center">Creative Disciplines</p>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-3">
            {about.disciplines.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.1}>
                <div className="border border-champagne/15 p-8">
                  <h3 className="editorial-h3 text-ivory">{d.title}</h3>
                  <p className="mt-4 text-ivory/65 leading-relaxed">{d.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {about.archiveImages.length > 0 && (
        <section className="bg-rich-black py-[var(--spacing-section)]">
          <Container>
            <FadeIn>
              <p className="editorial-kicker mb-4">Personal Archive</p>
              <h2 className="editorial-h2 mb-12 text-ivory">Observations, journeys, quiet moments.</h2>
            </FadeIn>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {about.archiveImages.map((img, i) => (
                <FadeIn key={img._id} delay={i * 0.06}>
                  <div className="relative aspect-square overflow-hidden">
                    <ResponsiveImage src={img.image} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-champagne/10 bg-charcoal py-16">
        <Container className="text-center">
          <FadeIn>
            <Button href="/contact" variant="primary">
              Get in Touch
            </Button>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
