export interface OwaspApiRiskRating {
  exploitability: string;
  prevalence: string;
  detectability: string;
  technicalImpact: string;
}

export interface OwaspApiScenario {
  title: string;
  description: string;
  codeBlock?: string;
}

export interface OwaspApiRisk {
  rank: number;
  code: string;
  slug: string;
  title: string;
  oneLine: string;
  mainFix: string;
  riskRating: OwaspApiRiskRating;
  threatAgentsNote: string;
  weaknessNote: string;
  technicalImpactNote: string;
  isVulnerableChecklist: string[];
  attackScenarios: OwaspApiScenario[];
  howToPrevent: string[];
  cwes: string[];
  relatedGlossarySlugs: string[];
}

export const OWASP_API_OVERVIEW = {
  edition: "OWASP API Security Top 10 (Latest · 2023 Edition)",
  whySeparate:
    "Modern mobile apps, SPAs, SaaS platforms, IoT devices, and microservices expose structured JSON/GraphQL endpoints directly. APIs expose application logic and PII by design—so an API-specific Top 10 focuses on object/property authorization, rate limits, inventory, and external API trust.",
  developerNextSteps: [
    {
      area: "Education",
      detail:
        "Practice testing APIs hands-on with intentionally vulnerable labs like OWASP crAPI (Completely Ridiculous API) and DevSlop Pixi.",
    },
    {
      area: "Security Requirements",
      detail:
        "Define baseline API authentication, authorization, and validation requirements early using OWASP ASVS.",
    },
    {
      area: "Security Architecture",
      detail:
        "Follow OWASP REST Security and REST Assessment Cheat Sheets during schema & gateway design.",
    },
    {
      area: "DevSecOps Automation",
      detail:
        "Pair continuous SAST/DAST/schema fuzzing with automated OpenAPI generation inside CI/CD pipelines.",
    },
  ],
};

