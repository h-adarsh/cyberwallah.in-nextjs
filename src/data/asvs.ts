import { ASVS_SECTIONS_V1_V5 } from "@/data/asvs-chapters-1";
import { ASVS_SECTIONS_V6_V10 } from "@/data/asvs-chapters-2";
import { ASVS_SECTIONS_V11_V14 } from "@/data/asvs-chapters-3";
import { ASVS_SECTIONS_V15_V17 } from "@/data/asvs-chapters-4";

export const ASVS_VERSION = "5.0.0";
export const ASVS_RELEASE_DATE = "May 2025";

export type AsvsLevel = 1 | 2 | 3;

export type AsvsChapterGroup =
  | "data-frontend"
  | "identity-access"
  | "crypto-infra"
  | "engineering-realtime";

export interface AsvsRequirement {
  id: string;
  ref: string;
  level: AsvsLevel;
  summary: string;
  howToVerify: string;
  isDocumentation?: boolean;
  tags?: string[];
}

export interface AsvsSection {
  code: string;
  title: string;
  summary: string;
  requirements: AsvsRequirement[];
}

export interface AsvsCrossLink {
  label: string;
  href: string;
}

export interface AsvsChapter {
  slug: string;
  code: string;
  title: string;
  group: AsvsChapterGroup;
  controlObjective: string;
  applicabilityNote: string;
  importPending?: boolean;
  relatedBasicsLinks: AsvsCrossLink[];
  relatedOwaspLinks: AsvsCrossLink[];
  relatedDictionarySlugs: string[];
  sections: AsvsSection[];
}

export function formatAsvsRef(id: string): string {
  const clean = id.replace(/^v/i, "").replace(/^5\.0\.0-/, "");
  return `v5.0.0-${clean}`;
}

export const ASVS_CHAPTER_GROUPS: {
  id: AsvsChapterGroup;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "data-frontend",
    title: "Data, Validation & Frontend (V1–V5)",
    subtitle:
      "Input/output boundaries, encoding, business rules, browser headers, APIs, and safe file handling.",
  },
  {
    id: "identity-access",
    title: "Identity, Tokens & Access (V6–V10)",
    subtitle:
      "Authentication, session lifecycle, fine-grained authorization, JWT verification, and OAuth/OIDC security.",
  },
  {
    id: "crypto-infra",
    title: "Cryptography, Transport & Data (V11–V14)",
    subtitle:
      "Appendix C cryptography, TLS/mTLS transport, secrets vaults, hardening, and client/server privacy.",
  },
  {
    id: "engineering-realtime",
    title: "Architecture, Telemetry & WebRTC (V15–V17)",
    subtitle:
      "Supply chain, defensive coding, concurrency, structured security logging, error handling, and WebRTC.",
  },
];

export const ASVS_V4_TO_V5_CHANGES: {
  title: string;
  detail: string;
}[] = [
  {
    title: "Leaner, Risk-Driven Level 1 (70 vs. 128 Controls)",
    detail:
      "L1 dropped from 128 / 278 (46%) in v4.0.3 to 70 / 345 (20%) in v5.0.0—prioritizing real risk reduction and implementation effort over black-box testability (only 11 of 286 v4.0.3 items stayed completely unchanged).",
  },
  {
    title: "Old V1 Architecture Split Into `.1` Documentation Sections",
    detail:
      "The monolithic v4 Architecture chapter was retired—each domain now starts with explicit `.1` Documented Security Decisions inside its chapter.",
  },
  {
    title: "5 Split & Dedicated Modern Chapters",
    detail:
      "Added focused chapters for V3 (Web Frontend Security), V9 (Self-contained Tokens), V10 (OAuth and OIDC), V15 (Secure Coding and Architecture), and V17 (WebRTC).",
  },
  {
    title: "Validation Unified With Business Logic (V2)",
    detail:
      "Input validation rules and multi-step business logic integrity live side by side in V2, while encoding/sanitization take focus in V1.",
  },
  {
    title: "Cleaner Schema: Numeric `1 / 2 / 3` & CRE Direction",
    detail:
      "Replaced checkmark matrices with explicit numeric levels `1 / 2 / 3` and dropped inline CWE/NIST mappings in favor of OWASP CRE.",
  },
  {
    title: "Normative Appendix C Crypto & New Web/API Threats",
    detail:
      "Clarified Approved / Legacy / Disallowed primitives (including Argon2id, Ed25519, DPoP, PAR, PQC roadmaps, Fetch Metadata, COOP, and HTTP/2+ smuggling).",
  },
];

