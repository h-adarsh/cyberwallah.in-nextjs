import type { KnowledgeCheckQuestion } from "@/data/security-uncovered";

export type RoadmapTrackId = "beginner" | "web-dev" | "it-network" | "ai-llm";

export type RoadmapResourceSection =
  | "Basics"
  | "Lessons"
  | "Uncovered"
  | "OWASP"
  | "Standards"
  | "Cases"
  | "Diagrams"
  | "Dictionary";

export interface RoadmapResource {
  id: string;
  title: string;
  href: string;
  section: RoadmapResourceSection;
  readTimeLabel: string;
}

export type RoadmapQuizQuestion = KnowledgeCheckQuestion;

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  description: string;
  estimatedReadLabel: string;
  competencies: string[];
  resources: RoadmapResource[];
  practiceNote?: string;
  quiz: RoadmapQuizQuestion[];
}

export interface RoadmapTrack {
  id: RoadmapTrackId;
  shortLabel: string;
  title: string;
  subtitle: string;
  iconKey: "graduation-cap" | "code" | "network" | "sparkles";
  skipIf: string;
  paceLabel: string;
  phases: RoadmapPhase[];
}
