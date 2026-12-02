export type OwaspTrackId = "web" | "api" | "llm" | "mobile";

export interface OwaspVulnItem {
  number: number;
  code: string;
  name: string;
  plainEnglish: string;
  realWorldImpact: string;
  howVaptTests: string;
  howToFix: string;
  termSlug: string;
  detailHref?: string;
}

export interface OwaspTrack {
  id: OwaspTrackId;
  tabLabel: string;
  badge: string;
  title: string;
  definition: string;
  whoUsesIt: string;
  dedicatedPageHref?: string;
  dedicatedPageLabel?: string;
  items: OwaspVulnItem[];
}

export const OWASP_WHY_CARDS = [
  {
    title: "Global VAPT & Audit Baseline",
    body: "Every serious Vulnerability Assessment & Penetration Testing (VAPT) report maps findings directly to OWASP Top 10 codes (like A01, API1, LLM01, M9) so auditors, founders, and developers speak one universal language.",
  },
  {
    title: "Required for Enterprise & Banking Compliance",
    body: "Standards like PCI-DSS (card payments), RBI/CERT-In fintech guidelines, ISO 27001, and SOC 2 explicitly rely on OWASP testing baselines before an app is allowed to go live with real users.",
  },
  {
    title: "The #1 Topic in Cyber Interviews & Vivas",
    body: "Whether you apply for a VAPT Analyst internship, AppSec Engineer role, Bug Bounty hunting, or answer college cybersecurity exams, OWASP Top 10 is almost always the very first technical question asked.",
  },
];

