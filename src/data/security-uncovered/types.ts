export type UncoveredCategoryId =
  | "everyday-technology"
  | "modern-technologies"
  | "security-tools"
  | "app-infrastructure"
  | "cyberattacks"
  | "security-operations";

export type UncoveredDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface UncoveredCategory {
  id: UncoveredCategoryId;
  name: string;
  description: string;
  examples: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface PlannedTopic {
  title: string;
  category: UncoveredCategoryId;
  difficulty: UncoveredDifficulty;
  teaser: string;
}

export interface FlowStep {
  id: string;
  stepNumber: number;
  actor: string;
  shortActor?: string;
  title: string;
  shortSummary: string;
  whatHappens: string;
  securityMechanism: string;
  riskAtThisStep: string;
  defenseAtThisStep: string;
  technicalNote?: string;
}

export interface KnowledgeCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UncoveredGuide {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  directAnswer: string;
  category: UncoveredCategoryId;
  difficulty: UncoveredDifficulty;
  readTime: string;
  keywords: string[];
  realWorldScenario: {
    title: string;
    narrative: string;
  };
  whatIsIt: {
    summary: string;
    analogyTitle: string;
    analogyBody: string;
  };
  architectureDisclaimer: string;
  flowSteps: FlowStep[];
  securityMechanisms: Array<{
    title: string;
    detail: string;
  }>;
  attackSurface: Array<{
    title: string;
    detail: string;
  }>;
  realWorldScenarios: Array<{
    title: string;
    outcome: string;
    prevention: string;
  }>;
  defenseMechanisms: Array<{
    title: string;
    detail: string;
    limitation?: string;
  }>;
  practicalExample: {
    title: string;
    summary: string;
    codeSnippet?: string;
  };
  knowledgeCheck: KnowledgeCheckQuestion[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  references: Array<{
    title: string;
    subtitle: string;
    href: string;
  }>;
  relatedLinks: Array<{
    title: string;
    subtitle: string;
    href: string;
    badge: string;
  }>;
}
