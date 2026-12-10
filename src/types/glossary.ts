export type GlossaryCategory =
  | "Networking"
  | "Web Security"
  | "Cryptography"
  | "Threats & Attacks"
  | "Access & Cloud"
  | "Defense & Operations";

export type GlossaryLevel = "Beginner" | "Core Exam" | "Intermediate";

export type TechTag =
  | "Web Apps"
  | "API"
  | "LLM / AI"
  | "Mobile"
  | "Thick Client"
  | "Thin Client"
  | "Network"
  | "Cloud & IAM";

export type DiagramId =
  | "cia-triad"
  | "osi-model"
  | "tcp-handshake"
  | "dns-resolution"
  | "tls-handshake"
  | "firewall-dmz"
  | "symmetric-vs-asymmetric"
  | "hashing-salting"
  | "sqli-defense"
  | "mitm-vs-vpn"
  | "xss-flow"
  | "zero-trust"
  | "api-security-flow"
  | "llm-guardrails-flow"
  | "mobile-ssl-pinning"
  | "owasp-vapt-workflow";

export type AlphabetLetter =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L"
  | "M"
  | "N"
  | "O"
  | "P"
  | "Q"
  | "R"
  | "S"
  | "T"
  | "U"
  | "V"
  | "W"
  | "X"
  | "Y"
  | "Z";

export interface GlossaryTerm {
  slug: string;
  term: string;
  acronym?: string;
  fullForm?: string;
  letter: AlphabetLetter;
  category: GlossaryCategory;
  level: GlossaryLevel;
  plainEnglish: string;
  technicalDefinition: string;
  realWorldExample: string;
  realWorldUseCase: string;
  examTip: string;
  commandSnippet?: {
    label: string;
    code: string;
  };
  techTags?: TechTag[];
  owaspRef?: string;
  diagramId?: DiagramId;
  relatedSlugs: string[];
}

export interface DiagramMeta {
  id: DiagramId;
  title: string;
  subtitle: string;
  category: GlossaryCategory;
  howToRead: string[];
  primaryTermSlug: string;
}
