import {
  FALLBACK_PHOTOGRAPHY,
  FALLBACK_RESUME,
  FALLBACK_WRITING,
} from "@/constants/content";
import type { SearchResult } from "@/types";

function normalizeTerm(term: string): string {
  return term.trim().toLowerCase();
}

function scoreMatch(text: string, term: string, weight: number): number {
  const normalized = text.toLowerCase();
  if (normalized === term) return weight * 10;
  if (normalized.startsWith(term)) return weight * 5;
  if (normalized.includes(term)) return weight * 2;
  return 0;
}

export function searchContent(query: string): SearchResult[] {
  const term = normalizeTerm(query);
  if (!term || term.length < 2) return [];

  const results: (SearchResult & { score: number })[] = [];

  for (const piece of FALLBACK_WRITING) {
    let score = 0;
    score += scoreMatch(piece.title, term, 10);
    score += scoreMatch(piece.excerpt, term, 5);
    score += scoreMatch(piece.category, term, 3);
    if (piece.bodyPlain) score += scoreMatch(piece.bodyPlain, term, 1);
    piece.tags?.forEach((tag) => {
      score += scoreMatch(tag, term, 4);
    });
    if (piece.featured) score += 2;

    if (score > 0) {
      results.push({
        id: piece._id,
        type: "writing",
        title: piece.title,
        excerpt: piece.excerpt,
        category: piece.category,
        href: `/writing/${piece.slug}`,
        thumbnail: typeof piece.coverImage === "string" ? piece.coverImage : undefined,
        score,
      });
    }
  }

  for (const photo of FALLBACK_PHOTOGRAPHY) {
    let score = 0;
    score += scoreMatch(photo.title, term, 8);
    score += scoreMatch(photo.caption || "", term, 4);
    score += scoreMatch(photo.category, term, 3);
    if (photo.location) score += scoreMatch(photo.location, term, 3);
    if (photo.featured) score += 1;

    if (score > 0) {
      results.push({
        id: photo._id,
        type: "photography",
        title: photo.title,
        excerpt: photo.caption || photo.category,
        category: photo.category,
        href: "/photography",
        thumbnail: typeof photo.image === "string" ? photo.image : undefined,
        score,
      });
    }
  }

  const resumeTerms = [
    FALLBACK_RESUME.summary,
    ...FALLBACK_RESUME.experience.flatMap((e) => [
      e.company,
      e.position,
      ...e.achievements,
    ]),
    ...FALLBACK_RESUME.skills.flatMap((s) => s.skills),
  ].join(" ");

  const resumeScore = scoreMatch(resumeTerms, term, 3);
  if (resumeScore > 0) {
    results.push({
      id: "resume",
      type: "resume",
      title: "Professional Resume",
      excerpt: FALLBACK_RESUME.summary.slice(0, 120) + "…",
      href: "/resume",
      score: resumeScore,
    });
  }

  return results
    .sort((a, b) => b.score - a.score)
    .map(({ score: _, ...result }) => result);
}

export const SEARCH_SUGGESTIONS = [
  "Luxury",
  "Poetry",
  "Travel",
  "Hospitality",
  "Brand Strategy",
];
