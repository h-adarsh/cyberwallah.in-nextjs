import type { UncoveredGuide } from "./types";

export const HOW_WAF_WORKS: UncoveredGuide = {
  slug: "how-waf-works",
  title: "How Does a WAF Protect a Web Application?",
  shortTitle: "How a WAF Works",
  seoTitle: "How Does a WAF Protect a Web Application? | Security Uncovered",
  seoDescription:
    "Learn how a Web Application Firewall (WAF) inspects HTTP requests as a reverse proxy, evaluates OWASP CRS rules and anomaly scores, handles Detection vs. Blocking mode, and why it cannot replace secure code.",
  directAnswer:
    "A Web Application Firewall (WAF) sits in front of your web app as a reverse proxy, inspecting HTTP/HTTPS traffic—methods, URLs, headers, cookies, and request bodies—against security rules and anomaly scores to block or log attacks like SQL injection and XSS before they reach your origin server.",
  category: "security-tools",
  difficulty: "Beginner",
  readTime: "7 min read",
  keywords: [
    "waf",
    "web application firewall",
    "reverse proxy",
    "owasp crs",
    "sql injection",
    "xss",
    "http inspection",
    "defense in depth",
  ],
  realWorldScenario: {
    title: "Stopping Automated SQL Injection Scans Against a Login API",
    narrative:
      "Minutes after you deploy a new e-commerce site, automated bots start firing thousands of requests like /products?id=1' OR '1'='1 and <script> payloads at your endpoints. A WAF sitting at the edge inspects the HTTP payloads and drops the malicious requests before your backend database ever sees them.",
  },
  whatIsIt: {
    summary:
      "A WAF is a Layer 7 (application-layer) security control—typically deployed as a cloud edge reverse proxy or load-balancer module—that understands HTTP traffic, unlike a traditional network firewall that only checks IP addresses and TCP ports.",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "A network firewall is like a building guard checking whether a visitor is allowed through the front door (IP and port 443). A WAF is like a trained security screener opening every parcel at the lobby desk to check for dangerous contents (malicious SQL or script payloads) before handing it to the office inside.",
  },
  architectureDisclaimer:
    "Simplified conceptual reverse-proxy flow for learning. Real-world WAF deployments vary across cloud edge CDNs, Kubernetes ingress controllers, and sidecar proxies.",
  flowSteps: [
    {
      id: "waf-step-1",
      stepNumber: 1,
      actor: "User or Attacker Browser",
      shortActor: "Browser",
      title: "Send HTTP/HTTPS Request",
      shortSummary: "Client sends a GET/POST request toward your domain.",
      whatHappens:
        "A browser or automated script sends an HTTP request—such as POST /api/login or GET /search?q=..." ,
      securityMechanism:
        "DNS routes the domain to the WAF/CDN edge IP instead of exposing your origin server's real IP directly.",
      riskAtThisStep:
        "If an attacker discovers your origin server's direct IP address, they can bypass the cloud WAF completely.",
      defenseAtThisStep:
        "Lock down origin firewall rules so your backend accepts traffic ONLY from the WAF's verified IP ranges or mTLS tunnel.",
      technicalNote: "GET /items?id=1'%20OR%201=1-- HTTP/2",
    },
    {
      id: "waf-step-2",
      stepNumber: 2,
      actor: "CDN / TLS Termination Edge",
      shortActor: "TLS Edge",
      title: "Terminate TLS & Normalize Traffic",
      shortSummary: "Decrypt HTTPS so the WAF can read the HTTP payload.",
      whatHappens:
        "The edge terminates TLS using your domain certificate, turning encrypted bytes back into readable HTTP headers, URI paths, query strings, and bodies.",
      securityMechanism:
        "Modern TLS 1.2/1.3 termination plus HTTP normalization (decoding URL-encoded characters and collapsing duplicate slashes) stops basic obfuscation.",
      riskAtThisStep:
        "Attackers double-encode payloads (%2527) or abuse HTTP request smuggling to confuse parsers.",
      defenseAtThisStep:
        "Apply strict RFC-compliant HTTP parsing and multi-pass normalization before rule matching.",
    },
    {
      id: "waf-step-3",
      stepNumber: 3,
      actor: "WAF Inspection Engine",
      shortActor: "HTTP Parser",
      title: "Parse Method, URI, Headers & Body",
      shortSummary: "Break the HTTP request into inspectable fields.",
      whatHappens:
        "The WAF extracts the HTTP method, path, query parameters, cookies, User-Agent, and JSON/form body (up to configured inspection size limits).",
      securityMechanism:
        "Structured parsing lets rules target specific zones—for example, checking JSON values for SQLi without breaking normal headers.",
      riskAtThisStep:
        "Very large request bodies exceeding the WAF's inspection buffer limit can slip through uninspected if not rejected.",
      defenseAtThisStep:
        "Enforce sensible max body sizes and reject oversized or malformed multipart payloads.",
    },
    {
      id: "waf-step-4",
      stepNumber: 4,
      actor: "Rule Engine (OWASP CRS & Bot Rules)",
      shortActor: "Rule Engine",
      title: "Score Signatures & Rate Limits",
      shortSummary: "Match known attack patterns and compute anomaly scores.",
      whatHappens:
        "The WAF evaluates managed signatures (such as OWASP Core Rule Set concepts), custom allow/deny rules, and rate-limiting / bot-detection heuristics.",
      securityMechanism:
        "Anomaly scoring adds points for each suspicious signal rather than blocking on one noisy pattern, reducing false positives.",
      riskAtThisStep:
        "Overly aggressive rules can block legitimate users typing technical snippets (false positives), while overly lax thresholds miss stealthy attacks.",
      defenseAtThisStep:
        "Roll out new rules in Detection (Log-Only) mode first, review false positives, and tune exclusions per endpoint.",
      technicalNote: "Anomaly Score >= Threshold (e.g., SQLi +5, XSS +5)",
    },
    {
      id: "waf-step-5",
      stepNumber: 5,
      actor: "Enforcement Decision Gate",
      shortActor: "Policy Gate",
      title: "Allow, Log, Challenge, or Block",
      shortSummary: "Decide whether the request reaches the origin app.",
      whatHappens:
        "Based on the policy mode, the WAF either allows clean requests, logs suspicious ones in Detection mode, serves a challenge, or returns HTTP 403 Forbidden.",
      securityMechanism:
        "Immediate edge blocking absorbs volumetric bot scans and scripted exploit attempts before they consume backend CPU or database connections.",
      riskAtThisStep:
        "Business-logic flaws—like BOLA/IDOR (/api/invoices/106)—look like completely valid HTTP requests, so a WAF cannot tell them apart from normal traffic.",
      defenseAtThisStep:
        "Always enforce object-level authorization, parameterized SQL queries, and output encoding inside your application code.",
    },
    {
      id: "waf-step-6",
      stepNumber: 6,
      actor: "Origin App & SIEM",
      shortActor: "Origin + SIEM",
      title: "Forward Clean Traffic & Ship Logs",
      shortSummary: "Backend processes safe requests; SOC gets WAF telemetry.",
      whatHappens:
        "Approved requests reach your origin web server/API, while blocked and flagged events stream to your SIEM/monitoring dashboard.",
      securityMechanism:
        "WAF logs provide early warning of targeted probing, brute-force spikes, and newly disclosed CVE exploitation attempts.",
      riskAtThisStep:
        "If no one reviews WAF alerts or tunes rules, teams miss real attacks or leave noisy endpoints in permanent Log-Only mode.",
      defenseAtThisStep:
        "Alert on sudden 403 spikes per IP/URI and pair WAF telemetry with application-level audit logs.",
    },
  ],
  securityMechanisms: [
    {
      title: "Layer 7 HTTP Parsing & Normalization",
      detail:
        "Decodes URL/Unicode encodings and inspects headers, cookies, query strings, and JSON/form bodies rather than just IP/port headers.",
    },
    {
      title: "Managed Rule Sets & Anomaly Scoring",
      detail:
        "Uses curated signatures (such as OWASP CRS concepts) plus cumulative anomaly scoring to catch SQLi, XSS, path traversal, and command injection.",
    },
    {
      title: "Rate Limiting & Virtual Patching",
      detail:
        "Throttles brute-force logins and lets teams deploy emergency edge rules to block a newly announced CVE while developers ship the real code patch.",
    },
    {
      title: "Detection (Log) Mode vs. Blocking Mode",
      detail:
        "Lets engineers observe rule matches safely in production before flipping to active 403 blocking.",
    },
  ],
  attackSurface: [
    {
      title: "Origin IP Exposure (Direct-to-Origin Bypass)",
      detail:
        "If your backend server accepts connections directly on its public IP, attackers simply skip the WAF domain and hit the origin IP.",
    },
    {
      title: "Business-Logic & Authorization Flaws (BOLA/IDOR)",
      detail:
        "Changing ?orderId=105 to ?orderId=106 is syntactically valid HTTP—a WAF has no idea which user owns order 106.",
    },
    {
      title: "Payload Obfuscation & Body Size Limits",
      detail:
        "Attackers test encoding tricks, uncommon Content-Types, or oversized JSON bodies to evade naive regex rules.",
    },
    {
      title: "False Positives Breaking Real Users",
      detail:
        "Strict SQLi/XSS rules can accidentally block legitimate blog posts, code snippets, or rich-text inputs if left untuned.",
    },
  ],
  realWorldScenarios: [
    {
      title: "Virtual Patching a Zero-Day Before Monday",
      outcome:
        "A critical framework RCE vulnerability drops on Friday night; the security team deploys a targeted WAF rule matching the exploit header within 20 minutes while engineers patch and test over the weekend.",
      prevention:
        "Use WAF virtual patching as a temporary shield—and still ship the underlying dependency upgrade.",
    },
    {
      title: "Why a WAF Missed an IDOR Data Leak",
      outcome:
        "An API endpoint returns another customer's invoice when an attacker increments the numeric ID; every WAF rule passes because the HTTP request looks 100% normal.",
      prevention:
        "Treat WAF as defense-in-depth; enforce ownership checks in application code on every route.",
    },
  ],
  defenseMechanisms: [
    {
      title: "WAF = Defense-in-Depth, Not a Code Fix",
      detail:
        "Always fix root-cause vulnerabilities with parameterized SQL queries, context-aware output encoding, and deny-by-default authorization.",
      limitation:
        "A WAF cannot understand your business logic or replace secure coding and authentication.",
    },
    {
      title: "Lock Down Origin Ingress",
      detail:
        "Restrict backend firewall/security groups to accept HTTP traffic solely from your WAF/CDN edge.",
    },
    {
      title: "Tune in Detection Mode First",
      detail:
        "Run new rule sets in Log-Only mode for several days, inspect false positives on rich-text/API routes, then enable Blocking mode.",
    },
  ],
  practicalExample: {
    title: "What a WAF Sees vs. What a Network Firewall Sees",
    summary:
      "A network firewall only sees TCP/IP (Source IP → Port 443). A WAF decrypts TLS at the edge and inspects the actual HTTP payload below—spotting the SQL injection attempt inside the query parameter.",
    codeSnippet: `GET /api/products?category=books' UNION SELECT username,password FROM users-- HTTP/2
Host: shop.example.com
User-Agent: sqlmap/1.8

# WAF Decision: 403 Forbidden (Matched SQLi signature + anomaly threshold)`,
  },
  knowledgeCheck: [
    {
      id: "waf-q1",
      question:
        "Your API has a BOLA/IDOR bug where /api/invoices/106 leaks another user's PDF. Will turning on a standard WAF in Blocking mode fix this vulnerability?",
      options: [
        "Yes—WAFs verify user session ownership automatically",
        "No—the HTTP request is valid and must be fixed in app code",
        "Yes—as long as TLS 1.3 and strict CSP are enabled",
      ],
      correctIndex: 1,
      explanation:
        "A WAF inspects HTTP syntax and attack signatures; it cannot know your application's business ownership rules. BOLA/IDOR must be fixed in backend authorization logic.",
    },
    {
      id: "waf-q2",
      question:
        "Why do security engineers usually enable a new WAF rule set in Detection (Log-Only) mode before switching to Blocking mode?",
      options: [
        "To spot and tune false positives before blocking real users",
        "Because Detection mode automatically patches origin SQL queries",
        "Because Blocking mode only inspects unencrypted HTTP traffic",
      ],
      correctIndex: 0,
      explanation:
        "Testing in Detection mode reveals whether normal user traffic (like rich text or JSON payloads) triggers noisy rules before you turn on active 403 blocking.",
    },
    {
      id: "waf-q3",
      question:
        "How can an attacker bypass a cloud WAF if the origin server isn't locked down?",
      options: [
        "By sending requests directly to the origin server's public IP",
        "By switching from GET requests to standard POST requests",
        "By clearing browser cookies between login attempts",
      ],
      correctIndex: 0,
      explanation:
        "If the origin server accepts public traffic from anywhere, attackers who discover its real IP can connect directly and skip the cloud WAF entirely.",
    },
  ],
  faqs: [
    {
      question: "Does using a WAF mean my team doesn't need parameterized SQL queries?",
      answer:
        "No. A WAF is a valuable outer defense-in-depth layer, but attackers constantly look for encoding/parser bypasses. Parameterized queries eliminate SQL injection at the root.",
    },
    {
      question: "What is the difference between a firewall and a WAF?",
      answer:
        "A traditional network firewall filters IP addresses and TCP/UDP ports (Layers 3–4). A WAF operates at Layer 7 to inspect HTTP/HTTPS requests, headers, cookies, and payloads.",
    },
  ],
  references: [
    {
      title: "OWASP Web Application Firewall (WAF) Guide",
      subtitle: "OWASP Foundation (owasp.org)",
      href: "https://owasp.org/www-community/Web_Application_Firewall",
    },
    {
      title: "OWASP Core Rule Set (CRS)",
      subtitle: "Open-source WAF rule project (coreruleset.org)",
      href: "https://coreruleset.org/",
    },
  ],
  relatedLinks: [
    {
      title: "OWASP Web Top 10:2025",
      subtitle: "Explore A01 Broken Access Control, Injection, and Misconfiguration",
      href: "/owasp/web",
      badge: "OWASP",
    },
    {
      title: "BOLA / IDOR Explained",
      subtitle: "Why authorization flaws look like normal HTTP traffic",
      href: "/dictionary/bola-idor",
      badge: "Dictionary",
    },
    {
      title: "OWASP ASVS v5.0.0 Hub",
      subtitle: "Verify application security controls in code, not just at the edge",
      href: "/owasp/asvs",
      badge: "ASVS",
    },
  ],
};
