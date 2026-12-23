export type SearchCategory =
  | "Basics"
  | "Dictionary"
  | "Learn"
  | "OWASP"
  | "ASVS"
  | "Cases"
  | "Standards"
  | "Diagrams";

export interface SearchIndexItem {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  href: string;
  keywords?: string;
  badge?: string;
}