export const ASVS_VS_TOP10_ROWS: {
  dimension: string;
  asvs: string;
  top10: string;
}[] = [
  {
    dimension: "Primary Purpose",
    asvs: "Detailed engineering and VAPT verification standard with 345 testable security requirements.",
    top10: "Executive awareness ranking of the 10 most critical application vulnerability categories.",
  },
  {
    dimension: "Format & Structure",
    asvs: "17 chapters, 80 sections, and numbered L1 / L2 / L3 controls (`v5.0.0-x.y.z`).",
    top10: "10 broad risk buckets (e.g., A01 Broken Access Control, A05 Injection) updated every ~4 years.",
  },
  {
    dimension: "Target Audience",
    asvs: "Security engineers, architects, QA automation, and penetration testers writing or auditing code.",
    top10: "Product leaders, developers new to security, and compliance overviews seeking common vocabulary.",
  },
  {
    dimension: "Best Used For",
    asvs: "Sprint acceptance criteria, secure design reviews, compliance baselines, and structured VAPT checklists.",
    top10: "Training teams, executive risk alignment, and scoping high-level threat awareness.",
  },
];

const CHAPTER_METADATA: Omit<AsvsChapter, "sections">[] = [
  {
    slug: "v1",
    code: "V1",
    title: "Encoding and Sanitization",
    group: "data-frontend",
    controlObjective:
      "Keep untrusted bytes from breaking interpreter structure across HTML, SQL, OS commands, XML, SSRF targets, templates, and native memory.",
    applicabilityNote:
      "Applies to virtually every application; skip V1.4 if your backend runs strictly in memory-safe managed runtimes without native bindings.",
    relatedBasicsLinks: [
      { label: "Encoding vs. Hashing vs. Encryption", href: "/basics/security/encoding-hashing-encryption" },
      { label: "Common Network & Web Attacks", href: "/basics/networks/common-network-attacks" },
    ],
    relatedOwaspLinks: [
      { label: "Web A05: Injection", href: "/owasp/web/a05" },
      { label: "Web A01: SSRF & Access Control", href: "/owasp/web/a01" },
    ],
    relatedDictionarySlugs: [
      "sql-injection",
      "cross-site-scripting",
      "ssrf",
      "command-injection",
      "xxe",
      "insecure-deserialization",
    ],
  },
  {
    slug: "v2",
    code: "V2",
    title: "Validation and Business Logic",
    group: "data-frontend",
    controlObjective:
      "Enforce positive allowlists on trusted servers and protect multi-step flows, finite resources, and automated endpoints from abuse.",
    applicabilityNote:
      "Mandatory across all interactive web apps, APIs, checkout/booking flows, and public forms.",
    relatedBasicsLinks: [
      { label: "CWE, CVE & CVSS", href: "/basics/security/cwe-cve-cvss" },
      { label: "Defense in Depth", href: "/basics/security/defense-in-depth" },
    ],
    relatedOwaspLinks: [
      { label: "Web A06: Insecure Design", href: "/owasp/web/a06" },
      { label: "API4: Unrestricted Resource Consumption", href: "/owasp/api/api4" },
    ],
    relatedDictionarySlugs: ["race-condition", "access-control", "waf"],
  },
  {
    slug: "v3",
    code: "V3",
    title: "Web Frontend Security",
    group: "data-frontend",
    controlObjective:
      "Protect browsers using hardened `__Host-` cookies, CSP, HSTS, CORS allowlists, Fetch Metadata, COOP, and Subresource Integrity.",
    applicabilityNote:
      "Skip or scope down only if your system is a pure machine-to-machine backend API with zero browser UI or HTML/cookie delivery.",
    relatedBasicsLinks: [
      { label: "Safe Browsing Basics", href: "/basics/security/safe-browsing-basics" },
      { label: "Cookies & Sessions", href: "/basics/networks/cookies-and-sessions" },
    ],
    relatedOwaspLinks: [
      { label: "Web A02: Security Misconfiguration", href: "/owasp/web/a02" },
      { label: "Web A05: XSS & Injection", href: "/owasp/web/a05" },
    ],
    relatedDictionarySlugs: [
      "cookies-security-flags",
      "cors",
      "csrf",
      "clickjacking",
      "cross-site-scripting",
    ],
  },
  {
    slug: "v4",
    code: "V4",
    title: "API and Web Service",
    group: "data-frontend",
    controlObjective:
      "Lock down REST, GraphQL, and WebSocket services against request smuggling, CRLF injection, oversized queries, and unencrypted channels.",
    applicabilityNote:
      "Apply V4.1–V4.2 universally; apply V4.3 only when exposing GraphQL and V4.4 only when using WebSockets.",
    relatedBasicsLinks: [
      { label: "HTTP vs. HTTPS", href: "/basics/networks/http-vs-https" },
      { label: "Ports & Sockets", href: "/basics/networks/ports-and-sockets" },
    ],
    relatedOwaspLinks: [
      { label: "API Security Top 10", href: "/owasp/api" },
      { label: "API8: Security Misconfiguration", href: "/owasp/api/api8" },
    ],
    relatedDictionarySlugs: ["graphql-security", "cors", "ssl-tls", "port-and-socket"],
  },
  {
    slug: "v5",
    code: "V5",
    title: "File Handling",
    group: "data-frontend",
    controlObjective:
      "Accept, store, scan, and serve untrusted uploads safely without allowing web-shell execution, zip bombs, path traversal, or pixel floods.",
    applicabilityNote:
      "Applicable whenever users, partners, or external integrations upload or download files, archives, or media.",
    relatedBasicsLinks: [
      { label: "Malware Types", href: "/basics/security/malware-types" },
      { label: "Defense in Depth", href: "/basics/security/defense-in-depth" },
    ],
    relatedOwaspLinks: [
      { label: "Web A01: Path Traversal & Access Control", href: "/owasp/web/a01" },
      { label: "Web A06: Insecure Design", href: "/owasp/web/a06" },
    ],
    relatedDictionarySlugs: ["file-inclusion", "ssrf", "waf"],
  },
  {
    slug: "v6",
    code: "V6",
    title: "Authentication",
    group: "identity-access",
    controlObjective:
      "Pair modern password policies and breach checks with brute-force throttling, strong MFA, safe recovery, and federated IdP validation.",
    applicabilityNote:
      "Applies to any human login or federated SSO surface; apply V6.6–V6.8 selectively per supported MFA and IdP protocols.",
    relatedBasicsLinks: [
      { label: "Password Managers & 2FA", href: "/basics/security/password-managers-2fa" },
      { label: "AuthN vs. AuthZ", href: "/basics/security/authn-vs-authz" },
    ],
    relatedOwaspLinks: [
      { label: "Web A07: Authentication Failures", href: "/owasp/web/a07" },
      { label: "API2: Broken Authentication", href: "/owasp/api/api2" },
    ],
    relatedDictionarySlugs: ["mfa", "brute-force-attack", "credential-stuffing"],
  },
  {
    slug: "v7",
    code: "V7",
    title: "Session Management",
    group: "identity-access",
    controlObjective:
      "Issue unpredictable high-entropy session credentials on the backend, enforce idle/max TTLs, rotate on login, and truly revoke on logout or compromise.",
    applicabilityNote:
      "Required for stateful cookies and reference-token sessions; self-contained JWT checks complement this chapter in V9.",
    relatedBasicsLinks: [
      { label: "Sessions vs. Tokens (JWT)", href: "/basics/security/sessions-vs-tokens-jwt" },
      { label: "Cookies & Sessions", href: "/basics/networks/cookies-and-sessions" },
    ],
    relatedOwaspLinks: [
      { label: "Web A07: Authentication Failures", href: "/owasp/web/a07" },
      { label: "API2: Broken Authentication", href: "/owasp/api/api2" },
    ],
    relatedDictionarySlugs: ["session-hijacking", "session-fixation", "cookies-security-flags"],
  },
  {
    slug: "v8",
    code: "V8",
    title: "Authorization",
    group: "identity-access",
    controlObjective:
      "Enforce server-side function, object (anti-IDOR/BOLA), field (anti-BOPLA), multi-tenant, and Zero-Trust adaptive access controls.",
    applicabilityNote:
      "Universal across multi-user, multi-role, and multi-tenant APIs and web portals.",
    relatedBasicsLinks: [
      { label: "Permissions & Roles (Least Privilege)", href: "/basics/security/permissions-and-roles" },
      { label: "Zero Trust Basics", href: "/basics/security/zero-trust-basics" },
    ],
    relatedOwaspLinks: [
      { label: "Web A01: Broken Access Control", href: "/owasp/web/a01" },
      { label: "API1: Broken Object Level Authorization", href: "/owasp/api/api1" },
    ],
    relatedDictionarySlugs: [
      "access-control",
      "bola-idor",
      "broken-access-control",
      "rbac",
    ],
  },
  {
    slug: "v9",
    code: "V9",
    title: "Self-contained Tokens",
    group: "identity-access",
    controlObjective:
      "Prevent forged or replayed JWT/JWS/PASETO tokens by pinning algorithms, trusted key sources (`jku`/`x5u`), `typ`, `exp`/`nbf`, and `aud`.",
    applicabilityNote:
      "Applies wherever signed or encrypted self-contained tokens (JWTs, ID tokens, webhook assertions) cross boundaries.",
    relatedBasicsLinks: [
      { label: "Sessions vs. Tokens (JWT)", href: "/basics/security/sessions-vs-tokens-jwt" },
      { label: "DPDPA Module 3: App Tokens", href: "/basics/security/sessions-vs-tokens-jwt" },
    ],
    relatedOwaspLinks: [
      { label: "Web A04: Cryptographic Failures", href: "/owasp/web/a04" },
      { label: "API2: Broken Authentication", href: "/owasp/api/api2" },
    ],
    relatedDictionarySlugs: ["jwt", "digital-signature", "cryptographic-failures"],
  },
  {
    slug: "v10",
    code: "V10",
    title: "OAuth and OIDC",
    group: "identity-access",
    controlObjective:
      "Harden OAuth 2.0 / OIDC clients, resource servers, and authorization servers with PKCE, exact redirect allowlists, PAR, DPoP/mTLS, and clear consent.",
    applicabilityNote:
      "Apply client (`V10.2`/`V10.5`), API (`V10.3`), or AS/OP (`V10.4`/`V10.6`–`V10.7`) sections matching the roles your software actually implements.",
    relatedBasicsLinks: [
      { label: "AuthN vs. AuthZ", href: "/basics/security/authn-vs-authz" },
      { label: "DPDPA Consent & Rights", href: "/basics/dpdpa/notice-consent-rights-duties" },
    ],
    relatedOwaspLinks: [
      { label: "API2: Broken Authentication", href: "/owasp/api/api2" },
      { label: "Web A07: Authentication Failures", href: "/owasp/web/a07" },
    ],
    relatedDictionarySlugs: ["oauth-2", "oidc", "csrf", "jwt"],
  },
  {
    slug: "v11",
    code: "V11",
    title: "Cryptography",
    group: "crypto-infra",
    controlObjective:
      "Apply Appendix C approved ciphers, AEAD modes, >= 128-bit keys, Argon2id/scrypt/bcrypt KDFs, >= 128-bit CSPRNGs, constant-time ops, and PQC plans.",
    applicabilityNote:
      "Pairs directly with the normative Appendix C Crypto Table; skip V11.7 unless operating high-assurance L3 confidential-compute workloads.",
    relatedBasicsLinks: [
      { label: "Encryption Basics", href: "/basics/networks/encryption-basics" },
      { label: "Rule 6 Practical Security", href: "/basics/dpdpa/practical-security-engineering" },
    ],
    relatedOwaspLinks: [
      { label: "Web A04: Cryptographic Failures", href: "/owasp/web/a04" },
      { label: "Web A08: Data Integrity Failures", href: "/owasp/web/a08" },
    ],
    relatedDictionarySlugs: [
      "encryption",
      "hashing",
      "kdf",
      "salting",
      "quantum-safe-cryptography",
      "cryptographic-failures",
    ],
  },
  {
    slug: "v12",
    code: "V12",
    title: "Secure Communication",
    group: "crypto-infra",
    controlObjective:
      "Enforce TLS 1.2/1.3 everywhere—both browser-facing HTTPS and service-to-service mTLS/DB links—with strict cert validation.",
    applicabilityNote:
      "Universal across edge ingress and internal microservice/database links.",
    relatedBasicsLinks: [
      { label: "HTTP vs. HTTPS", href: "/basics/networks/http-vs-https" },
      { label: "Proxies & VPNs", href: "/basics/networks/proxies-and-vpns" },
    ],
    relatedOwaspLinks: [
      { label: "Web A04: Cryptographic Failures", href: "/owasp/web/a04" },
      { label: "Web A02: Security Misconfiguration", href: "/owasp/web/a02" },
    ],
    relatedDictionarySlugs: ["ssl-tls", "http-https", "pki"],
  },
  {
    slug: "v13",
    code: "V13",
    title: "Configuration",
    group: "crypto-infra",
    controlObjective:
      "Eliminate hardcoded secrets and exposed `.git`/debug info, lock backend egress allowlists, use short-lived service auth, and bound connection pools.",
    applicabilityNote:
      "Critical for cloud deployments, CI/CD secrets pipelines, reverse proxies, and Kubernetes workloads.",
    relatedBasicsLinks: [
      { label: "Cloud & Data Privacy", href: "/basics/security/cloud-and-data-privacy" },
      { label: "Updates & Patching", href: "/basics/security/updates-and-patching" },
    ],
    relatedOwaspLinks: [
      { label: "Web A02: Security Misconfiguration", href: "/owasp/web/a02" },
      { label: "CI/CD Sec Top 10", href: "/owasp/cicd" },
    ],
    relatedDictionarySlugs: ["ssrf", "access-control"],
  },
  {
    slug: "v14",
    code: "V14",
    title: "Data Protection",
    group: "crypto-infra",
    controlObjective:
      "Classify PII/secrets, keep tokens out of URLs and browser Web Storage, stop Web Cache Deception, strip upload EXIF, and automate retention deletion.",
    applicabilityNote:
      "Supports direct alignment with India DPDP Act 2023 / Rules 2025, GDPR, and PCI minimization controls.",
    relatedBasicsLinks: [
      { label: "Cloud & Data Privacy", href: "/basics/security/cloud-and-data-privacy" },
      { label: "DPDPA Practical Security", href: "/basics/dpdpa/practical-security-engineering" },
    ],
    relatedOwaspLinks: [
      { label: "Web A04: Cryptographic Failures", href: "/owasp/web/a04" },
      { label: "API3: Broken Object Property Auth", href: "/owasp/api/api3" },
    ],
    relatedDictionarySlugs: ["cookies-security-flags", "encryption"],
  },
  {
    slug: "v15",
    code: "V15",
    title: "Secure Coding and Architecture",
    group: "engineering-realtime",
    controlObjective:
      "Track SBOMs and dependency SLAs, defeat dependency confusion, sandbox risky parsers, block mass assignment/prototype pollution, and guard concurrency.",
    applicabilityNote:
      "Skip V15.4 only for purely single-threaded request workers sharing zero mutable state or file/DB race windows.",
    relatedBasicsLinks: [
      { label: "Updates & Patching", href: "/basics/security/updates-and-patching" },
      { label: "Defense in Depth", href: "/basics/security/defense-in-depth" },
    ],
    relatedOwaspLinks: [
      { label: "Web A03: Software Supply Chain", href: "/owasp/web/a03" },
      { label: "CI/CD Top 10", href: "/owasp/cicd" },
    ],
    relatedDictionarySlugs: ["supply-chain-attack", "race-condition", "ssrf"],
  },
  {
    slug: "v16",
    code: "V16",
    title: "Security Logging and Error Handling",
    group: "engineering-realtime",
    controlObjective:
      "Emit structured UTC audit logs with redacted secrets, block log injection, protect central WORM log sinks, and fail closed without stack leaks.",
    applicabilityNote:
      "Mandatory for breach triage, SIEM detection, CERT-In 6-hr timelines, and DPDPA Rule 6 1-year audit logging.",
    relatedBasicsLinks: [
      { label: "Incident Response Steps", href: "/basics/security/incident-response-steps" },
      { label: "DPDPA Breach Clocks", href: "/basics/dpdpa/enforcement-breach-penalties" },
    ],
    relatedOwaspLinks: [
      { label: "Web A09: Security Logging Failures", href: "/owasp/web/a09" },
      { label: "Web A10: Mishandling Conditions", href: "/owasp/web/a10" },
    ],
    relatedDictionarySlugs: ["siem", "encryption"],
  },
  {
    slug: "v17",
    code: "V17",
    title: "WebRTC",
    group: "engineering-realtime",
    controlObjective:
      "Prevent TURN SSRF into internal networks, verify SRTP tags and SDP DTLS fingerprints, resist packet floods, and harden signaling parsers.",
    applicabilityNote:
      "Applies to organizations building or self-hosting TURN, SFU/MCU media, or signaling servers; does not apply if you rely solely on CPaaS SDKs/APIs (and V17.2 excludes pure peer-to-peer browser media).",
    relatedBasicsLinks: [
      { label: "TCP vs. UDP", href: "/basics/networks/tcp-vs-udp" },
      { label: "Firewalls Explained", href: "/basics/networks/firewalls-explained" },
    ],
    relatedOwaspLinks: [
      { label: "Web A02: Security Misconfiguration", href: "/owasp/web/a02" },
      { label: "API4: Resource Consumption", href: "/owasp/api/api4" },
    ],
    relatedDictionarySlugs: ["ssrf", "port-and-socket", "ssl-tls"],
  },
];