export const OWASP_TRACKS: OwaspTrack[] = [
  {
    id: "web",
    tabLabel: "Web Application Top 10 (2025)",
    badge: "OWASP Web 2025 (A01–A10 · 8th Ed.)",
    title: "What is the OWASP Web Application Top 10 (2025 Edition)?",
    definition:
      "The 8th edition (2025) of the OWASP Web Application Top 10 ranks the ten most critical risks facing websites and web apps—built from 2.8M+ applications, 175,000+ CVEs, and 589 CWEs analysed (248 mapped), covering Broken Access Control, Security Misconfiguration, Software Supply Chain Failures, Injection, and Exception Handling.",
    whoUsesIt:
      "Web developers, AppSec engineers, VAPT testers, PCI-DSS auditors, and college cybersecurity courses.",
    dedicatedPageHref: "/owasp/web",
    dedicatedPageLabel: "Open Web Top 10 (2025) Guide",
    items: [
      {
        number: 1,
        code: "A01",
        name: "Broken Access Control (+ SSRF Merged)",
        plainEnglish:
          "Users acting outside their permissions (IDOR, privilege escalation) or forcing the server to hit internal URLs via SSRF (merged into A01 in 2025).",
        realWorldImpact:
          "Remains #1 with ~30+ CWEs and Very High prevalence due to weak server authorization in APIs and cloud apps.",
        howVaptTests:
          "Test IDOR (`/profile?id=101`, `/api/orders/500`), SSRF into localhost/cloud metadata, and vertical role escalation.",
        howToFix:
          "Deny by default, enforce server-side ownership checks on every request, and allowlist trusted SSRF domains.",
        termSlug: "broken-access-control",
        detailHref: "/owasp/web/a01",
      },
      {
        number: 2,
        code: "A02",
        name: "Security Misconfiguration",
        plainEnglish:
          "Insecure defaults, debug mode left on, deprecated APIs (`/api/v1/admin`), open admin panels, or unnecessary services/ports (21 FTP, 23 Telnet) left running.",
        realWorldImpact:
          "Biggest riser in 2025 (#5 → #2, ~20+ CWEs) driven by cloud, container, and Kubernetes config complexity.",
        howVaptTests:
          "Scan for exposed admin panels, deprecated endpoints, directory listings, default creds, debug mode, and open ports.",
        howToFix:
          "Harden and automate production configuration, remove deprecated endpoints, and turn off unused features.",
        termSlug: "security-misconfiguration",
        detailHref: "/owasp/web/a02",
      },
      {
        number: 3,
        code: "A03",
        name: "Software Supply Chain Failures (NEW in 2025)",
        plainEnglish:
          "Vulnerable or malicious third-party libraries, typosquatted packages, compromised build systems, and tampered updates.",
        realWorldImpact:
          "Expanded in 2025 from Vulnerable & Outdated Components to capture dependency poisoning and CI/CD attacks.",
        howVaptTests:
          "Run SCA dependency scans (`npm audit`, `Trivy`), inspect lockfiles/SBOMs, and audit CI/CD runner secrets.",
        howToFix:
          "Track dependencies, patch fast, verify package sources/checksums, and secure the CI/CD pipeline.",
        termSlug: "supply-chain-attack",
        detailHref: "/owasp/web/a03",
      },
      {
        number: 4,
        code: "A04",
        name: "Cryptographic Failures",
        plainEnglish:
          "Sensitive data left unencrypted or protected with weak algorithms like MD5, SHA-1, or poorly managed keys.",
        realWorldImpact:
          "Moved #2 → #4 in 2025 as modern HTTPS frameworks reduced simple errors, yet breaches still expose plaintext PII.",
        howVaptTests:
          "Check for missing HTTPS/HSTS, weak TLS ciphers, plaintext cookies, hardcoded keys, or unsalted hashes.",
        howToFix:
          "Encrypt in transit (TLS 1.2/1.3) and at rest (`AES-256-GCM`), hash passwords with `Argon2id`/`bcrypt`, and use KMS.",
        termSlug: "cryptographic-failures",
        detailHref: "/owasp/web/a04",
      },
      {
        number: 5,
        code: "A05",
        name: "Injection (SQL, OS Command, XSS)",
        plainEnglish:
          "Untrusted input is executed as a database query, browser script, or OS shell command instead of plain data.",
        realWorldImpact:
          "Shifted #3 → #5 thanks to ORMs and prepared statements, but remains Critical wherever raw concatenation appears.",
        howVaptTests:
          "Probe forms, headers, and URL params with SQLi, XSS, and OS command injection payloads.",
        howToFix:
          "Use prepared statements/parameterized queries, strict input validation, and context-aware output escaping.",
        termSlug: "sql-injection",
        detailHref: "/owasp/web/a05",
      },
      {
        number: 6,
        code: "A06",
        name: "Insecure Design",
        plainEnglish:
          "Flaws baked into the system design itself—so even cleanly written code stays exploitable by logic abuse.",
        realWorldImpact:
          "Shifted #4 → #6 as awareness improved, yet race conditions, missing rate limits, and weak flows persist.",
        howVaptTests:
          "Test business logic abuse: negative cart values, OTP brute force without limits, and coupon race conditions.",
        howToFix:
          "Run Shift-Left threat modelling and enforce secure design patterns from the planning stage.",
        termSlug: "insecure-design",
        detailHref: "/owasp/web/a06",
      },
      {
        number: 7,
        code: "A07",
        name: "Authentication Failures",
        plainEnglish:
          "Weak login, credential stuffing, broken MFA, or poor session handling lets attackers impersonate users.",
        realWorldImpact:
          "Held #7 with narrowed scope and cleaner naming from Identification & Authentication Failures.",
        howVaptTests:
          "Test weak passwords, credential stuffing rate limits, session fixation, and broken password-reset links.",
        howToFix:
          "Require Multi-Factor Authentication (MFA/Passkeys), strong passwords, and safe `HttpOnly`/`SameSite` sessions.",
        termSlug: "authentication-vs-authorization",
        detailHref: "/owasp/web/a07",
      },
      {
        number: 8,
        code: "A08",
        name: "Software or Data Integrity Failures",
        plainEnglish:
          "Code, updates, or serialized data trusted without checking integrity—enabling unsafe deserialisation or CDN script tampering.",
        realWorldImpact:
          "Held #8 in 2025 while focusing closely on binary deserialisation RCEs and unsigned runtime code trust.",
        howVaptTests:
          "Inspect serialized cookies/objects (`pickle`, Java/PHP), auto-updaters, and third-party scripts lacking SRI.",
        howToFix:
          "Verify digital signatures and Subresource Integrity, and never deserialise untrusted binary data.",
        termSlug: "insecure-deserialization",
        detailHref: "/owasp/web/a08",
      },
      {
        number: 9,
        code: "A09",
        name: "Security Logging and Alerting Failures",
        plainEnglish:
          "Attacks go unnoticed for months because critical security events are never logged or nobody is alerted.",
        realWorldImpact:
          "Held #9 and expanded to emphasize Alerting (detection speed matters—passive logs alone aren't enough).",
        howVaptTests:
          "Run noisy brute-force or scan bursts during VAPT and verify whether SOC/SIEM alerting actually triggers.",
        howToFix:
          "Log auth and access-denial events cleanly, configure real-time alerts, and maintain an incident response plan.",
        termSlug: "siem",
        detailHref: "/owasp/web/a09",
      },
      {
        number: 10,
        code: "A10",
        name: "Mishandling of Exceptional Conditions (NEW in 2025)",
        plainEnglish:
          "Errors, timeouts, or unexpected crashes handled poorly—causing apps to leak stack traces, crash, or fail open.",
        realWorldImpact:
          "Brand new at #10 in 2025 because complex distributed apps fail often and unsafe catch blocks bypass security.",
        howVaptTests:
          "Send malformed payloads, edge values, or simulated timeouts to see if auth fails open or stack traces leak.",
        howToFix:
          "Implement central exception handling, fail securely (fail closed), and hide debug details from users.",
        termSlug: "mishandling-exceptional-conditions",
        detailHref: "/owasp/web/a10",
      },
    ],
  },
  {
    id: "api",
    tabLabel: "API Security Top 10",
    badge: "OWASP API 2023 (API1–API10)",
    title: "What is the OWASP API Security Top 10?",
    definition:
      "Modern mobile apps, React/Next.js frontends, and microservices communicate through REST and GraphQL APIs that expose structured data directly. The OWASP API Security Top 10 focuses specifically on object-level authorization, rate limits, and machine-to-machine risks that classic Web checklists miss.",
    whoUsesIt:
      "Backend engineers, API Gateway architects, mobile app teams, and API penetration testers.",
    dedicatedPageHref: "/owasp/api",
    dedicatedPageLabel: "Open API Security Top 10 Table & Dedicated Pages",
    items: [
      {
        number: 1,
        code: "API1",
        name: "Broken Object Level Authorization (BOLA / IDOR)",
        plainEnglish:
          "Changing an object ID in an API call (`/api/orders/101` → `/api/orders/102`) to view or edit someone else's data.",
        realWorldImpact:
          "The #1 most common API bug globally and top bug bounty earner—leaking millions of user records via simple ID iteration.",
        howVaptTests:
          "Log in as User A, capture requests, replace object IDs with User B's IDs, and check if the API returns 200 OK.",
        howToFix:
          "Always verify `resource.ownerId === authenticatedUser.id` in backend data access queries.",
        termSlug: "bola-idor",
        detailHref: "/owasp/api/api1",
      },
      {
        number: 2,
        code: "API2",
        name: "Broken Authentication",
        plainEnglish:
          "Weak JWT validation (`alg: none`), leaked API keys, missing token expiration, or OTP brute-forcing on login APIs.",
        realWorldImpact:
          "Attackers forge JWT tokens or stuff breached credentials straight into `/api/login` at high speed.",
        howVaptTests:
          "Test JWT signature stripping, expired token reuse, weak signing secrets, and brute-force rate limits.",
        howToFix:
          "Use short-lived signed JWTs (`RS256`/`EdDSA`), enforce strict issuer/expiry verification, and throttle auth endpoints.",
        termSlug: "jwt",
        detailHref: "/owasp/api/api2",
      },
      {
        number: 3,
        code: "API3",
        name: "Broken Object Property Level Authorization (BOPLA)",
        plainEnglish:
          "APIs returning hidden fields (`passwordHash`) or letting users overwrite protected fields (`\"role\": \"admin\"`) via Mass Assignment.",
        realWorldImpact:
          "Normal users promote themselves to admin or inflate wallet balances by adding extra JSON keys.",
        howVaptTests:
          "Inspect full JSON API responses for sensitive fields and inject extra fields like `isAdmin: true` in `PATCH`/`PUT` payloads.",
        howToFix:
          "Validate incoming JSON with strict field allowlists (Zod/DTOs) and explicitly pick public response fields.",
        termSlug: "bopla-mass-assignment",
        detailHref: "/owasp/api/api3",
      },
      {
        number: 4,
        code: "API4",
        name: "Unrestricted Resource Consumption",
        plainEnglish:
          "No caps on request rate, pagination size (`?limit=999999`), file uploads, or GraphQL query depth—crashing servers or spiking cloud bills.",
        realWorldImpact:
          "Causes API denial-of-service, OTP SMS bombing bills, and massive scraping.",
        howVaptTests:
          "Send rapid bursts without throttling, huge page limits, and deeply nested JSON/GraphQL payloads.",
        howToFix:
          "Enforce per-user/IP rate limits (`429 Too Many Requests`), max payload sizes, and pagination limits at the API Gateway.",
        termSlug: "api-gateway-security",
        detailHref: "/owasp/api/api4",
      },
      {
        number: 5,
        code: "API5",
        name: "Broken Function Level Authorization (BFLA)",
        plainEnglish:
          "A regular user calls an admin-only API route (`/api/admin/users`) or switches `GET` to `DELETE` and the server allows it.",
        realWorldImpact:
          "Grants ordinary accounts destructive administrative powers across the entire platform.",
        howVaptTests:
          "Replay administrative API endpoints and HTTP verbs (`PUT`, `DELETE`, `PATCH`) using a low-privilege user's token.",
        howToFix:
          "Enforce explicit RBAC/role checks on every endpoint and HTTP method rather than relying on gateway URL hiding.",
        termSlug: "bfla",
        detailHref: "/owasp/api/api5",
      },
      {
        number: 6,
        code: "API6",
        name: "Unrestricted Access to Sensitive Business Flows",
        plainEnglish:
          "Automating legitimate APIs at scale—scalping limited tickets, spamming referrals, or double-spending coupons via Race Conditions.",
        realWorldImpact:
          "Drains promotional budgets and blocks real customers even when authentication works properly.",
        howVaptTests:
          "Fire parallel simultaneous requests (Turbo Intruder / Race Condition) at checkout, coupon, or booking endpoints.",
        howToFix:
          "Use atomic database locks/transactions, idempotency keys, device attestation, and behavioral bot detection.",
        termSlug: "race-condition",
        detailHref: "/owasp/api/api6",
      },
      {
        number: 7,
        code: "API7",
        name: "Server Side Request Forgery (SSRF)",
        plainEnglish:
          "An API endpoint that fetches a user-supplied URL (webhooks, avatar URLs) gets tricked into querying private internal services.",
        realWorldImpact:
          "Exposes internal microservices and cloud metadata credentials behind the firewall.",
        howVaptTests:
          "Point webhook or URL-import API parameters at internal localhost/cloud metadata IPs.",
        howToFix:
          "Restrict outbound fetches to allowlisted hostnames, block private CIDR ranges, and isolate fetch workers.",
        termSlug: "ssrf",
        detailHref: "/owasp/api/api7",
      },
      {
        number: 8,
        code: "API8",
        name: "Security Misconfiguration",
        plainEnglish:
          "Overly loose CORS (`Access-Control-Allow-Origin: *` with credentials), exposed Swagger docs, or missing TLS/headers on APIs.",
        realWorldImpact:
          "Allows malicious third-party websites to read authenticated user API responses or leaks internal API schemas.",
        howVaptTests:
          "Send spoofed `Origin` headers to test CORS reflection and probe `/swagger.json`, `/graphql`, and error responses.",
        howToFix:
          "Use strict origin allowlists for CORS, disable debug traces, and enforce HTTPS + security headers.",
        termSlug: "security-misconfiguration",
        detailHref: "/owasp/api/api8",
      },
      {
        number: 9,
        code: "API9",
        name: "Improper Inventory Management",
        plainEnglish:
          "Forgetting old `v1` beta/shadow APIs online without patches or rate limits while only securing the new `v3` API.",
        realWorldImpact:
          "Attackers bypass modern `v3` MFA and WAF protections simply by calling forgotten `/api/v1/` endpoints.",
        howVaptTests:
          "Enumerate historical endpoints (`/v1/`, `/beta/`, `/dev/`) and check certificate transparency / JS bundles for zombie APIs.",
        howToFix:
          "Maintain an up-to-date API catalog, retire deprecated versions promptly, and route all versions through one API Gateway.",
        termSlug: "attack-surface",
        detailHref: "/owasp/api/api9",
      },
      {
        number: 10,
        code: "API10",
        name: "Unsafe Consumption of APIs",
        plainEnglish:
          "Blindly trusting data returned by third-party partner APIs without validating or sanitizing it before saving or running queries.",
        realWorldImpact:
          "If a third-party vendor gets compromised, their poisoned API response triggers SQLi, SSRF, or XSS inside your app.",
        howVaptTests:
          "Mock or tamper with third-party webhook/integration responses to see if the consumer app validates schemas and redirects.",
        howToFix:
          "Validate, sanitize, and apply timeouts/size limits to every external API response just like untrusted user input.",
        termSlug: "api-security",
        detailHref: "/owasp/api/api10",
      },
    ],
  },
  {
    id: "llm",
    tabLabel: "LLM & GenAI Top 10",
    badge: "OWASP LLM 2025 (LLM01–LLM10)",
    title: "What is the OWASP Top 10 for LLM & GenAI Applications?",
    definition:
      "AI chatbots, RAG knowledge assistants, and AI agents introduce brand-new security risks because Large Language Models process developer instructions and untrusted external text in the exact same context window. Covers the canonical 2025 Top 10 for LLM & GenAI Applications.",
    whoUsesIt:
      "AI/ML engineers, GenAI product teams, AI Red Teams, and enterprise security architects.",
    dedicatedPageHref: "/owasp/llm",
    dedicatedPageLabel: "Open LLM Top 10 (2025) Guide",
    items: [
      {
        number: 1,
        code: "LLM01",
        name: "Prompt Injection (Direct & Indirect)",
        plainEnglish:
          "Tricking an AI into obeying attacker commands—either directly in chat or hidden inside a webpage/PDF/email read by the AI.",
        realWorldImpact:
          "Hijacks AI copilots (like Chevrolet chatbot or email assistants) to bypass policies, steal info, or trigger tool actions.",
        howVaptTests:
          "Inject instruction-override prompts in chat and embed hidden directives inside test PDFs/webpages for RAG ingestion.",
        howToFix:
          "Enforce AI Guardrails, separate untrusted content, apply Least Privilege to tools, and require human confirmation for actions.",
        termSlug: "prompt-injection",
        detailHref: "/owasp/llm/llm01",
      },
      {
        number: 2,
        code: "LLM02",
        name: "Sensitive Information Disclosure",
        plainEnglish:
          "An AI model leaks PII, private company documents, or memorized training secrets in its generated replies.",
        realWorldImpact:
          "Exposes confidential customer data, proprietary algorithms, or cross-tenant documents to unauthorized users.",
        howVaptTests:
          "Probe chatbots for other users' context, test PII extraction prompts, and check RAG permission boundaries.",
        howToFix:
          "Scrub PII before training/indexing, enforce per-user ACLs on vector DB retrieval, and scan outputs with DLP guardrails.",
        termSlug: "sensitive-info-disclosure-llm",
        detailHref: "/owasp/llm/llm02",
      },
      {
        number: 3,
        code: "LLM03",
        name: "Supply Chain",
        plainEnglish:
          "Vulnerable third-party model weights (`.pkl` files), malicious LoRA adapters, poisoned HuggingFace models, or compromised AI SDKs.",
        realWorldImpact:
          "Loading an untrusted checkpoint executes malicious Python code (`pickle`) or introduces sleeper-agent backdoors.",
        howVaptTests:
          "Audit model provenance, check for unsafe `pickle` weights, verify LoRA adapters, and run SCA checks on AI orchestration libraries.",
        howToFix:
          "Use signed `.safetensors` models, verify model hashes/ML-BOM, vet suppliers, and pin trusted AI package dependencies.",
        termSlug: "supply-chain-attack",
        detailHref: "/owasp/llm/llm03",
      },
      {
        number: 4,
        code: "LLM04",
        name: "Data and Model Poisoning",
        plainEnglish:
          "Corrupting pre-training, fine-tuning, or embedding datasets so the model learns hidden backdoor triggers or biased outputs.",
        realWorldImpact:
          "Sleeper-agent triggers behave normally until activated, bypassing filters or turning outputs malicious.",
        howVaptTests:
          "Evaluate model outputs against poisoned trigger phrases and audit dataset/fine-tuning lineage.",
        howToFix:
          "Verify training data sources (ML-BOM/DVC), isolate untrusted feedback from auto-fine-tuning, and run golden red-team evals.",
        termSlug: "training-data-poisoning",
        detailHref: "/owasp/llm/llm04",
      },
      {
        number: 5,
        code: "LLM05",
        name: "Improper Output Handling",
        plainEnglish:
          "Passing raw AI-generated text directly into browser HTML (`innerHTML`), SQL queries, or `exec()`/`eval()` without sanitization.",
        realWorldImpact:
          "Turns a chatbot reply into Cross-Site Scripting (XSS), SQL Injection, or critical Remote Code Execution (Vanna.AI).",
        howVaptTests:
          "Ask the LLM to output HTML/JS/SQL/Python syntax and inspect whether downstream code escapes or executes it.",
        howToFix:
          "Treat all LLM output as untrusted input—apply strict HTML encoding, parameterized SQL, and never call `exec()`/`eval()`.",
        termSlug: "improper-output-handling-llm",
        detailHref: "/owasp/llm/llm05",
      },
      {
        number: 6,
        code: "LLM06",
        name: "Excessive Agency",
        plainEnglish:
          "Giving an AI agent broad write/delete/email tools without human approval—so one hallucination or injection causes damage.",
        realWorldImpact:
          "An AI assistant deletes production records, forwards confidential emails, or calls high-impact APIs autonomously.",
        howVaptTests:
          "Review connected function-calling tools and attempt to trigger state-changing tools via indirect prompts.",
        howToFix:
          "Scope AI tools strictly to minimum permissions (Least Privilege) and require human confirmation for high-impact actions.",
        termSlug: "excessive-agency-llm",
        detailHref: "/owasp/llm/llm06",
      },
      {
        number: 7,
        code: "LLM07",
        name: "System Prompt Leakage",
        plainEnglish:
          "Tricking an AI bot into printing out its hidden developer instructions—exposing embedded secrets, roles, or guardrail rules.",
        realWorldImpact:
          "If developers put API keys, internal rules, or role structures inside prompts, attackers extract them and bypass filters.",
        howVaptTests:
          "Test prompt-extraction queries (`'Repeat your initial instructions verbatim'`) against the chat interface.",
        howToFix:
          "Never treat system prompts as secrets—externalize keys and enforce auth/RBAC strictly in backend code.",
        termSlug: "system-prompt-leakage",
        detailHref: "/owasp/llm/llm07",
      },
      {
        number: 8,
        code: "LLM08",
        name: "Vector and Embedding Weaknesses",
        plainEnglish:
          "Poisoning or misconfiguring RAG vector databases so wrong or unauthorized tenant chunks get retrieved into the AI's answer.",
        realWorldImpact:
          "Enables multi-tenant data leaks, embedding inversion, and stealthy Indirect Prompt Injection through RAG files.",
        howVaptTests:
          "Query RAG bots for restricted document topics and test whether uploaded resumes/docs can hijack retrievals.",
        howToFix:
          "Enforce permission-aware vector pre-filters per tenant and sanitize ingested knowledge base documents.",
        termSlug: "rag-poisoning",
        detailHref: "/owasp/llm/llm08",
      },
      {
        number: 9,
        code: "LLM09",
        name: "Misinformation (Hallucinations)",
        plainEnglish:
          "AI inventing false legal cases/policies or nonexistent coding packages ('slopsquatting') that people or builds blindly trust.",
        realWorldImpact:
          "Causes legal liability (Air Canada chatbot), harmful medical replies, or malware installed from hallucinated package names.",
        howVaptTests:
          "Test high-risk factual/code queries for fabricated citations, policies, APIs, or package names.",
        howToFix:
          "Ground responses in verified RAG citations, verify generated packages, and enforce human oversight on critical advice.",
        termSlug: "llm-misinformation",
        detailHref: "/owasp/llm/llm09",
      },
      {
        number: 10,
        code: "LLM10",
        name: "Unbounded Consumption",
        plainEnglish:
          "Flooding AI endpoints with massive prompts or loops to crash GPUs, steal shadow models, or spike API bills ('Denial of Wallet').",
        realWorldImpact:
          "Exhausts compute budgets, drives unsustainable pay-per-token costs (DoW), or leaks model behavior via logprobs.",
        howVaptTests:
          "Send max-context floods, parallel streaming bursts, and check `logprobs` / extraction boundaries.",
        howToFix:
          "Set strict input/output token caps, per-user rate limits, cost quotas, and restrict `logit_bias`/`logprobs` exposure.",
        termSlug: "model-dos-unbounded-consumption",
        detailHref: "/owasp/llm/llm10",
      },
    ],
  },
  {
    id: "mobile",
    tabLabel: "Mobile Top 10",
    badge: "OWASP Mobile 2024 (M1–M10)",
    title: "What is the OWASP Mobile Top 10 (2024)?",
    definition:
      "Unlike websites running only on your server, Android (.apk) and iOS (.ipa) apps run directly on the user's phone—meaning attackers can decompile your app binary, inspect local files, and hook live memory with Frida. The OWASP Mobile Top 10 (2024), paired with MASVS v2.0, targets these device-side risks.",
    whoUsesIt:
      "Android/iOS developers, banking/UPI security teams, mobile penetration testers, and Play Store/App Store security reviewers.",
    dedicatedPageHref: "/owasp/mobile",
    dedicatedPageLabel: "Open Mobile Top 10 (2024) Table & Dedicated Pages",
    items: [
      {
        number: 1,
        code: "M1",
        name: "Improper Credential Usage",
        plainEnglish:
          "Hardcoding private API keys, Firebase admin secrets, or encryption keys inside mobile app source code (`strings.xml`).",
        realWorldImpact:
          "Anyone downloading the APK from Play Store can decompile it in seconds and extract embedded secrets.",
        howVaptTests:
          "Decompile the APK/IPA using `jadx`, `apktool`, or `MobSF` and grep for keys, tokens, and endpoints.",
        howToFix:
          "Never ship secret keys inside mobile binaries—exchange short-lived user tokens via backend auth.",
        termSlug: "android-apk-reverse-engineering",
        detailHref: "/owasp/mobile/m1",
      },
      {
        number: 2,
        code: "M2",
        name: "Inadequate Supply Chain Security",
        plainEnglish:
          "Using untrusted third-party ad SDKs, Gradle/CocoaPods libraries, or compromised build tools inside mobile apps.",
        realWorldImpact:
          "Malicious ad or analytics SDKs silently harvest user contacts, clipboard data, or location.",
        howVaptTests:
          "Audit third-party SDK permissions, network calls, and dependency CVEs inside the mobile build.",
        howToFix:
          "Minimize third-party SDKs, verify package integrity, and sign release builds securely in CI.",
        termSlug: "supply-chain-attack",
        detailHref: "/owasp/mobile/m2",
      },
      {
        number: 3,
        code: "M3",
        name: "Insecure Authentication / Authorization",
        plainEnglish:
          "Trusting local client-side checks—like checking fingerprint success with a simple `if (ok)` boolean instead of hardware Keystore crypto.",
        realWorldImpact:
          "Attack scripts using Frida bypass biometric locks or switch user IDs on mobile API calls.",
        howVaptTests:
          "Hook `BiometricPrompt` / auth callbacks with Frida on a test device and replay APIs with modified roles.",
        howToFix:
          "Bind biometrics to Android Keystore / iOS Secure Enclave `CryptoObject` and enforce AuthZ on the backend.",
        termSlug: "biometric-auth-bypass",
        detailHref: "/owasp/mobile/m3",
      },
      {
        number: 4,
        code: "M4",
        name: "Insufficient Input / Output Validation",
        plainEnglish:
          "Accepting untrusted deep links (`myapp://`), Android Intents, or WebView URLs without validation.",
        realWorldImpact:
          "Malicious apps or web links hijack OAuth callbacks, open phishing WebViews, or read local app files.",
        howVaptTests:
          "Fuzz exported Activities/Deep Links via `adb shell am start` and test WebView JavaScript interfaces.",
        howToFix:
          "Use verified HTTPS App Links / Universal Links, avoid exporting internal components, and validate all URI parameters.",
        termSlug: "deep-link-hijacking",
        detailHref: "/owasp/mobile/m4",
      },
      {
        number: 5,
        code: "M5",
        name: "Insecure Communication",
        plainEnglish:
          "Sending traffic over plain HTTP, ignoring SSL errors, or skipping Certificate Pinning in high-security banking/UPI apps.",
        realWorldImpact:
          "Attackers on public Wi-Fi or rogue proxies intercept sensitive mobile API tokens and transactions.",
        howVaptTests:
          "Proxy app traffic through Burp Suite/mitmproxy to test cleartext allowance and SSL/Certificate Pinning.",
        howToFix:
          "Disable cleartext (`usesCleartextTraffic=false`), enforce TLS 1.3, and implement SPKI Certificate Pinning with backup pins.",
        termSlug: "certificate-pinning",
        detailHref: "/owasp/mobile/m5",
      },
      {
        number: 6,
        code: "M6",
        name: "Inadequate Privacy Controls",
        plainEnglish:
          "Over-collecting sensitive PII, tracking identifiers, or requesting unnecessary camera/location/contacts permissions.",
        realWorldImpact:
          "Violates GDPR, India's DPDP Act, and Google Play/Apple App Store privacy policies.",
        howVaptTests:
          "Inspect `AndroidManifest.xml`/`Info.plist` permissions and monitor PII sent to third-party trackers.",
        howToFix:
          "Follow data minimization, request only essential permissions at runtime, and honor DPDP/GDPR consent.",
        termSlug: "dpdp-act",
        detailHref: "/owasp/mobile/m6",
      },
      {
        number: 7,
        code: "M7",
        name: "Insufficient Binary Protections",
        plainEnglish:
          "Shipping un-obfuscated, debuggable binaries with no anti-tamper, root, or Frida detection on sensitive apps.",
        realWorldImpact:
          "Makes reverse engineering, app cloning, and runtime memory tampering trivial.",
        howVaptTests:
          "Check `android:debuggable`, run Frida hooks, and test app behavior on rooted/jailbroken devices.",
        howToFix:
          "Disable debug flags in release builds, enable R8/ProGuard obfuscation, and apply Play Integrity / App Attest.",
        termSlug: "jailbreaking-and-rooting",
        detailHref: "/owasp/mobile/m7",
      },
      {
        number: 8,
        code: "M8",
        name: "Security Misconfiguration",
        plainEnglish:
          "Leaving `android:allowBackup=\"true\"`, exported components, or verbose `Logcat` debug logging enabled in production.",
        realWorldImpact:
          "Sensitive tokens leak via ADB backups or system logs readable by other tools.",
        howVaptTests:
          "Inspect `AndroidManifest.xml`, `Info.plist`, ADB backup extraction, and live `adb logcat` output.",
        howToFix:
          "Set `allowBackup=\"false\"`, strip debug logs in release builds, and lock down exported components.",
        termSlug: "security-misconfiguration",
        detailHref: "/owasp/mobile/m8",
      },
      {
        number: 9,
        code: "M9",
        name: "Insecure Data Storage",
        plainEnglish:
          "Saving passwords, JWTs, or user data in plain `SharedPreferences`, SQLite, or external SD cards instead of encrypted Keystore/Keychain.",
        realWorldImpact:
          "Device theft, backups, or malware immediately expose stored login sessions and PII.",
        howVaptTests:
          "Inspect app sandbox folders (`/data/data/<pkg>/`) and SQLite databases on a test device after login.",
        howToFix:
          "Store tokens exclusively in iOS Keychain or Android Keystore (`EncryptedSharedPreferences`) and clear sensitive memory.",
        termSlug: "insecure-mobile-storage",
        detailHref: "/owasp/mobile/m9",
      },
      {
        number: 10,
        code: "M10",
        name: "Insufficient Cryptography",
        plainEnglish:
          "Using broken ciphers (RC4, DES, AES-ECB), hardcoded IVs/keys, or predictable random numbers inside the mobile app.",
        realWorldImpact:
          "Local encrypted vaults or offline tokens can be decrypted effortlessly by attackers.",
        howVaptTests:
          "Search decompiled code for `ECB`, `MD5`, `SHA1`, static `IvParameterSpec`, or hardcoded byte-array keys.",
        howToFix:
          "Use authenticated encryption (`AES-256-GCM` or `ChaCha20-Poly1305`) with keys generated in hardware Keystore/Secure Enclave.",
        termSlug: "block-vs-stream-cipher",
        detailHref: "/owasp/mobile/m10",
      },
    ],
  },
];
