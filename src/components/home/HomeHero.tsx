"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { HOME_INTRO, FALLBACK_PORTRAIT } from "@/constants/content";

export function HomeHero() {
  return (
    <section className="relative min-h-screen bg-rich-black">
      <Container className="grid min-h-screen items-center gap-8 pt-24 lg:grid-cols-[7fr_3fr] lg:gap-12 lg:pt-0">
        <FadeIn className="relative order-1 lg:order-none">
          <div className="relative aspect-[3/4] w-full max-w-2xl overflow-hidden lg:aspect-[4/5]">
            <ResponsiveImage
              src={FALLBACK_PORTRAIT}
              alt="Gayathry K Menon — professional portrait in directional lighting"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rich-black/40 via-transparent to-transparent" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="order-2 flex flex-col justify-center lg:order-none lg:py-20">
          <p className="editorial-kicker mb-6">{HOME_INTRO.heroEyebrow}</p>
          <h1 className="editorial-display text-balance text-ivory">
            {HOME_INTRO.heroHeadline}
          </h1>
          <p className="editorial-body-lg mt-8 text-ivory/70">
            {HOME_INTRO.heroSupporting}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button href="/writing" variant="primary">
              Explore Writing
            </Button>
            <div className="flex flex-wrap gap-6">
              <Button href="/photography" variant="text">
                View Photography
              </Button>
              <Button href="/resume" variant="text">
                Resume
              </Button>
              <Button href="/contact" variant="text">
                Contact
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

export function EditorialIntro() {
  return (
    <section className="bg-rich-black py-[var(--spacing-section)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="editorial-kicker mb-4">Introduction</p>
            <h2 className="editorial-h2 text-ivory">Strategist. Writer. Photographer.</h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-5 lg:col-start-7">
            {HOME_INTRO.narrative.split("\n\n").map((para, i) => (
              <p key={i} className="editorial-body-lg mb-6 text-ivory/75 last:mb-0">
                {para}
              </p>
            ))}
            <Link href="/about" className="editorial-link mt-8 inline-block font-sans text-xs font-semibold uppercase tracking-[0.14em]">
              Read More About
            </Link>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
