import type { GlossaryTerm } from "../types/glossary.ts";

export const GLOSSARY_OWASP: GlossaryTerm[] = [
  {
    slug: "cryptographic-failures",
    term: "Cryptographic Failures",
    acronym: "OWASP A04",
    letter: "C",
    category: "Cryptography",
    level: "Core Exam",
    techTags: ["Web Apps", "API", "Mobile"],
    owaspRef: "OWASP Web A04 (2025)",
    plainEnglish:
      "Exposing sensitive user data because a site forgot to use HTTPS, stored passwords with broken MD5/SHA-1 hashes, or left encryption keys hardcoded in public code.",
    technicalDefinition:
      "OWASP Top 10:2025 (A04, shifted from A02 in 2021) category encompassing missing transport encryption, weak/deprecated ciphers (RC4, DES, MD5, SHA-1), poor key management, and unencrypted sensitive data at rest.",
    realWorldExample:
      "A startup stores user passwords in plain text or unsalted MD5 and serves its login form over `http://`—letting Wi-Fi sniffers or a single SQL leak expose every user account.",
    realWorldUseCase:
      "Prevented by enforcing TLS 1.2/1.3 (`HSTS`), hashing passwords with `Argon2id`/`bcrypt`, encrypting PII at rest (`AES-256-GCM`), and storing keys in KMS/secrets vaults.",
    examTip:
      "Formerly 'Sensitive Data Exposure' in 2017 and A02 in 2021; ranked A04 in OWASP Top 10:2025 as safer frameworks lowered basic crypto bugs.",
    relatedSlugs: ["encryption", "hashing", "ssl-tls"],
  },
  {
    slug: "improper-output-handling-llm",
    term: "Improper Output Handling (LLM)",
    acronym: "OWASP LLM05",
    letter: "I",
    category: "Web Security",
    level: "Intermediate",
    techTags: ["LLM / AI", "Web Apps", "API"],
    owaspRef: "OWASP LLM05",
    plainEnglish:
      "Trusting whatever an AI chatbot writes and plugging it straight into your website HTML, SQL database, or shell—allowing an AI response to trigger XSS or SQL injection!",
    technicalDefinition:
      "OWASP LLM05 vulnerability occurring when raw LLM outputs are passed downstream to browsers (`innerHTML`), SQL engines, or OS shells without validation, sanitization, or parameterized encoding.",
    realWorldExample:
      "A user prompt-injects an AI markdown helper into returning `<img src=x onerror=alert(document.cookie)>`, and the web app renders raw HTML without escaping—causing XSS.",
    realWorldUseCase:
      "Prevented by treating LLM output as strictly untrusted user input: apply output encoding, strict CSP, parameterized SQL queries, and JSON schema validation.",
    examTip:
      "Treat LLM output the exact same way you treat untrusted user input: encode for HTML, parameterize for SQL, never `eval()`!",
    relatedSlugs: ["owasp-llm-top-10", "cross-site-scripting", "ai-guardrails"],
  },
  {
    slug: "insecure-design",
    term: "Insecure Design",
    acronym: "OWASP A06",
    letter: "I",
    category: "Defense & Operations",
    level: "Core Exam",
    techTags: ["Web Apps", "API", "Cloud & IAM"],
    owaspRef: "OWASP Web A06 (2025)",
    plainEnglish:
      "A missing security safeguard in the blueprint itself—not just a coding typo. Even if the programmer writes bug-free code, the feature's logic lets attackers abuse it.",
    technicalDefinition:
      "OWASP Top 10:2025 (A06, shifted from A04 in 2021) architectural category representing missing or ineffective security controls, lack of threat modeling, and flawed business logic before implementation begins.",
    realWorldExample:
      "Designing a `'Forgot Password'` flow using easily Googleable security questions (`'What is your pet's name?'`) instead of time-limited email/OTP verification—no code fix saves a broken design.",
    realWorldUseCase:
      "Solved via Shift-Left Threat Modeling (`STRIDE`), secure design patterns, rate limiting on sensitive business flows, and architecture reviews.",
    examTip:
      "Insecure Design ≠ Insecure Implementation: Design flaws happen before coding starts; Implementation bugs happen while writing/configuring code.",
    relatedSlugs: ["owasp-top-10", "stride-threat-modeling", "shift-left-right-security"],
  },
  {
    slug: "llm-misinformation",
    term: "LLM Misinformation & Hallucinations",
    acronym: "OWASP LLM09",
    letter: "L",
    category: "Threats & Attacks",
    level: "Beginner",
    techTags: ["LLM / AI"],
    owaspRef: "OWASP LLM09",
    plainEnglish:
      "When an AI confidently invents fake facts, fake laws, or nonexistent npm/Python package names ('slopsquatting')—misleading users or tricking developers into installing malware.",
    technicalDefinition:
      "OWASP LLM09 risk arising when generative AI produces fabricated or factually incorrect claims presented convincingly, enabling supply-chain package hallucination attacks or unsafe automated decisions.",
    realWorldExample:
      "An AI coding assistant hallucinates a fake npm package `express-jwt-verify-pro`; attackers notice the repeated hallucination and publish malware under that exact name ('slopsquatting').",
    realWorldUseCase:
      "Mitigated using RAG grounding with verified citations, human verification for high-stakes medical/legal/code advice, and SCA dependency verification.",
    examTip:
      "Package hallucination ('slopsquatting') turns LLM hallucinations into a real software supply-chain security risk!",
    relatedSlugs: ["owasp-llm-top-10", "supply-chain-attack", "rag-poisoning"],
  },
  {
    slug: "mishandling-exceptional-conditions",
    term: "Mishandling of Exceptional Conditions",
    acronym: "OWASP A10 (2025)",
    letter: "M",
    category: "Web Security",
    level: "Core Exam",
    techTags: ["Web Apps", "API", "Cloud & IAM"],
    owaspRef: "OWASP Web A10 (2025)",
    plainEnglish:
      "Handling crashes, timeouts, or weird inputs badly—so an app leaks debug stack traces, gets stuck mid-payment, or 'fails open' and skips authentication checks completely.",
    technicalDefinition:
      "Brand-new OWASP Top 10:2025 (A10) category covering improper exception handling, insecure error messages exposing internal paths/secrets, and fail-open control flows when external dependencies or edge cases fail.",
    realWorldExample:
      "When a verification microservice times out, a poorly written `try/catch` block catches the network error and defaults `isAuthorized = true`—letting attackers bypass access checks during high load.",
    realWorldUseCase:
      "Prevented via centralized global error handlers, returning generic error IDs to users, wrapping multi-step updates in atomic transactions, and ensuring every security check strictly fails closed.",
    examTip:
      "A10 in OWASP 2025 is NEW! (2021's A10 SSRF moved inside A01 Broken Access Control).",
    relatedSlugs: ["owasp-top-10", "security-misconfiguration", "zero-trust"],
  },
  {
    slug: "owasp-asvs",
    term: "OWASP ASVS (Application Security Verification Standard)",
    acronym: "ASVS",
    letter: "O",
    category: "Defense & Operations",
    level: "Intermediate",
    techTags: ["Web Apps", "API"],
    plainEnglish:
      "While OWASP Top 10 lists the 10 most dangerous risks, OWASP ASVS is the detailed 280+ item engineering checklist used by VAPT teams and developers to verify an app is truly secure.",
    technicalDefinition:
      "An open standard providing a comprehensive technical baseline for testing and designing web application and API security controls across three assurance levels (L1, L2, L3).",
    realWorldExample:
      "A fintech team uses OWASP ASVS Level 2 during VAPT to systematically verify session timeout rules, password hashing, CSRF defenses, and API rate limits.",
    realWorldUseCase:
      "Used by AppSec engineers, VAPT auditors, and enterprises writing secure coding standards (sister standard to Mobile MASVS).",
    examTip:
      "ASVS Levels: Level 1 (basic automated/pen-test hygiene), Level 2 (standard for most business/fintech apps), Level 3 (critical infrastructure/medical/high-value).",
    relatedSlugs: ["owasp-top-10", "vapt", "masvs-owasp-mobile"],
  },
  {
    slug: "security-misconfiguration",
    term: "Security Misconfiguration",
    acronym: "OWASP A02",
    letter: "S",
    category: "Defense & Operations",
    level: "Beginner",
    techTags: ["Web Apps", "API", "Mobile", "Cloud & IAM"],
    owaspRef: "OWASP Web A02 (2025) / API8 / M8",
    plainEnglish:
      "Leaving default `admin/admin` passwords unchanged, exposing `.env` files, turning on verbose debug stack traces in production, or leaving deprecated endpoints and unnecessary ports open.",
    technicalDefinition:
      "OWASP Top 10:2025 (#2 Web A02, rose from #5 in 2021; also API8 and Mobile M8) vulnerability resulting from insecure default settings, unused/deprecated interfaces, open admin panels, unconfigured headers, or debug mode left active.",
    realWorldExample:
      "Deploying a Next.js or Django app with `DEBUG=True`, leaving `/api/v1/admin` or `/debug-panel` unauthenticated, or keeping port `21`/`23` open in production.",
    realWorldUseCase:
      "Prevented via automated Infrastructure-as-Code hardening baselines, removing deprecated APIs and unnecessary services, disabling `DEBUG`, strict CORS/CSP headers, and cloud posture scanners (CSPM).",
    examTip:
      "Biggest riser in OWASP 2025 (#5 → #2 in Web) due to cloud/Kubernetes complexity—and also appears in API (API8) and Mobile (M8)!",
    relatedSlugs: ["owasp-top-10", "cors", "attack-surface"],
  },
  {
    slug: "vapt",
    term: "VAPT (Vulnerability Assessment & Penetration Testing)",
    acronym: "VAPT",
    letter: "V",
    category: "Defense & Operations",
    level: "Beginner",
    techTags: ["Web Apps", "API", "Mobile", "Thick Client", "Network", "Cloud & IAM"],
    plainEnglish:
      "The complete security health check companies run before launch and every year: first scanning broadly for known weaknesses (VA), then ethically attacking them to prove real risk (PT)—usually mapped to OWASP Top 10.",
    technicalDefinition:
      "A two-part security testing methodology combining Vulnerability Assessment (automated + manual discovery and severity ranking of flaws) with Penetration Testing (authorized exploitation to verify chaining and business impact).",
    realWorldExample:
      "Before a college exam portal or UPI startup launches, a VAPT team tests Web, API, and Mobile against OWASP Top 10, delivers a CVSS report with fixes, and re-tests after developers patch.",
    realWorldUseCase:
      "Mandatory for RBI/CERT-In fintech compliance, PCI-DSS, ISO 27001, SOC 2 audits, and one of the top entry-level cybersecurity job roles in India.",
    diagramId: "owasp-vapt-workflow",
    examTip:
      "VA = 'Find & list all possible weaknesses' (breadth). PT = 'Safely exploit & prove real impact' (depth). Companies need BOTH.",
    relatedSlugs: ["owasp-top-10", "penetration-testing", "owasp-asvs"],
  },
];
