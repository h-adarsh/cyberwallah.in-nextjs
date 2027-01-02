import type { RoadmapTrack } from "./types";

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: "beginner",
    shortLabel: "Complete Beginner",
    title: "Complete Beginner / Non-Tech",
    subtitle:
      "Start from zero jargon—learn how scams, networks, passwords, and digital privacy actually work in everyday life.",
    iconKey: "graduation-cap",
    skipIf:
      "Skip if you already understand HTTP, DNS, the CIA triad, and how phishing proxies bypass basic MFA.",
    paceLabel: "4 phases · ~3 hrs guided reading",
    phases: [
      {
        id: "beg-p1",
        phaseNumber: 1,
        title: "Scam Defense & Everyday Safety",
        description:
          "See how payment scams, lookalike phishing links, and malicious mobile apps trick people—and how to spot them fast.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Verify UPI recipient names and never enter a PIN to receive money",
          "Spot urgency lures and lookalike domains before clicking",
          "Understand why sideloaded APKs steal SMS OTPs",
          "Know what to do first if credentials are entered on a fake page",
        ],
        resources: [
          {
            id: "beg-p1-upi",
            title: "How Does UPI Securely Process a Payment?",
            href: "/security-uncovered/how-upi-works",
            section: "Uncovered",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p1-phish",
            title: "How Do Phishing & Credential Theft Work?",
            href: "/security-uncovered/how-phishing-works",
            section: "Uncovered",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p1-apk",
            title: "WhatsApp Parivahan APK Scam Case Study",
            href: "/cases/whatsapp-parivahan-apk-scam",
            section: "Cases",
            readTimeLabel: "5 min",
          },
          {
            id: "beg-p1-social",
            title: "Phishing & Social Engineering Fundamentals",
            href: "/basics/security/phishing-social-engineering",
            section: "Basics",
            readTimeLabel: "6 min",
          },
        ],
        quiz: [
          {
            id: "beg-q1",
            question:
              "Someone sends you a UPI 'collect request' and says you must enter your UPI PIN to receive a refund. What should you do?",
            options: [
              "Enter your UPI PIN quickly before the link expires",
              "Decline immediately—a UPI PIN only authorizes outgoing payments, never incoming money",
              "Lower your screen brightness and enter the PIN twice",
              "Share a screenshot of your bank balance to confirm",
            ],
            correctIndex: 1,
            explanation:
              "In UPI, you never enter a UPI PIN to receive money. Entering your PIN always authorizes money leaving your bank account.",
          },
          {
            id: "beg-q2",
            question:
              "Why are sideloaded APK files sent over chat apps especially dangerous on mobile phones?",
            options: [
              "They bypass official app-store checks and often request SMS/accessibility permissions to intercept OTPs",
              "They automatically upgrade your phone's cellular plan",
              "They only affect desktop browsers, not mobile phones",
              "They convert all HTTPS traffic into PDF files",
            ],
            correctIndex: 0,
            explanation:
              "Malicious APKs installed outside official stores frequently abuse SMS and accessibility permissions to silently read OTPs and banking screens.",
          },
          {
            id: "beg-q3",
            question:
              "Does seeing the HTTPS padlock in a browser guarantee that a login website belongs to your real bank or employer?",
            options: [
              "Yes—attackers cannot obtain TLS certificates",
              "No—HTTPS only encrypts the connection; attackers can still put HTTPS on lookalike domains",
              "Yes—the padlock verifies the company's legal registration",
              "Only when browsing on public Wi-Fi",
            ],
            correctIndex: 1,
            explanation:
              "The padlock confirms an encrypted tunnel to whatever domain is in the address bar—including lookalike phishing domains.",
          },
        ],
      },
      {
        id: "beg-p2",
        phaseNumber: 2,
        title: "Internet & Networking Foundations",
        description:
          "Demystify how messages travel from your phone through Wi-Fi routers, DNS lookups, and servers across the internet.",
        estimatedReadLabel: "~50 min read + quiz",
        competencies: [
          "Trace how data breaks into packets and crosses routers",
          "Understand what DNS does when you type a website name",
          "Recognize why unencrypted traffic is readable on shared networks",
          "Connect visual protocol diagrams to real-world browsing",
        ],
        resources: [
          {
            id: "beg-p2-hub",
            title: "Networking Basics Hub",
            href: "/basics/networks",
            section: "Basics",
            readTimeLabel: "Overview",
          },
          {
            id: "beg-p2-travel",
            title: "How Data Travels Across the Internet",
            href: "/basics/networks/how-data-travels",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p2-dns",
            title: "How DNS Works",
            href: "/basics/networks/how-dns-works",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p2-encap",
            title: "From fetch() to Wire: Packet Encapsulation",
            href: "/learn/fetch-to-wire-encapsulation",
            section: "Lessons",
            readTimeLabel: "8 min",
          },
          {
            id: "beg-p2-diag",
            title: "Interactive Protocol & Architecture Diagrams",
            href: "/diagrams",
            section: "Diagrams",
            readTimeLabel: "Interactive",
          },
        ],
        quiz: [
          {
            id: "beg-p2-q1",
            question: "What is the primary job of DNS when you visit cyberwallah.in?",
            options: [
              "Encrypting your saved browser passwords",
              "Translating the human-readable domain name into an IP address",
              "Blocking all JavaScript from running on the page",
              "Compressing images inside your phone's storage",
            ],
            correctIndex: 1,
            explanation:
              "DNS acts like the internet's phonebook, resolving domain names like cyberwallah.in into IP addresses that routers use to deliver packets.",
          },
          {
            id: "beg-p2-q2",
            question:
              "Why does internet traffic get split into small packets instead of moving as one giant file?",
            options: [
              "Packets allow networks to route, share bandwidth, and retransmit only lost pieces cleanly",
              "Large files cannot contain text characters",
              "Routers only forward data on weekends",
              "Packets permanently delete themselves after one hop",
            ],
            correctIndex: 0,
            explanation:
              "Packet switching lets many users share links efficiently and recover from dropped data by resending only missing packets.",
          },
          {
            id: "beg-p2-q3",
            question: "Which layer adds source and destination IP addresses for routing across networks?",
            options: [
              "Application layer",
              "Network (IP) layer",
              "Physical copper wire only",
              "Browser CSS engine",
            ],
            correctIndex: 1,
            explanation:
              "The Network layer (IP) attaches source and destination IP addresses so routers can forward packets between networks.",
          },
        ],
      },
      {
        id: "beg-p3",
        phaseNumber: 3,
        title: "Core Security Primitives",
        description:
          "Build a rock-solid mental model of Confidentiality, Integrity, Availability, encryption vs. hashing, and layered defense.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Apply the CIA Triad to evaluate everyday security risks",
          "Distinguish encoding, hashing, and encryption accurately",
          "Separate authentication (who you are) from authorization (what you can do)",
          "Understand why defense-in-depth relies on multiple independent layers",
        ],
        resources: [
          {
            id: "beg-p3-cia",
            title: "The CIA Triad Explained",
            href: "/basics/security/cia-triad",
            section: "Basics",
            readTimeLabel: "5 min",
          },
          {
            id: "beg-p3-crypto",
            title: "Encoding vs. Hashing vs. Encryption",
            href: "/basics/security/encoding-hashing-encryption",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p3-auth",
            title: "Authentication vs. Authorization",
            href: "/basics/security/authn-vs-authz",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "beg-p3-did",
            title: "Defense in Depth",
            href: "/basics/security/defense-in-depth",
            section: "Basics",
            readTimeLabel: "5 min",
          },
        ],
        quiz: [
          {
            id: "beg-p3-q1",
            question:
              "Why should websites store a salted cryptographic hash of your password instead of Base64-encoding it?",
            options: [
              "Base64 is reversible by anyone without a key, whereas a proper password hash is one-way",
              "Base64 only works on numeric PINs",
              "Hashing makes the password shorter so it fits in a URL",
              "Base64 requires a paid hardware token",
            ],
            correctIndex: 0,
            explanation:
              "Encoding (like Base64) only changes format and is trivially decoded. One-way password hashing (with salt) protects passwords even if the database leaks.",
          },
          {
            id: "beg-p3-q2",
            question:
              "An attacker alters a bank transfer amount in transit without reading your password. Which CIA Triad pillar was violated?",
            options: [
              "Integrity",
              "Availability only",
              "Physical cooling",
              "Compression",
            ],
            correctIndex: 0,
            explanation:
              "Integrity means data has not been tampered with or altered in an unauthorized way.",
          },
          {
            id: "beg-p3-q3",
            question:
              "You log in successfully, but the app blocks you from opening the admin billing page. Which check stopped you?",
            options: [
              "Authorization",
              "DNS resolution",
              "TLS handshake",
              "Base64 decoding",
            ],
            correctIndex: 0,
            explanation:
              "Authentication proved who you are; authorization decides what resources or actions your account is permitted to access.",
          },
        ],
      },
      {
        id: "beg-p4",
        phaseNumber: 4,
        title: "Everyday Privacy, Accounts & Data Rights",
        description:
          "Connect personal security habits—passkeys, backups, and consent—with modern data-protection rights.",
        estimatedReadLabel: "~40 min read + quiz",
        competencies: [
          "Explain why origin-bound passkeys outperform SMS OTPs",
          "Understand the 3-2-1 backup rule against ransomware or device loss",
          "Know your core rights as a Data Principal under India's DPDP Act",
          "Recognize how consent notices and data minimization protect users",
        ],
        resources: [
          {
            id: "beg-p4-dpdpa",
            title: "DPDP Act Visual Learning Track",
            href: "/basics/dpdpa",
            section: "Basics",
            readTimeLabel: "Overview",
          },
          {
            id: "beg-p4-chars",
            title: "DPDPA: Foundations & The 4 Characters",
            href: "/basics/dpdpa/foundations-and-characters",
            section: "Basics",
            readTimeLabel: "7 min",
          },
          {
            id: "beg-p4-passkeys",
            title: "Passkeys & FIDO2 Glossary Entry",
            href: "/dictionary/passkeys-fido2",
            section: "Dictionary",
            readTimeLabel: "4 min",
          },
          {
            id: "beg-p4-backup",
            title: "Backups & The 3-2-1 Rule",
            href: "/basics/security/backups-3-2-1-rule",
            section: "Basics",
            readTimeLabel: "5 min",
          },
        ],
        practiceNote:
          "Linux Terminal & OS Basics — interactive CLI labs planned for a future Labs release.",
        quiz: [
          {
            id: "beg-p4-q1",
            question: "What does the '1' in the 3-2-1 backup rule stand for?",
            options: [
              "1 copy stored off-site (or offline/immutable) away from your primary location",
              "1 password shared across all backup drives",
              "1 backup per year",
              "1 single folder on the same desktop",
            ],
            correctIndex: 0,
            explanation:
              "The 3-2-1 rule means 3 copies of data, on 2 different media types, with at least 1 copy off-site (and ideally offline/immutable).",
          },
          {
            id: "beg-p4-q2",
            question:
              "Under India's DPDP Act, what do we call the individual whose personal data is being processed?",
            options: [
              "Data Principal",
              "Data Processor",
              "Consent Auditor",
              "Network Switch",
            ],
            correctIndex: 0,
            explanation:
              "Under the DPDP Act, the individual to whom personal data relates is the Data Principal.",
          },
          {
            id: "beg-p4-q3",
            question: "Why are FIDO2 passkeys resistant to lookalike-domain phishing?",
            options: [
              "The browser binds the cryptographic signature to the genuine domain origin",
              "They disable Wi-Fi whenever an email arrives",
              "They send your password via encrypted SMS",
              "They store plaintext hints on public servers",
            ],
            correctIndex: 0,
            explanation:
              "Passkeys verify the exact website origin cryptographically in the browser, so they will not sign in on a fake lookalike domain.",
          },
        ],
      },
    ],
  },
  {
    id: "web-dev",
    shortLabel: "Web Developer",
    title: "Web Developer (JS/TS, Python, Backend)",
    subtitle:
      "Master practical application security—broken access control, injection, SSRF/CSRF boundaries, OAuth 2.0 + PKCE, and ASVS verification.",
    iconKey: "code",
    skipIf:
      "Skip if you already audit APIs against OWASP Top 10 / ASVS v5.0 and review OAuth token flows regularly.",
    paceLabel: "4 phases · ~3.5 hrs guided reading",
    phases: [
      {
        id: "dev-p1",
        phaseNumber: 1,
        title: "Broken Access Control & IDOR",
        description:
          "Fix the #1 web vulnerability class—object-level authorization failures, privilege escalation, and missing server-side ownership checks.",
        estimatedReadLabel: "~50 min read + quiz",
        competencies: [
          "Spot BOLA/IDOR bugs where predictable IDs leak another user's records",
          "Enforce object-level authorization on every backend handler, not just UI routes",
          "Map access-control requirements directly to OWASP ASVS controls",
          "Distinguish authentication checks from resource-ownership checks",
        ],
        resources: [
          {
            id: "dev-p1-owasp",
            title: "OWASP Top 10:2025 Web Hub",
            href: "/owasp/web",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "dev-p1-a01",
            title: "A01 — Broken Access Control",
            href: "/owasp/web/a01",
            section: "OWASP",
            readTimeLabel: "7 min",
          },
          {
            id: "dev-p1-bola",
            title: "BOLA / IDOR Deep-Dive Glossary",
            href: "/dictionary/bola-idor",
            section: "Dictionary",
            readTimeLabel: "5 min",
          },
          {
            id: "dev-p1-asvs",
            title: "OWASP ASVS v5.0.0 Verification Hub",
            href: "/owasp/asvs",
            section: "OWASP",
            readTimeLabel: "Reference",
          },
        ],
        quiz: [
          {
            id: "dev-p1-q1",
            question:
              "An API endpoint GET /api/invoices/1042 checks that the caller has a valid JWT, but never checks if invoice 1042 belongs to that user. What is this flaw?",
            options: [
              "Broken Object Level Authorization (BOLA / IDOR)",
              "Cross-Site Scripting (XSS)",
              "DNS Cache Poisoning",
              "Weak TLS Cipher Suite",
            ],
            correctIndex: 0,
            explanation:
              "Checking authentication (valid JWT) without verifying resource ownership lets any signed-in user read other tenants' records—classic BOLA/IDOR.",
          },
          {
            id: "dev-p1-q2",
            question:
              "Does switching sequential integer IDs (/users/42) to UUIDs fix Broken Object Level Authorization?",
            options: [
              "No—UUIDs only make IDs harder to guess; server-side ownership checks are still mandatory",
              "Yes—UUIDs cryptographically enforce user permissions automatically",
              "Yes, as long as the endpoint uses POST instead of GET",
              "Only if HTTPS is disabled",
            ],
            correctIndex: 0,
            explanation:
              "Non-guessable IDs reduce enumeration, but if an ID leaks via logs, referrals, or shared links, only server-side authorization stops access.",
          },
          {
            id: "dev-p1-q3",
            question: "Where should access-control rules always be enforced?",
            options: [
              "In server-side API/backend handlers on every request",
              "Only by hiding buttons in React/Next.js frontend components",
              "Only inside client-side localStorage flags",
              "Only inside CSS media queries",
            ],
            correctIndex: 0,
            explanation:
              "Frontend UI hiding is UX only; attackers call backend APIs directly, so authorization must be enforced on the server.",
          },
        ],
      },
      {
        id: "dev-p2",
        phaseNumber: 2,
        title: "Injection & Input Defense",
        description:
          "Understand why parameterized queries and context-aware output encoding fix injection at the root—and where WAFs fit as defense-in-depth.",
        estimatedReadLabel: "~50 min read + quiz",
        competencies: [
          "Eliminate SQL injection using parameterized queries / prepared statements",
          "Understand why WAFs cannot replace fixing vulnerable backend code",
          "See how WAFs inspect HTTP methods, headers, and bodies in log vs. block mode",
          "Separate input validation from context-aware output encoding",
        ],
        resources: [
          {
            id: "dev-p2-a05",
            title: "A05 — Injection (OWASP Top 10:2025)",
            href: "/owasp/web/a05",
            section: "OWASP",
            readTimeLabel: "7 min",
          },
          {
            id: "dev-p2-waf",
            title: "How Does a WAF Protect a Web Application?",
            href: "/security-uncovered/how-waf-works",
            section: "Uncovered",
            readTimeLabel: "6 min",
          },
          {
            id: "dev-p2-sqli",
            title: "SQL Injection Glossary & Prevention",
            href: "/dictionary/sql-injection",
            section: "Dictionary",
            readTimeLabel: "5 min",
          },
          {
            id: "dev-p2-asvs",
            title: "ASVS v5.0 Validation & Sanitization Controls",
            href: "/owasp/asvs",
            section: "OWASP",
            readTimeLabel: "Reference",
          },
        ],
        quiz: [
          {
            id: "dev-p2-q1",
            question: "What is the primary root-cause fix for SQL Injection?",
            options: [
              "Parameterized queries (prepared statements) separating SQL structure from user data",
              "Deploying a WAF and leaving string concatenation in SQL code",
              "Stripping single quotes in frontend JavaScript only",
              "Renaming database tables to random strings",
            ],
            correctIndex: 0,
            explanation:
              "Parameterized queries ensure user input is always treated as data rather than executable SQL syntax, regardless of special characters.",
          },
          {
            id: "dev-p2-q2",
            question:
              "Why do teams often deploy a new WAF rule in Detection (Log-Only) mode before switching to Blocking mode?",
            options: [
              "To catch false positives on legitimate traffic before blocking real customers",
              "Because WAFs cannot read HTTP headers in Blocking mode",
              "Because Detection mode automatically patches SQL queries in source code",
              "To disable TLS termination on the CDN",
            ],
            correctIndex: 0,
            explanation:
              "Running new signatures in Detection mode lets engineers tune out false positives on legitimate payloads before enforcing blocks.",
          },
          {
            id: "dev-p2-q3",
            question: "Which attack class does a signature-based WAF routinely miss?",
            options: [
              "Business-logic and BOLA/IDOR flaws where the HTTP request looks syntactically normal",
              "Basic unencoded ' OR 1=1 payloads in a query string",
              "Missing HTTP Host headers",
              "Excessive request bursts from a single IP",
            ],
            correctIndex: 0,
            explanation:
              "Changing ?invoiceId=1042 to 1043 looks like completely normal HTTP syntax to a WAF—only backend authorization catches it.",
          },
        ],
      },
      {
        id: "dev-p3",
        phaseNumber: 3,
        title: "SSRF, CSRF & Browser Trust Boundaries",
        description:
          "Review server-side request forgery, cross-site request forgery, and origin/cookie boundaries conceptually across backend and browser.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Explain how SSRF abuses server-side URL fetchers to reach internal metadata IPs",
          "Understand how SameSite cookies and CSRF tokens block forged cross-origin requests",
          "Identify trust boundaries between browser origins, reverse proxies, and internal APIs",
          "Audit URL-fetch features using allowlists and network egress controls",
        ],
        resources: [
          {
            id: "dev-p3-ssrf",
            title: "Server-Side Request Forgery (SSRF)",
            href: "/dictionary/ssrf",
            section: "Dictionary",
            readTimeLabel: "5 min",
          },
          {
            id: "dev-p3-csrf",
            title: "Cross-Site Request Forgery (CSRF)",
            href: "/dictionary/csrf",
            section: "Dictionary",
            readTimeLabel: "5 min",
          },
          {
            id: "dev-p3-web",
            title: "OWASP Top 10:2025 Web Checklist",
            href: "/owasp/web",
            section: "OWASP",
            readTimeLabel: "Reference",
          },
          {
            id: "dev-p3-diag",
            title: "Interactive Architecture & Attack Diagrams",
            href: "/diagrams",
            section: "Diagrams",
            readTimeLabel: "Interactive",
          },
        ],
        quiz: [
          {
            id: "dev-p3-q1",
            question:
              "A backend 'fetch link preview' endpoint accepts any URL from a user and returns the response. Which risk is introduced?",
            options: [
              "SSRF—attackers may target internal services or cloud metadata endpoints like 169.254.169.254",
              "Physical USB tampering",
              "Weak bcrypt work factor",
              "Missing CSS minification",
            ],
            correctIndex: 0,
            explanation:
              "When a server fetches arbitrary user-supplied URLs without strict destination/IP-range controls, attackers can pivot into internal networks and metadata services.",
          },
          {
            id: "dev-p3-q2",
            question: "Which cookie attribute helps mitigate basic Cross-Site Request Forgery (CSRF)?",
            options: [
              "SameSite=Lax or SameSite=Strict (alongside anti-CSRF tokens on state-changing requests)",
              "Max-Age=99999999",
              "Domain=*",
              "Removing HttpOnly",
            ],
            correctIndex: 0,
            explanation:
              "SameSite restricts when browsers attach session cookies on cross-site requests, pairing well with anti-CSRF tokens.",
          },
          {
            id: "dev-p3-q3",
            question: "Why is checking only the URL string 'startsWith(\"https://\")' insufficient to stop SSRF?",
            options: [
              "Attackers can still supply internal HTTPS hosts, DNS rebinding, or redirects to private IP ranges",
              "HTTPS URLs cannot resolve domain names",
              "Browsers strip https:// before sending JSON",
              "TLS disables all port numbers",
            ],
            correctIndex: 0,
            explanation:
              "Effective SSRF defense validates resolved IP addresses after DNS lookup (blocking loopback/private/link-local ranges), disables unsafe redirects, and restricts egress.",
          },
        ],
      },
      {
        id: "dev-p4",
        phaseNumber: 4,
        title: "API Security, Tokens & OAuth",
        description:
          "Master modern OAuth 2.0 + PKCE, API Top 10 risks, approved cryptography, and real-world OAuth token-theft blast radius.",
        estimatedReadLabel: "~55 min read + quiz",
        competencies: [
          "Implement OAuth 2.0 Authorization Code + PKCE with state validation",
          "Enforce audience (aud), issuer (iss), expiry (exp), and scopes on APIs",
          "Choose approved algorithms (AES-GCM, Argon2id) over deprecated ones",
          "Design for OAuth refresh-token rotation and rapid revocation",
        ],
        resources: [
          {
            id: "dev-p4-api",
            title: "OWASP API Security Top 10 Hub",
            href: "/owasp/api",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "dev-p4-oauth",
            title: "How Do OAuth 2.0 & Access Tokens Work?",
            href: "/security-uncovered/how-oauth-works",
            section: "Uncovered",
            readTimeLabel: "7 min",
          },
          {
            id: "dev-p4-crypto",
            title: "ASVS Appendix C & D Cryptography Table",
            href: "/owasp/asvs/crypto",
            section: "OWASP",
            readTimeLabel: "Reference",
          },
          {
            id: "dev-p4-case",
            title: "Salesloft Drift OAuth Refresh Token Theft",
            href: "/cases/salesloft-drift-oauth-refresh-theft",
            section: "Cases",
            readTimeLabel: "5 min",
          },
          {
            id: "dev-p4-std",
            title: "OWASP ASVS Standard Profile",
            href: "/standards/owasp-web-asvs",
            section: "Standards",
            readTimeLabel: "6 min",
          },
        ],
        practiceNote:
          "Hands-on BOLA/IDOR API lab planned for a future Labs release.",
        quiz: [
          {
            id: "dev-p4-q1",
            question: "What does PKCE protect against in the OAuth 2.0 Authorization Code flow?",
            options: [
              "An attacker intercepting the authorization code and exchanging it for tokens without the code_verifier",
              "SQL injection inside the user's local browser cache",
              "Forging TLS root certificates",
              "Brute-forcing 256-bit AES keys",
            ],
            correctIndex: 0,
            explanation:
              "PKCE binds the token exchange to the secret code_verifier generated by the legitimate client at the start of the flow.",
          },
          {
            id: "dev-p4-q2",
            question:
              "Which password-hashing algorithm is approved in modern OWASP ASVS cryptography guidance?",
            options: ["Argon2id", "MD5", "SHA-1", "Base64"],
            correctIndex: 0,
            explanation:
              "Argon2id is the modern recommended memory-hard KDF/password hashing algorithm, whereas MD5 and SHA-1 are disallowed.",
          },
          {
            id: "dev-p4-q3",
            question: "Why should an API validate the 'aud' (audience) claim on an incoming JWT access token?",
            options: [
              "To ensure a token issued for another service cannot be replayed against this API",
              "To compress the HTTP response body",
              "To bypass rate limiting for admin users",
              "To automatically refresh expired cookies",
            ],
            correctIndex: 0,
            explanation:
              "Checking aud prevents token-confusion attacks where a valid token meant for Service A is replayed at Service B.",
          },
        ],
      },
    ],
  },
  {
    id: "it-network",
    shortLabel: "IT & Networking",
    title: "IT & Networking Learners",
    subtitle:
      "Connect packet encapsulation, firewalls, WAF inspection, SOC triage, and container hardening into one operational picture.",
    iconKey: "network",
    skipIf:
      "Skip if you already work daily with packet captures, WAF tuning, SOC alert triage, and host/container hardening.",
    paceLabel: "4 phases · ~3 hrs guided reading",
    phases: [
      {
        id: "net-p1",
        phaseNumber: 1,
        title: "Traffic, Packets & Encapsulation",
        description:
          "Follow headers, IP/MAC addressing, DHCP, and the TCP 3-way handshake down to the wire.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Trace L7 → L4 → L3 → L2 encapsulation from browser to wire",
          "Explain how IP addresses, MAC addresses, and DHCP work together",
          "Walk through SYN, SYN-ACK, ACK during TCP connection setup",
          "Read protocol flow diagrams to diagnose connectivity vs. security issues",
        ],
        resources: [
          {
            id: "net-p1-encap",
            title: "From fetch() to Wire: Encapsulation",
            href: "/learn/fetch-to-wire-encapsulation",
            section: "Lessons",
            readTimeLabel: "8 min",
          },
          {
            id: "net-p1-dhcp",
            title: "IP Addresses, MAC Addresses & DHCP",
            href: "/learn/ip-mac-and-dhcp",
            section: "Lessons",
            readTimeLabel: "7 min",
          },
          {
            id: "net-p1-tcp",
            title: "The TCP Three-Way Handshake",
            href: "/learn/tcp-three-way-handshake",
            section: "Lessons",
            readTimeLabel: "7 min",
          },
          {
            id: "net-p1-diag",
            title: "Interactive Protocol & Network Diagrams",
            href: "/diagrams",
            section: "Diagrams",
            readTimeLabel: "Interactive",
          },
        ],
        practiceNote:
          "Live Wireshark/PCAP analysis labs are not hosted yet — pair these lessons with your own local capture.",
        quiz: [
          {
            id: "net-p1-q1",
            question: "Which address stays the same end-to-end across routers, while MAC addresses change at each hop?",
            options: [
              "IP address",
              "Ethernet frame preamble",
              "Switch port number",
              "ARP broadcast cache",
            ],
            correctIndex: 0,
            explanation:
              "IP addresses identify logical source and destination across networks, whereas Layer 2 MAC addresses are rewritten at each router hop.",
          },
          {
            id: "net-p1-q2",
            question: "What is the correct sequence of flags in a standard TCP three-way handshake?",
            options: [
              "SYN → SYN-ACK → ACK",
              "FIN → ACK → SYN",
              "RST → SYN → FIN",
              "DNS → ARP → ICMP",
            ],
            correctIndex: 0,
            explanation:
              "The client sends SYN, the server replies with SYN-ACK, and the client completes the handshake with ACK.",
          },
          {
            id: "net-p1-q3",
            question: "What role does DHCP play when a laptop joins an office Wi-Fi network?",
            options: [
              "Automatically assigns an IP address, subnet mask, gateway, and DNS server",
              "Encrypts all database backups on disk",
              "Replaces TLS certificates on external websites",
              "Blocks unauthorized PowerShell scripts",
            ],
            correctIndex: 0,
            explanation:
              "DHCP leases IP configuration parameters automatically so hosts can communicate without manual static setup.",
          },
        ],
      },
      {
        id: "net-p2",
        phaseNumber: 2,
        title: "Firewalls, WAFs & Edge Inspection",
        description:
          "Contrast network-layer firewalls and NAT with Layer 7 Web Application Firewalls inspecting HTTP payloads.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Distinguish stateful network firewalls (L3/L4) from WAFs (L7)",
          "Understand how switches, routers, and NAT shape perimeter visibility",
          "Trace WAF reverse-proxy inspection, anomaly scoring, and rule tuning",
          "Know why encrypted TLS must terminate before a WAF can inspect HTTP",
        ],
        resources: [
          {
            id: "net-p2-fw",
            title: "Firewalls Explained",
            href: "/basics/networks/firewalls-explained",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "net-p2-nat",
            title: "Switches, Routers & NAT",
            href: "/basics/networks/switches-routers-nat",
            section: "Basics",
            readTimeLabel: "6 min",
          },
          {
            id: "net-p2-waf",
            title: "How Does a WAF Protect a Web Application?",
            href: "/security-uncovered/how-waf-works",
            section: "Uncovered",
            readTimeLabel: "6 min",
          },
          {
            id: "net-p2-dict",
            title: "Firewall Glossary Entry",
            href: "/dictionary/firewall",
            section: "Dictionary",
            readTimeLabel: "4 min",
          },
        ],
        quiz: [
          {
            id: "net-p2-q1",
            question: "Why can a traditional L3/L4 firewall not block a SQL injection payload inside an HTTPS request?",
            options: [
              "L3/L4 firewalls only inspect IP addresses and TCP/UDP ports, not decrypted HTTP payloads",
              "L3/L4 firewalls only filter outbound email",
              "SQL injection runs at Layer 1 physical cabling",
              "HTTPS uses UDP port 53 exclusively",
            ],
            correctIndex: 0,
            explanation:
              "Inspecting HTTP paths, headers, and bodies requires Layer 7 visibility (such as a WAF after TLS termination).",
          },
          {
            id: "net-p2-q2",
            question: "What does NAT (Network Address Translation) commonly do at a home or office gateway?",
            options: [
              "Maps private internal IP addresses to a shared public IP address",
              "Signs OAuth JWT tokens for SaaS apps",
              "Replaces DNS resolvers with local hosts files",
              "Scans PDF attachments for macros",
            ],
            correctIndex: 0,
            explanation:
              "NAT translates between private RFC 1918 addresses inside a LAN and public IPv4 addresses on the internet.",
          },
          {
            id: "net-p2-q3",
            question: "What does 'stateful' mean in a stateful packet-filtering firewall?",
            options: [
              "It tracks active connection state so legitimate return traffic is allowed automatically",
              "It stores every user's plaintext password in RAM",
              "It reboots after every blocked packet",
              "It operates without any rulebase",
            ],
            correctIndex: 0,
            explanation:
              "Stateful firewalls maintain a connection table, allowing return packets belonging to established outbound sessions.",
          },
        ],
      },
      {
        id: "net-p3",
        phaseNumber: 3,
        title: "SOC Operations, Risk & Security Audits",
        description:
          "See how telemetry becomes prioritized SOC alerts, how L2 responders contain hosts without wiping evidence, and how NIST CSF / CIS Controls structure defense.",
        estimatedReadLabel: "~50 min read + quiz",
        competencies: [
          "Walk through telemetry → normalization → correlation → triage → containment",
          "Explain why host network isolation comes before re-imaging",
          "Map operational security tasks to NIST CSF 2.0 and CIS Controls",
          "Analyze how attackers abuse legitimate SaaS channels in real incidents",
        ],
        resources: [
          {
            id: "net-p3-soc",
            title: "How Does a SOC Detect & Respond to an Alert?",
            href: "/security-uncovered/how-soc-works",
            section: "Uncovered",
            readTimeLabel: "7 min",
          },
          {
            id: "net-p3-nist",
            title: "NIST CSF 2.0 Profile",
            href: "/standards/nist-csf",
            section: "Standards",
            readTimeLabel: "7 min",
          },
          {
            id: "net-p3-cis",
            title: "CIS Controls Profile",
            href: "/standards/cis-controls",
            section: "Standards",
            readTimeLabel: "6 min",
          },
          {
            id: "net-p3-case",
            title: "Operation FlightNight (Slack C2) Case Study",
            href: "/cases/operation-flightnight-slack-c2",
            section: "Cases",
            readTimeLabel: "5 min",
          },
        ],
        practiceNote:
          "Hands-on Nmap/recon & log-triage labs planned for a future Labs release.",
        quiz: [
          {
            id: "net-p3-q1",
            question: "Why should a SOC isolate a compromised laptop on the network before wiping it?",
            options: [
              "To cut off attacker traffic while preserving volatile memory and forensic logs for scoping",
              "Because wiping requires disabling EDR first",
              "To allow lateral movement to finish cleanly",
              "Because SIEM rules only run on offline machines",
            ],
            correctIndex: 0,
            explanation:
              "Network isolation stops active C2 and lateral movement while keeping evidence intact so responders can find the root cause.",
          },
          {
            id: "net-p3-q2",
            question: "Which CIS Controls Implementation Group is designed first for small teams building essential cyber hygiene?",
            options: ["IG1", "IG3", "Tier 4", "Annex Z"],
            correctIndex: 0,
            explanation:
              "IG1 defines essential cyber hygiene safeguards that every organization—especially smaller teams—should prioritize first.",
          },
          {
            id: "net-p3-q3",
            question: "Which new top-level function was added in NIST CSF 2.0 to anchor risk decisions across the other five?",
            options: ["Govern", "Decrypt", "Patch", "Advertise"],
            correctIndex: 0,
            explanation:
              "NIST CSF 2.0 added Govern alongside Identify, Protect, Detect, Respond, and Recover.",
          },
        ],
      },
      {
        id: "net-p4",
        phaseNumber: 4,
        title: "Container & Host Hardening",
        description:
          "Harden hosts and containers using OWASP Docker controls, CIS safeguards, Zero Trust principles, and ransomware lessons.",
        estimatedReadLabel: "~40 min read + quiz",
        competencies: [
          "Avoid running containers as root with unnecessary Linux capabilities",
          "Apply Zero Trust's 'never trust, always verify' mindset to internal networks",
          "See how exposed build tools like Jenkins become ransomware entry points",
          "Combine network segmentation with immutable backups",
        ],
        resources: [
          {
            id: "net-p4-docker",
            title: "OWASP Docker Security Top 10",
            href: "/owasp/docker",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "net-p4-cis",
            title: "CIS Controls Implementation Checklist",
            href: "/standards/cis-controls",
            section: "Standards",
            readTimeLabel: "6 min",
          },
          {
            id: "net-p4-case",
            title: "Brontoo C-Edge Jenkins Ransomware Case",
            href: "/cases/brontoo-cedge-jenkins-ransomware",
            section: "Cases",
            readTimeLabel: "5 min",
          },
          {
            id: "net-p4-zt",
            title: "Zero Trust Glossary Entry",
            href: "/dictionary/zero-trust",
            section: "Dictionary",
            readTimeLabel: "4 min",
          },
        ],
        quiz: [
          {
            id: "net-p4-q1",
            question: "Why should production containers avoid running as UID 0 (root) whenever possible?",
            options: [
              "If an app inside the container is compromised, non-root limits blast radius and container-escape impact",
              "Non-root containers automatically bypass TLS verification",
              "Docker refuses to pull images for root users",
              "Root containers cannot bind to TCP ports",
            ],
            correctIndex: 0,
            explanation:
              "Running as a non-root user and dropping unneeded capabilities enforces least privilege if an attacker exploits the containerized process.",
          },
          {
            id: "net-p4-q2",
            question: "What is the core assumption behind Zero Trust Architecture?",
            options: [
              "Never trust implicitly based on network location—verify identity, device posture, and least privilege on every request",
              "Trust every device once it connects to the office Wi-Fi",
              "Disable all encryption inside the corporate LAN",
              "Replace authentication with IP allowlists alone",
            ],
            correctIndex: 0,
            explanation:
              "Zero Trust assumes breach and verifies every access request continuously regardless of whether it originates inside or outside the perimeter.",
          },
          {
            id: "net-p4-q3",
            question: "Why are exposed CI/CD or admin tools (like Jenkins) frequent ransomware entry points?",
            options: [
              "They often hold high-privilege credentials, build access, and network reach into production environments",
              "They only run on mobile phones",
              "They automatically encrypt all backups",
              "They cannot be placed behind authentication",
            ],
            correctIndex: 0,
            explanation:
              "Unpatched or internet-exposed CI/CD servers give attackers both code-execution capability and stored secrets into internal infrastructure.",
          },
        ],
      },
    ],
  },
  {
    id: "ai-llm",
    shortLabel: "AI & LLM Builders",
    title: "AI & LLM Builders",
    subtitle:
      "Secure LLM apps, RAG pipelines, and MCP-connected AI agents against prompt injection, tool abuse, and supply-chain compromise.",
    iconKey: "sparkles",
    skipIf:
      "Skip if you already threat-model indirect prompt injection, MCP tool boundaries, and AI package supply chains.",
    paceLabel: "4 phases · ~3 hrs guided reading",
    phases: [
      {
        id: "ai-p1",
        phaseNumber: 1,
        title: "Prompt Injection — Direct & Indirect",
        description:
          "Understand why LLMs blur instructions and untrusted data, and how indirect prompt injection hides inside web pages, docs, or emails.",
        estimatedReadLabel: "~40 min read + quiz",
        competencies: [
          "Distinguish direct user prompt injection from indirect injection in retrieved content",
          "Explain why system prompts alone are not a hard security boundary",
          "Review OWASP LLM01:2025 Prompt Injection mitigations",
          "Treat model outputs and tool results as untrusted input",
        ],
        resources: [
          {
            id: "ai-p1-llm",
            title: "OWASP Top 10 for LLM Applications 2025",
            href: "/owasp/llm",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "ai-p1-llm01",
            title: "LLM01 — Prompt Injection",
            href: "/owasp/llm/llm01",
            section: "OWASP",
            readTimeLabel: "7 min",
          },
          {
            id: "ai-p1-agents",
            title: "How Do AI Agents Securely Access External Tools? (MCP)",
            href: "/security-uncovered/how-ai-agents-work",
            section: "Uncovered",
            readTimeLabel: "7 min",
          },
        ],
        quiz: [
          {
            id: "ai-p1-q1",
            question: "What makes indirect prompt injection especially tricky for AI agents?",
            options: [
              "Malicious instructions are embedded inside external data (emails, web pages, tickets) the agent reads",
              "It requires physical access to the GPU server",
              "It only affects offline models with zero internet access",
              "It encrypts the user's keyboard driver",
            ],
            correctIndex: 0,
            explanation:
              "Indirect prompt injection hides attacker instructions inside untrusted documents or tool outputs that the LLM processes alongside system instructions.",
          },
          {
            id: "ai-p1-q2",
            question: "Should developers rely solely on 'Never reveal secrets' in a system prompt to enforce access control?",
            options: [
              "No—system prompts guide behavior, not hard authorization; enforce permissions outside the model",
              "Yes—LLMs treat system prompts as hardware-enforced firewalls",
              "Yes, as long as the prompt is written in uppercase",
              "Only if temperature is set to 0",
            ],
            correctIndex: 0,
            explanation:
              "Models cannot reliably separate instructions from data under adversarial inputs; real authorization must be enforced in deterministic code outside the LLM.",
          },
          {
            id: "ai-p1-q3",
            question: "How should an orchestrator treat text returned by an external MCP tool or web fetch?",
            options: [
              "As untrusted data that could contain injected instructions",
              "As trusted system-level code",
              "As pre-authenticated admin commands",
              "As immune to social engineering",
            ],
            correctIndex: 0,
            explanation:
              "External tool outputs originate outside your trust boundary and must be treated as untrusted data.",
          },
        ],
      },
      {
        id: "ai-p2",
        phaseNumber: 2,
        title: "Agent Tool Abuse & Sandboxing",
        description:
          "Gate AI agent tool calls with schema validation, least-privilege OAuth scopes, human-in-the-loop approvals, and isolated containers.",
        estimatedReadLabel: "~50 min read + quiz",
        competencies: [
          "Insert a deterministic policy & permission gate between LLM proposals and tool execution",
          "Require human-in-the-loop confirmation for destructive or external actions",
          "Isolate code/shell execution inside constrained sandboxes",
          "Apply least-privilege OAuth scopes to MCP servers and connectors",
        ],
        resources: [
          {
            id: "ai-p2-agents",
            title: "AI Agents & MCP Security Walkthrough",
            href: "/security-uncovered/how-ai-agents-work",
            section: "Uncovered",
            readTimeLabel: "7 min",
          },
          {
            id: "ai-p2-llm",
            title: "OWASP LLM Top 10 (Excessive Agency & Tool Risks)",
            href: "/owasp/llm",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "ai-p2-docker",
            title: "OWASP Docker Security (Sandbox Isolation)",
            href: "/owasp/docker",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "ai-p2-oauth",
            title: "How Do OAuth 2.0 & Access Tokens Work?",
            href: "/security-uncovered/how-oauth-works",
            section: "Uncovered",
            readTimeLabel: "7 min",
          },
        ],
        quiz: [
          {
            id: "ai-p2-q1",
            question: "What is the 'Excessive Agency' risk in AI agent design?",
            options: [
              "Giving an LLM overly broad permissions, destructive tools, or autonomous actions without human approval",
              "Using a model with too few parameters",
              "Caching embeddings in memory",
              "Logging tool calls for audit trails",
            ],
            correctIndex: 0,
            explanation:
              "Excessive Agency occurs when an agent has more tools or write/delete permissions than the task requires, turning prompt injection into real-world damage.",
          },
          {
            id: "ai-p2-q2",
            question: "Why should an agent's code-execution tool run inside an isolated sandbox with restricted egress?",
            options: [
              "To prevent untrusted code or prompt-injected commands from reading host secrets or exfiltrating data",
              "To make the LLM generate longer answers",
              "To bypass JSON schema validation",
              "To share the host's ~/.ssh directory with every prompt",
            ],
            correctIndex: 0,
            explanation:
              "Sandboxing limits filesystem, credential, and outbound network access if the agent executes unexpected commands.",
          },
          {
            id: "ai-p2-q3",
            question: "How do scoped OAuth tokens help secure MCP tool integrations?",
            options: [
              "They restrict each connector to only the specific read/write scopes the user authorized",
              "They give every MCP server full domain-admin rights",
              "They replace input schema validation",
              "They eliminate the need for audit logs",
            ],
            correctIndex: 0,
            explanation:
              "Least-privilege OAuth scopes cap what an MCP server can access on the user's behalf even if a tool call is misdirected.",
          },
        ],
      },
      {
        id: "ai-p3",
        phaseNumber: 3,
        title: "RAG, Data Exposure & Supply Chain",
        description:
          "Inspect real-world AI supply-chain and agent-access breaches to protect dependencies, vector stores, and CI secrets.",
        estimatedReadLabel: "~45 min read + quiz",
        competencies: [
          "Audit Python/JS AI dependencies (like LLM proxies and SDKs) for supply-chain risk",
          "Enforce per-user document ACLs before retrieving RAG chunks into context",
          "Prevent cross-tenant or unauthorized agent data exposure",
          "Protect API keys on CI runners and developer workstations",
        ],
        resources: [
          {
            id: "ai-p3-llm",
            title: "OWASP LLM Top 10 (Sensitive Info & Supply Chain)",
            href: "/owasp/llm",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
          {
            id: "ai-p3-litellm",
            title: "LiteLLM PyPI & Docker Hub Supply Chain Compromise",
            href: "/cases/litellm-pypi-supply-chain",
            section: "Cases",
            readTimeLabel: "5 min",
          },
          {
            id: "ai-p3-indian",
            title: "Indian AI Agents Unauthorized Access Case",
            href: "/cases/indian-ai-agents-unauthorized-access",
            section: "Cases",
            readTimeLabel: "5 min",
          },
          {
            id: "ai-p3-hf",
            title: "Hugging Face AI Agent Intrusion Case",
            href: "/cases/huggingface-ai-agent-intrusion",
            section: "Cases",
            readTimeLabel: "5 min",
          },
        ],
        quiz: [
          {
            id: "ai-p3-q1",
            question: "In a multi-user RAG app, when should document access permissions be checked?",
            options: [
              "Before or during vector retrieval so unauthorized chunks never enter the LLM prompt",
              "Only by asking the LLM 'Do not mention private documents'",
              "Only after the user logs out",
              "Never, if embeddings are stored as floats",
            ],
            correctIndex: 0,
            explanation:
              "Enforcing document-level ACLs at retrieval time ensures restricted data never enters the model's context window.",
          },
          {
            id: "ai-p3-q2",
            question: "What lesson does the LiteLLM PyPI supply-chain incident highlight for AI builders?",
            options: [
              "A single poisoned dependency version can harvest AI, cloud, and CI secrets within hours unless pinned and scoped",
              "Open-source libraries never need version pinning",
              "Docker images are immune to compromised packages",
              "Only frontend CSS files carry supply-chain risk",
            ],
            correctIndex: 0,
            explanation:
              "Pinning verified versions, using lockfiles/hashes, and scoping CI/developer secrets reduces the blast radius of compromised packages.",
          },
          {
            id: "ai-p3-q3",
            question: "Why must AI agent platforms isolate credentials between customers and workspaces?",
            options: [
              "To prevent one tenant's agent or misconfigured endpoint from accessing another tenant's data",
              "To speed up token tokenization",
              "To remove HTTPS from internal webhooks",
              "To allow shared global API keys",
            ],
            correctIndex: 0,
            explanation:
              "Strict tenant isolation and authorization prevent cross-customer data leaks through agent APIs and shared tooling.",
          },
        ],
      },
      {
        id: "ai-p4",
        phaseNumber: 4,
        title: "AI Privacy, Controls & Defense-in-Depth",
        description:
          "Align AI systems with data-privacy obligations, risk management frameworks, and audit-ready logging.",
        estimatedReadLabel: "~40 min read + quiz",
        competencies: [
          "Apply data-minimization and consent rules when sending personal data to LLMs",
          "Structure AI security governance using NIST CSF 2.0 and ISO 27001",
          "Maintain audit trails of prompts, policy decisions, and tool executions",
          "Combine deterministic guardrails with ongoing monitoring",
        ],
        resources: [
          {
            id: "ai-p4-dpdpa",
            title: "DPDP Act Visual Track (Privacy & Consent)",
            href: "/basics/dpdpa",
            section: "Basics",
            readTimeLabel: "Track",
          },
          {
            id: "ai-p4-nist",
            title: "NIST CSF 2.0 Risk Framework",
            href: "/standards/nist-csf",
            section: "Standards",
            readTimeLabel: "7 min",
          },
          {
            id: "ai-p4-iso",
            title: "ISO/IEC 27001 ISMS Profile",
            href: "/standards/iso-27001",
            section: "Standards",
            readTimeLabel: "8 min",
          },
          {
            id: "ai-p4-llm",
            title: "OWASP LLM Top 10:2025 Reference",
            href: "/owasp/llm",
            section: "OWASP",
            readTimeLabel: "Hub",
          },
        ],
        quiz: [
          {
            id: "ai-p4-q1",
            question: "What is the best practice before sending customer records to an external LLM API?",
            options: [
              "Minimize/redact unnecessary personal data and verify lawful basis, retention, and vendor controls",
              "Send full unredacted database dumps for better context",
              "Store user passwords in the system prompt",
              "Disable audit logging so prompts stay private",
            ],
            correctIndex: 0,
            explanation:
              "Data minimization and clear privacy/retention governance reduce breach impact and align with laws like GDPR and the DPDP Act.",
          },
          {
            id: "ai-p4-q2",
            question: "Why should AI agent platforms log tool calls and policy-gate decisions?",
            options: [
              "Audit logs let teams investigate unexpected actions, detect abuse, and prove compliance",
              "Logs automatically retrain the base model weights",
              "Logs replace TLS encryption",
              "Logs eliminate the need for access control",
            ],
            correctIndex: 0,
            explanation:
              "Structured audit logging provides visibility into which user/agent invoked which tool, with what arguments, and under which policy.",
          },
          {
            id: "ai-p4-q3",
            question: "Which statement best captures defense-in-depth for LLM applications?",
            options: [
              "Layer retrieval ACLs, policy gates, sandboxed tools, least-privilege tokens, and monitoring together",
              "Rely on a single regex filter on the input box",
              "Assume internal documents are always safe",
              "Turn off authentication for faster inference",
            ],
            correctIndex: 0,
            explanation:
              "Because no single control stops every AI failure mode, layering deterministic gates, isolation, and monitoring keeps risk bounded.",
          },
        ],
      },
    ],
  },
];
