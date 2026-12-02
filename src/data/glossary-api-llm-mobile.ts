import type { GlossaryTerm } from "../types/glossary.ts";

export const GLOSSARY_API_LLM_MOBILE: GlossaryTerm[] = [
  // API Security (OWASP API Top 10)
  {
    slug: "api-gateway-security",
    term: "API Gateway & Rate Limiting",
    acronym: "API Gateway",
    letter: "A",
    category: "Web Security",
    level: "Beginner",
    techTags: ["API", "Cloud & IAM"],
    plainEnglish:
      "The single front-desk checkpoint in front of all your backend APIs that checks tokens, limits requests per minute so bots don't overwhelm servers, and blocks malformed payloads.",
    technicalDefinition:
      "An architectural ingress layer enforcing centralized API authentication, schema validation, throttling/rate limiting (`429 Too Many Requests`), CORS, and routing across backend microservices.",
    realWorldExample:
      "If a bot tries calling `/api/send-otp` 500 times a minute on one phone number, the API gateway's rate limiter blocks it after 3 requests and returns `HTTP 429`.",
    realWorldUseCase:
      "Deployed via Kong, AWS API Gateway, Cloudflare API Shield, or NGINX to stop brute-force, scraping, and Unrestricted Resource Consumption (OWASP API4).",
    examTip:
      "Rate limiting returns HTTP status `429 Too Many Requests`—essential for stopping OTP bombing and credential stuffing on APIs.",
    relatedSlugs: ["api-security", "load-balancer", "ddos"],
  },
  {
    slug: "bfla",
    term: "BFLA (Broken Function Level Authorization)",
    acronym: "BFLA",
    letter: "B",
    category: "Web Security",
    level: "Core Exam",
    techTags: ["API", "Web Apps"],
    plainEnglish:
      "When a normal logged-in user guesses an admin API endpoint—like calling `POST /api/admin/banUser`—and the server executes it because it checked login, not role.",
    technicalDefinition:
      "OWASP API Security Top 10 #5 vulnerability occurring when authorization policies fail to restrict sensitive administrative or privileged API functions/HTTP methods to authorized roles.",
    realWorldExample:
      "A student app calls `GET /api/courses` normally; a curious user changes the HTTP method to `DELETE /api/courses/5` or hits `/api/v1/admin/exportUsers` and succeeds.",
    realWorldUseCase:
      "Fixed by enforcing strict role/permission middleware on every controller and HTTP method, defaulting to deny-all unless explicitly allowed.",
    examTip:
      "BOLA/IDOR = accessing *another user's* object (`order/102`). BFLA = calling a *privileged function* (`admin/delete` or `DELETE` method).",
    relatedSlugs: ["bola-idor", "api-security", "rbac"],
  },
  {
    slug: "bopla-mass-assignment",
    term: "BOPLA & Mass Assignment",
    acronym: "BOPLA",
    letter: "B",
    category: "Web Security",
    level: "Intermediate",
    techTags: ["API", "Web Apps"],
    plainEnglish:
      "Adding an extra hidden JSON field like `\"role\": \"admin\"` or `\"isVerified\": true` into a normal profile-update API request—and tricking the backend into saving it!",
    technicalDefinition:
      "Broken Object Property Level Authorization (OWASP API3) combines Excessive Data Exposure (returning hidden DB columns) and Mass Assignment (binding raw request JSON directly to database models).",
    realWorldExample:
      "Updating your name via `PATCH /api/profile` with `{\"name\":\"Adarsh\",\"credits\":99999}` works if the backend runs `User.update(req.body)` without an allowlist of editable fields.",
    realWorldUseCase:
      "Prevented using strict DTO/Zod schemas (`pick(['name', 'bio'])`) for incoming writes and explicit response serializers so internal columns never leak.",
    examTip:
      "Never pass `req.body` directly into ORM `.create()` or `.update()`—always allowlist permitted input fields!",
    relatedSlugs: ["api-security", "bola-idor", "broken-access-control"],
  },
  {
    slug: "cors",
    term: "CORS (Cross-Origin Resource Sharing)",
    acronym: "CORS",
    letter: "C",
    category: "Web Security",
    level: "Core Exam",
    techTags: ["Web Apps", "API"],
    plainEnglish:
      "The browser security rulebook (`Access-Control-Allow-Origin`) deciding which external websites are allowed to read responses from your API using JavaScript.",
    technicalDefinition:
      "An HTTP-header mechanism allowing servers to relax the browser's Same-Origin Policy (SOP) selectively for trusted origins, methods, and credentials.",
    realWorldExample:
      "A careless API sets `Access-Control-Allow-Origin: *` combined with `Allow-Credentials: true` or blindly reflects any `Origin` header—letting an evil site read private user API data via `fetch()`.",
    realWorldUseCase:
      "Configured explicitly on REST/GraphQL backends with exact trusted origin allowlists (like `https://cyberwallah.in`) rather than wildcards on authenticated endpoints.",
    examTip:
      "CORS is enforced by the *browser*, NOT `curl`/Postman—never use CORS as a replacement for server-side AuthN/AuthZ!",
    relatedSlugs: ["api-security", "csrf", "http-https"],
  },
  {
    slug: "graphql-security",
    term: "GraphQL Security",
    acronym: "GraphQL",
    letter: "G",
    category: "Web Security",
    level: "Intermediate",
    techTags: ["API", "Web Apps"],
    plainEnglish:
      "Protecting GraphQL APIs from attackers who abuse its flexible single `/graphql` endpoint with deeply nested queries that crash the server or expose hidden schemas.",
    technicalDefinition:
      "Security controls for GraphQL APIs—including disabling production introspection, enforcing query depth/complexity limits, batching caps, and per-resolver object authorization.",
    realWorldExample:
      "An attacker sends a 20-level circular query `{ user { friends { friends { friends ... } } } }` in one HTTP request, freezing the backend database CPU (GraphQL DoS).",
    realWorldUseCase:
      "Secured using persisted queries, query depth/cost analyzers, field-level authorization checks, and disabling GraphiQL/introspection in production.",
    examTip:
      "REST endpoints have many URLs; GraphQL has one `/graphql` endpoint—so traditional URL-based WAFs miss nested query abuse unless GraphQL-aware.",
    relatedSlugs: ["api-security", "api-gateway-security", "bola-idor"],
  },

  // LLM / AI Security
  {
    slug: "rag-poisoning",
    term: "RAG Data Poisoning",
    acronym: "RAG",
    letter: "R",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["LLM / AI"],
    plainEnglish:
      "Sneaking fake facts or hidden prompt-injection traps into the knowledge base / vector database that an AI assistant searches before answering questions.",
    technicalDefinition:
      "Corrupting documents or embeddings inside a Retrieval-Augmented Generation (RAG) knowledge store so retrieved chunks manipulate LLM outputs, spread misinformation, or trigger indirect prompt injection.",
    realWorldExample:
      "An attacker uploads a poisoned support article into a shared wiki; whenever employees ask the company AI bot about VPN setup, the bot retrieves that chunk and recommends a fake phishing URL.",
    realWorldUseCase:
      "Mitigated by restricting who can write to vector indexes, enforcing document-level ACLs at retrieval time, scanning ingested files, and wrapping retrieved chunks with AI guardrails.",
    examTip:
      "RAG systems must enforce the *same user permissions* when retrieving documents—otherwise one user's query can leak another department's private indexed PDFs!",
    relatedSlugs: ["indirect-prompt-injection", "owasp-llm-top-10", "ai-guardrails"],
  },
  {
    slug: "sensitive-info-disclosure-llm",
    term: "Sensitive Info Disclosure (LLM)",
    letter: "S",
    category: "Web Security",
    level: "Core Exam",
    techTags: ["LLM / AI"],
    plainEnglish:
      "When an AI chatbot accidentally reveals private training data, other users' confidential records, or internal API secrets in its generated answers.",
    technicalDefinition:
      "OWASP LLM02 risk where an LLM exposes PII, proprietary intellectual property, credentials, or cross-tenant RAG context due to unsafe training sanitization, missing access controls, or prompt injection.",
    realWorldExample:
      "A fine-tuned support model memorizes customer credit card strings from raw support logs and repeats them when prompted with similar phrasing.",
    realWorldUseCase:
      "Prevented via PII scrubbing before fine-tuning/RAG ingestion, strict tenant isolation in vector DBs, and output DLP/guardrail scanners.",
    examTip:
      "Never fine-tune a shared LLM on raw unredacted secrets or private user data—models can memorize and regurgitate rare strings.",
    relatedSlugs: ["owasp-llm-top-10", "ai-guardrails", "data-exfiltration"],
  },
  {
    slug: "training-data-poisoning",
    term: "Training Data & Model Poisoning",
    letter: "T",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["LLM / AI"],
    plainEnglish:
      "Sabotaging the dataset used to train or fine-tune an AI model so the model learns hidden backdoors, wrong classifications, or biased outputs.",
    technicalDefinition:
      "OWASP LLM04 threat involving deliberate manipulation of pre-training, fine-tuning, or RLHF datasets (or poisoned open-weight checkpoints) to implant triggers or degrade accuracy.",
    realWorldExample:
      "An attacker slips 500 mislabeled spam samples into a public dataset used to train an open-source phishing detector, causing it to always mark a specific attacker domain as 'Safe'.",
    realWorldUseCase:
      "Mitigated via dataset provenance verification (signed ML artifacts / Safetensors instead of unsafe `pickle` weights), anomaly filtering, and evaluating models on trusted golden benchmarks.",
    examTip:
      "Prefer `.safetensors` over `.ckpt`/`.pkl` model files—PyTorch `.pkl` weights use Python `pickle` and can execute RCE on load!",
    relatedSlugs: ["owasp-llm-top-10", "insecure-deserialization", "supply-chain-attack"],
  },
  {
    slug: "model-dos-unbounded-consumption",
    term: "Unbounded Consumption (AI Cost & DoS)",
    letter: "U",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["LLM / AI", "API"],
    plainEnglish:
      "Flooding an AI endpoint with giant prompts or looping agent tasks to crash GPU servers—or silently rack up huge OpenAI/cloud token bills ('Denial of Wallet').",
    technicalDefinition:
      "OWASP LLM10 risk where attackers exploit expensive LLM inference, long context windows, or autonomous tool loops to exhaust compute resources or cause runaway API billing.",
    realWorldExample:
      "A bot fires thousands of 50,000-token prompts at an unprotected `/api/ask-ai` endpoint, burning ₹1 lakh of LLM API credits in a single weekend.",
    realWorldUseCase:
      "Blocked using strict max input/output token limits, per-user rate limiting, agent max-step caps, response caching, and cloud billing hard alerts.",
    examTip:
      "In AI apps, DoS isn't just server downtime—it's also 'Denial of Wallet' via unconstrained token consumption!",
    relatedSlugs: ["owasp-llm-top-10", "api-gateway-security", "ddos"],
  },

  // Mobile Security (OWASP Mobile Top 10 & MASVS)
  {
    slug: "android-apk-reverse-engineering",
    term: "APK / IPA Reverse Engineering",
    acronym: "APK / Frida",
    letter: "A",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["Mobile"],
    plainEnglish:
      "Unzipping and decompiling an Android (`.apk`) or iOS (`.ipa`) app file to read its code, uncover hidden API endpoints, or hook live functions using tools like JADX and Frida.",
    technicalDefinition:
      "Static and dynamic binary analysis of mobile application packages (e.g., `jadx`, `apktool`, `MobSF`, `Frida`, `objection`) to extract hardcoded secrets, inspect logic, or tamper with runtime checks.",
    realWorldExample:
      "A developer hardcodes a Firebase admin secret or private API key inside Android `strings.xml`; anyone downloading the APK from Play Store decompiles it with `jadx` in 10 seconds.",
    realWorldUseCase:
      "Mobile security teams test their own builds with MobSF/Frida, keep ALL secrets on backend servers (never in app code), and apply ProGuard/R8 obfuscation + tamper checks.",
    examTip:
      "Code obfuscation (R8/ProGuard) only slows down reverse engineering—it NEVER makes hardcoded API secrets safe inside an APK/IPA!",
    relatedSlugs: ["masvs-owasp-mobile", "jailbreaking-and-rooting", "certificate-pinning"],
  },
  {
    slug: "biometric-auth-bypass",
    term: "Biometric Auth Bypass (Mobile)",
    letter: "B",
    category: "Access & Cloud",
    level: "Intermediate",
    techTags: ["Mobile"],
    plainEnglish:
      "When a mobile app checks fingerprint/Face ID purely with a simple `if (success == true)` boolean instead of tying it to hardware cryptography—so Frida can flip `false` to `true`.",
    technicalDefinition:
      "A mobile authentication flaw where `BiometricPrompt` or `LocalAuthentication` is used solely as a UI gate without backing the session unlock with a hardware-protected `CryptoObject` key in Keystore/Secure Enclave.",
    realWorldExample:
      "Using Frida on a rooted device, a tester hooks `onAuthenticationSucceeded()` to trick an insecure wallet app into unlocking without a real fingerprint.",
    realWorldUseCase:
      "Secured by binding biometric authentication to Android Keystore / iOS Secure Enclave `CryptoObject` signatures so the OS refuses to release the cryptographic key without hardware biometric verification.",
    examTip:
      "Never trust a boolean callback for mobile biometrics—bind the biometric prompt to a hardware Keystore `CryptoObject`!",
    relatedSlugs: ["masvs-owasp-mobile", "jailbreaking-and-rooting", "insecure-mobile-storage"],
  },
  {
    slug: "certificate-pinning",
    term: "Certificate Pinning (SSL Pinning)",
    acronym: "SSL Pinning",
    letter: "C",
    category: "Access & Cloud",
    level: "Core Exam",
    techTags: ["Mobile", "API"],
    plainEnglish:
      "Hardcoding the exact cryptographic fingerprint of your backend server's certificate inside a mobile app so the app refuses to talk through MITM proxies—even if a fake cert is installed on the phone.",
    technicalDefinition:
      "A mobile client defense that validates the server's X.509 certificate or Subject Public Key Info (SPKI) SHA-256 hash against pinned values embedded in the app rather than trusting the entire OS CA store.",
    realWorldExample:
      "When a researcher tries intercepting a banking app's traffic with Burp Suite Proxy, Certificate Pinning detects the Burp CA doesn't match the bank's SPKI pin and drops the connection.",
    realWorldUseCase:
      "Standard in UPI/banking, fintech, and high-security mobile apps (using Android `network_security_config.xml` or TrustKit on iOS)—always pin backup keys so cert rotation doesn't brick the app!",
    diagramId: "mobile-ssl-pinning",
    examTip:
      "Pin the Public Key hash (SPKI), NOT the leaf certificate—and always include at least one backup pin for certificate renewal!",
    relatedSlugs: ["x509-certificate", "mitm", "masvs-owasp-mobile"],
  },
  {
    slug: "deep-link-hijacking",
    term: "Deep Link & Intent Hijacking",
    letter: "D",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["Mobile"],
    plainEnglish:
      "When an app registers a custom link like `myapp://pay?url=...` without verifying ownership—letting a malicious app or website steal OAuth login tokens or open phishing WebViews inside the real app.",
    technicalDefinition:
      "Mobile IPC/URI-handling vulnerabilities where unvalidated custom URL schemes, unverified App/Universal Links, or exported Android Intents allow malicious apps to intercept tokens or trigger sensitive actions.",
    realWorldExample:
      "A rogue app registers the same `shopapp://oauth-callback` custom scheme and intercepts the victim's OAuth authorization code after login.",
    realWorldUseCase:
      "Prevented using verified HTTPS Android App Links (`assetlinks.json`) and iOS Universal Links (`apple-app-site-association`), plus strict input validation on all Intent extras and WebView URLs.",
    examTip:
      "Custom schemes (`myapp://`) can be claimed by ANY app; verified HTTPS App Links / Universal Links are cryptographically tied to your domain!",
    relatedSlugs: ["masvs-owasp-mobile", "oauth-2", "cross-site-scripting"],
  },
  {
    slug: "insecure-mobile-storage",
    term: "Insecure Local Storage (Keystore / Keychain)",
    letter: "I",
    category: "Access & Cloud",
    level: "Core Exam",
    techTags: ["Mobile"],
    plainEnglish:
      "Saving user passwords, JWTs, or private data in plain `SharedPreferences` or SQLite files on a phone instead of locking them inside the encrypted Android Keystore or iOS Keychain.",
    technicalDefinition:
      "OWASP Mobile Top 10 risk (M9 Insecure Data Storage) occurring when sensitive tokens, PII, or keys are persisted unencrypted in app sandboxes, backups, logs, or external storage.",
    realWorldExample:
      "An app writes `auth_token` to plain `SharedPreferences` XML and prints it to `Logcat`—allowing ADB backups, malware, or rooted inspection to steal active sessions.",
    realWorldUseCase:
      "Remediated using iOS Keychain (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`), Android Keystore + `EncryptedSharedPreferences`, disabling `android:allowBackup`, and stripping debug logs.",
    examTip:
      "Never store auth tokens or secrets in plain `SharedPreferences`, `NSUserDefaults`, `AsyncStorage`, or `Logcat`!",
    relatedSlugs: ["masvs-owasp-mobile", "biometric-auth-bypass", "jwt"],
  },
  {
    slug: "masvs-owasp-mobile",
    term: "MASVS & OWASP Mobile Top 10",
    acronym: "MASVS",
    letter: "M",
    category: "Defense & Operations",
    level: "Core Exam",
    techTags: ["Mobile"],
    plainEnglish:
      "The global security checklist for Android and iOS apps—covering secure storage, SSL pinning, biometrics, deep links, and anti-tampering.",
    technicalDefinition:
      "The OWASP Mobile Application Security Verification Standard (MASVS) and Testing Guide (MASTG) defining security controls across Storage, Crypto, Auth, Network, Platform, Code, and Resilience.",
    realWorldExample:
      "Before publishing an Indian UPI or fintech app, auditors test every build against OWASP MASVS L2 (Defense-in-Depth) using the MASTG checklist.",
    realWorldUseCase:
      "Industry standard used by mobile pentesters, fintech compliance teams, and Play Store/App Store security reviewers.",
    examTip:
      "MASVS = Mobile security requirements; MASTG = step-by-step hands-on testing guide for Android & iOS.",
    relatedSlugs: ["certificate-pinning", "insecure-mobile-storage", "android-apk-reverse-engineering"],
  },

  // Thick Client & Thin Client Security
  {
    slug: "dll-hijacking",
    term: "DLL Hijacking",
    acronym: "DLL",
    letter: "D",
    category: "Threats & Attacks",
    level: "Intermediate",
    techTags: ["Thick Client"],
    plainEnglish:
      "Slipping a fake malicious `.dll` library file into a Windows desktop app's folder so the app loads the hacker's code instead of the real system library.",
    technicalDefinition:
      "A Windows thick-client attack exploiting insecure library search-order resolution where an application attempts to load a missing or relative-path DLL from a writable directory.",
    realWorldExample:
      "A desktop app looks for `helper.dll` in its own writable `C:\\App\\` directory before checking `System32`; an attacker drops a malicious `helper.dll` there to get code execution.",
    realWorldUseCase:
      "Tested in Windows thick-client pentests (Procmon); fixed by loading DLLs using full verified paths (`LOAD_LIBRARY_SEARCH_SYSTEM32`) and Authenticode code signing.",
    examTip:
      "DLL Hijacking is a classic Thick Client & local Privilege Escalation vulnerability—always sign binaries and lock folder ACLs!",
    relatedSlugs: ["thick-client-security", "privilege-escalation", "digital-signature"],
  },
  {
    slug: "thick-client-security",
    term: "Thick Client Security (Fat Client)",
    acronym: "Thick Client",
    letter: "T",
    category: "Defense & Operations",
    level: "Core Exam",
    techTags: ["Thick Client"],
    plainEnglish:
      "Securing full installed desktop software (Windows `.exe`, macOS `.app`, Java/Electron clients) that runs heavy logic locally and stores local files, registry keys, or direct DB connections.",
    technicalDefinition:
      "Security assessment and hardening of desktop/fat-client applications covering binary decompilation, local memory/file tampering, hardcoded DB credentials, DLL hijacking, and non-HTTP network protocols.",
    realWorldExample:
      "A legacy hospital billing `.exe` stores the SQL Server admin password inside its compiled C# binary—anyone inspecting it with dnSpy/ILSpy can connect straight to the database!",
    realWorldUseCase:
      "Audited in banking, ERP, trading terminals, and Electron desktop apps using `Process Monitor`, `dnSpy`, `Ghidra`, and `Wireshark` (moving DB/auth logic onto backend APIs).",
    examTip:
      "Thick Clients run logic & store state on the user's machine—never trust client-side checks or embed database credentials inside desktop binaries!",
    relatedSlugs: ["thin-client-security", "dll-hijacking", "buffer-overflow"],
  },
  {
    slug: "thin-client-security",
    term: "Thin Client Security",
    acronym: "Thin Client",
    letter: "T",
    category: "Access & Cloud",
    level: "Core Exam",
    techTags: ["Thin Client", "Web Apps", "Cloud & IAM"],
    plainEnglish:
      "Securing lightweight devices or browser-only terminals that store almost zero data locally and rely completely on a central server or VDI cloud desktop to do all the work.",
    technicalDefinition:
      "Security architecture for minimal-footprint endpoints (browser SPAs, Chromebooks, VDI/Citrix/RDS terminals) where execution and sensitive data remain centralized on hardened servers.",
    realWorldExample:
      "A bank call center gives agents locked-down Thin Client terminals streaming a virtual desktop—if an agent's desk hardware is stolen, zero customer files sit on the local disk.",
    realWorldUseCase:
      "Popular in BPOs, hospitals, labs, and Zero Trust enterprises; security focuses on strong MFA/SSO, encrypted display protocols (TLS/RDP/PCoIP), and USB/clipboard DLP.",
    examTip:
      "Thick Client = heavy local processing & storage (harder to patch/control). Thin Client = server-hosted execution & storage (easy central patching, depends on network Availability).",
    relatedSlugs: ["thick-client-security", "vdi-security", "zero-trust"],
  },
  {
    slug: "vdi-security",
    term: "VDI (Virtual Desktop Infrastructure) Security",
    acronym: "VDI",
    letter: "V",
    category: "Access & Cloud",
    level: "Intermediate",
    techTags: ["Thin Client", "Cloud & IAM"],
    plainEnglish:
      "Streaming a clean, locked-down Windows or Linux desktop from a secure central data center onto any employee laptop or thin client—keeping company data inside the data center.",
    technicalDefinition:
      "Centralized desktop virtualization (e.g., Citrix, VMware Horizon, Azure Virtual Desktop) isolating corporate sessions inside server-hosted VMs with policy controls over clipboard, printing, and USB redirection.",
    realWorldExample:
      "Remote contractors connect via MFA to a VDI desktop with screen watermarking and disabled file downloads—so sensitive code never touches their personal home PC.",
    realWorldUseCase:
      "Used by fintechs, healthcare, and global remote engineering teams paired with Thin Clients and Zero Trust gateways.",
    examTip:
      "VDI protects Confidentiality & Data Loss Prevention, but requires MFA + disabling unsafe USB/clipboard redirection.",
    relatedSlugs: ["thin-client-security", "zero-trust", "data-exfiltration"],
  },
];
