import type { PlannedTopic, UncoveredCategory } from "./types";

export const UNCOVERED_CATEGORIES: UncoveredCategory[] = [
  {
    id: "everyday-technology",
    name: "Everyday Technology",
    description:
      "How daily digital tools—UPI, OTP, HTTPS, password managers, and banking apps—protect you behind the scenes.",
    examples: "UPI, OTP, HTTPS, Password Managers, Banking Apps",
    image: {
      src: "/images/security-uncovered/everyday-technology.webp",
      alt: "Isometric smartphone with checkmark shield connected to a QR standee, padlock, and bank vault",
    },
  },
  {
    id: "modern-technologies",
    name: "Modern Technologies",
    description:
      "Security architectures behind AI agents, MCP servers, LLMs, and cloud-native workloads.",
    examples: "AI Agents, MCP, LLMs, RAG, Kubernetes",
    image: {
      src: "/images/security-uncovered/modern-technologies.webp",
      alt: "Isometric AI cube connected through a hexagonal permission shield gate to sandboxed tool blocks",
    },
  },
  {
    id: "security-tools",
    name: "Security Tools & Technologies",
    description:
      "Technical defensive controls that inspect traffic, isolate privilege, centralize logs, and stop threats.",
    examples: "WAF, PAM, SIEM, EDR/XDR, IDS/IPS, DLP",
    image: {
      src: "/images/security-uncovered/security-tools.webp",
      alt: "Isometric translucent firewall shield inspecting floating packets in front of a server rack",
    },
  },
  {
    id: "app-infrastructure",
    name: "Applications & Infrastructure",
    description:
      "How core protocols, identity systems, and network services authenticate users and route traffic securely.",
    examples: "APIs, OAuth 2.0, SSO, Active Directory, DNS, TLS",
    image: {
      src: "/images/security-uncovered/app-infrastructure.webp",
      alt: "Isometric web architecture connecting a browser, API gateway ring, padlock bridge, and database stack",
    },
  },
  {
    id: "cyberattacks",
    name: "How Cyberattacks Happen",
    description:
      "Step-by-step mechanics of phishing, ransomware, SQLi, session hijacking, and supply-chain attacks.",
    examples: "Phishing, Ransomware, SQLi, Session Hijacking, Supply Chain",
    image: {
      src: "/images/security-uncovered/cyberattacks.webp",
      alt: "Isometric threat diorama showing a fishing hook, cracked chain crate, and cyan shield deflecting warning cubes",
    },
  },
  {
    id: "security-operations",
    name: "Security Operations",
    description:
      "Human and process workflows used by defenders to investigate alerts, respond to incidents, and verify posture.",
    examples: "SOC Investigation, Incident Response, VAPT, Zero Trust",
    image: {
      src: "/images/security-uncovered/security-operations.webp",
      alt: "Isometric security operations desk with radar monitors, headset, magnifying glass, and checkmark clipboard",
    },
  },
];

export const PLANNED_TOPICS: PlannedTopic[] = [
  {
    title: "How Phishing & Credential Theft Work",
    category: "cyberattacks",
    difficulty: "Beginner",
    teaser:
      "Lookalike domains, token-stealing proxy kits, and how MFA bypasses actually happen.",
  },
  {
    title: "How Ransomware Spreads & Encrypts Systems",
    category: "cyberattacks",
    difficulty: "Intermediate",
    teaser:
      "Initial access, lateral movement, shadow-copy deletion, and why immutable backups matter.",
  },
  {
    title: "How PAM (Privileged Access Management) Works",
    category: "security-tools",
    difficulty: "Intermediate",
    teaser:
      "Just-in-time elevation, credential vaulting, and session recording for admin accounts.",
  },
  {
    title: "How a SOC Detects & Responds to an Alert",
    category: "security-operations",
    difficulty: "Beginner",
    teaser:
      "From raw endpoint/cloud telemetry to triage, containment, and post-incident lessons.",
  },
  {
    title: "How SIEM Works Behind the Scenes",
    category: "security-tools",
    difficulty: "Intermediate",
    teaser:
      "Log ingestion, normalization, correlation rules, and false-positive tuning.",
  },
  {
    title: "How EDR & XDR Stop Endpoint Threats",
    category: "security-tools",
    difficulty: "Intermediate",
    teaser:
      "Kernel telemetry, behavioral detection, process isolation, and cross-layer correlation.",
  },
  {
    title: "How OAuth 2.0 & Access Tokens Work",
    category: "app-infrastructure",
    difficulty: "Intermediate",
    teaser:
      "Authorization codes, PKCE, scopes, refresh tokens, and common token-hijack traps.",
  },
  {
    title: "How HTTPS & TLS Keep Your Browser Safe",
    category: "app-infrastructure",
    difficulty: "Beginner",
    teaser:
      "Certificates, key exchange, symmetric encryption, and why public Wi-Fi cannot read payloads.",
  },
  {
    title: "How Zero Trust Architecture Works",
    category: "security-operations",
    difficulty: "Intermediate",
    teaser:
      "Never trust, always verify: identity-aware access, device posture, and microsegmentation.",
  },
];
