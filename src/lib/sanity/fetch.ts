import {
  FALLBACK_ABOUT,
  FALLBACK_CONTACT,
  FALLBACK_PHOTOGRAPHY,
  FALLBACK_RESUME,
  FALLBACK_TESTIMONIALS,
  FALLBACK_WRITING,
  getWritingBySlug,
  getRelatedWriting,
} from "@/constants/content";
import { getSanityClient, isSanityConfigured } from "./client";
import {
  aboutQuery,
  allPhotographyQuery,
  allWritingQuery,
  contactQuery,
  featuredPhotographyQuery,
  featuredWritingQuery,
  resumeQuery,
  testimonialsQuery,
  writingBySlugQuery,
} from "./queries";
import type {
  AboutData,
  ContactData,
  PhotographyItem,
  ResumeData,
  Testimonial,
  WritingPiece,
} from "@/types";

async function fetchSanity<T>(
  query: string,
  params: Record<string, string> = {}
): Promise<T | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params);
  } catch {
    return null;
  }
}

export async function getFeaturedWriting(): Promise<WritingPiece[]> {
  if (isSanityConfigured) {
    const data = await fetchSanity<WritingPiece[]>(featuredWritingQuery);
    if (data?.length) return data;
  }
  return FALLBACK_WRITING.filter((w) => w.featured).slice(0, 3);
}

export async function getAllWriting(): Promise<WritingPiece[]> {
  if (isSanityConfigured) {
    const data = await fetchSanity<WritingPiece[]>(allWritingQuery);
    if (data?.length) return data;
  }
  return FALLBACK_WRITING;
}

export async function getWriting(slug: string): Promise<WritingPiece | null> {
  if (isSanityConfigured) {
    const data = await fetchSanity<WritingPiece>(writingBySlugQuery, { slug });
    if (data) return data;
  }
  return getWritingBySlug(slug) ?? null;
}

export async function getRelatedArticles(slug: string): Promise<WritingPiece[]> {
  const piece = await getWriting(slug);
  if (piece?.relatedSlugs?.length && isSanityConfigured) {
    const all = await getAllWriting();
    return all.filter((w) => piece.relatedSlugs?.includes(w.slug)).slice(0, 2);
  }
  return getRelatedWriting(slug, 2);
}

export async function getFeaturedPhotography(): Promise<PhotographyItem[]> {
  if (isSanityConfigured) {
    const data = await fetchSanity<PhotographyItem[]>(featuredPhotographyQuery);
    if (data?.length) return data;
  }
  return FALLBACK_PHOTOGRAPHY.filter((p) => p.featured).slice(0, 6);
}

export async function getAllPhotography(): Promise<PhotographyItem[]> {
  if (isSanityConfigured) {
    const data = await fetchSanity<PhotographyItem[]>(allPhotographyQuery);
    if (data?.length) return data;
  }
  return FALLBACK_PHOTOGRAPHY;
}

export async function getResume(): Promise<ResumeData> {
  if (isSanityConfigured) {
    const data = await fetchSanity<ResumeData>(resumeQuery);
    if (data) return data;
  }
  return FALLBACK_RESUME;
}

export async function getAbout(): Promise<AboutData> {
  if (isSanityConfigured) {
    const data = await fetchSanity<AboutData>(aboutQuery);
    if (data) return data;
  }
  return FALLBACK_ABOUT;
}

export async function getContact(): Promise<ContactData> {
  if (isSanityConfigured) {
    const data = await fetchSanity<ContactData>(contactQuery);
    if (data) return data;
  }
  return FALLBACK_CONTACT;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (isSanityConfigured) {
    const data = await fetchSanity<Testimonial[]>(testimonialsQuery);
    if (data?.length) return data;
  }
  return FALLBACK_TESTIMONIALS;
}

export async function getWritingSlugs(): Promise<string[]> {
  const writing = await getAllWriting();
  return writing.map((w) => w.slug);
}
