import { SiteShell } from "@/components/layout/SiteShell";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Divider } from "@/components/shared/Divider";
import { ResumeTimeline, ResumeSkills } from "@/components/resume/ResumePreview";
import { getResume } from "@/lib/sanity/fetch";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo/metadata";
import { PageTransition } from "@/components/motion/FadeIn";

export const metadata = buildMetadata({
  title: "Resume",
  description:
    "Professional resume of Gayathry K Menon — luxury marketing, brand strategy, guest experience, and content marketing.",
  path: "/resume",
});

export default async function ResumePage() {
  const resume = await getResume();

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Resume", url: "/resume" },
            ])
          ),
        }}
      />
      <PageTransition>
        <article className="reading-surface min-h-screen">
          <Container className="pt-32 pb-8">
            <FadeIn>
              <p className="editorial-kicker mb-4">Resume</p>
              <h1 className="editorial-h1 text-rich-black">Professional credentials.</h1>
              <p className="editorial-body-lg mt-6 max-w-2xl text-rich-black/70">
                {resume.summary}
              </p>
            </FadeIn>
          </Container>

          <Container className="pb-[var(--spacing-section)]">
            <section className="mb-16">
              <FadeIn>
                <h2 className="editorial-kicker mb-8">Experience</h2>
              </FadeIn>
              <ResumeTimeline resume={resume} />
            </section>

            <Divider className="mb-16" />

            <section className="mb-16">
              <FadeIn>
                <h2 className="editorial-kicker mb-8">Education</h2>
              </FadeIn>
              <div className="grid gap-6 md:grid-cols-2">
                {resume.education.map((edu) => (
                  <FadeIn key={edu._id}>
                    <div className="border border-rich-black/10 p-8">
                      <h3 className="font-serif text-2xl text-rich-black">{edu.degree}</h3>
                      <p className="mt-2 font-sans text-sm uppercase tracking-[0.08em] text-rich-black/60">
                        {edu.institution}
                      </p>
                      <p className="editorial-caption mt-2">{edu.duration}</p>
                      {edu.description && (
                        <p className="mt-4 text-rich-black/70">{edu.description}</p>
                      )}
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

            <section className="mb-16">
              <FadeIn>
                <h2 className="editorial-kicker mb-8">Skills</h2>
              </FadeIn>
              <ResumeSkills resume={resume} />
            </section>

            {resume.awards && resume.awards.length > 0 && (
              <section className="mb-16">
                <FadeIn>
                  <h2 className="editorial-kicker mb-8">Recognition</h2>
                  <ul className="space-y-2">
                    {resume.awards.map((award) => (
                      <li key={award} className="font-serif text-lg text-rich-black/80">
                        {award}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </section>
            )}

            <FadeIn className="flex flex-wrap gap-6 border-t border-rich-black/10 pt-12">
              {resume.pdfUrl && (
                <Button href={resume.pdfUrl} variant="primary">
                  Download Resume
                </Button>
              )}
              <Button href="/contact" variant="secondary">
                Contact
              </Button>
            </FadeIn>
          </Container>
        </article>
      </PageTransition>
    </SiteShell>
  );
}
