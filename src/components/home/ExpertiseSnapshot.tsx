import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { EXPERTISE } from "@/constants/site";

export function ExpertiseSnapshot() {
  return (
    <EditorialSection eyebrow="Expertise" title="Where creativity meets commercial craft.">
      <StaggerContainer className="grid gap-6 md:grid-cols-3 md:gap-8">
        {EXPERTISE.map((item) => (
          <StaggerItem key={item.number}>
            <div className="border border-champagne/15 p-8 transition-colors duration-300 hover:border-gold/40 md:p-10">
              <span className="font-serif text-2xl text-gold">{item.number}</span>
              <h3 className="editorial-h3 mt-6 text-ivory">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-ivory/65">{item.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <FadeIn className="mt-12">
        <Button href="/resume" variant="text">
          View Resume
        </Button>
      </FadeIn>
    </EditorialSection>
  );
}

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-plum py-[var(--spacing-section)]">
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[var(--max-width-editorial)] px-6 text-center md:px-10 lg:px-16">
        <FadeIn>
          <p className="editorial-kicker mb-6">Begin a Conversation</p>
          <h2 className="editorial-h1 mx-auto max-w-3xl text-balance text-ivory">
            Every collaboration begins with curiosity.
          </h2>
          <p className="editorial-body-lg mx-auto mt-6 max-w-xl text-ivory/70">
            Whether you&apos;re seeking a strategist, a writer, or both — I&apos;d welcome the opportunity to connect.
          </p>
          <div className="mt-10">
            <Button href="/contact" variant="primary">
              Let&apos;s Start a Conversation
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
