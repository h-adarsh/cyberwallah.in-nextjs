import { GLOSSARY_A_M } from "./glossary-a-m.ts";
import { GLOSSARY_AI_DEVSECOPS } from "./glossary-ai-devsecops.ts";
import { GLOSSARY_ALLOT } from "./glossary-allot.ts";
import { GLOSSARY_API_LLM_MOBILE } from "./glossary-api-llm-mobile.ts";
import { GLOSSARY_EXTRA } from "./glossary-extra.ts";
import { GLOSSARY_N_Z } from "./glossary-n-z.ts";
import { GLOSSARY_OWASP } from "./glossary-owasp.ts";
import type {
  AlphabetLetter,
  GlossaryCategory,
  GlossaryTerm,
  TechTag,
} from "../types/glossary.ts";

export const ALPHABET: AlphabetLetter[] = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Networking",
  "Web Security",
  "Cryptography",
  "Threats & Attacks",
  "Access & Cloud",
  "Defense & Operations",
];

export const TECH_TAGS: TechTag[] = [
  "Web Apps",
  "API",
  "LLM / AI",
  "Mobile",
  "Thick Client",
  "Thin Client",
  "Network",
  "Cloud & IAM",
];

const SLUG_TECH_OVERRIDES: Record<string, TechTag[]> = {
  "api-security": ["API", "Web Apps"],
  "bola-idor": ["API", "Web Apps", "Mobile"],
  jwt: ["API", "Web Apps", "Mobile", "Cloud & IAM"],
  "oauth-2": ["API", "Web Apps", "Mobile", "Cloud & IAM", "Thin Client"],
  oidc: ["API", "Web Apps", "Mobile", "Cloud & IAM", "Thin Client"],
  hmac: ["API", "Cloud & IAM"],
  ssrf: ["API", "Web Apps", "Cloud & IAM"],
  "http-https": ["Web Apps", "API", "Network", "Thin Client"],
  "ssl-tls": ["Web Apps", "API", "Network", "Mobile", "Thick Client"],
  "quic-http3": ["Web Apps", "Network", "Mobile"],
  "jailbreaking-and-rooting": ["Mobile"],
  "passkeys-fido2": ["Web Apps", "Mobile", "Cloud & IAM", "Thin Client"],
  chacha20: ["Mobile", "Network", "Web Apps"],
  "evil-twin": ["Network", "Mobile"],
  "smishing-and-vishing": ["Mobile"],
  "zero-click-exploit": ["Mobile"],
  "ai-guardrails": ["LLM / AI", "API"],
  "excessive-agency-llm": ["LLM / AI", "API"],
  "indirect-prompt-injection": ["LLM / AI", "Web Apps"],
  "llm-jailbreaking": ["LLM / AI"],
  "owasp-llm-top-10": ["LLM / AI", "API", "Web Apps"],
  "prompt-injection": ["LLM / AI", "API"],
  "system-prompt-leakage": ["LLM / AI"],
  devsecops: ["Cloud & IAM", "Web Apps", "API"],
  "sast-dast-sca": ["Web Apps", "API", "Mobile", "Thick Client", "Cloud & IAM"],
  "shift-left-right-security": ["Web Apps", "API", "Cloud & IAM"],
  "insecure-deserialization": ["Web Apps", "API", "LLM / AI", "Thick Client"],
  "supply-chain-attack": ["Web Apps", "API", "Cloud & IAM", "LLM / AI", "Thick Client"],
  "waf": ["Web Apps", "API"],
  "load-balancer": ["Web Apps", "API", "Network"],
  "proxy-server": ["Web Apps", "API", "Network", "Thick Client"],
  "xxe": ["Web Apps", "API", "Thick Client"],
  "buffer-overflow": ["Thick Client"],
  "keylogger": ["Thick Client"],
  "rootkit": ["Thick Client"],
  "trojan-horse": ["Thick Client"],
  "edr": ["Thick Client", "Cloud & IAM"],
  "sandbox": ["Thick Client", "Web Apps", "Mobile"],
  "reverse-shell": ["Thick Client", "Network"],
  "privilege-escalation": ["Thick Client", "Cloud & IAM"],
  "sso": ["Thin Client", "Web Apps", "Cloud & IAM"],
  "saml": ["Thin Client", "Web Apps", "Cloud & IAM"],
  "zero-trust": ["Thin Client", "Cloud & IAM", "Network"],
  "vpn": ["Thin Client", "Thick Client", "Network"],
  "session-hijacking": ["Web Apps", "Thin Client"],
  "cookies-security-flags": ["Web Apps", "Thin Client"],
};

