import type { PortableTextBlock } from "@portabletext/types";

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
}

export interface WritingPiece {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body?: PortableTextBlock[];
  bodyPlain?: string;
  category: string;
  tags?: string[];
  readTime: number;
  publishedAt: string;
  featured?: boolean;
  coverImage?: SanityImage | string;
  relatedSlugs?: string[];
}

export interface PhotographyItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  caption?: string;
  alt: string;
  location?: string;
  featured?: boolean;
  image: SanityImage | string;
  aspectRatio?: "portrait" | "landscape" | "square" | "wide";
}

export interface PhotoStory {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body?: PortableTextBlock[];
  images: PhotographyItem[];
  relatedWritingSlug?: string;
}

export interface TimelineEntry {
  _id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
}

export interface ExperienceEntry {
  _id: string;
  company: string;
  position: string;
  duration: string;
  achievements: string[];
}

export interface EducationEntry {
  _id: string;
  institution: string;
  degree: string;
  duration: string;
  description?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ResumeData {
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillGroup[];
  awards?: string[];
  pdfUrl?: string;
}

export interface AboutData {
  heroHeadline: string;
  heroSubheadline: string;
  biography: string;
  philosophy: { quote: string; attribution?: string }[];
  timeline: TimelineEntry[];
  disciplines: {
    title: string;
    description: string;
  }[];
  archiveImages: PhotographyItem[];
}

export interface Testimonial {
  _id: string;
  name: string;
  title: string;
  organization: string;
  quote: string;
  featured?: boolean;
}

export interface ContactData {
  intro: string;
  closingStatement: string;
}

export interface SearchResult {
  id: string;
  type: "writing" | "photography" | "resume";
  title: string;
  excerpt: string;
  category?: string;
  href: string;
  thumbnail?: string;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  email: string;
  linkedin: string;
  footerText: string;
}
