import { PLANNED_TOPICS, UNCOVERED_CATEGORIES } from "./categories";
import { HOW_AI_AGENTS_WORK } from "./how-ai-agents-work";
import { HOW_OAUTH_WORKS } from "./how-oauth-works";
import { HOW_PHISHING_WORKS } from "./how-phishing-works";
import { HOW_SOC_WORKS } from "./how-soc-works";
import { HOW_UPI_WORKS } from "./how-upi-works";
import { HOW_WAF_WORKS } from "./how-waf-works";
import type { UncoveredCategoryId, UncoveredGuide } from "./types";

export const UNCOVERED_GUIDES: UncoveredGuide[] = [
  HOW_UPI_WORKS,
  HOW_WAF_WORKS,
  HOW_AI_AGENTS_WORK,
  HOW_OAUTH_WORKS,
  HOW_PHISHING_WORKS,
  HOW_SOC_WORKS,
];

export { PLANNED_TOPICS, UNCOVERED_CATEGORIES };
export type {
  FlowStep,
  KnowledgeCheckQuestion,
  PlannedTopic,
  UncoveredCategory,
  UncoveredCategoryId,
  UncoveredDifficulty,
  UncoveredGuide,
} from "./types";

export function getUncoveredGuideBySlug(slug: string): UncoveredGuide | undefined {
  return UNCOVERED_GUIDES.find(
    (g) => g.slug.toLowerCase() === slug.toLowerCase(),
  );
}

export function getUncoveredCategoryName(id: UncoveredCategoryId): string {
  return UNCOVERED_CATEGORIES.find((c) => c.id === id)?.name ?? id;
}
