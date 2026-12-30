export type DisclosureLevel = "beginner" | "intermediate" | "professional" | "all";

export interface ProfileAccordionItem {
  code: string;
  title: string;
  summary: string;
}

export interface ProfileGridCard {
  id: string;
  title: string;
  badge?: string;
  description: string;
}

export interface ProfileWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProfileReferenceLink {
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
}

export interface StandardProfileData {
  slug: string;
  upfrontNotice?: {
    title: string;
    body: string;
  };
  overview: {
    officialName: string;
    abbreviation: string;
    issuingAuthority: string;
    latestEdition: string;
    classification: string;
    jurisdictionAndIndustry: string;
    officialUrl: string;
    officialLinkLabel: string;
  };
  simpleWords: {
    summary: string;
    analogyTitle: string;
    analogyBody: string;
    extraParagraph?: string;
  };
  whyItExists: {
    body: string;
    crossLink?: {
      href: string;
      label: string;
    };
  };
  whoDoesItApplyTo: {
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
    cautionNote?: string;
  };
  coreRequirements: {
    heading: string;
    intro: string;
    accordions: ProfileAccordionItem[];
    cards: ProfileGridCard[];
  };
  howItWorks: {
    heading: string;
    intro: string;
    workflowType: string;
    steps: ProfileWorkflowStep[];
  };
  realWorldExample: {
    cards: Array<{ title: string; text: string }>;
  };
  auditAndAssessment: {
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
  };
  documentationAndEvidence: {
    requiredTitle: string;
    requiredItems: string[];
    illustrativeTitle: string;
    illustrativeItems: string[];
  };
  consequencesAndImpact: {
    body: string;
  };
  officialReferences: {
    links: ProfileReferenceLink[];
    attributionNote?: string;
  };
  companionTrack?: {
    eyebrow: string;
    heading: string;
    ctaHref: string;
    ctaLabel: string;
    items: Array<{ badge: string; title: string; href: string }>;
  };
}