function deriveTechTags(term: GlossaryTerm): TechTag[] {
  if (term.techTags && term.techTags.length > 0) {
    return term.techTags;
  }
  const override = SLUG_TECH_OVERRIDES[term.slug];
  if (override) return override;

  switch (term.category) {
    case "Networking":
      return ["Network"];
    case "Web Security":
      return ["Web Apps"];
    case "Access & Cloud":
      return ["Cloud & IAM"];
    case "Cryptography":
      return ["Web Apps", "Network", "API"];
    case "Defense & Operations":
      return ["Cloud & IAM", "Network"];
    case "Threats & Attacks":
      return ["Web Apps", "Network"];
  }
}

const SLUG_OWASP_REFS: Record<string, string> = {
  "broken-access-control": "OWASP Web A01 (2025)",
  "sql-injection": "OWASP Web A05 (2025)",
  "cross-site-scripting": "OWASP Web A05 (2025)",
  "command-injection": "OWASP Web A05 (2025)",
  "vulnerability-cve": "OWASP Web A03 (2025)",
  "authentication-vs-authorization": "OWASP Web A07 (2025)",
  "insecure-deserialization": "OWASP Web A08 (2025)",
  "supply-chain-attack": "OWASP Web A03 (2025) / LLM03",
  "siem": "OWASP Web A09 (2025)",
  "ssrf": "OWASP Web A01 (2025) / API7",
  "bola-idor": "OWASP API1",
  "jwt": "OWASP API2",
  "bopla-mass-assignment": "OWASP API3",
  "api-gateway-security": "OWASP API4",
  "bfla": "OWASP API5",
  "race-condition": "OWASP API6",
  "attack-surface": "OWASP API9",
  "api-security": "OWASP API10",
  "prompt-injection": "OWASP LLM01",
  "indirect-prompt-injection": "OWASP LLM01",
  "sensitive-info-disclosure-llm": "OWASP LLM02",
  "training-data-poisoning": "OWASP LLM04",
  "excessive-agency-llm": "OWASP LLM06",
  "system-prompt-leakage": "OWASP LLM07",
  "rag-poisoning": "OWASP LLM08",
  "model-dos-unbounded-consumption": "OWASP LLM10",
  "android-apk-reverse-engineering": "OWASP Mobile M1 / M7",
  "biometric-auth-bypass": "OWASP Mobile M3",
  "deep-link-hijacking": "OWASP Mobile M4",
  "certificate-pinning": "OWASP Mobile M5",
  "dpdp-act": "OWASP Mobile M6",
  "jailbreaking-and-rooting": "OWASP Mobile M7",
  "insecure-mobile-storage": "OWASP Mobile M9",
};

const RAW_TERMS: GlossaryTerm[] = [
  ...GLOSSARY_A_M,
  ...GLOSSARY_N_Z,
  ...GLOSSARY_EXTRA,
  ...GLOSSARY_AI_DEVSECOPS,
  ...GLOSSARY_API_LLM_MOBILE,
  ...GLOSSARY_OWASP,
  ...GLOSSARY_ALLOT,
];

export const GLOSSARY_TERMS: GlossaryTerm[] = RAW_TERMS.map((item) => ({
  ...item,
  techTags: deriveTechTags(item),
  owaspRef: item.owaspRef ?? SLUG_OWASP_REFS[item.slug],
})).sort((a, b) => a.term.localeCompare(b.term));

const TERM_BY_SLUG = new Map<string, GlossaryTerm>(
  GLOSSARY_TERMS.map((item) => [item.slug, item]),
);

export function getTermBySlug(slug: string): GlossaryTerm | undefined {
  return TERM_BY_SLUG.get(slug);
}

export function getRelatedTerms(term: GlossaryTerm): GlossaryTerm[] {
  const direct = term.relatedSlugs
    .map((slug) => TERM_BY_SLUG.get(slug))
    .filter((item): item is GlossaryTerm => item !== undefined && item.slug !== term.slug);

  const seen = new Set([term.slug, ...direct.map((item) => item.slug)]);
  if (direct.length >= 3) {
    return direct.slice(0, 4);
  }

  const fallback = GLOSSARY_TERMS.filter(
    (candidate) =>
      !seen.has(candidate.slug) &&
      (candidate.category === term.category ||
        candidate.techTags?.some((tag) => term.techTags?.includes(tag))),
  );

  return [...direct, ...fallback].slice(0, 4);
}

export function getNeighborTerms(slug: string): {
  prev: GlossaryTerm | null;
  next: GlossaryTerm | null;
} {
  const index = GLOSSARY_TERMS.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? GLOSSARY_TERMS[index - 1] : null,
    next: index < GLOSSARY_TERMS.length - 1 ? GLOSSARY_TERMS[index + 1] : null,
  };
}
