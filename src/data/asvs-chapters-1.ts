import type { AsvsSection } from "@/data/asvs";

export const ASVS_SECTIONS_V1_V5: Record<string, AsvsSection[]> = {
  v1: [
    {
      code: "V1.1",
      title: "Encoding and Sanitization Architecture",
      summary:
        "Normalize encoded input once before checks and encode outputs safely at the final interpreter boundary.",
      requirements: [
        {
          id: "1.1.1",
          ref: "v5.0.0-1.1.1",
          level: 2,
          summary:
            "Decode untrusted input into a single canonical form only once, solely when encoding is expected, and strictly before validation or sanitization.",
          howToVerify:
            "Audit middleware and parsers for double-decoding loops or decode calls triggered after allowlist checks.",
          tags: ["Canonicalization", "Bypass"],
        },
        {
          id: "1.1.2",
          ref: "v5.0.0-1.1.2",
          level: 2,
          summary:
            "Apply context-specific output encoding immediately before data reaches the final parser or delegate encoding directly to that interpreter.",
          howToVerify:
            "Inspect templates, APIs, and query builders to confirm raw strings are not escaped prematurely or skipped at render time.",
          tags: ["Encoding", "Architecture"],
        },
      ],
    },
    {
      code: "V1.2",
      title: "Injection Prevention",
      summary:
        "Defend HTML, URLs, scripts, databases, shells, LDAP, XPath, LaTeX, regex, and spreadsheet exports from untrusted control characters.",
      requirements: [
        {
          id: "1.2.1",
          ref: "v5.0.0-1.2.1",
          level: 1,
          summary:
            "Encode dynamic values cleanly for their exact HTTP, HTML element, attribute, comment, CSS, or header context so browser markup structure stays intact.",
          howToVerify:
            "Test reflected and stored payloads across text nodes, quoted/unquoted attributes, inline styles, and response headers.",
          tags: ["XSS", "Encoding"],
        },
        {
          id: "1.2.2",
          ref: "v5.0.0-1.2.2",
          level: 1,
          summary:
            "URL-encode or base64url-encode untrusted path/query fragments and restrict dynamic links to safe schemes, blocking `javascript:` and `data:` URIs.",
          howToVerify:
            "Submit `javascript:alert(1)` and encoded CRLF payloads into link builders and confirm scheme allowlisting rejects them.",
          tags: ["XSS", "URL Encoding"],
        },
        {
          id: "1.2.3",
          ref: "v5.0.0-1.2.3",
          level: 1,
          summary:
            "Escape or serialize untrusted data safely when embedding values inside inline JavaScript blocks or JSON payloads.",
          howToVerify:
            "Verify JSON embedding escapes `<`, `>`, `&`, and line breaks so `</script>` cannot break out of script tags.",
          tags: ["XSS", "JSON"],
        },
        {
          id: "1.2.4",
          ref: "v5.0.0-1.2.4",
          level: 1,
          summary:
            "Use parameterized queries, prepared statements, or safe ORMs—including inside stored procedures—to block SQL, NoSQL, HQL, and Cypher injection.",
          howToVerify:
            "Search the codebase for string-concatenated queries, raw ORM escape hatches, and dynamic `EXECUTE` statements.",
          tags: ["SQLi", "NoSQLi"],
        },
        {
          id: "1.2.5",
          ref: "v5.0.0-1.2.5",
          level: 1,
          summary:
            "Prevent OS command injection by using parameterized subprocess argument arrays or strict shell-argument encoding instead of shell string interpolation.",
          howToVerify:
            "Audit all `exec`, `spawn`, and shell wrappers to verify `shell: false` (argument arrays) and strict metacharacter neutralization.",
          tags: ["CMDi", "OS"],
        },
        {
          id: "1.2.6",
          ref: "v5.0.0-1.2.6",
          level: 2,
          summary:
            "Escape special filter and distinguished-name characters before interpolating user input into LDAP queries.",
          howToVerify:
            "Trace directory lookup functions and verify RFC-compliant LDAP DN/filter escaping on characters like `*`, `(`, `)`, and `\\`.",
          tags: ["LDAPi"],
        },
        {
          id: "1.2.7",
          ref: "v5.0.0-1.2.7",
          level: 2,
          summary:
            "Bind variables via parameterized or precompiled XPath queries so untrusted text cannot alter XML tree queries.",
          howToVerify:
            "Review XML search handlers for string-built XPath expressions and test quotes/`or 1=1` predicates.",
          tags: ["XPath"],
        },
        {
          id: "1.2.8",
          ref: "v5.0.0-1.2.8",
          level: 2,
          summary:
            "Harden LaTeX rendering by disabling `--shell-escape` and restricting user inputs with a safe macro/command allowlist.",
          howToVerify:
            "Inspect PDF/LaTeX worker invocations and test payloads such as `\\write18` or `\\input{/etc/passwd}`.",
          tags: ["LaTeX", "RCE"],
        },
        {
          id: "1.2.9",
          ref: "v5.0.0-1.2.9",
          level: 2,
          summary:
            "Escape regular expression metacharacters when building dynamic search patterns from untrusted strings.",
          howToVerify:
            "Check search/filter regex constructors for `RegExp.escape`-style sanitization before compilation.",
          tags: ["Regex"],
        },
        {
          id: "1.2.10",
          ref: "v5.0.0-1.2.10",
          level: 3,
          summary:
            "Defend CSV and spreadsheet exports against formula injection (`=`, `+`, `-`, `@`, tab, null prefixing with `'`) while following RFC 4180 quoting rules.",
          howToVerify:
            "Export records containing `=CMD|...` and verify leading triggers are neutralized safely across CSV/XLSX outputs.",
          tags: ["CSV Injection", "Export"],
        },
      ],
    },
    {
      code: "V1.3",
      title: "Sanitization",
      summary:
        "Strip dangerous executable constructs from rich HTML, SVGs, templates, SSRF URLs, mail headers, and complex regexes.",
      requirements: [
        {
          id: "1.3.1",
          ref: "v5.0.0-1.3.1",
          level: 1,
          summary:
            "Sanitize user-authored rich HTML from WYSIWYG editors through an actively maintained allowlist library such as DOMPurify.",
          howToVerify:
            "Submit `<img src=x onerror=alert(1)>` or `<svg/onload=...>` into rich-text fields and check stored/rendered output.",
          tags: ["XSS", "Sanitization"],
        },
        {
          id: "1.3.2",
          ref: "v5.0.0-1.3.2",
          level: 1,
          summary:
            "Avoid `eval()`, SpEL, and runtime code evaluation; if unavoidable, strictly sanitize and constrain any input entering the evaluator.",
          howToVerify:
            "Scan codebase for `eval`, `new Function`, dynamic expression evaluators, and reflection-based code execution.",
          tags: ["RCE", "Code Eval"],
        },
        {
          id: "1.3.3",
          ref: "v5.0.0-1.3.3",
          level: 2,
          summary:
            "Sanitize and enforce length caps on data entering sensitive downstream interpreters before processing begins.",
          howToVerify:
            "Confirm bounded lengths and safe-character filters run prior to forwarding text to external engines.",
          tags: ["Sanitization", "Bounds"],
        },
        {
          id: "1.3.4",
          ref: "v5.0.0-1.3.4",
          level: 2,
          summary:
            "Sanitize or validate untrusted SVG files so only safe drawing primitives remain, stripping scripts, event handlers, and `<foreignObject>`.",
          howToVerify:
            "Upload an SVG containing `<script>` and `xlink:href=\"javascript:...\"` and verify executable tags are stripped.",
          tags: ["SVG", "XSS"],
        },
        {
          id: "1.3.5",
          ref: "v5.0.0-1.3.5",
          level: 2,
          summary:
            "Disable or sanitize scriptable syntax inside Markdown, BBCode, CSS, and XSL stylesheets authored by users.",
          howToVerify:
            "Test Markdown links, raw HTML passthrough, and CSS `url()`/expression tricks inside user-editable content.",
          tags: ["Markdown", "XSS"],
        },
        {
          id: "1.3.6",
          ref: "v5.0.0-1.3.6",
          level: 2,
          summary:
            "Prevent SSRF by allowlisting permitted outbound protocols, domains, paths, and ports—and validating resolved targets—before server-side fetches.",
          howToVerify:
            "Attempt outbound webhooks or URL previews targeting `127.0.0.1`, `169.254.169.254`, `file://`, and DNS-rebound hosts.",
          tags: ["SSRF", "Allowlist"],
        },
        {
          id: "1.3.7",
          ref: "v5.0.0-1.3.7",
          level: 2,
          summary:
            "Defend against Server-Side Template Injection (SSTI) by prohibiting user-controlled templates or strictly sandboxing validated variables.",
          howToVerify:
            "Audit template engines and test expressions such as `{{7*7}}` or `${7*7}` in editable email/report templates.",
          tags: ["SSTI", "RCE"],
        },
        {
          id: "1.3.8",
          ref: "v5.0.0-1.3.8",
          level: 2,
          summary:
            "Sanitize inputs entering Java JNDI lookups and lock down JNDI configuration to stop remote class loading and injection.",
          howToVerify:
            "Inspect Java lookup calls and JVM JNDI properties (`trustURLCodebase`) for untrusted name resolution.",
          tags: ["JNDI", "Java"],
        },
        {
          id: "1.3.9",
          ref: "v5.0.0-1.3.9",
          level: 2,
          summary:
            "Strip newlines and control characters from cache keys and values sent to Memcached to prevent cache command injection.",
          howToVerify:
            "Test keys containing spaces or `\\r\\n` commands against cache helper wrappers.",
          tags: ["Memcached", "Injection"],
        },
        {
          id: "1.3.10",
          ref: "v5.0.0-1.3.10",
          level: 2,
          summary:
            "Avoid passing untrusted input directly as format-string templates (e.g., `printf(userInput)`) and sanitize format placeholders.",
          howToVerify:
            "Inspect logging and string-formatting calls for `%n`, `%s`, or `{0}` placeholders controlled by external input.",
          tags: ["Format String"],
        },
        {
          id: "1.3.11",
          ref: "v5.0.0-1.3.11",
          level: 2,
          summary:
            "Sanitize CR/LF characters and untrusted fields before forwarding email headers or parameters to SMTP/IMAP services.",
          howToVerify:
            "Submit `%0d%0aBcc:attacker@example.com` in contact subjects/sender names and verify rejection or stripping.",
          tags: ["SMTP", "Header Injection"],
        },
        {
          id: "1.3.12",
          ref: "v5.0.0-1.3.12",
          level: 3,
          summary:
            "Eliminate catastrophic exponential backtracking in regular expressions and bound input lengths to prevent ReDoS attacks.",
          howToVerify:
            "Run static ReDoS analyzers or benchmark nested quantifiers against long crafted non-matching strings.",
          tags: ["ReDoS", "DoS"],
        },
      ],
    },
    {
      code: "V1.4",
      title: "Memory, String, and Unmanaged Code",
      summary:
        "Use bounds-checked memory operations, overflow-safe arithmetic, and nullified freed references in native code.",
      requirements: [
        {
          id: "1.4.1",
          ref: "v5.0.0-1.4.1",
          level: 2,
          summary:
            "Adopt memory-safe string/buffer helpers and bounds checks in unmanaged code to prevent stack and heap buffer overflows.",
          howToVerify:
            "Audit C/C++ buffers for `strcpy`/`sprintf` usage, enable ASan/compiler hardening flags, and fuzz boundary lengths.",
          tags: ["Memory Safety", "Buffer Overflow"],
        },
        {
          id: "1.4.2",
          ref: "v5.0.0-1.4.2",
          level: 2,
          summary:
            "Check integer signedness, ranges, and arithmetic bounds prior to memory allocations or array indexing.",
          howToVerify:
            "Test negative numbers and `MAX_INT` boundaries on size, count, and offset inputs using UBSan/fuzzing.",
          tags: ["Integer Overflow"],
        },
        {
          id: "1.4.3",
          ref: "v5.0.0-1.4.3",
          level: 2,
          summary:
            "Free allocated memory reliably and clear pointers afterward to prevent use-after-free and dangling pointer bugs.",
          howToVerify:
            "Review native object lifecycle management and run memory sanitizers across error and teardown paths.",
          tags: ["Use-After-Free", "Memory Safety"],
        },
      ],
    },
    {
      code: "V1.5",
      title: "Safe Deserialization",
      summary:
        "Disable external XML entities, restrict deserializable object types, and keep multi-parser behavior consistent.",
      requirements: [
        {
          id: "1.5.1",
          ref: "v5.0.0-1.5.1",
          level: 1,
          summary:
            "Configure XML parsers with external entities, DTDs, and network resolution disabled to eliminate XXE vulnerabilities.",
          howToVerify:
            "Send an XML payload declaring `<!DOCTYPE foo [<!ENTITY xxe SYSTEM \"file:///etc/passwd\">]>` and verify parsing rejects DTDs.",
          tags: ["XXE", "XML"],
        },
        {
          id: "1.5.2",
          ref: "v5.0.0-1.5.2",
          level: 2,
          summary:
            "Replace unsafe binary/object deserializers with safe data formats (e.g., JSON) or enforce strict class allowlists during deserialization.",
          howToVerify:
            "Check for Java `ObjectInputStream`, Python `pickle`, PHP `unserialize`, or YAML unsafe loaders processing untrusted bytes.",
          tags: ["Deserialization", "RCE"],
        },
        {
          id: "1.5.3",
          ref: "v5.0.0-1.5.3",
          level: 3,
          summary:
            "Ensure multiple parsers handling the same JSON, XML, or URL data across services agree on syntax and character encoding rules.",
          howToVerify:
            "Test duplicate JSON keys, unicode normalization, and tricky URL authority strings across proxy vs. backend parsers.",
          tags: ["Parser Differential", "SSRF"],
        },
      ],
    },
  ],
  v2: [
    {
      code: "V2.1",
      title: "Validation and Business Logic Documentation",
      summary:
        "Document expected input schemas, cross-field consistency invariants, and per-user/global business limits upfront.",
      requirements: [
        {
          id: "2.1.1",
          ref: "v5.0.0-2.1.1",
          level: 1,
          isDocumentation: true,
          summary:
            "Document expected structure, types, and format constraints for incoming data such as emails, phone numbers, IDs, and domain fields.",
          howToVerify:
            "Review API specs or schema registries (OpenAPI/Zod/JSON Schema) to verify each sensitive input has documented rules.",
          tags: ["Documentation", "Schema"],
        },
        {
          id: "2.1.2",
          ref: "v5.0.0-2.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Document contextual validation rules for related fields that must remain consistent together, such as city/postal-code pairs or date ranges.",
          howToVerify:
            "Check architecture/spec docs for multi-field invariant definitions across key forms and APIs.",
          tags: ["Documentation", "Context"],
        },
        {
          id: "2.1.3",
          ref: "v5.0.0-2.1.3",
          level: 2,
          isDocumentation: true,
          summary:
            "Document numeric and operational business logic ceilings—both per user and system-wide—such as transfer caps, coupon counts, and daily limits.",
          howToVerify:
            "Verify product and security specs explicitly state maximum limits and quota thresholds for high-value actions.",
          tags: ["Documentation", "Business Logic"],
        },
      ],
    },
    {
      code: "V2.2",
      title: "Input Validation",
      summary:
        "Enforce positive allowlist validation on the server rather than relying solely on browser checks.",
      requirements: [
        {
          id: "2.2.1",
          ref: "v5.0.0-2.2.1",
          level: 1,
          summary:
            "Validate inputs against positive allowlists, patterns, and logical bounds—covering security/business decisions at L1 and all inputs at L2+.",
          howToVerify:
            "Test endpoints with unexpected types, negative amounts, out-of-range enums, and oversized strings.",
          tags: ["Validation", "Allowlist"],
        },
        {
          id: "2.2.2",
          ref: "v5.0.0-2.2.2",
          level: 1,
          summary:
            "Perform authoritative input validation inside trusted backend services, treating frontend validation strictly as UX guidance.",
          howToVerify:
            "Replay requests directly with `curl` or an intercepting proxy bypassing client-side JavaScript form checks.",
          tags: ["Server-Side", "Validation"],
        },
        {
          id: "2.2.3",
          ref: "v5.0.0-2.2.3",
          level: 2,
          summary:
            "Validate combinations of interdependent fields together on the server against documented contextual rules.",
          howToVerify:
            "Submit mismatched paired fields (e.g., `endDate < startDate` or currency/region mismatches) and verify rejection.",
          tags: ["Contextual Validation"],
        },
      ],
    },
    {
      code: "V2.3",
      title: "Business Logic Security",
      summary:
        "Prevent step-skipping, broken limits, partial transaction states, double-spending races, and unapproved high-value actions.",
      requirements: [
        {
          id: "2.3.1",
          ref: "v5.0.0-2.3.1",
          level: 1,
          summary:
            "Enforce strict sequential state transitions so users cannot jump ahead or skip verification steps in multi-step workflows.",
          howToVerify:
            "Attempt calling checkout confirmation or final onboarding APIs directly before completing prerequisite steps.",
          tags: ["Workflow", "State Machine"],
        },
        {
          id: "2.3.2",
          ref: "v5.0.0-2.3.2",
          level: 2,
          summary:
            "Enforce documented quantity, amount, and frequency caps in backend business logic to stop quota and workflow abuse.",
          howToVerify:
            "Test negative quantities, stacked coupons, or limit overrides against documented business boundaries.",
          tags: ["Business Logic", "Limits"],
        },
        {
          id: "2.3.3",
          ref: "v5.0.0-2.3.3",
          level: 2,
          summary:
            "Wrap multi-step business changes in atomic transactions so partial failures roll back cleanly without leaving corrupt state.",
          howToVerify:
            "Simulate mid-operation failures (e.g., payment failure after inventory deduction) and confirm clean rollback.",
          tags: ["Transactions", "Integrity"],
        },
        {
          id: "2.3.4",
          ref: "v5.0.0-2.3.4",
          level: 2,
          summary:
            "Use pessimistic or optimistic concurrency locks to prevent double-booking or race-condition reuse of scarce resources.",
          howToVerify:
            "Send concurrent parallel HTTP requests redeeming the last voucher, seat, or wallet balance and confirm only one succeeds.",
          tags: ["Race Condition", "Locking"],
        },
        {
          id: "2.3.5",
          ref: "v5.0.0-2.3.5",
          level: 3,
          summary:
            "Require dual control (maker-checker multi-user approval) before executing sensitive high-impact transfers or privileged actions.",
          howToVerify:
            "Verify an initiator cannot self-approve high-risk changes via API tampering or second-account bypasses.",
          tags: ["Dual Control", "Maker-Checker"],
        },
      ],
    },
    {
      code: "V2.4",
      title: "Anti-automation",
      summary:
        "Throttle automated scraping, resource exhaustion, and inhumanly fast multi-step submissions.",
      requirements: [
        {
          id: "2.4.1",
          ref: "v5.0.0-2.4.1",
          level: 2,
          summary:
            "Deploy rate limiting, quotas, and bot mitigations on costly or sensitive endpoints to stop automated harvesting, spam, and resource abuse.",
          howToVerify:
            "Burst-test search, export, OTP send, and expensive compute endpoints to verify HTTP 429 enforcement.",
          tags: ["Rate Limiting", "Anti-Automation"],
        },
        {
          id: "2.4.2",
          ref: "v5.0.0-2.4.2",
          level: 3,
          summary:
            "Enforce realistic minimum elapsed timing across sensitive human flows so scripted bots cannot complete transactions instantaneously.",
          howToVerify:
            "Replay a multi-step flow within milliseconds using a script and confirm suspiciously fast submissions are challenged or rejected.",
          tags: ["Timing", "Anti-Automation"],
        },
      ],
    },
  ],
  v3: [
    {
      code: "V3.1",
      title: "Web Frontend Security Documentation",
      summary:
        "Define mandatory browser security capabilities and documented fallback behavior for unsupported clients.",
      requirements: [
        {
          id: "3.1.1",
          ref: "v5.0.0-3.1.1",
          level: 3,
          isDocumentation: true,
          summary:
            "Document required browser protections (HTTPS, HSTS, CSP) and define whether legacy unsupported browsers receive a warning or block.",
          howToVerify:
            "Inspect frontend architecture specs and verify documented graceful warnings or blocking behavior for unsupported browsers.",
          tags: ["Documentation", "Browser"],
        },
      ],
    },
    {
      code: "V3.2",
      title: "Unintended Content Interpretation",
      summary:
        "Prevent browsers from interpreting text, APIs, or uploaded files as executable HTML and eliminate DOM clobbering.",
      requirements: [
        {
          id: "3.2.1",
          ref: "v5.0.0-3.2.1",
          level: 1,
          summary:
            "Prevent browsers from rendering JSON/API replies or uploaded files inline in the wrong context using `Sec-Fetch-*`, `Content-Disposition: attachment`, or sandboxed CSP.",
          howToVerify:
            "Navigate directly to download and API URLs and inspect headers (`Content-Disposition`, `CSP sandbox`, `X-Content-Type-Options`).",
          tags: ["MIME", "Sandboxing"],
        },
        {
          id: "3.2.2",
          ref: "v5.0.0-3.2.2",
          level: 1,
          summary:
            "Render plain-text data through safe text sinks like `textContent` or `createTextNode` instead of `innerHTML`.",
          howToVerify:
            "Audit frontend scripts for `innerHTML`, `outerHTML`, and `document.write` accepting untrusted strings.",
          tags: ["DOM XSS", "Safe Sinks"],
        },
        {
          id: "3.2.3",
          ref: "v5.0.0-3.2.3",
          level: 3,
          summary:
            "Eliminate DOM clobbering risks by avoiding unguarded globals on `window`/`document`, checking strict types, and isolating namespaces.",
          howToVerify:
            "Test HTML containing crafted `id` or `name` attributes near client scripts reading global or `document.*` lookups.",
          tags: ["DOM Clobbering", "Frontend"],
        },
      ],
    },
    {
      code: "V3.3",
      title: "Cookie Setup",
      summary:
        "Harden sensitive cookies with `Secure`, prefix bindings (`__Host-`/`__Secure-`), `SameSite`, `HttpOnly`, and size bounds.",
      requirements: [
        {
          id: "3.3.1",
          ref: "v5.0.0-3.3.1",
          level: 1,
          summary:
            "Set the `Secure` flag on every cookie and prefix cookie names with `__Host-` or `__Secure-` so plain HTTP origins cannot forge them.",
          howToVerify:
            "Inspect `Set-Cookie` headers across authentication and app flows in browser DevTools.",
          tags: ["Cookies", "Secure"],
        },
        {
          id: "3.3.2",
          ref: "v5.0.0-3.3.2",
          level: 2,
          summary:
            "Configure `SameSite=Strict` or `SameSite=Lax` appropriately per cookie purpose to limit CSRF and cross-site tracking exposure.",
          howToVerify:
            "Check `Set-Cookie` `SameSite` attributes on session and state cookies and verify cross-site form requests.",
          tags: ["Cookies", "CSRF"],
        },
        {
          id: "3.3.3",
          ref: "v5.0.0-3.3.3",
          level: 2,
          summary:
            "Prefer the `__Host-` cookie prefix (omitting `Domain` and enforcing `Path=/` + `Secure`) unless cross-subdomain sharing is explicitly needed.",
          howToVerify:
            "Verify session cookies use `__Host-` without a `Domain` attribute whenever single-host scoping suffices.",
          tags: ["Cookies", "Origin"],
        },
        {
          id: "3.3.4",
          ref: "v5.0.0-3.3.4",
          level: 2,
          summary:
            "Mark non-scriptable secrets like session tokens `HttpOnly` and deliver them solely via `Set-Cookie` headers rather than JSON bodies or URLs.",
          howToVerify:
            "Run `document.cookie` in DevTools console and inspect login network JSON payloads for leaked session tokens.",
          tags: ["Cookies", "HttpOnly"],
        },
        {
          id: "3.3.5",
          ref: "v5.0.0-3.3.5",
          level: 3,
          summary:
            "Ensure individual cookie name+value payloads never exceed 4,096 bytes so browsers do not silently drop security state.",
          howToVerify:
            "Check worst-case claims or cookie payloads against the 4 KB browser limit during automated tests.",
          tags: ["Cookies", "Reliability"],
        },
      ],
    },
    {
      code: "V3.4",
      title: "Browser Security Mechanism Headers",
      summary:
        "Serve strong HSTS, CORS allowlists, CSP, `nosniff`, Referrer-Policy, `frame-ancestors`, CSP reporting, and COOP headers.",
      requirements: [
        {
          id: "3.4.1",
          ref: "v5.0.0-3.4.1",
          level: 1,
          summary:
            "Emit `Strict-Transport-Security` with `max-age` of at least one year on every response, adding `includeSubDomains` for L2+.",
          howToVerify:
            "Run `curl -I` across HTML and API responses to check `max-age>=31536000` and `includeSubDomains`.",
          tags: ["HSTS", "TLS"],
        },
        {
          id: "3.4.2",
          ref: "v5.0.0-3.4.2",
          level: 1,
          summary:
            "Set `Access-Control-Allow-Origin` to a fixed domain or validated origin allowlist; only allow `*` on strictly non-sensitive public data.",
          howToVerify:
            "Send requests with spoofed `Origin: https://evil.example` and verify untrusted origins are not echoed back with credentials.",
          tags: ["CORS", "Headers"],
        },
        {
          id: "3.4.3",
          ref: "v5.0.0-3.4.3",
          level: 2,
          summary:
            "Include a `Content-Security-Policy` with `object-src 'none'`, `base-uri 'none'`, and strict script sources (per-response nonces/hashes required at L3).",
          howToVerify:
            "Inspect response headers via CSP evaluators for `unsafe-inline`/`unsafe-eval` loopholes and missing directives.",
          tags: ["CSP", "XSS"],
        },
        {
          id: "3.4.4",
          ref: "v5.0.0-3.4.4",
          level: 2,
          summary:
            "Send `X-Content-Type-Options: nosniff` on every HTTP response to stop browser MIME sniffing and enable CORB protections.",
          howToVerify:
            "Verify `X-Content-Type-Options: nosniff` appears across static assets, HTML pages, and API endpoints.",
          tags: ["nosniff", "Headers"],
        },
        {
          id: "3.4.5",
          ref: "v5.0.0-3.4.5",
          level: 2,
          summary:
            "Configure a strict `Referrer-Policy` (such as `strict-origin-when-cross-origin` or `no-referrer`) so sensitive URL paths or hostnames never leak outbound.",
          howToVerify:
            "Inspect outbound link headers in DevTools to ensure query parameters or internal URLs are stripped.",
          tags: ["Referrer-Policy", "Privacy"],
        },
        {
          id: "3.4.6",
          ref: "v5.0.0-3.4.6",
          level: 2,
          summary:
            "Use CSP `frame-ancestors` (not obsolete `X-Frame-Options` alone) on responses to prevent unauthorized framing and clickjacking.",
          howToVerify:
            "Check responses for `frame-ancestors 'none'` or exact trusted partner origins inside `Content-Security-Policy`.",
          tags: ["CSP", "Clickjacking"],
        },
        {
          id: "3.4.7",
          ref: "v5.0.0-3.4.7",
          level: 3,
          summary:
            "Include `report-to` or `report-uri` inside CSP so blocked script attempts surface in monitoring telemetry.",
          howToVerify:
            "Check CSP policy string for reporting directives and confirm the collector endpoint ingests test violation reports.",
          tags: ["CSP", "Monitoring"],
        },
        {
          id: "3.4.8",
          ref: "v5.0.0-3.4.8",
          level: 3,
          summary:
            "Add `Cross-Origin-Opener-Policy` (`same-origin` or `same-origin-allow-popups`) to HTML documents to isolate browsing context groups.",
          howToVerify:
            "Inspect `text/html` headers for COOP and test `window.opener` access from cross-origin tabs.",
          tags: ["COOP", "Tabnabbing"],
        },
      ],
    },
    {
      code: "V3.5",
      title: "Browser Origin Separation",
      summary:
        "Protect state-changing actions with CSRF/CORS preflight checks, Fetch Metadata, dedicated hostnames, safe `postMessage`, and anti-XSSI guards.",
      requirements: [
        {
          id: "3.5.1",
          ref: "v5.0.0-3.5.1",
          level: 1,
          summary:
            "When not relying on CORS preflights, defend sensitive endpoints against CSRF using anti-forgery tokens or custom non-safelisted headers.",
          howToVerify:
            "Replay cross-site POST forms without the CSRF token or custom header and verify HTTP 403 rejection.",
          tags: ["CSRF", "Origin"],
        },
        {
          id: "3.5.2",
          ref: "v5.0.0-3.5.2",
          level: 1,
          summary:
            "When relying on CORS preflight protections, block simple non-preflight requests by enforcing non-safelisted `Content-Type` or custom headers.",
          howToVerify:
            "Send a `text/plain` or `application/x-www-form-urlencoded` cross-origin request and verify the API rejects it cleanly.",
          tags: ["CORS", "CSRF"],
        },
        {
          id: "3.5.3",
          ref: "v5.0.0-3.5.3",
          level: 1,
          summary:
            "Restrict state-changing actions to `POST`/`PUT`/`PATCH`/`DELETE`—never `GET`, `HEAD`, or `OPTIONS`—or enforce strict `Sec-Fetch-*` header checks.",
          howToVerify:
            "Attempt invoking mutations via `GET` query params or `<img>` tags and verify rejection.",
          tags: ["HTTP Methods", "CSRF"],
        },
        {
          id: "3.5.4",
          ref: "v5.0.0-3.5.4",
          level: 2,
          summary:
            "Isolate distinct applications on separate hostnames/origins so browser same-origin policy and cookie boundaries hold cleanly.",
          howToVerify:
            "Check deployment topology to confirm untrusted user-content domains do not share the same origin as privileged admin apps.",
          tags: ["Same-Origin", "Isolation"],
        },
        {
          id: "3.5.5",
          ref: "v5.0.0-3.5.5",
          level: 2,
          summary:
            "Validate both `event.origin` and payload schema inside every `window.addEventListener('message', ...)` handler before processing.",
          howToVerify:
            "Search client code for `addEventListener(\"message\"` and confirm strict origin equality checks (not `.includes()`).",
          tags: ["postMessage", "Frontend"],
        },
        {
          id: "3.5.6",
          ref: "v5.0.0-3.5.6",
          level: 3,
          summary:
            "Disable legacy JSONP callbacks completely to eliminate Cross-Site Script Inclusion (XSSI) leaks.",
          howToVerify:
            "Test common `?callback=` or `?jsonp=` query parameters across APIs and confirm JSONP wrapping is unsupported.",
          tags: ["XSSI", "JSONP"],
        },
        {
          id: "3.5.7",
          ref: "v5.0.0-3.5.7",
          level: 3,
          summary:
            "Never embed user-specific or authorization-gated secrets inside static/dynamic JavaScript files where external sites could execute them.",
          howToVerify:
            "Inspect authenticated `.js` bundle responses for tokens, PII, or user config objects.",
          tags: ["XSSI", "Secrets"],
        },
        {
          id: "3.5.8",
          ref: "v5.0.0-3.5.8",
          level: 3,
          summary:
            "Set `Cross-Origin-Resource-Policy` (`same-origin` or `same-site`) or validate `Sec-Fetch-*` headers on private media and documents.",
          howToVerify:
            "Try embedding an authenticated media URL on another origin and confirm CORP or `Sec-Fetch-Dest` blocks it.",
          tags: ["CORP", "Fetch Metadata"],
        },
      ],
    },
    {
      code: "V3.6",
      title: "External Resource Integrity",
      summary: "Pin third-party CDN scripts and styles with versioned URLs and Subresource Integrity hashes.",
      requirements: [
        {
          id: "3.6.1",
          ref: "v5.0.0-3.6.1",
          level: 3,
          summary:
            "Load third-party CDN JS, CSS, or fonts only from static versioned URLs protected with `integrity=\"sha384-...\"` (SRI) or document explicit exceptions.",
          howToVerify:
            "Inspect `<script>` and `<link>` tags for external origins lacking `integrity` and `crossorigin` attributes.",
          tags: ["SRI", "Supply Chain"],
        },
      ],
    },
    {
      code: "V3.7",
      title: "Other Browser Security Considerations",
      summary:
        "Ban obsolete plugins, allowlist external redirects, warn before off-site exits, preload HSTS, and enforce browser baseline docs.",
      requirements: [
        {
          id: "3.7.1",
          ref: "v5.0.0-3.7.1",
          level: 2,
          summary:
            "Use only modern open web technologies—remove deprecated client plugins such as Flash, Silverlight, ActiveX, and Java applets.",
          howToVerify:
            "Scan HTML templates for `<object>`, `<embed>`, and `<applet>` tags invoking legacy runtime plugins.",
          tags: ["Legacy Plugins", "Frontend"],
        },
        {
          id: "3.7.2",
          ref: "v5.0.0-3.7.2",
          level: 2,
          summary:
            "Restrict open redirects so external redirections only target pre-registered domains or URLs on an explicit allowlist.",
          howToVerify:
            "Test `?next=`, `?redirect=`, and `?returnTo=` parameters with `https://evil.example` and protocol-relative `//evil.example`.",
          tags: ["Open Redirect", "Allowlist"],
        },
        {
          id: "3.7.3",
          ref: "v5.0.0-3.7.3",
          level: 3,
          summary:
            "Display an interstitial notice letting users cancel before redirecting away to an untrusted third-party domain.",
          howToVerify:
            "Click external outbound redirect flows and confirm an intermediate warning/cancel prompt appears.",
          tags: ["Phishing", "Redirect"],
        },
        {
          id: "3.7.4",
          ref: "v5.0.0-3.7.4",
          level: 3,
          summary:
            "Register the production top-level domain on the public browser HSTS preload list so TLS is enforced before the very first request.",
          howToVerify:
            "Check `hstspreload.org` status and verify `Strict-Transport-Security` includes `preload` and `includeSubDomains`.",
          tags: ["HSTS Preload", "TLS"],
        },
        {
          id: "3.7.5",
          ref: "v5.0.0-3.7.5",
          level: 3,
          summary:
            "Enforce the documented fallback warning or access denial when an outdated browser lacks required security features.",
          howToVerify:
            "Simulate unsupported TLS/CSP user-agent behavior and verify the documented warning or block screen appears.",
          tags: ["Browser Policy"],
        },
      ],
    },
  ],
  v4: [
    {
      code: "V4.1",
      title: "Generic Web Service Security",
      summary:
        "Ensure accurate media types, avoid deceptive API HTTP-to-HTTPS redirects, lock intermediary headers, restrict HTTP verbs, and sign critical messages.",
      requirements: [
        {
          id: "4.1.1",
          ref: "v5.0.0-4.1.1",
          level: 1,
          summary:
            "Set an accurate `Content-Type` header matching the body (with safe `charset=utf-8` where needed) on every HTTP response containing a payload.",
          howToVerify:
            "Inspect API responses to confirm JSON endpoints return `application/json` rather than `text/html`.",
          tags: ["Headers", "API"],
        },
        {
          id: "4.1.2",
          ref: "v5.0.0-4.1.2",
          level: 2,
          summary:
            "Redirect HTTP to HTTPS only on interactive browser endpoints—reject plaintext HTTP directly on machine APIs so leaking clients are caught early.",
          howToVerify:
            "Send a plain HTTP `POST` or `GET` to `/api/*` endpoints and verify it fails or closes rather than silently returning `301`/`308`.",
          tags: ["TLS", "API"],
        },
        {
          id: "4.1.3",
          ref: "v5.0.0-4.1.3",
          level: 2,
          summary:
            "Strip or overwrite client-supplied proxy headers (`X-Forwarded-For`, `X-Real-IP`, `X-User-ID`) at the trusted ingress proxy edge.",
          howToVerify:
            "Send forged `X-Forwarded-For` and internal identity headers from outside and confirm the backend ignores untrusted values.",
          tags: ["Headers", "Proxy"],
        },
        {
          id: "4.1.4",
          ref: "v5.0.0-4.1.4",
          level: 3,
          summary:
            "Explicitly allowlist supported HTTP methods per route (including CORS `OPTIONS`) and return `405 Method Not Allowed` for unused verbs.",
          howToVerify:
            "Probe endpoints with `PUT`, `DELETE`, `PATCH`, and `TRACE` where only `GET`/`POST` are documented.",
          tags: ["HTTP Methods", "Hardening"],
        },
        {
          id: "4.1.5",
          ref: "v5.0.0-4.1.5",
          level: 3,
          summary:
            "Add per-message cryptographic signatures (on top of TLS) for high-value transactions or messages crossing multiple intermediaries.",
          howToVerify:
            "Inspect payment/webhook signing designs to verify request integrity signatures and replay protection across hops.",
          tags: ["Signatures", "Integrity"],
        },
      ],
    },
    {
      code: "V4.2",
      title: "HTTP Message Structure Validation",
      summary:
        "Eliminate HTTP request smuggling, HTTP/2+ CRLF/header injection, and oversized request/header DoS.",
      requirements: [
        {
          id: "4.2.1",
          ref: "v5.0.0-4.2.1",
          level: 2,
          summary:
            "Enforce strict HTTP message framing across proxies and backends—ignoring `Content-Length` if `Transfer-Encoding` exists in HTTP/1.x and verifying HTTP/2+ frame lengths.",
          howToVerify:
            "Run CL.TE and TE.CL request-smuggling probes against the CDN/load balancer/app stack.",
          tags: ["Request Smuggling", "HTTP"],
        },
        {
          id: "4.2.2",
          ref: "v5.0.0-4.2.2",
          level: 3,
          summary:
            "Ensure outbound HTTP generators compute `Content-Length` identically to protocol framing to block outbound smuggling.",
          howToVerify:
            "Test backend HTTP clients and proxies for conflicting `Content-Length` or chunked framing output.",
          tags: ["Request Smuggling"],
        },
        {
          id: "4.2.3",
          ref: "v5.0.0-4.2.3",
          level: 3,
          summary:
            "Reject and never emit HTTP/1-only connection headers such as `Transfer-Encoding` or `Connection` inside HTTP/2 and HTTP/3 messages.",
          howToVerify:
            "Send HTTP/2 requests containing forbidden connection-specific headers and confirm protocol-level rejection.",
          tags: ["HTTP/2", "HTTP/3"],
        },
        {
          id: "4.2.4",
          ref: "v5.0.0-4.2.4",
          level: 3,
          summary:
            "Reject HTTP/2 and HTTP/3 header names or values containing `\\r`, `\\n`, or CRLF sequences to stop H2-to-H1 header injection.",
          howToVerify:
            "Fuzz HTTP/2 pseudo-headers and custom headers with embedded CR/LF bytes via an H2 client.",
          tags: ["CRLF", "HTTP/2"],
        },
        {
          id: "4.2.5",
          ref: "v5.0.0-4.2.5",
          level: 3,
          summary:
            "Validate URI and header lengths before internal services assemble outbound HTTP calls so oversized cookies or tokens do not trigger persistent 4xx/5xx DoS.",
          howToVerify:
            "Inspect client request builders for size caps on accumulated headers, cookies, and query strings.",
          tags: ["Headers", "DoS"],
        },
      ],
    },
    {
      code: "V4.3",
      title: "GraphQL",
      summary: "Cap expensive nested GraphQL queries and lock down production schema introspection.",
      requirements: [
        {
          id: "4.3.1",
          ref: "v5.0.0-4.3.1",
          level: 2,
          summary:
            "Protect GraphQL endpoints against query-complexity DoS using persisted query allowlists, max depth limits, breadth caps, or cost analysis.",
          howToVerify:
            "Send deeply nested circular GraphQL queries (`user { friends { friends { ... } } }`) and verify early rejection.",
          tags: ["GraphQL", "DoS"],
        },
        {
          id: "4.3.2",
          ref: "v5.0.0-4.3.2",
          level: 2,
          summary:
            "Disable GraphQL `__schema` / `__type` introspection in production unless the API is intentionally published for external developers.",
          howToVerify:
            "Query `{ __schema { types { name } } }` against the production GraphQL URL and confirm introspection fails.",
          tags: ["GraphQL", "Info Leak"],
        },
      ],
    },
    {
      code: "V4.4",
      title: "WebSocket",
      summary: "Require WSS encryption, strict handshake Origin validation, and authenticated session binding.",
      requirements: [
        {
          id: "4.4.1",
          ref: "v5.0.0-4.4.1",
          level: 1,
          summary:
            "Mandate encrypted `wss://` (WebSocket over TLS) for every WebSocket channel—never unencrypted `ws://`.",
          howToVerify:
            "Verify frontend WebSocket URLs and edge configs refuse plaintext `ws://` handshakes.",
          tags: ["WebSocket", "TLS"],
        },
        {
          id: "4.4.2",
          ref: "v5.0.0-4.4.2",
          level: 2,
          summary:
            "Validate the HTTP `Origin` header against an allowed domain list during the initial WebSocket upgrade handshake.",
          howToVerify:
            "Initiate a WebSocket handshake with `Origin: https://evil.example` and verify the upgrade is rejected with 403.",
          tags: ["WebSocket", "CSWSH"],
        },
        {
          id: "4.4.3",
          ref: "v5.0.0-4.4.3",
          level: 2,
          summary:
            "When standard cookie sessions cannot guard a WebSocket channel, issue dedicated WebSocket tokens obeying full V7 session protections.",
          howToVerify:
            "Audit WebSocket ticket entropy, expiry, and revocation behavior when users log out.",
          tags: ["WebSocket", "Sessions"],
        },
        {
          id: "4.4.4",
          ref: "v5.0.0-4.4.4",
          level: 2,
          summary:
            "Obtain or validate WebSocket handshake tokens over an already-authenticated HTTPS session before upgrading to WebSocket.",
          howToVerify:
            "Attempt opening a WebSocket stream without first authenticating over HTTPS and confirm authorization fails.",
          tags: ["WebSocket", "Authentication"],
        },
      ],
    },
  ],
  v5: [
    {
      code: "V5.1",
      title: "File Handling Documentation",
      summary: "Define permitted MIME/extensions, size limits, and malware/safe-download rules per upload flow.",
      requirements: [
        {
          id: "5.1.1",
          ref: "v5.0.0-5.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Document allowed file types, extensions, max raw/unpacked sizes, safe download rules, and malicious-file handling per upload feature.",
          howToVerify:
            "Check architecture specs to confirm every upload endpoint defines explicit type/size limits and rejection workflows.",
          tags: ["Documentation", "Uploads"],
        },
      ],
    },
    {
      code: "V5.2",
      title: "File Upload and Content",
      summary:
        "Enforce size/quota limits, validate magic bytes and unpacked archive sizes, reject symlinks, and block pixel floods.",
      requirements: [
        {
          id: "5.2.1",
          ref: "v5.0.0-5.2.1",
          level: 1,
          summary:
            "Enforce maximum upload file size limits early at the proxy and app layer to prevent memory and disk exhaustion.",
          howToVerify:
            "Upload a payload exceeding the configured threshold and confirm streaming aborts cleanly with HTTP 413.",
          tags: ["Uploads", "DoS"],
        },
        {
          id: "5.2.2",
          ref: "v5.0.0-5.2.2",
          level: 1,
          summary:
            "Validate both file extension allowlists and true content structure (magic bytes, library decoding, or image re-encoding)—for high-risk files at L1 and all uploads at L2+.",
          howToVerify:
            "Upload a PHP/HTML file renamed to `.jpg` or embedded inside a `.zip` and verify server rejection or safe transcoding.",
          tags: ["Uploads", "Magic Bytes"],
        },
        {
          id: "5.2.3",
          ref: "v5.0.0-5.2.3",
          level: 2,
          summary:
            "Inspect compressed archives (ZIP, GZ, DOCX) for uncompressed size and entry counts prior to extraction to stop zip bombs.",
          howToVerify:
            "Test a small `.zip` with huge declared uncompressed size (`42.zip`-style) and confirm bounded extraction aborts.",
          tags: ["Zip Bomb", "Archives"],
        },
        {
          id: "5.2.4",
          ref: "v5.0.0-5.2.4",
          level: 3,
          summary:
            "Enforce per-user total storage quotas and maximum uploaded file counts to prevent individual tenants from filling disk storage.",
          howToVerify:
            "Test uploading valid files repeatedly under one test account until quota rejection kicks in.",
          tags: ["Quotas", "Storage"],
        },
        {
          id: "5.2.5",
          ref: "v5.0.0-5.2.5",
          level: 3,
          summary:
            "Block uploaded archives containing symbolic links unless strictly needed, and enforce a safe target allowlist if permitted.",
          howToVerify:
            "Upload a ZIP or TAR entry containing a symlink pointing to `/etc/passwd` and verify extraction rejects it.",
          tags: ["Symlink", "Archives"],
        },
        {
          id: "5.2.6",
          ref: "v5.0.0-5.2.6",
          level: 3,
          summary:
            "Check image header dimensions before decoding and reject oversized widths/heights to block pixel-flood memory crashes.",
          howToVerify:
            "Upload a tiny PNG/JPEG whose header declares `65000×65000` pixels and confirm instant rejection before allocating frame buffers.",
          tags: ["Pixel Flood", "Images"],
        },
      ],
    },
    {
      code: "V5.3",
      title: "File Storage",
      summary: "Keep stored uploads non-executable, isolate paths from user filenames, and defeat zip-slip traversal.",
      requirements: [
        {
          id: "5.3.1",
          ref: "v5.0.0-5.3.1",
          level: 1,
          summary:
            "Store uploaded files outside web-executable directories (or separate object buckets) so direct HTTP requests never run them as server code.",
          howToVerify:
            "Check upload storage permissions and server handlers to confirm scripts placed in upload directories return as data or fail.",
          tags: ["RCE", "Uploads"],
        },
        {
          id: "5.3.2",
          ref: "v5.0.0-5.3.2",
          level: 1,
          summary:
            "Generate internal UUIDs or safe canonical paths instead of trusting user filenames for filesystem/object lookups to stop Path Traversal, LFI, RFI, and SSRF.",
          howToVerify:
            "Supply `../../etc/passwd` and Windows `..\\` variants in upload/download filenames and confirm canonical root checks.",
          tags: ["Path Traversal", "LFI"],
        },
        {
          id: "5.3.3",
          ref: "v5.0.0-5.3.3",
          level: 3,
          summary:
            "Discard untrusted directory paths embedded in archive entries during server-side decompression to defeat Zip Slip traversal.",
          howToVerify:
            "Extract an archive containing `../../evil.txt` and verify entry paths are flattened or rejected.",
          tags: ["Zip Slip", "Path Traversal"],
        },
      ],
    },
    {
      code: "V5.4",
      title: "File Download",
      summary: "Sanitize download filenames, neutralize RFC 6266 header injection, and scan untrusted files for malware.",
      requirements: [
        {
          id: "5.4.1",
          ref: "v5.0.0-5.4.1",
          level: 2,
          summary:
            "Ignore or strictly validate user-controlled download filenames across query/JSON inputs and emit explicit safe `Content-Disposition` headers.",
          howToVerify:
            "Inspect file download responses for sanitized `Content-Disposition` headers rather than reflected query filenames.",
          tags: ["Downloads", "Headers"],
        },
        {
          id: "5.4.2",
          ref: "v5.0.0-5.4.2",
          level: 2,
          summary:
            "Encode or sanitize served download and email-attachment filenames (following RFC 6266) to block header splitting and spoofing.",
          howToVerify:
            "Test filenames containing quotes, semicolons, and newlines during download generation.",
          tags: ["RFC 6266", "Downloads"],
        },
        {
          id: "5.4.3",
          ref: "v5.0.0-5.4.3",
          level: 2,
          summary:
            "Scan untrusted user files with antivirus/malware engines before storing them permanently or serving them to other users.",
          howToVerify:
            "Upload the benign EICAR test signature to confirm the AV pipeline quarantines the file before download.",
          tags: ["Malware Scan", "Uploads"],
        },
      ],
    },
  ],
};
