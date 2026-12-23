import type { AsvsSection } from "@/data/asvs";

export const ASVS_SECTIONS_V15_V17: Record<string, AsvsSection[]> = {
  v15: [
    {
      code: "V15.1",
      title: "Secure Coding and Architecture Documentation",
      summary:
        "Document dependency patching SLAs, SBOM/repository inventories, expensive resource limits, risky components, and dangerous primitives.",
      requirements: [
        {
          id: "15.1.1",
          ref: "v5.0.0-15.1.1",
          level: 1,
          isDocumentation: true,
          summary:
            "Define clear risk-based SLAs for upgrading vulnerable dependencies and keeping third-party libraries current.",
          howToVerify:
            "Inspect security policy docs for Critical/High/Medium CVE remediation timelines and patch windows.",
          tags: ["Documentation", "Patching"],
        },
        {
          id: "15.1.2",
          ref: "v5.0.0-15.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Maintain an up-to-date Software Bill of Materials (SBOM) tracking third-party dependencies and verifying origin from trusted maintained registries.",
          howToVerify:
            "Check CI pipelines for generated CycloneDX/SPDX SBOMs and repository verification controls.",
          tags: ["Documentation", "SBOM"],
        },
        {
          id: "15.1.3",
          ref: "v5.0.0-15.1.3",
          level: 2,
          isDocumentation: true,
          summary:
            "Inventory CPU-, memory-, or I/O-heavy operations (PDF exports, large queries, report generation) with queuing, async job, and per-user concurrency safeguards.",
          howToVerify:
            "Verify architecture docs define async offloads and worker limits for slow endpoints so timeouts/DoS cannot cascade.",
          tags: ["Documentation", "DoS"],
        },
        {
          id: "15.1.4",
          ref: "v5.0.0-15.1.4",
          level: 3,
          isDocumentation: true,
          summary:
            "Flag third-party libraries carrying elevated native/parser/supply-chain risk inside architectural inventories.",
          howToVerify:
            "Review dependency inventory logs for explicit risk tagging on native media codecs, PDF renderers, or unmaintained libs.",
          tags: ["Documentation", "Risk"],
        },
        {
          id: "15.1.5",
          ref: "v5.0.0-15.1.5",
          level: 3,
          isDocumentation: true,
          summary:
            "Identify and document application modules executing high-risk operations (sandboxes, shell helpers, HTML/PDF converters, script runners).",
          howToVerify:
            "Audit codebase docs to confirm dangerous execution boundaries are mapped for extra isolation.",
          tags: ["Documentation", "Sandboxing"],
        },
      ],
    },
    {
      code: "V15.2",
      title: "Security Architecture and Dependencies",
      summary:
        "Patch within SLAs, isolate heavy jobs, strip test/dev code from production, stop dependency confusion, and sandbox risky features.",
      requirements: [
        {
          id: "15.2.1",
          ref: "v5.0.0-15.2.1",
          level: 1,
          summary:
            "Deploy only packages that meet documented update SLAs—remediating known exploitable library CVEs before deadlines.",
          howToVerify:
            "Run SCA tools (`npm audit`, Trivy, Grype, Dependabot) against lockfiles and images checking SLA breaches.",
          tags: ["SCA", "Dependencies"],
        },
        {
          id: "15.2.2",
          ref: "v5.0.0-15.2.2",
          level: 2,
          summary:
            "Enforce documented async queues, rate caps, and timeout protections around expensive operations to preserve availability.",
          howToVerify:
            "Load-test heavy export/search endpoints concurrently and confirm graceful queueing/throttling without worker starvation.",
          tags: ["Availability", "Queues"],
        },
        {
          id: "15.2.3",
          ref: "v5.0.0-15.2.3",
          level: 2,
          summary:
            "Keep production deployments minimal—strip test harnesses, seed scripts, sample code, and dev-only dependencies.",
          howToVerify:
            "Inspect built Docker images and production bundles for dev dependencies (`devDependencies`), fixture files, or test routes.",
          tags: ["Minimal Build", "Hardening"],
        },
        {
          id: "15.2.4",
          ref: "v5.0.0-15.2.4",
          level: 3,
          summary:
            "Lock direct and transitive packages to scoped internal registries, lockfile hashes, and verified sources to stop dependency confusion attacks.",
          howToVerify:
            "Audit `.npmrc`/`pip.conf`, lockfile integrity checksums, and private namespace reservations.",
          tags: ["Supply Chain", "Dependency Confusion"],
        },
        {
          id: "15.2.5",
          ref: "v5.0.0-15.2.5",
          level: 3,
          summary:
            "Contain documented risky components and dangerous operations inside sandboxes, unprivileged containers, or network-isolated workers.",
          howToVerify:
            "Verify PDF/image parsers or user-code runners execute in seccomp/rootless containers lacking DB or cloud metadata access.",
          tags: ["Sandboxing", "Isolation"],
        },
      ],
    },
    {
      code: "V15.3",
      title: "Defensive Coding",
      summary:
        "Filter response DTO fields, disable blind redirects on backend fetches, block mass assignment, trust only verified client IPs, prevent type juggling, prototype pollution, and HPP.",
      requirements: [
        {
          id: "15.3.1",
          ref: "v5.0.0-15.3.1",
          level: 1,
          summary:
            "Serialize only explicitly projected response fields rather than dumping raw database models or full internal entities to clients.",
          howToVerify:
            "Inspect API responses for stripped `passwordHash`, internal flags, metadata, and hidden admin columns.",
          tags: ["Data Exposure", "DTO"],
        },
        {
          id: "15.3.2",
          ref: "v5.0.0-15.3.2",
          level: 2,
          summary:
            "Disable automatic HTTP redirect following on server-side outbound HTTP clients unless explicitly needed and re-validated.",
          howToVerify:
            "Point a server-fetch feature at a `302` redirect to `http://169.254.169.254/` and confirm it stops cleanly.",
          tags: ["SSRF", "Redirects"],
        },
        {
          id: "15.3.3",
          ref: "v5.0.0-15.3.3",
          level: 2,
          summary:
            "Prevent mass assignment by binding request bodies through explicit per-endpoint field allowlists (never directly passing `req.body` into ORM updates).",
          howToVerify:
            "Inject `isAdmin: true`, `role: 'owner'`, or `balance: 9999` into signup/profile `PATCH` payloads.",
          tags: ["Mass Assignment", "BOPLA"],
        },
        {
          id: "15.3.4",
          ref: "v5.0.0-15.3.4",
          level: 2,
          summary:
            "Resolve original client IP addresses strictly from trusted proxy hops for rate limits and logging (while never trusting spoofable IPs for sole auth).",
          howToVerify:
            "Send fake `X-Forwarded-For` values and check which IP populates rate limiters and audit logs.",
          tags: ["Proxy", "Rate Limiting"],
        },
        {
          id: "15.3.5",
          ref: "v5.0.0-15.3.5",
          level: 2,
          summary:
            "Validate strict runtime types and use strict equality comparisons (`===`, schema parsers) to avoid type-juggling and type-confusion flaws.",
          howToVerify:
            "Pass arrays/objects (`{\"token\": []}`), strings instead of ints, or `0 == \"abc\"` inputs into equality checks.",
          tags: ["Type Confusion", "Validation"],
        },
        {
          id: "15.3.6",
          ref: "v5.0.0-15.3.6",
          level: 2,
          summary:
            "Protect JavaScript/Node code from Prototype Pollution by preferring `Map`/`Set`, stripping `__proto__`/`constructor`/`prototype`, and freezing/null-prototyping dicts.",
          howToVerify:
            "Send JSON keys containing `\"__proto__\"` or `\"constructor.prototype\"` into deep-merge and query-parser handlers.",
          tags: ["Prototype Pollution", "JavaScript"],
        },
        {
          id: "15.3.7",
          ref: "v5.0.0-15.3.7",
          level: 2,
          summary:
            "Prevent HTTP Parameter Pollution (HPP) by binding parameters unambiguously from one expected location rather than ambiguously merging query, body, cookie, and headers.",
          howToVerify:
            "Duplicate sensitive keys (`?id=1&id=2` or query vs. JSON body collision) to verify deterministic rejection or canonical handling.",
          tags: ["HPP", "Parsing"],
        },
      ],
    },
    {
      code: "V15.4",
      title: "Safe Concurrency",
      summary: "Guard shared mutable memory, make check-then-act atomic (stop TOCTOU), prevent deadlocks, and stop thread starvation.",
      requirements: [
        {
          id: "15.4.1",
          ref: "v5.0.0-15.4.1",
          level: 3,
          summary:
            "Protect shared caches, files, and in-memory structures across threads/workers using thread-safe types, mutexes, or message passing.",
          howToVerify:
            "Run race detectors (`go test -race`, TS/thread stress suites) across concurrent cache/state mutations.",
          tags: ["Concurrency", "Race Condition"],
        },
        {
          id: "15.4.2",
          ref: "v5.0.0-15.4.2",
          level: 3,
          summary:
            "Eliminate Time-of-Check to Time-of-Use (TOCTOU) flaws by merging state checks and mutations into atomic operations (e.g., `O_CREAT|O_EXCL`, conditional SQL `UPDATE ... WHERE`).",
          howToVerify:
            "Audit file creation and balance checks for separate `exists()`/`select()` -> `write()`/`update()` gaps.",
          tags: ["TOCTOU", "Atomicity"],
        },
        {
          id: "15.4.3",
          ref: "v5.0.0-15.4.3",
          level: 3,
          summary:
            "Enforce consistent lock ordering and keep synchronization encapsulated inside resource owners to avoid deadlocks and external lock abuse.",
          howToVerify:
            "Audit multi-lock acquisition orderings and ensure lock handles are private rather than shared object monitors.",
          tags: ["Deadlocks", "Concurrency"],
        },
        {
          id: "15.4.4",
          ref: "v5.0.0-15.4.4",
          level: 3,
          summary:
            "Use fair scheduling, bounded worker pools, and queue fairness policies so heavy or high-priority tasks cannot starve normal requests.",
          howToVerify:
            "Simulate high-throughput bursts alongside low-priority jobs and verify bounded latency for all worker pools.",
          tags: ["Thread Starvation", "DoS"],
        },
      ],
    },
  ],
  v16: [
    {
      code: "V16.1",
      title: "Security Logging Documentation",
      summary: "Maintain a complete logging inventory detailing logged layers, event schemas, storage locations, ACLs, and retention periods.",
      requirements: [
        {
          id: "16.1.1",
          ref: "v5.0.0-16.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Document a stack-wide logging inventory specifying events captured, log format, secure storage destination, access controls, and retention duration.",
          howToVerify:
            "Compare security/ops log inventory docs against actual proxy, app, and DB audit log pipelines (matching DPDPA 1-yr baselines where applicable).",
          tags: ["Documentation", "Logging"],
        },
      ],
    },
    {
      code: "V16.2",
      title: "General Logging",
      summary: "Capture full investigation context, sync UTC clocks, emit only to documented sinks, standardize formats, and scrub secrets.",
      requirements: [
        {
          id: "16.2.1",
          ref: "v5.0.0-16.2.1",
          level: 2,
          summary:
            "Include clear investigation metadata in every security log entry: timestamp, host/service, actor ID, source IP/request ID, action, and outcome.",
          howToVerify:
            "Inspect sample auth/authz log lines to ensure incidents can be reconstructed cleanly across services.",
          tags: ["Logging", "Forensics"],
        },
        {
          id: "16.2.2",
          ref: "v5.0.0-16.2.2",
          level: 2,
          summary:
            "Synchronize system clocks via reliable NTP and record timestamps in UTC (or explicit ISO-8601 offsets) across all tiers.",
          howToVerify:
            "Check log timestamps across API, DB, and edge proxies for ISO-8601 UTC consistency (`Z`).",
          tags: ["UTC", "NTP"],
        },
        {
          id: "16.2.3",
          ref: "v5.0.0-16.2.3",
          level: 2,
          summary:
            "Write logs strictly to approved, inventoried log streams/files—banning stray `console.log`/debug files in ad-hoc paths.",
          howToVerify:
            "Audit logging wrappers and container filesystems for rogue local debug log dumps.",
          tags: ["Logging", "Governance"],
        },
        {
          id: "16.2.4",
          ref: "v5.0.0-16.2.4",
          level: 2,
          summary:
            "Emit structured machine-parseable logs (e.g., JSON/ECS/CEF) so SIEM and log pipelines correlate alerts reliably.",
          howToVerify:
            "Verify log shipper parsers ingest security events into structured fields without regex parsing failures.",
          tags: ["SIEM", "Structured Logs"],
        },
        {
          id: "16.2.5",
          ref: "v5.0.0-16.2.5",
          level: 2,
          summary:
            "Enforce data-tier log redaction: never log passwords, private keys, or payment secrets; mask or hash session/token identifiers if needed.",
          howToVerify:
            "Submit test login/reset/payment requests and grep central log streams for plaintext passwords, cookies, or `Bearer ` tokens.",
          tags: ["Log Redaction", "Secrets"],
        },
      ],
    },
    {
      code: "V16.3",
      title: "Security Events",
      summary: "Log all auth attempts, authorization denials (and sensitive reads at L3), bypass probes, and control/TLS failures.",
      requirements: [
        {
          id: "16.3.1",
          ref: "v5.0.0-16.3.1",
          level: 2,
          summary:
            "Log all authentication events—both successful and failed—including auth mechanism and MFA factor type.",
          howToVerify:
            "Verify SIEM records distinct events for password success/failure, MFA pass/fail, and SSO callbacks.",
          tags: ["Authentication", "Audit Logs"],
        },
        {
          id: "16.3.2",
          ref: "v5.0.0-16.3.2",
          level: 2,
          summary:
            "Log all failed authorization decisions—and for L3, also log allowed access to sensitive records (without logging the secret contents themselves).",
          howToVerify:
            "Trigger HTTP 403 access denials and L3 sensitive record reads and verify audit log entries appear.",
          tags: ["Authorization", "Audit Logs"],
        },
        {
          id: "16.3.3",
          ref: "v5.0.0-16.3.3",
          level: 2,
          summary:
            "Log documented security events and clear tampering/bypass probes (validation rejections, workflow skips, rate-limit triggers).",
          howToVerify:
            "Send invalid input schemas, step-skip probes, and burst traffic to confirm security telemetry captures them.",
          tags: ["Detection", "Logging"],
        },
        {
          id: "16.3.4",
          ref: "v5.0.0-16.3.4",
          level: 2,
          summary:
            "Log unexpected system exceptions and security control failures such as TLS verification failures or signature errors.",
          howToVerify:
            "Simulate a failing backend TLS handshake or invalid webhook signature and verify failure logs emit.",
          tags: ["TLS", "Error Logs"],
        },
      ],
    },
    {
      code: "V16.4",
      title: "Log Protection",
      summary: "Neutralize log injection/CRLF forging, enforce read/append-only ACLs, and forward logs securely off-host.",
      requirements: [
        {
          id: "16.4.1",
          ref: "v5.0.0-16.4.1",
          level: 2,
          summary:
            "Encode or strip newlines, ANSI escape sequences, and control characters before logging untrusted values to defeat log injection.",
          howToVerify:
            "Pass `user%0aINFO: ForgedAdminLogin` into logged parameters and inspect raw/JSON log output.",
          tags: ["Log Injection", "Encoding"],
        },
        {
          id: "16.4.2",
          ref: "v5.0.0-16.4.2",
          level: 2,
          summary:
            "Restrict log files and SIEM indices with append-only/WORM protections and strict ACLs so attackers cannot alter or wipe tracks.",
          howToVerify:
            "Verify application service accounts hold write/append rights only—not delete/overwrite—on central audit logs.",
          tags: ["Integrity", "WORM"],
        },
        {
          id: "16.4.3",
          ref: "v5.0.0-16.4.3",
          level: 2,
          summary:
            "Ship logs over encrypted channels continuously to a separate log/SIEM account so compromising one app server cannot destroy evidence.",
          howToVerify:
            "Inspect log forwarder configuration to verify TLS transport into an isolated central SIEM/log vault.",
          tags: ["SIEM", "Isolation"],
        },
      ],
    },
    {
      code: "V16.5",
      title: "Error Handling",
      summary: "Return safe opaque errors (zero stack traces), degrade gracefully on dependency failure, fail closed, and catch unhandled crashes.",
      requirements: [
        {
          id: "16.5.1",
          ref: "v5.0.0-16.5.1",
          level: 2,
          summary:
            "Return concise, generic error messages externally—never exposing stack traces, SQL queries, file paths, or internal secret details.",
          howToVerify:
            "Trigger malformed JSON, DB constraint violations, and unexpected exceptions across routes and inspect responses.",
          tags: ["Error Handling", "Info Leak"],
        },
        {
          id: "16.5.2",
          ref: "v5.0.0-16.5.2",
          level: 2,
          summary:
            "Maintain safe security posture when external dependencies fail using bounded timeouts, circuit breakers, and secure fallbacks.",
          howToVerify:
            "Simulate downstream outage on non-critical enrichments and confirm safe degradation.",
          tags: ["Resilience", "Circuit Breaker"],
        },
        {
          id: "16.5.3",
          ref: "v5.0.0-16.5.3",
          level: 2,
          summary:
            "Enforce fail-closed error handling everywhere—never proceed with an action or grant access if a validator, auth check, or policy call throws.",
          howToVerify:
            "Audit `try/catch` blocks around auth, authz, and signature checks for accidental `return true` or `next()` fallthroughs.",
          tags: ["Fail-Closed", "Error Handling"],
        },
        {
          id: "16.5.4",
          ref: "v5.0.0-16.5.4",
          level: 3,
          summary:
            "Register a global top-level unhandled-exception handler so crashes log cleanly without leaking debug info or crashing the entire runtime.",
          howToVerify:
            "Verify global middleware / `uncaughtException` / framework exception filters handle unexpected faults gracefully.",
          tags: ["Availability", "Error Handling"],
        },
      ],
    },
  ],
  v17: [
    {
      code: "V17.1",
      title: "TURN Server",
      summary: "Block TURN relays from pivoting into localhost/internal/reserved IPs and protect TURN port allocation from exhaustion.",
      requirements: [
        {
          id: "17.1.1",
          ref: "v5.0.0-17.1.1",
          level: 2,
          summary:
            "Configure TURN servers to deny relay connections targeting reserved IPv4 and IPv6 ranges (loopback, RFC 1918 private, link-local metadata, multicast) to stop SSRF pivoting.",
          howToVerify:
            "Inspect `coturn` / TURN ACLs (`denied-peer-ip`) and test relay allocation targeting `127.0.0.1`, `10.0.0.0/8`, `169.254.169.254`, and `::1`.",
          tags: ["WebRTC", "SSRF"],
        },
        {
          id: "17.1.2",
          ref: "v5.0.0-17.1.2",
          level: 3,
          summary:
            "Enforce per-user TURN allocation quotas, bandwidth caps, and timeouts so legitimate authenticated callers cannot exhaust UDP/TCP relay ports.",
          howToVerify:
            "Check TURN `user-quota` / `total-quota` configs and attempt opening excessive allocations from one authenticated account.",
          tags: ["WebRTC", "DoS"],
        },
      ],
    },
    {
      code: "V17.2",
      title: "Media",
      summary:
        "Manage DTLS keys, enforce strong DTLS-SRTP ciphers, check SRTP auth tags, survive malformed/flooded SRTP, defeat DTLS ClientHello races, and bind SDP fingerprints.",
      requirements: [
        {
          id: "17.2.1",
          ref: "v5.0.0-17.2.1",
          level: 2,
          summary:
            "Protect DTLS private certificate keys for media servers under the same documented key-lifecycle and access rules as TLS keys.",
          howToVerify:
            "Audit media server/SFU key storage, permissions, and automated DTLS cert rotation.",
          tags: ["WebRTC", "DTLS"],
        },
        {
          id: "17.2.2",
          ref: "v5.0.0-17.2.2",
          level: 2,
          summary:
            "Restrict media servers (SFU/MCU) strictly to Appendix C approved DTLS cipher suites and strong DTLS-SRTP protection profiles.",
          howToVerify:
            "Inspect WebRTC media engine config (`SRTP_AES128_CM_HMAC_SHA1_80` / AEAD-GCM profiles) and reject weak ciphers.",
          tags: ["WebRTC", "SRTP"],
        },
        {
          id: "17.2.3",
          ref: "v5.0.0-17.2.3",
          level: 2,
          summary:
            "Validate SRTP authentication tags on every incoming media packet at the media server to block RTP packet injection and stream tampering.",
          howToVerify:
            "Inject forged/unauthenticated RTP packets into an active session and verify the SFU drops them cleanly.",
          tags: ["WebRTC", "SRTP"],
        },
        {
          id: "17.2.4",
          ref: "v5.0.0-17.2.4",
          level: 2,
          summary:
            "Keep media servers resilient against malformed SRTP headers/payloads so invalid packets get dropped without crashing or halting healthy streams.",
          howToVerify:
            "Fuzz an active WebRTC media endpoint with corrupted SRTP frames while monitoring ongoing call audio/video.",
          tags: ["WebRTC", "Fuzzing"],
        },
        {
          id: "17.2.5",
          ref: "v5.0.0-17.2.5",
          level: 3,
          summary:
            "Rate-limit and isolate legitimate-user SRTP packet floods at the media server so media relay remains responsive.",
          howToVerify:
            "Burst-send oversized/high-rate SRTP streams from one test participant and confirm other sessions remain stable.",
          tags: ["WebRTC", "Availability"],
        },
        {
          id: "17.2.6",
          ref: "v5.0.0-17.2.6",
          level: 3,
          summary:
            "Ensure DTLS implementations patch and resist the `ClientHello` race-condition vulnerability.",
          howToVerify:
            "Check media server DTLS library versions (`OpenSSL`/`libsrtp`/`Pion`) against known `ClientHello` race CVEs and run targeted race tests.",
          tags: ["WebRTC", "DTLS"],
        },
        {
          id: "17.2.7",
          ref: "v5.0.0-17.2.7",
          level: 3,
          summary:
            "Protect server-side audio/video recording workers against high-rate SRTP packet floods from authenticated peers.",
          howToVerify:
            "Stress-test media recording pipelines under high-pps SRTP bursts to verify clean buffering without drop/crash.",
          tags: ["WebRTC", "Recording"],
        },
        {
          id: "17.2.8",
          ref: "v5.0.0-17.2.8",
          level: 3,
          summary:
            "Verify the peer's DTLS certificate hash matches the signed SDP `a=fingerprint` attribute and abort media setup immediately on mismatch.",
          howToVerify:
            "Tamper with the DTLS certificate during SDP negotiation and verify handshake termination.",
          tags: ["WebRTC", "SDP"],
        },
      ],
    },
    {
      code: "V17.3",
      title: "Signaling",
      summary: "Protect WebRTC signaling endpoints from message floods and malformed SDP/ICE crash payloads.",
      requirements: [
        {
          id: "17.3.1",
          ref: "v5.0.0-17.3.1",
          level: 2,
          summary:
            "Enforce per-connection and per-user rate limiting on WebRTC signaling channels so signaling floods do not drop legitimate calls.",
          howToVerify:
            "Flood WebSocket/HTTPS signaling endpoints with rapid `ICE` candidates and offers and verify throttling isolates abusers.",
          tags: ["WebRTC", "Rate Limiting"],
        },
        {
          id: "17.3.2",
          ref: "v5.0.0-17.3.2",
          level: 2,
          summary:
            "Validate and bound SDP/ICE signaling messages cleanly (checking types, integer bounds, and lengths) so malformed messages cannot crash signaling servers.",
          howToVerify:
            "Fuzz signaling JSON/SDP fields with oversized attributes and invalid numbers while testing healthy call setup.",
          tags: ["WebRTC", "Validation"],
        },
      ],
    },
  ],
};
