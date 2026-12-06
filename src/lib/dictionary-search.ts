import type {
  AlphabetLetter,
  GlossaryCategory,
  GlossaryTerm,
  TechTag,
} from "@/types/glossary";

export interface DictionaryFilterCriteria {
  normalizedQuery: string;
  letter: AlphabetLetter | "ALL";
  category: GlossaryCategory | "ALL";
  tech: TechTag | "ALL";
  onlySaved: boolean;
  savedSlugs: Set<string>;
}

function normalizeTokenText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWordBoundaryMatch(haystack: string, query: string): boolean {
  if (!query) return false;
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(query)}($|[^a-z0-9])`, "i");
  return pattern.test(haystack);
}

function getTitleVariants(item: GlossaryTerm): {
  fullTitle: string;
  baseTitle: string;
  acronymTokens: string[];
  slugText: string;
} {
  const fullTitle = item.term.toLowerCase();
  const baseTitle = fullTitle.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const acronymTokens = (item.acronym ?? "")
    .toLowerCase()
    .split(/[/,;()]+/)
    .map((token) => token.trim())
    .filter(Boolean);
  const slugText = item.slug.toLowerCase().replace(/-/g, " ");
  return { fullTitle, baseTitle, acronymTokens, slugText };
}

/**
 * Returns a relevance tier where lower numbers rank higher:
 * 0 = exact match on title, acronym token, or slug
 * 1 = prefix match on title or acronym token
 * 2 = word-boundary match in title or acronym
 * 3 = substring match in title or acronym
 * 4 = match in OWASP ref, category, or tech tags
 * 5 = match only in body descriptions / examples
 * -1 = no match
 */
export function scoreSearchMatch(
  item: GlossaryTerm,
  rawNormalizedQuery: string,
): number {
  const q = rawNormalizedQuery.trim().toLowerCase();
  if (!q) return 0;
  const qNormalized = normalizeTokenText(q);
  const { fullTitle, baseTitle, acronymTokens, slugText } = getTitleVariants(item);
  const fullNormalized = normalizeTokenText(item.term);
  const baseNormalized = normalizeTokenText(baseTitle);

  if (
    fullTitle === q ||
    baseTitle === q ||
    slugText === qNormalized ||
    acronymTokens.some((tok) => tok === q || normalizeTokenText(tok) === qNormalized)
  ) {
    return 0;
  }

  if (
    fullTitle.startsWith(q) ||
    baseTitle.startsWith(q) ||
    fullNormalized.startsWith(qNormalized) ||
    baseNormalized.startsWith(qNormalized) ||
    acronymTokens.some(
      (tok) => tok.startsWith(q) || normalizeTokenText(tok).startsWith(qNormalized),
    )
  ) {
    return 1;
  }

  const acronymJoined = acronymTokens.join(" ");
  if (
    hasWordBoundaryMatch(fullTitle, q) ||
    hasWordBoundaryMatch(acronymJoined, q) ||
    hasWordBoundaryMatch(fullNormalized, qNormalized)
  ) {
    return 2;
  }

  if (
    fullTitle.includes(q) ||
    acronymJoined.includes(q) ||
    fullNormalized.includes(qNormalized)
  ) {
    return 3;
  }

  if (
    (item.owaspRef?.toLowerCase().includes(q) ?? false) ||
    item.category.toLowerCase().includes(q) ||
    (item.techTags?.some((tag) => tag.toLowerCase().includes(q)) ?? false)
  ) {
    return 4;
  }

  if (
    item.plainEnglish.toLowerCase().includes(q) ||
    item.technicalDefinition.toLowerCase().includes(q) ||
    item.realWorldUseCase.toLowerCase().includes(q) ||
    normalizeTokenText(item.plainEnglish).includes(qNormalized) ||
    normalizeTokenText(item.technicalDefinition).includes(qNormalized)
  ) {
    return 5;
  }

  return -1;
}

export function matchesFilterCriteria(
  item: GlossaryTerm,
  criteria: DictionaryFilterCriteria,
): boolean {
  if (criteria.letter !== "ALL" && item.letter !== criteria.letter) {
    return false;
  }
  if (criteria.category !== "ALL" && item.category !== criteria.category) {
    return false;
  }
  if (
    criteria.tech !== "ALL" &&
    !(item.techTags?.includes(criteria.tech) ?? false)
  ) {
    return false;
  }
  if (criteria.onlySaved && !criteria.savedSlugs.has(item.slug)) {
    return false;
  }
  if (!criteria.normalizedQuery) return true;

  return scoreSearchMatch(item, criteria.normalizedQuery) >= 0;
}

export function filterAndRankTerms(
  terms: GlossaryTerm[],
  criteria: DictionaryFilterCriteria,
): GlossaryTerm[] {
  const matched = terms.filter((item) => matchesFilterCriteria(item, criteria));
  if (!criteria.normalizedQuery) {
    return matched;
  }

  return matched
    .map((item, index) => ({
      item,
      index,
      score: scoreSearchMatch(item, criteria.normalizedQuery),
    }))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map((entry) => entry.item);
}

/**
 * Selects the term to open immediately when pressing Enter in the Search box:
 * - Only 1 filtered result, OR
 * - Top result is an exact title/acronym/slug match (tier 0), OR
 * - Top result is the unique title/acronym prefix match (tier 1) when no tie exists.
 */
export function findSearchEnterTarget(
  rankedTerms: GlossaryTerm[],
  rawNormalizedQuery: string,
): GlossaryTerm | null {
  const q = rawNormalizedQuery.trim().toLowerCase();
  if (!q || rankedTerms.length === 0) return null;
  if (rankedTerms.length === 1) return rankedTerms[0] ?? null;

  const first = rankedTerms[0];
  if (!first) return null;

  const firstScore = scoreSearchMatch(first, q);
  if (firstScore === 0) {
    return first;
  }

  if (firstScore === 1) {
    const second = rankedTerms[1];
    const secondScore = second ? scoreSearchMatch(second, q) : -1;
    if (secondScore !== 1) {
      return first;
    }
  }

  return null;
}
