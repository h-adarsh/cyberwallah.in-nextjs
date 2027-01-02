export type SearchCategory =
  | "Basics"
  | "Dictionary"
  | "Lessons"
  | "OWASP"
  | "ASVS"
  | "Cases"
  | "Standards"
  | "Diagrams"
  | "Uncovered"
  | "Roadmaps";

export interface SearchIndexItem {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  href: string;
  keywords?: string;
  badge?: string;
}
