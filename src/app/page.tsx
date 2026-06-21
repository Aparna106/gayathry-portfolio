import { SiteShell } from "@/components/layout/SiteShell";
import { HomeHero, EditorialIntro } from "@/components/home/HomeHero";
import { FeaturedWriting } from "@/components/writing/FeaturedWriting";
import { FeaturedPhotography } from "@/components/photography/FeaturedPhotography";
import { ExpertiseSnapshot, ClosingCTA } from "@/components/home/ExpertiseSnapshot";
import { ResumePreview } from "@/components/resume/ResumePreview";
import {
  getFeaturedPhotography,
  getFeaturedWriting,
  getResume,
} from "@/lib/sanity/fetch";
import { PageTransition } from "@/components/motion/FadeIn";

export const revalidate = 60;

export default async function HomePage() {
  const [writing, photography, resume] = await Promise.all([
    getFeaturedWriting(),
    getFeaturedPhotography(),
    getResume(),
  ]);

  return (
    <SiteShell transparentHeader>
      <PageTransition>
        <HomeHero />
        <EditorialIntro />
        <FeaturedWriting pieces={writing} />
        <FeaturedPhotography items={photography} />
        <ExpertiseSnapshot />
        <ResumePreview resume={resume} />
        <ClosingCTA />
      </PageTransition>
    </SiteShell>
  );
}
