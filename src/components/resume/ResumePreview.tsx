import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { EditorialSection } from "@/components/shared/EditorialSection";
import { Divider } from "@/components/shared/Divider";
import type { ResumeData } from "@/types";

interface ResumePreviewProps {
  resume: ResumeData;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const latestExperience = resume.experience.slice(0, 2);
  const topSkills = resume.skills.slice(0, 2);

  return (
    <EditorialSection
      eyebrow="Resume"
      title="Credentials with evidence, not claims."
      background="charcoal"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <h3 className="editorial-kicker mb-8">Experience</h3>
          <div className="space-y-8">
            {latestExperience.map((entry) => (
              <div key={entry._id} className="border-l border-gold/30 pl-6">
                <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold">
                  {entry.duration}
                </p>
                <h4 className="editorial-h3 mt-2 text-ivory">{entry.position}</h4>
                <p className="mt-1 text-champagne/70">{entry.company}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h3 className="editorial-kicker mb-8">Education & Skills</h3>
          {resume.education[0] && (
            <div className="mb-8 border border-champagne/15 p-6">
              <p className="font-serif text-xl text-ivory">{resume.education[0].degree}</p>
              <p className="mt-2 text-champagne/70">{resume.education[0].institution}</p>
              <p className="editorial-caption mt-2">{resume.education[0].duration}</p>
            </div>
          )}
          <Divider className="mb-8" />
          <div className="grid gap-6 sm:grid-cols-2">
            {topSkills.map((group) => (
              <div key={group.category}>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {group.category}
                </p>
                <ul className="mt-3 space-y-1">
                  {group.skills.slice(0, 4).map((skill) => (
                    <li key={skill} className="text-sm text-ivory/70">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <FadeIn className="mt-12 flex flex-wrap gap-6">
        <Button href="/resume" variant="secondary">
          View Full Resume
        </Button>
        {resume.pdfUrl && (
          <Link
            href={resume.pdfUrl}
            className="editorial-link self-center font-sans text-xs font-semibold uppercase tracking-[0.14em]"
            download
          >
            Download Resume
          </Link>
        )}
      </FadeIn>
    </EditorialSection>
  );
}

export function ResumeTimeline({ resume }: { resume: ResumeData }) {
  return (
    <div className="space-y-12">
      {resume.experience.map((entry, index) => (
        <FadeIn key={entry._id} delay={index * 0.08}>
          <div className="grid gap-4 border-l-2 border-burgundy/40 pl-8 md:grid-cols-[140px_1fr]">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold">
              {entry.duration}
            </p>
            <div>
              <h3 className="editorial-h3 text-rich-black">{entry.position}</h3>
              <p className="mt-1 font-sans text-sm font-semibold uppercase tracking-[0.08em] text-rich-black/60">
                {entry.company}
              </p>
              <ul className="mt-4 space-y-2">
                {entry.achievements.map((item) => (
                  <li key={item} className="text-rich-black/75 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export function ResumeSkills({ resume }: { resume: ResumeData }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {resume.skills.map((group) => (
        <FadeIn key={group.category}>
          <div className="border border-rich-black/10 p-6">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="border border-forest/30 bg-forest/5 px-3 py-1 font-sans text-[11px] uppercase tracking-[0.08em] text-rich-black/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