const ALL_SECTIONS_BY_SLUG: Record<string, AsvsSection[]> = {
  ...ASVS_SECTIONS_V1_V5,
  ...ASVS_SECTIONS_V6_V10,
  ...ASVS_SECTIONS_V11_V14,
  ...ASVS_SECTIONS_V15_V17,
};

export const ASVS_CHAPTERS: AsvsChapter[] = CHAPTER_METADATA.map((meta) => ({
  ...meta,
  sections: ALL_SECTIONS_BY_SLUG[meta.slug] ?? [],
}));

export const ASVS_STATS = (() => {
  let totalRequirements = 0;
  let totalSections = 0;
  let level1Count = 0;
  let level2Count = 0;
  let level3Count = 0;

  for (const ch of ASVS_CHAPTERS) {
    totalSections += ch.sections.length;
    for (const sec of ch.sections) {
      for (const req of sec.requirements) {
        totalRequirements += 1;
        if (req.level === 1) level1Count += 1;
        else if (req.level === 2) level2Count += 1;
        else level3Count += 1;
      }
    }
  }

  return {
    totalChapters: ASVS_CHAPTERS.length,
    totalSections,
    totalRequirements,
    level1Count,
    level2OnlyCount: level2Count,
    level2CumulativeCount: level1Count + level2Count,
    level3OnlyCount: level3Count,
  };
})();

export function getAsvsChapterBySlug(slug: string): AsvsChapter | undefined {
  return ASVS_CHAPTERS.find((chapter) => chapter.slug === slug.toLowerCase());
}