export const OWASP_API_2023_RISKS: OwaspApiRisk[] = [
  {
    rank: 1,
    code: "API1",
    slug: "api1",
    title: "Broken Object Level Authorization (BOLA)",
    oneLine:
      "Changing an object ID in an API URL, header, or body lets attackers read or modify another user's records.",
    mainFix:
      "Check object ownership on the server for every single function handling a client-supplied ID.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Widespread (3)",
      detectability: "Average (2)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "Attackers manipulate object IDs in requests because API servers do not hold UI state and rely on client-sent IDs.",
    weaknessNote:
      "Most common & impactful API flaw—developers build auth infrastructure but forget per-object checks inside specific endpoints.",
    technicalImpactNote:
      "Unauthorized data disclosure, data tampering/deletion, or full account takeover.",
    isVulnerableChecklist: [
      "An API endpoint receives an object ID (in URL path, query, header, or JSON body) and accesses database records without verifying the logged-in user owns or has rights to that object.",
      "Automated scanners rarely catch BOLA without understanding multi-user business roles.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Enumerating Hosted Shop Revenue JSON",
        description:
          "Inspecting browser traffic reveals `/shops/{shopName}/revenue_data.json`. Using another listing API to collect all shop names, an attacker scripts `{shopName}` replacement and scrapes sales revenue of thousands of stores.",
        codeBlock: `GET /shops/{shopName}/revenue_data.json`,
      },
      {
        title: "Scenario #2 — Manipulating Custom User Header on Wearable API",
        description:
          "Monitoring mobile traffic shows an HTTP `PATCH` call carrying `X-User-Id: 54796`. Replacing `54796` with `54795` returns `200 OK` and overwrites another user's account.",
        codeBlock: `PATCH /api/v1/account\nX-User-Id: 54795`,
      },
    ],
    howToPrevent: [
      "Implement a proper server-side authorization check relying on user policies and ownership on every database access using a client-supplied ID.",
      "Prefer random, unpredictable UUID/GUID identifiers as defense-in-depth (never as a replacement for auth checks).",
      "Write automated multi-user authorization integration tests covering cross-tenant/cross-user access.",
    ],
    cwes: [
      "CWE-284: Improper Access Control",
      "CWE-285: Improper Authorization",
      "CWE-639: Authorization Bypass Through User-Controlled Key",
    ],
    relatedGlossarySlugs: ["bola-idor", "broken-access-control", "api-security", "rbac"],
  },
  {
    rank: 2,
    code: "API2",
    slug: "api2",
    title: "Broken Authentication",
    oneLine:
      "Weak login, OTP brute-forcing, credential stuffing, or broken JWT verification lets attackers take over accounts.",
    mainFix:
      "Use standard MFA/JWT verification, enforce strict rate limits on login & reset flows, never trust unsigned tokens.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Common (2)",
      detectability: "Average (2)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "Authentication endpoints are exposed publicly to everyone, making them easy high-volume targets.",
    weaknessNote:
      "Teams treat forgot-password flows loosely, skip strict throttling, or misconfigure JWT signatures and token expiry.",
    technicalImpactNote:
      "Attackers hijack victim accounts, read private data, and execute financial transactions.",
    isVulnerableChecklist: [
      "Permits credential stuffing or unlimited brute-force login/OTP attempts without lockout or CAPTCHA.",
      "Accepts weak passwords, sends tokens/passwords in URLs, or fails to validate token signatures/expiration (`alg: none`).",
      "Uses plain text, weakly hashed passwords, or weak encryption/signing keys.",
      "Treats password-reset endpoints more weakly than main `/login` endpoints.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Password Oracle via Credential Stuffing",
        description:
          "Without automated anti-credential-stuffing defenses, attackers test breached email/password pairs at scale to identify valid user accounts.",
      },
      {
        title: "Scenario #2 — Brute-Forcing 6-Digit SMS Reset Codes",
        description:
          "Attacker triggers `POST /api/system/verification-codes`, then runs a multi-threaded script against `/api/system/verification-codes/{smsToken}` with no rate limit—cracking the 6-digit OTP in minutes.",
        codeBlock: `POST /api/system/verification-codes\nGET  /api/system/verification-codes/000001 .. 999999`,
      },
    ],
    howToPrevent: [
      "Inventory ALL authentication flows (web, mobile, OAuth, one-click magic links) and treat password reset identically to login for rate limits.",
      "Enforce multi-factor authentication (MFA), account lockouts, strict anti-brute-force throttling, and breached-password checks.",
      "Validate JWT signatures (`RS256`/`EdDSA`), reject `alg: none`, verify expiration, and never confuse API keys with user authentication.",
    ],
    cwes: [
      "CWE-287: Improper Authentication",
      "CWE-798: Use of Hard-coded Credentials",
      "CWE-307: Excessive Authentication Attempts",
    ],
    relatedGlossarySlugs: ["jwt", "authentication-vs-authorization", "credential-stuffing", "mfa"],
  },
  {
    rank: 3,
    code: "API3",
    slug: "api3",
    title: "Broken Object Property Level Authorization (BOPLA)",
    oneLine:
      "APIs either leak sensitive hidden fields in JSON responses (Excessive Data Exposure) or let users overwrite protected fields like `is_admin` / `credit_balance` (Mass Assignment).",
    mainFix:
      "Explicitly pick allowed response properties (never raw `toJSON()`) and strictly allowlist writable input fields with schemas/DTOs.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Common (2)",
      detectability: "Average (2)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "Attackers inspect raw API JSON traffic in proxy tools and tamper with extra model attributes.",
    weaknessNote:
      "Generic serialization (`toJSON()`) exposes internal fields relying on UI hiding, while ORM auto-binding lets requests overwrite protected properties.",
    technicalImpactNote:
      "Sensitive PII/token leakage, privilege escalation (`is_admin`), financial tampering, or command injection.",
    isVulnerableChecklist: [
      "Endpoints return full database objects (`User.toJSON()`) trusting the frontend UI to hide fields like `live_access_token` or PII.",
      "Endpoints bind raw client JSON straight into internal DB models without allowlisting editable properties (allowing `is_admin`, `credit_balance`, etc.).",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Excessive Data Exposure via Surveillance & Comments APIs",
        description:
          "Mobile UI shows only authorized cameras, but `/api/sites/111/cameras` returns every camera in the facility including `live_access_token`. Similarly `/comments` serializes the full author `User` object with PII.",
        codeBlock: `{"id":"xxx","live_access_token":"xxxx-bbbbb","building_id":"yyy"}`,
      },
      {
        title: "Scenario #2 — Mass Assignment Wallet Credit Tampering",
        description:
          "`GET /api/v1/users/me` reveals `credit_balance: 10`. Attacker replays `PUT /api/v1/users/me` injecting `\"credit_balance\": 99999` and receives free credits without paying.",
        codeBlock: `PUT /api/v1/users/me\n{"user_name":"attacker","age":60,"credit_balance":99999}`,
      },
    ],
    howToPrevent: [
      "Never rely on client apps to filter sensitive data—explicitly select public response fields (avoid generic `toJSON()` / `to_string()`).",
      "Disable automatic ORM property binding; explicitly allowlist client-editable properties per role and enforce strict response & request JSON schemas.",
      "Separate read/write DTOs for permission fields (`is_admin`), process fields (`credit_balance`), and internal fields.",
    ],
    cwes: [
      "CWE-213: Exposure of Sensitive Information Due to Incompatible Policies",
      "CWE-915: Improperly Controlled Modification of Dynamically-Determined Object Attributes",
    ],
    relatedGlossarySlugs: ["bopla-mass-assignment", "pii", "api-security", "data-loss-prevention"],
  },
  {
    rank: 4,
    code: "API4",
    slug: "api4",
    title: "Unrestricted Resource Consumption",
    oneLine:
      "Missing rate limits, unbounded pagination (`size=200000`), or huge file uploads crash servers or rack up cloud/SMS bills.",
    mainFix:
      "Enforce per-user rate limits, cap page/array sizes and upload limits, and configure execution timeouts & quotas.",
    riskRating: {
      exploitability: "Average (2)",
      prevalence: "Widespread (3)",
      detectability: "Easy (3)",
      technicalImpact: "Moderate (2)",
    },
    threatAgentsNote:
      "Requires only simple unauthenticated/concurrent API scripts from a single machine or cloud workers.",
    weaknessNote:
      "APIs frequently omit caps on execution timeouts, memory, file descriptors, request rate, or response record counts.",
    technicalImpactNote:
      "Denial of Service (DoS), integer/buffer errors, or runaway third-party cloud/SMS/email costs.",
    isVulnerableChecklist: [
      "Missing limits on request rate per client, upload payload size, array length, or query string pagination (`size`).",
      "No execution timeouts, container memory/CPU caps, or billing quotas around expensive operations (thumbnail generation, PDF exports, SMS/AI calls).",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Image Upload Thumbnail Exhaustion",
        description:
          "Attacker uploads a massive image to `POST /api/v1/images`; generating multiple thumbnail resolutions exhausts server RAM and takes the API offline.",
      },
      {
        title: "Scenario #2 — Pagination Parameter Abuse (`size=200000`)",
        description:
          "Normal UI queries `/api/users?page=1&size=200`. Attacker modifies `size=200000`, stalling the database and starving other users (DoS).",
        codeBlock: `GET /api/users?page=1&size=200000`,
      },
    ],
    howToPrevent: [
      "Enforce API rate limiting per client/IP/token and return explicit `429` retry headers.",
      "Validate strict maximum bounds on pagination `size`, string length, array elements, and file upload sizes server-side.",
      "Configure container resource limits (CPU, memory, timeouts) and spending/SMS quotas on external paid integrations.",
    ],
    cwes: [
      "CWE-770: Allocation of Resources Without Limits or Throttling",
      "CWE-307: Improper Restriction of Excessive Authentication Attempts",
      "CWE-400: Uncontrolled Resource Consumption",
    ],
    relatedGlossarySlugs: ["api-gateway-security", "ddos", "graphql-security", "model-dos-unbounded-consumption"],
  },
  {
    rank: 5,
    code: "API5",
    slug: "api5",
    title: "Broken Function Level Authorization (BFLA)",
    oneLine:
      "Regular or anonymous users invoke admin endpoints or switch `GET` to `POST`/`DELETE` because role checks are missing.",
    mainFix:
      "Deny all function access by default; check user roles/groups explicitly on every controller and HTTP method.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Common (2)",
      detectability: "Difficult (1)",
      technicalImpact: "Moderate (2)",
    },
    threatAgentsNote:
      "API paths are predictable—swapping `GET` to `PUT`/`DELETE` or `/users` to `/admins` uncovers admin actions quickly.",
    weaknessNote:
      "Complex role hierarchies lead developers to rely on hiding admin UI tabs or gateway URL prefixes instead of per-function checks.",
    technicalImpactNote:
      "Non-privileged users create admin accounts, export full customer tables, or delete system data.",
    isVulnerableChecklist: [
      "Can a regular user hit administrative endpoints like `GET /api/admin/v1/users/all`?",
      "Can changing `GET` to `POST` / `DELETE` trigger administrative state mutations without role checks?",
      "Are administrative routes mixed alongside regular routes without consistent controller-level authorization?",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Creating an Admin Account via Invite Endpoint",
        description:
          "Mobile client calls `GET /api/invites/{guid}`. Attacker modifies HTTP method & path to `POST /api/invites/new` with admin role JSON and creates a full admin account.",
        codeBlock: `POST /api/invites/new\n{"email":"hugo@malicious.com","role":"admin"}`,
      },
      {
        title: "Scenario #2 — Forced Browsing Admin Users Export",
        description:
          "Attacker guesses `GET /api/admin/v1/users/all` using a normal user token and dumps sensitive details of every platform user.",
        codeBlock: `GET /api/admin/v1/users/all`,
      },
    ],
    howToPrevent: [
      "Adopt a consistent, centralized authorization guard denying all access by default unless explicitly granted to specific roles.",
      "Enforce role/group verification inside every administrative controller AND administrative method mixed inside regular controllers.",
      "Review all API endpoints and HTTP verbs systematically against user-role matrices during VAPT.",
    ],
    cwes: [
      "CWE-285: Improper Authorization",
      "CWE-284: Improper Access Control",
    ],
    relatedGlossarySlugs: ["bfla", "rbac", "broken-access-control", "privilege-escalation"],
  },
  {
    rank: 6,
    code: "API6",
    slug: "api6",
    title: "Unrestricted Access to Sensitive Business Flows",
    oneLine:
      "Bots automate legitimate API workflows at scale—scalping limited inventory, draining promos, or exploiting checkout race conditions.",
    mainFix:
      "Protect high-value business flows with atomic locks/idempotency keys, device attestation, and anti-automation rules.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Common (2)",
      detectability: "Average (2)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "Automated bot scripts abuse legitimate APIs faster than humans—no SQLi or auth bypass needed.",
    weaknessNote:
      "Developers focus on technical code bugs and overlook how an automated script can harm the business using valid API sequences.",
    technicalImpactNote:
      "Ticket/inventory scalping, fraudulent referral payouts, spam flooding, and race-condition double spending.",
    isVulnerableChecklist: [
      "Sensitive flows (checkout, limited drops, coupon redemption, ticket booking, comment posting) allow rapid headless API automation.",
      "Missing atomic transactions or idempotency keys allow parallel race conditions on wallet/coupon endpoints.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Automated Sneaker / Ticket Scalping Bot",
        description:
          "A scalper inspects the mobile checkout API sequence and automates 500 concurrent purchase requests the second stock goes live, buying out limited inventory before real buyers load the UI.",
      },
      {
        title: "Scenario #2 — Parallel Race-Condition Coupon Drain",
        description:
          "Attacker fires 20 simultaneous `POST /api/coupons/redeem` calls inside 5 milliseconds; before the server marks the coupon used, multiple requests pass and stack discounts.",
      },
    ],
    howToPrevent: [
      "Identify business-critical flows during threat modeling and enforce anti-bot controls (device fingerprinting, CAPTCHA/WebAuthn step-up, behavioral detection).",
      "Use atomic database transactions and idempotency keys to eliminate parallel race conditions.",
      "Restrict suspicious anonymous/headless clients and non-browser/automation user patterns cleanly.",
    ],
    cwes: [
      "CWE-799: Improper Control of Interaction Frequency",
      "CWE-840: Business Logic Errors",
      "CWE-362: Race Condition (TOCTOU)",
    ],
    relatedGlossarySlugs: ["race-condition", "insecure-design", "anti-botnet", "captcha"],
  },
  {
    rank: 7,
    code: "API7",
    slug: "api7",
    title: "Server Side Request Forgery (SSRF)",
    oneLine:
      "APIs fetching user-supplied URLs (webhooks, profile pictures, PDF exports) get tricked into querying localhost or internal cloud metadata.",
    mainFix:
      "Allowlist trusted outbound domains, block private/metadata IP ranges after DNS resolution, and enforce AWS IMDSv2.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Common (2)",
      detectability: "Easy (3)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "Attackers pass internal IP/DNS targets into URL parameters used for webhooks, file imports, or previews.",
    weaknessNote:
      "API server validates the URL string poorly (or skips redirect/DNS-rebinding checks) before issuing outbound HTTP requests.",
    technicalImpactNote:
      "Internal port scanning, private microservice exposure, and theft of cloud IAM credentials (`169.254.169.254`).",
    isVulnerableChecklist: [
      "API fetches external URLs provided via webhooks, avatar imports, SSO metadata, or document converters without strict host/IP controls.",
      "Follows HTTP redirects blindly into `127.0.0.1`, `10.0.0.0/8`, or `169.254.169.254`.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Stealing Cloud IAM Credentials via Webhook URL",
        description:
          "Attacker registers webhook `http://169.254.169.254/latest/meta-data/iam/security-credentials/` and reads the server's AWS role tokens from the webhook test response.",
        codeBlock: `POST /api/webhooks/test\n{"callbackUrl":"http://169.254.169.254/latest/meta-data/"}`,
      },
    ],
    howToPrevent: [
      "Isolate outbound URL-fetching logic into hardened egress workers with network rules blocking all private/loopback/link-local CIDRs.",
      "Enforce strict domain/IP allowlists, disable unneeded HTTP redirects, and parse URLs safely avoiding naive regex.",
      "Require session-oriented metadata tokens (AWS IMDSv2) on cloud hosts.",
    ],
    cwes: [
      "CWE-918: Server-Side Request Forgery (SSRF)",
    ],
    relatedGlossarySlugs: ["ssrf", "attack-surface", "network-segmentation", "api-security"],
  },
  {
    rank: 8,
    code: "API8",
    slug: "api8",
    title: "Security Misconfiguration",
    oneLine:
      "Weak CORS, unpatched systems, verbose stack traces, exposed `.bash_history`/credentials, unnecessary HTTP verbs, or missing TLS.",
    mainFix:
      "Automate repeatable API hardening, enforce strict CORS & TLS, disable unused HTTP verbs, and lock error schemas.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Widespread (3)",
      detectability: "Easy (3)",
      technicalImpact: "Moderate (2)",
    },
    threatAgentsNote:
      "Automated scanners detect exposed files, loose CORS, unauthenticated DBs, and verbose stack traces effortlessly.",
    weaknessNote:
      "Misconfiguration can occur at any API layer—cloud storage, reverse proxy, TLS, CORS headers, or verbose exception dumps.",
    technicalImpactNote:
      "Exposes credentials, millions of PII records, user activity patterns, or full server compromise.",
    isVulnerableChecklist: [
      "Security hardening is missing across cloud/container orchestration or systems are unpatched.",
      "Unnecessary HTTP verbs (`TRACE`, `HEAD`), cleartext HTTP assets, missing Security Headers, or permissive `CORS` are enabled.",
      "Stack traces, `.bash_history`, or default unauthenticated database ports leak externally.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Leaked `.bash_history` Containing Basic Auth",
        description:
          "Attacker discovers `.bash_history` on the server containing DevOps `curl` commands with plaintext `Basic` credentials and undocumented endpoints.",
        codeBlock: `$ curl -X GET 'https://api.server/endpoint/' -H 'authorization: Basic Zm9vOmJhcg=='`,
      },
      {
        title: "Scenario #2 — Default Unauthenticated Database & Insecure Image Fetches",
        description:
          "Publicly reachable DB listening on default port with auth disabled leaks millions of PII rows; mixed cleartext HTTP profile image loads also leak user browsing patterns.",
      },
    ],
    howToPrevent: [
      "Build repeatable, automated infrastructure hardening across orchestration, API gateways, and cloud storage (S3 permissions).",
      "Enforce TLS for every API and static asset, set strict CORS allowlists and Security Headers, and disable unneeded HTTP verbs.",
      "Enforce response schemas on error messages so raw exception traces never leak to clients.",
    ],
    cwes: [
      "CWE-2: Environmental Security Flaws",
      "CWE-16: Configuration",
      "CWE-388: Error Handling",
      "CWE-942: Permissive CORS Policy",
    ],
    relatedGlossarySlugs: ["security-misconfiguration", "cors", "ssl-tls", "mishandling-exceptional-conditions"],
  },
  {
    rank: 9,
    code: "API9",
    slug: "api9",
    title: "Improper Inventory Management",
    oneLine:
      "Forgetting old `v1`, `beta`, or staging APIs online without WAF/rate limits—exposing databases via shadow APIs.",
    mainFix:
      "Maintain an automated API & host inventory, enforce uniform gateway protections on all versions, and retire deprecated APIs.",
    riskRating: {
      exploitability: "Easy (3)",
      prevalence: "Widespread (3)",
      detectability: "Average (2)",
      technicalImpact: "Moderate (2)",
    },
    threatAgentsNote:
      "Old unpatched `/v1` or `beta` hosts let attackers bypass modern security controls protecting `/v2` or production.",
    weaknessNote:
      "Microservices & Kubernetes make spinning up new API versions fast, leaving outdated docs and forgotten zombie hosts connected to prod DBs.",
    technicalImpactNote:
      "Bypassed rate limits/auth leading to 100M+ PII leaks or server takeover via legacy endpoints.",
    isVulnerableChecklist: [
      "Missing clarity on which environment (`prod`, `staging`, `beta`, `dev`), network audience, version, and PII flow each API host serves.",
      "Outdated OpenAPI documentation, no version retirement plan, or staging APIs sharing production databases.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Switching `/v2` to Forgotten `/v1` Exposes 100M+ Records",
        description:
          "Targeting `api.someservice.com/v2`, an attacker switches the URL to legacy `api.someservice.com/v1`—which is still connected to the prod DB with zero auth protections.",
        codeBlock: `https://api.someservice.com/v2/users  →  https://api.someservice.com/v1/users`,
      },
      {
        title: "Scenario #2 — Bypassing Rate Limits via `beta` API Host",
        description:
          "Rate limiting was added at the gateway in front of `www.socialnetwork.com`, but forgotten on `www.mbasic.beta.socialnetwork.com`—letting a researcher brute-force 6-digit password reset tokens cleanly.",
      },
    ],
    howToPrevent: [
      "Inventory every API host, environment, network exposure, data flow, and integrated external service.",
      "Generate OpenAPI specs automatically inside CI/CD and protect ALL exposed versions at the API Gateway.",
      "Retire deprecated API versions promptly and NEVER connect non-production/beta APIs to production data.",
    ],
    cwes: [
      "CWE-1059: Insufficient Technical Documentation",
      "CWE-200: Exposure of Sensitive Information",
    ],
    relatedGlossarySlugs: ["attack-surface", "api-gateway-security", "api-security", "security-misconfiguration"],
  },
  {
    rank: 10,
    code: "API10",
    slug: "api10",
    title: "Unsafe Consumption of APIs",
    oneLine:
      "Blindly trusting data returned by third-party APIs or webhooks without validating schemas, redirects, timeouts, or TLS.",
    mainFix:
      "Validate and sanitize all third-party API responses just like untrusted user input, verify TLS, and set strict timeouts.",
    riskRating: {
      exploitability: "Average (2)",
      prevalence: "Common (2)",
      detectability: "Average (2)",
      technicalImpact: "Severe (3)",
    },
    threatAgentsNote:
      "If a third-party SaaS/partner API is compromised or MitM'd, poisoned responses inject SQLi, XSS, or SSRF into your backend.",
    weaknessNote:
      "Developers distrust direct user input carefully—yet blindly assume partner/vendor API JSON is always safe.",
    technicalImpactNote:
      "Secondary injection (SQLi/NoSQLi/XSS), SSRF redirects, or Denial of Service from slow/oversized partner responses.",
    isVulnerableChecklist: [
      "Consumes third-party APIs over unencrypted HTTP or skips TLS certificate verification.",
      "Passes partner API strings straight into SQL/shell/HTML without validation, follows arbitrary redirects, or omits response size/timeout caps.",
    ],
    attackScenarios: [
      {
        title: "Scenario #1 — Poisoned Vendor Enrichment Triggers SQLi",
        description:
          "Your backend fetches address metadata from an external partner API and concatenates the returned `city` field directly into a raw SQL insert—a compromised partner returns SQL payload strings.",
      },
      {
        title: "Scenario #2 — Malicious Redirects & Oversized Payloads",
        description:
          "An external integration returns a `302` redirect to internal infrastructure or streams a 2 GB JSON blob, crashing memory in the consuming service.",
      },
    ],
    howToPrevent: [
      "Treat ALL third-party API responses identically to untrusted user input: enforce strict schema validation and output escaping/parameterized queries.",
      "Enforce HTTPS with strict TLS certificate validation on every outbound integration.",
      "Disable blind redirect-following and enforce strict response byte limits and connection timeouts.",
    ],
    cwes: [
      "CWE-20: Improper Input Validation",
      "CWE-200: Exposure of Sensitive Information",
      "CWE-601: URL Redirection to Untrusted Site",
    ],
    relatedGlossarySlugs: ["api-security", "supply-chain-attack", "sql-injection", "ssrf"],
  },
];

export function getOwaspApiRiskBySlug(slug: string): OwaspApiRisk | undefined {
  return OWASP_API_2023_RISKS.find(
    (risk) => risk.slug.toLowerCase() === slug.toLowerCase(),
  );
}
