import type { AsvsSection } from "@/data/asvs";

export const ASVS_SECTIONS_V11_V14: Record<string, AsvsSection[]> = {
  v11: [
    {
      code: "V11.1",
      title: "Cryptographic Inventory and Documentation",
      summary: "Maintain key-lifecycle policies, complete key/algorithm inventories, automated discovery, and PQC migration plans.",
      requirements: [
        {
          id: "11.1.1",
          ref: "v5.0.0-11.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Document a formal key-management lifecycle following NIST SP 800-57, banning overshared private keys (>1 entity) or shared secrets (>2 entities).",
          howToVerify:
            "Audit KMS/vault policies and key-sharing diagrams for distinct per-service keys and rotation runbooks.",
          tags: ["Documentation", "Key Lifecycle"],
        },
        {
          id: "11.1.2",
          ref: "v5.0.0-11.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Maintain an up-to-date inventory of every algorithm, key, and certificate along with allowed data scopes and usage limits.",
          howToVerify:
            "Review the central cryptographic inventory register against active production KMS keys and TLS certificates.",
          tags: ["Documentation", "Inventory"],
        },
        {
          id: "11.1.3",
          ref: "v5.0.0-11.1.3",
          level: 3,
          isDocumentation: true,
          summary:
            "Run automated cryptographic discovery (CBOM/static scanners) to uncover hidden encryption, hashing, and signing usage across services.",
          howToVerify:
            "Check CI/CD for CBOM/crypto-discovery scans comparing live usage against the documented inventory.",
          tags: ["CBOM", "Discovery"],
        },
        {
          id: "11.1.4",
          ref: "v5.0.0-11.1.4",
          level: 3,
          isDocumentation: true,
          summary:
            "Include a documented Post-Quantum Cryptography (PQC) migration roadmap inside the cryptographic inventory.",
          howToVerify:
            "Verify architectural roadmaps plan transitions to NIST FIPS-203/204/205 algorithms for long-lived secrets.",
          tags: ["PQC", "Migration"],
        },
      ],
    },
    {
      code: "V11.2",
      title: "Secure Cryptography Implementation",
      summary:
        "Use vetted libraries, build for crypto agility, enforce >= 128-bit security strength, run constant-time ops, and fail securely.",
      requirements: [
        {
          id: "11.2.1",
          ref: "v5.0.0-11.2.1",
          level: 2,
          summary:
            "Rely strictly on audited, industry-standard crypto libraries or hardware modules rather than custom homegrown algorithms.",
          howToVerify:
            "Inspect imports for vetted libraries (`openssl`, `libsodium`, `node:crypto`, WebCrypto) with zero custom cipher code.",
          tags: ["Libraries", "Crypto"],
        },
        {
          id: "11.2.2",
          ref: "v5.0.0-11.2.2",
          level: 2,
          summary:
            "Architect services for crypto agility—tagging ciphertexts/hashes with key IDs and algorithm versions so primitives and keys swap seamlessly.",
          howToVerify:
            "Verify ciphertexts/password records carry version metadata allowing online migration without downtime.",
          tags: ["Crypto Agility", "PQC"],
        },
        {
          id: "11.2.3",
          ref: "v5.0.0-11.2.3",
          level: 2,
          summary:
            "Enforce a strict minimum of 128-bit effective cryptographic security across all symmetric (>=128), ECC (>=256), and RSA (>=3072) keys.",
          howToVerify:
            "Audit generated RSA (`>=3072`), ECDSA/ECDH (`>=P-256`/`X25519`), and symmetric key sizes.",
          tags: ["Key Size", "128-bit"],
        },
        {
          id: "11.2.4",
          ref: "v5.0.0-11.2.4",
          level: 3,
          summary:
            "Perform HMAC, signature, tag, and secret comparisons in constant time (`timingSafeEqual`) to prevent timing side-channel leaks.",
          howToVerify:
            "Search verification code for naive `===` / `==` string checks against MACs, webhook signatures, or tokens.",
          tags: ["Side-Channel", "Constant Time"],
        },
        {
          id: "11.2.5",
          ref: "v5.0.0-11.2.5",
          level: 3,
          summary:
            "Ensure decryption failures return uniform opaque errors without leaking padding vs. MAC validation details (blocking Padding Oracles).",
          howToVerify:
            "Fuzz ciphertext padding bytes vs. authentication tags and verify identical generic failure responses and timings.",
          tags: ["Padding Oracle", "Errors"],
        },
      ],
    },
    {
      code: "V11.3",
      title: "Encryption Algorithms",
      summary: "Ban ECB and weak PKCS#1 v1.5, enforce AEAD (`AES-GCM`), prevent IV/nonce reuse, and prefer Encrypt-then-MAC.",
      requirements: [
        {
          id: "11.3.1",
          ref: "v5.0.0-11.3.1",
          level: 1,
          summary:
            "Eliminate broken cipher modes like ECB and vulnerable asymmetric schemes like RSA PKCS#1 v1.5 encryption padding.",
          howToVerify:
            "Grep source and configs for `ECB`, `3DES`, `RC4`, `DES`, and `RSA/ECB/PKCS1Padding`.",
          tags: ["ECB", "Disallowed"],
        },
        {
          id: "11.3.2",
          ref: "v5.0.0-11.3.2",
          level: 1,
          summary:
            "Use exclusively Appendix C approved encryption algorithms and authenticated modes such as AES-256-GCM or ChaCha20-Poly1305.",
          howToVerify:
            "Audit encryption helpers to verify approved AEAD ciphers per Appendix C.",
          tags: ["AES-GCM", "AEAD"],
        },
        {
          id: "11.3.3",
          ref: "v5.0.0-11.3.3",
          level: 2,
          summary:
            "Protect every ciphertext against tampering using an AEAD cipher mode or pairing encryption with a strong MAC.",
          howToVerify:
            "Flip 1 byte in stored encrypted payloads and verify decryption fails before plaintext leaves the crypto wrapper.",
          tags: ["AEAD", "Integrity"],
        },
        {
          id: "11.3.4",
          ref: "v5.0.0-11.3.4",
          level: 3,
          summary:
            "Guarantee nonces and IVs never repeat under the same key/data pair (e.g., unique CSPRNG 96-bit/192-bit nonces or deterministic counters).",
          howToVerify:
            "Audit IV generation for static zeros, reused timestamps, or `> 2^32` random 96-bit AES-GCM calls on one key.",
          tags: ["Nonce", "IV"],
        },
        {
          id: "11.3.5",
          ref: "v5.0.0-11.3.5",
          level: 3,
          summary:
            "Whenever pairing separate cipher and MAC primitives rather than AEAD, strictly implement Encrypt-then-MAC (MAC over ciphertext + IV).",
          howToVerify:
            "Inspect custom envelope formats to verify HMAC verifies ciphertext before invoking cipher decryption.",
          tags: ["Encrypt-then-MAC"],
        },
      ],
    },
    {
      code: "V11.4",
      title: "Hashing and Hash-based Functions",
      summary: "Ban MD5/SHA-1 from crypto roles, hash passwords with Argon2id/scrypt/bcrypt/PBKDF2, and size digests properly.",
      requirements: [
        {
          id: "11.4.1",
          ref: "v5.0.0-11.4.1",
          level: 1,
          summary:
            "Use approved hashes (`SHA-256+`, `SHA-3`, `BLAKE2/3`) for signatures, HMACs, KDFs, and integrity—never MD5 or MD4.",
          howToVerify:
            "Scan codebase for `md5` or `sha1` outside legacy non-security checksums.",
          tags: ["Hashing", "SHA-256"],
        },
        {
          id: "11.4.2",
          ref: "v5.0.0-11.4.2",
          level: 2,
          summary:
            "Hash user passwords exclusively with salted, memory-hard or work-tuned password KDFs (`Argon2id`, `scrypt`, `bcrypt`, `PBKDF2-SHA256/512`).",
          howToVerify:
            "Inspect DB user hashes and verify work factors meet Appendix C thresholds (e.g., Argon2id >= 46/19/12 MiB, bcrypt >= 10).",
          tags: ["Argon2id", "Passwords"],
        },
        {
          id: "11.4.3",
          ref: "v5.0.0-11.4.3",
          level: 2,
          summary:
            "Enforce >= 256-bit hash digests wherever collision resistance is needed (signatures, cert fingerprints) and >= 128 bits for second-preimage only.",
          howToVerify:
            "Check digest bit-lengths across digital signature and token-fingerprint algorithms.",
          tags: ["Collision Resistance"],
        },
        {
          id: "11.4.4",
          ref: "v5.0.0-11.4.4",
          level: 2,
          summary:
            "Derive symmetric encryption keys from human passwords solely through key-stretched KDFs (Argon2id/scrypt/PBKDF2) rather than plain SHA-256.",
          howToVerify:
            "Verify passphrase-encrypted vaults and client-side backups run high-cost KDF derivation with random salts.",
          tags: ["KDF", "Key Stretching"],
        },
      ],
    },
    {
      code: "V11.5",
      title: "Random Values",
      summary: "Use >= 128-bit CSPRNGs for security secrets (not UUIDs) and keep entropy reliable under high load.",
      requirements: [
        {
          id: "11.5.1",
          ref: "v5.0.0-11.5.1",
          level: 2,
          summary:
            "Generate all security tokens, nonces, and secrets using an approved CSPRNG with >= 128 bits of entropy—note standard UUIDs give only 122 bits.",
          howToVerify:
            "Check reset, invite, CSRF, and session generators for `crypto.randomBytes(16+)` rather than `uuidv4()` or `Math.random()`.",
          tags: ["CSPRNG", "Entropy"],
        },
        {
          id: "11.5.2",
          ref: "v5.0.0-11.5.2",
          level: 3,
          summary:
            "Ensure CSPRNG calls remain non-blocking, thread-safe, and resilient against state sharing or VM fork/snapshot collisions under heavy concurrency.",
          howToVerify:
            "Audit container/worker random pool initialization (`/dev/urandom`, `getentropy()`) across multi-worker startup.",
          tags: ["CSPRNG", "Concurrency"],
        },
      ],
    },
    {
      code: "V11.6",
      title: "Public Key Cryptography",
      summary: "Enforce safe key generation (no Fermat-weak RSA) and approved Diffie-Hellman KEX parameters.",
      requirements: [
        {
          id: "11.6.1",
          ref: "v5.0.0-11.6.1",
          level: 2,
          summary:
            "Use vetted FIPS/RFC key-generation and signing implementations immune to close-prime Fermat factorization and weak primes.",
          howToVerify:
            "Verify keypair generation relies on audited OpenSSL/HSM libraries with Appendix C approved algorithms.",
          tags: ["RSA", "Ed25519"],
        },
        {
          id: "11.6.2",
          ref: "v5.0.0-11.6.2",
          level: 3,
          summary:
            "Enforce approved Diffie-Hellman / ECDH key-exchange curves and safe prime groups (`P-256+`, `X25519`, `ffdhe3072+`) to stop AiTM downgrades.",
          howToVerify:
            "Inspect TLS, SSH, and custom E2EE key-exchange handshakes for weak `< 3072`-bit DH or non-standard curves.",
          tags: ["KEX", "ECDH"],
        },
      ],
    },
    {
      code: "V11.7",
      title: "In-Use Data Cryptography",
      summary: "Protect sensitive runtime RAM via confidential computing / memory encryption and wipe plaintext fast.",
      requirements: [
        {
          id: "11.7.1",
          ref: "v5.0.0-11.7.1",
          level: 3,
          summary:
            "Enable hardware/confidential-VM full memory encryption where L3 workloads process high-sensitivity data in RAM.",
          howToVerify:
            "Inspect infrastructure specs for SEV-SNP / TDX / enclave attestation protecting sensitive L3 runtime memory.",
          tags: ["Confidential Computing", "Memory"],
        },
        {
          id: "11.7.2",
          ref: "v5.0.0-11.7.2",
          level: 3,
          summary:
            "Decrypt only minimal required fields in memory and zero/re-encrypt buffers promptly once processing finishes.",
          howToVerify:
            "Review sensitive key/PII handlers for scoped buffers and prompt zeroization after use.",
          tags: ["Data Minimization", "Memory"],
        },
      ],
    },
  ],
  v12: [
    {
      code: "V12.1",
      title: "General TLS Security Guidance",
      summary:
        "Prefer TLS 1.3 (allow 1.2+), enforce forward-secret ciphers at L3, authenticate mTLS certs, staple OCSP, and adopt ECH.",
      requirements: [
        {
          id: "12.1.1",
          ref: "v5.0.0-12.1.1",
          level: 1,
          summary:
            "Enable only TLS 1.2 and TLS 1.3 (preferring TLS 1.3), completely disabling SSLv3, TLS 1.0, and TLS 1.1.",
          howToVerify:
            "Scan edge load balancers and internal endpoints with `testssl.sh` or `openssl s_client -tls1_1`.",
          tags: ["TLS 1.3", "HTTPS"],
        },
        {
          id: "12.1.2",
          ref: "v5.0.0-12.1.2",
          level: 2,
          summary:
            "Enable only modern AEAD cipher suites preferring the strongest suites; mandate Forward Secrecy (ECDHE/DHE) across all suites at L3.",
          howToVerify:
            "Inspect cipher negotiation output for CBC/RSA-key-transport suites and verify FS support.",
          tags: ["Ciphers", "Forward Secrecy"],
        },
        {
          id: "12.1.3",
          ref: "v5.0.0-12.1.3",
          level: 2,
          summary:
            "Verify mTLS client certificate chain validity, CA trust, and revocation before mapping certificate subjects to roles.",
          howToVerify:
            "Present an expired, untrusted, or revoked client certificate and confirm rejection prior to auth decisions.",
          tags: ["mTLS", "Certificates"],
        },
        {
          id: "12.1.4",
          ref: "v5.0.0-12.1.4",
          level: 3,
          summary:
            "Enable certificate revocation checks including OCSP Stapling across TLS listeners.",
          howToVerify:
            "Run `openssl s_client -status` against public endpoints to confirm valid stapled OCSP responses.",
          tags: ["OCSP", "PKI"],
        },
        {
          id: "12.1.5",
          ref: "v5.0.0-12.1.5",
          level: 3,
          summary:
            "Enable Encrypted Client Hello (ECH) where supported so passive network observers cannot read SNI hostnames.",
          howToVerify:
            "Inspect CDN/TLS listener settings for ECH DNS HTTPS RR and ClientHello encryption support.",
          tags: ["ECH", "Privacy"],
        },
      ],
    },
    {
      code: "V12.2",
      title: "HTTPS Communication with External Facing Services",
      summary: "Enforce HTTPS without insecure fallback and use publicly trusted CA certificates.",
      requirements: [
        {
          id: "12.2.1",
          ref: "v5.0.0-12.2.1",
          level: 1,
          summary:
            "Require TLS for all public HTTP traffic between browsers/clients and external services, never falling back to plaintext.",
          howToVerify:
            "Probe HTTP port 80 and TLS downgrade paths to confirm strict HTTPS enforcement.",
          tags: ["HTTPS", "TLS"],
        },
        {
          id: "12.2.2",
          ref: "v5.0.0-12.2.2",
          level: 1,
          summary:
            "Serve external endpoints with valid certificates issued by publicly trusted Certificate Authorities matching every SAN hostname.",
          howToVerify:
            "Inspect TLS certificate chains and expiration across external domains without browser/client warnings.",
          tags: ["Certificates", "CA"],
        },
      ],
    },
    {
      code: "V12.3",
      title: "General Service to Service Communication Security",
      summary:
        "Encrypt all internal/outbound backend connections, always verify server certificates, pin private CAs, and enforce intra-service mTLS at L3.",
      requirements: [
        {
          id: "12.3.1",
          ref: "v5.0.0-12.3.1",
          level: 2,
          summary:
            "Encrypt every inbound and outbound backend link—databases, Redis, queues, webhooks, telemetry, and SSH—without plaintext fallback.",
          howToVerify:
            "Inspect DB/cache/queue connection strings (`sslmode=require`/`verify-full`, `rediss://`) and firewall egress rules.",
          tags: ["Internal TLS", "Databases"],
        },
        {
          id: "12.3.2",
          ref: "v5.0.0-12.3.2",
          level: 2,
          summary:
            "Require every TLS client in backend code to validate server certificates and hostnames—banning `rejectUnauthorized: false` or `verify=False`.",
          howToVerify:
            "Grep repo for `InsecureSkipVerify`, `rejectUnauthorized: false`, `verify=False`, or `NODE_TLS_REJECT_UNAUTHORIZED=0`.",
          tags: ["TLS Verification", "AiTM"],
        },
        {
          id: "12.3.3",
          ref: "v5.0.0-12.3.3",
          level: 2,
          summary:
            "Encrypt all internal microservice-to-microservice HTTP calls without permitting unencrypted internal HTTP hops.",
          howToVerify:
            "Check VPC/Kubernetes service-mesh policies (`STRICT` mTLS) and internal service URLs.",
          tags: ["Microservices", "TLS"],
        },
        {
          id: "12.3.4",
          ref: "v5.0.0-12.3.4",
          level: 2,
          summary:
            "Configure internal TLS consumers to trust strictly designated internal CAs or pinned self-signed certs rather than turning validation off.",
          howToVerify:
            "Verify internal trust bundles specify exact private root CAs instead of disabling verification globally.",
          tags: ["Internal CA", "PKI"],
        },
        {
          id: "12.3.5",
          ref: "v5.0.0-12.3.5",
          level: 3,
          summary:
            "Authenticate intra-service connections reciprocally using asymmetric replay-resistant identity (e.g., mTLS / SPIFFE service mesh).",
          howToVerify:
            "Confirm internal services reject unauthenticated pods or forged caller identities even inside the same VPC.",
          tags: ["mTLS", "Service Mesh"],
        },
      ],
    },
  ],
  v13: [
    {
      code: "V13.1",
      title: "Configuration Documentation",
      summary: "Document outbound dependencies, connection pool ceilings, timeout/retry strategies, and secret rotation calendars.",
      requirements: [
        {
          id: "13.1.1",
          ref: "v5.0.0-13.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Inventory every external API, webhook, and user-provided URL destination the backend needs to contact.",
          howToVerify:
            "Compare architecture network egress maps against firewall allowlists and SSRF rules.",
          tags: ["Documentation", "Egress"],
        },
        {
          id: "13.1.2",
          ref: "v5.0.0-13.1.2",
          level: 3,
          isDocumentation: true,
          summary:
            "Document maximum concurrent connection limits and pool-exhaustion fallbacks per dependency to stop cascading DoS.",
          howToVerify:
            "Check operational docs for DB/HTTP pool sizes and circuit-breaker behavior under load.",
          tags: ["Documentation", "Availability"],
        },
        {
          id: "13.1.3",
          ref: "v5.0.0-13.1.3",
          level: 3,
          isDocumentation: true,
          summary:
            "Define timeouts, resource cleanup, and capped exponential-backoff retry budgets (keeping sync HTTP retries minimal) per external service.",
          howToVerify:
            "Review client configs and docs for bounded timeouts (`connect`/`read`) and retry ceilings.",
          tags: ["Documentation", "Resilience"],
        },
        {
          id: "13.1.4",
          ref: "v5.0.0-13.1.4",
          level: 3,
          isDocumentation: true,
          summary:
            "Document all critical secrets (signing keys, API tokens, DB creds) and threat-model-driven rotation schedules.",
          howToVerify:
            "Inspect secret rotation policies and verify automated or scheduled key rotation records.",
          tags: ["Documentation", "Secrets"],
        },
      ],
    },
    {
      code: "V13.2",
      title: "Backend Communication Configuration",
      summary: "Use short-lived/service credentials (no static shared creds), enforce least privilege, ban defaults, and allowlist egress.",
      requirements: [
        {
          id: "13.2.1",
          ref: "v5.0.0-13.2.1",
          level: 2,
          summary:
            "Authenticate machine-to-machine backend links via dedicated service accounts, short-lived tokens (OIDC/IAM), or client certs—avoid static shared API keys.",
          howToVerify:
            "Audit microservice and DB authentication for per-service workload identities rather than shared long-lived secrets.",
          tags: ["Workload Identity", "M2M"],
        },
        {
          id: "13.2.2",
          ref: "v5.0.0-13.2.2",
          level: 2,
          summary:
            "Scope every database, cache, queue, and OS service account strictly to the minimal read/write actions it needs.",
          howToVerify:
            "Check DB grants and IAM policies to verify app workers lack `DROP`, `SUPERUSER`, or `iam:*` privileges.",
          tags: ["Least Privilege", "IAM"],
        },
        {
          id: "13.2.3",
          ref: "v5.0.0-13.2.3",
          level: 2,
          summary:
            "Ensure backend integrations never use vendor default credentials such as `root/root` or `admin/admin`.",
          howToVerify:
            "Inspect container/IaC templates for default admin passwords on queues, caches, or admin UIs.",
          tags: ["Default Creds"],
        },
        {
          id: "13.2.4",
          ref: "v5.0.0-13.2.4",
          level: 2,
          summary:
            "Maintain an explicit allowlist restricting which external domains, IPs, and ports the backend may communicate with.",
          howToVerify:
            "Verify egress firewall policies or app-level domain allowlists block arbitrary outbound destinations.",
          tags: ["SSRF", "Egress"],
        },
        {
          id: "13.2.5",
          ref: "v5.0.0-13.2.5",
          level: 2,
          summary:
            "Configure web/app servers with an explicit allowlist of trusted upstream origins permitted for server-initiated fetches or resource loads.",
          howToVerify:
            "Inspect reverse-proxy upstreams, XML catalogs, and remote-fetch configs for strict allowlisting.",
          tags: ["SSRF", "Allowlist"],
        },
        {
          id: "13.2.6",
          ref: "v5.0.0-13.2.6",
          level: 3,
          summary:
            "Enforce documented pool limits, short timeouts, and bounded retry logic inside actual backend client implementations.",
          howToVerify:
            "Simulate slow/hanging upstream APIs and confirm fast timeout + fallback rather than worker thread starvation.",
          tags: ["Timeouts", "Circuit Breaker"],
        },
      ],
    },
    {
      code: "V13.3",
      title: "Secret Management",
      summary: "Keep secrets in vaults/HSMs (zero source/build secrets), enforce least privilege, isolate crypto ops, and rotate keys.",
      requirements: [
        {
          id: "13.3.1",
          ref: "v5.0.0-13.3.1",
          level: 2,
          summary:
            "Store and rotate backend secrets in a dedicated secrets vault or KMS (hardware-backed HSM at L3)—never inside source code or build artifacts.",
          howToVerify:
            "Run secret scanners (`gitleaks`, `trufflehog`) over git history/build artifacts and inspect vault/HSM integration.",
          tags: ["Secrets Vault", "HSM"],
        },
        {
          id: "13.3.2",
          ref: "v5.0.0-13.3.2",
          level: 2,
          summary:
            "Enforce strict least-privilege IAM policies so each microservice reads only its own assigned vault secrets.",
          howToVerify:
            "Verify a worker role for Service A cannot read Service B's secrets path in Vault/AWS Secrets Manager.",
          tags: ["Least Privilege", "Secrets"],
        },
        {
          id: "13.3.3",
          ref: "v5.0.0-13.3.3",
          level: 3,
          summary:
            "Execute sensitive signing and decryption operations directly inside an isolated KMS/HSM so private keys never enter app RAM.",
          howToVerify:
            "Check signing wrappers to ensure raw private keys are never exported or loaded into application environment variables.",
          tags: ["HSM", "KMS"],
        },
        {
          id: "13.3.4",
          ref: "v5.0.0-13.3.4",
          level: 3,
          summary:
            "Automate or enforce documented expiry and periodic rotation for backend keys, certs, and integration tokens.",
          howToVerify:
            "Audit vault lease TTLs and key rotation timestamps against the documented schedule.",
          tags: ["Rotation", "Secrets"],
        },
      ],
    },
    {
      code: "V13.4",
      title: "Unintended Information Leakage",
      summary: "Block `.git` exposure, kill production debug modes, disable directory indexes and HTTP `TRACE`, hide internal docs/versions, and allowlist static extensions.",
      requirements: [
        {
          id: "13.4.1",
          ref: "v5.0.0-13.4.1",
          level: 1,
          summary:
            "Exclude or block `.git`, `.svn`, and `.env` metadata from deployed builds so external requests cannot dump source code or secrets.",
          howToVerify:
            "Request `/.git/HEAD`, `/.git/config`, and `/.env` on deployed hosts and confirm 404/403.",
          tags: ["Info Leak", ".git"],
        },
        {
          id: "13.4.2",
          ref: "v5.0.0-13.4.2",
          level: 2,
          summary:
            "Disable all framework debug modes, developer consoles, and verbose profilers across production servers.",
          howToVerify:
            "Trigger a 404/500 or check framework health checks (`DEBUG=false`, `NODE_ENV=production`) for debug exposure.",
          tags: ["Debug", "Hardening"],
        },
        {
          id: "13.4.3",
          ref: "v5.0.0-13.4.3",
          level: 2,
          summary:
            "Disable automatic web-server directory indexing (`Options -Indexes` / `autoindex off`) unless explicitly required.",
          howToVerify:
            "Browse asset directories (`/assets/`, `/uploads/`) directly and verify directory listings are denied.",
          tags: ["Info Leak", "Hardening"],
        },
        {
          id: "13.4.4",
          ref: "v5.0.0-13.4.4",
          level: 2,
          summary:
            "Disable HTTP `TRACE` method across proxies and web servers to prevent Cross-Site Tracing and header reflection.",
          howToVerify:
            "Send `curl -X TRACE https://target/` and verify HTTP 405/501.",
          tags: ["HTTP TRACE", "Hardening"],
        },
        {
          id: "13.4.5",
          ref: "v5.0.0-13.4.5",
          level: 2,
          summary:
            "Keep internal Swagger/OpenAPI specs, `/metrics`, `/actuator`, and health debug endpoints inaccessible publicly unless intended.",
          howToVerify:
            "Probe `/swagger`, `/openapi.json`, `/metrics`, and `/actuator/env` from outside without auth.",
          tags: ["Internal APIs", "Info Leak"],
        },
        {
          id: "13.4.6",
          ref: "v5.0.0-13.4.6",
          level: 3,
          summary:
            "Suppress detailed framework, database, and library version headers (`Server`, `X-Powered-By`) on production responses.",
          howToVerify:
            "Inspect response headers and error responses for version numbers like `Express` or `PHP/8.x`.",
          tags: ["Headers", "Fingerprinting"],
        },
        {
          id: "13.4.7",
          ref: "v5.0.0-13.4.7",
          level: 3,
          summary:
            "Configure the web tier to serve strictly allowlisted static file extensions so stray backups (`.bak`, `.sql`, `.log`) cannot leak.",
          howToVerify:
            "Probe `/backup.sql`, `/config.yml`, and `/app.bak` to verify strict web-server extension filtering.",
          tags: ["Allowlist", "Hardening"],
        },
      ],
    },
  ],
  v14: [
    {
      code: "V14.1",
      title: "Data Protection Documentation",
      summary: "Classify every sensitive data element (even Base64/JWT payloads) and document required encryption, logging, retention, and privacy controls.",
      requirements: [
        {
          id: "14.1.1",
          ref: "v5.0.0-14.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Identify and classify all sensitive data into explicit protection tiers—remembering Base64/JWT claims are easily decoded and remain plaintext secrets.",
          howToVerify:
            "Audit data inventory docs against GDPR/DPDPA privacy obligations and inspect JWT payloads for unclassified PII.",
          tags: ["Documentation", "Classification"],
        },
        {
          id: "14.1.2",
          ref: "v5.0.0-14.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Document exact safeguards per data classification tier covering encryption, integrity, retention, log masking, DB controls, and privacy rules.",
          howToVerify:
            "Check security architecture specs for a clear matrix mapping each data tier to required controls.",
          tags: ["Documentation", "Privacy"],
        },
      ],
    },
    {
      code: "V14.2",
      title: "General Data Protection",
      summary:
        "Keep secrets out of URLs, block server/tracker leaks, prevent Web Cache Deception, mask UI displays, automate retention deletion, and strip upload EXIF metadata.",
      requirements: [
        {
          id: "14.2.1",
          ref: "v5.0.0-14.2.1",
          level: 1,
          summary:
            "Transmit sensitive values (API keys, tokens, PII) only inside HTTP headers or bodies—never inside URLs or query strings.",
          howToVerify:
            "Inspect reset links, OAuth flows, and API requests for `?token=`, `?apiKey=`, or sensitive query parameters.",
          tags: ["URLs", "Secrets"],
        },
        {
          id: "14.2.2",
          ref: "v5.0.0-14.2.2",
          level: 2,
          summary:
            "Prevent server-side proxies, CDNs, and reverse caches from storing sensitive user responses or purge them cleanly after use.",
          howToVerify:
            "Verify private endpoints emit `Cache-Control: no-store` / `private` and check CDN caching rules.",
          tags: ["Caching", "Privacy"],
        },
        {
          id: "14.2.3",
          ref: "v5.0.0-14.2.3",
          level: 2,
          summary:
            "Prevent third-party analytics, session replay, and ad trackers from receiving sensitive form fields or restricted PII.",
          howToVerify:
            "Audit frontend telemetry beacons and confirm masking rules on sensitive inputs and URLs.",
          tags: ["Trackers", "Privacy"],
        },
        {
          id: "14.2.4",
          ref: "v5.0.0-14.2.4",
          level: 2,
          summary:
            "Enforce documented protection-tier encryption, masking, retention, and log-redaction controls consistently in implementation.",
          howToVerify:
            "Sample production storage, backups, and telemetry to confirm safeguards match V14.1.2 tier docs.",
          tags: ["Compliance", "Data Protection"],
        },
        {
          id: "14.2.5",
          ref: "v5.0.0-14.2.5",
          level: 3,
          summary:
            "Defend against Web Cache Deception by caching solely exact-matched static types and returning 404/302 for missing dynamic subpaths like `/profile/evil.css`.",
          howToVerify:
            "Request `/account/settings/nonexistent.css` authenticated and confirm the CDN never caches HTML/JSON as CSS.",
          tags: ["Cache Deception", "CDN"],
        },
        {
          id: "14.2.6",
          ref: "v5.0.0-14.2.6",
          level: 3,
          summary:
            "Return only minimal needed attributes (e.g., last 4 card digits), masking sensitive fields in APIs/UIs unless explicitly revealed.",
          howToVerify:
            "Inspect profile and payment API responses to verify full PAN/SSN/Aadhaar numbers are masked server-side.",
          tags: ["Data Minimization", "Masking"],
        },
        {
          id: "14.2.7",
          ref: "v5.0.0-14.2.7",
          level: 3,
          summary:
            "Enforce automated scheduled purging for expired or unneeded personal/sensitive records per retention policies.",
          howToVerify:
            "Review cron/TTL deletion jobs and test expired data cleanup under DPDPA/GDPR rules.",
          tags: ["Retention", "Erasure"],
        },
        {
          id: "14.2.8",
          ref: "v5.0.0-14.2.8",
          level: 3,
          summary:
            "Strip hidden EXIF GPS, author, and camera metadata from user-uploaded media unless the user explicitly consented to keep it.",
          howToVerify:
            "Upload an image containing EXIF GPS tags, re-download it, and run `exiftool` to confirm metadata removal.",
          tags: ["EXIF", "Privacy"],
        },
      ],
    },
    {
      code: "V14.3",
      title: "Client-side Data Protection",
      summary: "Wipe DOM/client data on logout (`Clear-Site-Data`), send `no-store` anti-cache headers, and ban secrets in Web Storage.",
      requirements: [
        {
          id: "14.3.1",
          ref: "v5.0.0-14.3.1",
          level: 1,
          summary:
            "Clear authenticated UI state and client caches upon logout (using `Clear-Site-Data` plus client cleanup even if offline).",
          howToVerify:
            "Log out, click browser Back, and inspect DOM/caches and `Clear-Site-Data` logout headers.",
          tags: ["Logout", "Client Storage"],
        },
        {
          id: "14.3.2",
          ref: "v5.0.0-14.3.2",
          level: 2,
          summary:
            "Send `Cache-Control: no-store` on sensitive responses so browsers never cache private pages/APIs to disk.",
          howToVerify:
            "Inspect `Cache-Control` response headers across authenticated HTML/API views.",
          tags: ["Cache-Control", "Headers"],
        },
        {
          id: "14.3.3",
          ref: "v5.0.0-14.3.3",
          level: 2,
          summary:
            "Keep `localStorage`, `sessionStorage`, `IndexedDB`, and non-token cookies free of sensitive PII or private credentials.",
          howToVerify:
            "Inspect Application -> Storage in Chrome DevTools during authenticated sessions for unexpected PII or secrets.",
          tags: ["Web Storage", "Privacy"],
        },
      ],
    },
  ],
};
