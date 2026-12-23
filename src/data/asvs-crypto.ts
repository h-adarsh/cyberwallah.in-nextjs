export type CryptoSupportStatus = "A" | "L" | "D";

export interface CryptoAlgorithmRow {
  name: string;
  status: CryptoSupportStatus;
  reference?: string;
  parameters?: string;
  notes?: string;
}

export interface CryptoCategoryTable {
  id: string;
  title: string;
  subtitle: string;
  rows: CryptoAlgorithmRow[];
}

export interface EquivalentStrengthRow {
  securityBits: string;
  symmetric: string;
  ffc: string;
  rsa: string;
  ecc: string;
  statusNote: string;
}

export interface AppendixDRecommendation {
  id: string;
  title: string;
  area: string;
  summary: string;
  implementationTip: string;
}

export const ASVS_CRYPTO_STATUS_META: Record<
  CryptoSupportStatus,
  { label: string; shortLabel: string; description: string }
> = {
  A: {
    label: "Approved (A)",
    shortLabel: "Approved",
    description: "Recommended for all new and existing implementations under ASVS v5.0.0.",
  },
  L: {
    label: "Legacy (L)",
    shortLabel: "Legacy",
    description:
      "Permitted only for backward compatibility or transition plans—avoid in new greenfield code.",
  },
  D: {
    label: "Disallowed (D)",
    shortLabel: "Disallowed",
    description:
      "Broken or weak cryptography—must not be used under any ASVS compliance level.",
  },
};

export const EQUIVALENT_SECURITY_STRENGTHS: EquivalentStrengthRow[] = [
  {
    securityBits: "<= 80 bits",
    symmetric: "2TDEA / Skipjack",
    ffc: "L = 1024, N = 160",
    rsa: "k = 1024",
    ecc: "f = 160–223",
    statusNote: "Disallowed — insecure against modern compute.",
  },
  {
    securityBits: "112 bits",
    symmetric: "3TDEA",
    ffc: "L = 2048, N = 224",
    rsa: "k = 2048",
    ecc: "f = 224–255",
    statusNote: "Below the 128-bit ASVS v5.0.0 minimum (V11.2.3).",
  },
  {
    securityBits: "128 bits (Minimum)",
    symmetric: "AES-128",
    ffc: "L = 3072, N = 256",
    rsa: "k = 3072",
    ecc: "f = 256–383",
    statusNote: "ASVS v5.0.0 baseline minimum cryptographic strength (V11.2.3).",
  },
  {
    securityBits: "192 bits",
    symmetric: "AES-192",
    ffc: "L = 7680, N = 384",
    rsa: "k = 7680",
    ecc: "f = 384–511",
    statusNote: "Strong high-assurance symmetric and asymmetric margin.",
  },
  {
    securityBits: "256 bits",
    symmetric: "AES-256",
    ffc: "L = 15360, N = 512",
    rsa: "k = 15360",
    ecc: "f = 512+",
    statusNote: "Target long-lived confidentiality level alongside PQC migration.",
  },
];

export const POST_QUANTUM_NOTE = {
  title: "Post-Quantum Cryptography (PQC) Migration — V11.1.4 & V11.2.2",
  standards: ["FIPS-203 (ML-KEM)", "FIPS-204 (ML-DSA)", "FIPS-205 (SLH-DSA)"],
  finalizedDate: "August 2024",
  hybridTlsGroup: "mlkem768x25519",
  browserSupport: "Enabled by default in Chrome 131+ and Firefox 132+",
  summary:
    "ASVS v5.0.0 L2 (V11.2.2) requires crypto agility so algorithms and keys can be swapped cleanly, and L3 (V11.1.4) requires an inventory plus a documented post-quantum migration roadmap.",
};

export const ASVS_CRYPTO_TABLES: CryptoCategoryTable[] = [
  {
    id: "csprng",
    title: "Random Value Generators (CSPRNG)",
    subtitle:
      "Predictable tokens, nonces, and UUIDv4 alternatives require kernel or NIST SP 800-90A CSPRNGs with >= 128 bits of entropy (V11.5.1).",
    rows: [
      {
        name: "/dev/random",
        status: "A",
        reference: "Linux / POSIX CSPRNG",
        parameters: ">= 128-bit output",
        notes: "OS kernel entropy pool interface.",
      },
      {
        name: "/dev/urandom",
        status: "A",
        reference: "Linux / POSIX CSPRNG",
        parameters: ">= 128-bit output",
        notes: "Preferred non-blocking kernel CSPRNG once seeded.",
      },
      {
        name: "getentropy()",
        status: "A",
        reference: "POSIX / OpenBSD / glibc",
        parameters: "Up to 256 bytes per call",
        notes: "Direct syscall wrapper avoiding file descriptor exhaustion.",
      },
      {
        name: "AES-CTR-DRBG",
        status: "A",
        reference: "NIST SP 800-90A Rev. 1",
        parameters: "AES-256 preferred",
        notes: "Hardware-friendly deterministic random bit generator.",
      },
      {
        name: "HMAC-DRBG",
        status: "A",
        reference: "NIST SP 800-90A Rev. 1",
        parameters: "SHA-256 or stronger",
        notes: "Conservative HMAC-based deterministic random generator.",
      },
      {
        name: "Hash-DRBG",
        status: "A",
        reference: "NIST SP 800-90A Rev. 1",
        parameters: "SHA-256 or stronger",
        notes: "Hash-based deterministic random bit generator.",
      },
    ],
  },
  {
    id: "symmetric-ciphers",
    title: "Symmetric Cipher Algorithms",
    subtitle:
      "Listed in official Appendix C order of preference. Prefer AES-256 or modern ChaCha20/Salsa20 variants; legacy AES-128 remains compatible only for existing systems.",
    rows: [
      {
        name: "AES-256",
        status: "A",
        reference: "FIPS 197",
        parameters: "256-bit key, 128-bit block",
        notes: "Top preferred block cipher for symmetric encryption.",
      },
      {
        name: "Salsa20",
        status: "A",
        reference: "Salsa20 specification",
        parameters: "256-bit key, 64-bit nonce",
        notes: "Approved constant-time software stream cipher.",
      },
      {
        name: "XChaCha20",
        status: "A",
        reference: "XChaCha20 Draft",
        parameters: "256-bit key, 192-bit nonce",
        notes: "Extended nonce lowers collision risk for random nonces.",
      },
      {
        name: "XSalsa20",
        status: "A",
        reference: "Extending the Salsa20 nonce",
        parameters: "256-bit key, 192-bit nonce",
        notes: "Extended-nonce Salsa20 variant.",
      },
      {
        name: "ChaCha20",
        status: "A",
        reference: "RFC 8439",
        parameters: "256-bit key, 96-bit nonce",
        notes: "Widely deployed software stream cipher (pair with Poly1305).",
      },
      {
        name: "AES-192",
        status: "A",
        reference: "FIPS 197",
        parameters: "192-bit key, 128-bit block",
        notes: "Approved high-margin block cipher.",
      },
      {
        name: "AES-128",
        status: "L",
        reference: "FIPS 197",
        parameters: "128-bit key",
        notes: "Legacy classification in Appendix C; replace with AES-256 for new designs.",
      },
      {
        name: "2TDEA / TDEA (3DES / 3DEA)",
        status: "D",
        reference: "Legacy Triple-DES",
        parameters: "64-bit block (Sweet32)",
        notes: "Disallowed due to 64-bit block collision limits and key weakness.",
      },
      {
        name: "IDEA / Blowfish / DES",
        status: "D",
        reference: "Legacy block ciphers",
        parameters: "56-bit / 64-bit blocks",
        notes: "Disallowed due to brute-force and 64-bit block weaknesses.",
      },
      {
        name: "RC4 / ARC4",
        status: "D",
        reference: "Prohibited stream cipher",
        parameters: "Stream keystream biases",
        notes: "Multiple practical keystream biases; never use.",
      },
    ],
  },
  {
    id: "aes-modes",
    title: "AES Cipher Modes",
    subtitle:
      "Use authenticated block modes so ciphertext cannot be forged or probed via padding oracles (V11.3.1–V11.3.3).",
    rows: [
      {
        name: "GCM (Galois/Counter Mode)",
        status: "A",
        reference: "NIST SP 800-38D",
        parameters: "96-bit unique IV/nonce per key",
        notes: "Authenticated encryption (AEAD); strictly avoid nonce reuse.",
      },
      {
        name: "CCM (Counter with CBC-MAC)",
        status: "A",
        reference: "NIST SP 800-38C",
        parameters: "Standard tag >= 128 bits",
        notes: "Authenticated mode common in constrained/IoT and IEEE protocols.",
      },
      {
        name: "CBC (Cipher Block Chaining)",
        status: "L",
        reference: "NIST SP 800-38A",
        parameters: "Encrypt-then-MAC + constant-time padding",
        notes: "Legacy only—requires EtM and constant-time padding checks (disk encryption out of scope).",
      },
      {
        name: "CCM-8",
        status: "D",
        reference: "64-bit authentication tag",
        parameters: "8-byte MAC tag",
        notes: "Disallowed due to short 64-bit authentication tag.",
      },
      {
        name: "ECB / CFB / OFB / CTR (unauthenticated)",
        status: "D",
        reference: "NIST SP 800-38A",
        parameters: "No built-in integrity",
        notes: "ECB leaks plaintext patterns; CFB/OFB/CTR lack authentication on their own.",
      },
    ],
  },
  {
    id: "key-wrapping",
    title: "Symmetric Key Wrapping",
    subtitle: "Protect key encryption keys (KEKs) and wrapped DEKs under NIST SP 800-38F.",
    rows: [
      {
        name: "KW (AES Key Wrap)",
        status: "A",
        reference: "NIST SP 800-38F (AES-256)",
        parameters: "64-bit block multiple inputs",
        notes: "Deterministic authenticated key wrapping for fixed-size keys.",
      },
      {
        name: "KWP (AES Key Wrap with Padding)",
        status: "A",
        reference: "NIST SP 800-38F (AES-256)",
        parameters: "Arbitrary-byte inputs",
        notes: "Supports arbitrary key or secret lengths via RFC 5649 padding.",
      },
    ],
  },
  {
    id: "aead",
    title: "Authenticated Encryption (AEAD)",
    subtitle:
      "Every encrypted payload must defend both confidentiality and integrity against tampering (V11.3.3, V11.3.5).",
    rows: [
      {
        name: "AES-GCM",
        status: "A",
        reference: "NIST SP 800-38D",
        parameters: "AES-256 preferred",
        notes: "Widely hardware-accelerated AEAD standard.",
      },
      {
        name: "AES-CCM",
        status: "A",
        reference: "NIST SP 800-38C",
        parameters: "AES-256 + >=128-bit tag",
        notes: "Two-pass AEAD mode when GCM hardware is unavailable.",
      },
      {
        name: "ChaCha20-Poly1305",
        status: "A",
        reference: "RFC 8439",
        parameters: "256-bit key, 96-bit nonce",
        notes: "Constant-time software AEAD used across TLS 1.3 and WireGuard.",
      },
      {
        name: "AEGIS-128 / AEGIS-128L / AEGIS-256",
        status: "A",
        reference: "IETF CFRG draft",
        parameters: "High-speed AES-round AEAD",
        notes: "Approved modern AEAD family with 128/256-bit variants.",
      },
      {
        name: "Encrypt-then-MAC (EtM)",
        status: "A",
        reference: "ISO/IEC 19772",
        parameters: "Approved cipher + separate key + approved MAC",
        notes: "Sign ciphertext + IV/AAD after encryption (V11.3.5).",
      },
      {
        name: "MAC-then-encrypt (MtE)",
        status: "L",
        reference: "Legacy TLS 1.0–1.2 CBC",
        parameters: "Prone to padding-oracle timing leaks",
        notes: "Legacy only; migrate to AEAD or Encrypt-then-MAC.",
      },
    ],
  },
  {
    id: "hashes",
    title: "General Cryptographic Hash Functions",
    subtitle:
      "Use >= 256-bit collision-resistant digests for signatures, HMAC, KDFs, and integrity checks (V11.4.1, V11.4.3).",
    rows: [
      {
        name: "SHA-256 / SHA-384 / SHA-512 / SHA-512/256",
        status: "A",
        reference: "FIPS 180-4 (SHA-2 family)",
        parameters: "256–512 bit digests",
        notes: "Universal SHA-2 standards; SHA-512/256 avoids length extension.",
      },
      {
        name: "SHA3-256 / SHA3-384 / SHA3-512 / SHAKE256",
        status: "A",
        reference: "FIPS 202 (Keccak sponge)",
        parameters: "256–512 bit / XOF",
        notes: "Immune to Merkle-Damgard length-extension attacks.",
      },
      {
        name: "BLAKE2s / BLAKE2b / BLAKE3",
        status: "A",
        reference: "RFC 7693 / BLAKE3 spec",
        parameters: ">= 256-bit output",
        notes: "High-throughput modern cryptographic hashes.",
      },
      {
        name: "SHA-224 / SHA-512/224 / SHA3-224",
        status: "L",
        reference: "FIPS 180-4 / FIPS 202",
        parameters: "224-bit digest (112-bit collision)",
        notes: "Below 256-bit collision target; legacy support only.",
      },
      {
        name: "SHA-1",
        status: "L",
        reference: "SHAttered collision broken",
        parameters: "160-bit digest",
        notes: "Legacy only—strictly disallowed for signatures, HMAC, KDF, and DRBGs.",
      },
      {
        name: "CRC / MD4 / MD5",
        status: "D",
        reference: "Non-cryptographic / collision broken",
        parameters: "32–128 bit",
        notes: "Disallowed for any cryptographic, password, or security integrity role.",
      },
    ],
  },
  {
    id: "password-kdfs",
    title: "Password Storage & Password-Based KDFs",
    subtitle:
      "Use memory-hard or work-factored KDFs with unique random salts per credential (V11.4.2, V11.4.4). Note: bcrypt is Approved for password storage, while Argon2id/scrypt/PBKDF2 apply to both storage and key derivation.",
    rows: [
      {
        name: "argon2id",
        status: "A",
        reference: "RFC 9106 (Memory-hard)",
        parameters:
          "t=1: m >= 47104 KiB (46 MiB), p=1 | t=2: m >= 19456 KiB (19 MiB), p=1 | t>=3: m >= 12288 KiB (12 MiB), p=1",
        notes: "First choice for new password hashing and password-based key derivation.",
      },
      {
        name: "scrypt",
        status: "A",
        reference: "RFC 7914 (Memory-hard)",
        parameters:
          "p=1: N>=2^17 (128 MiB) | p=2: N>=2^16 (64 MiB) | p>=3: N>=2^15 (32 MiB), r=8",
        notes: "Strong memory-hard alternative where Argon2id is unavailable.",
      },
      {
        name: "bcrypt",
        status: "A",
        reference: "Password storage (<=72 bytes caveat)",
        parameters: "Cost factor >= 10",
        notes: "Approved for password storage; beware 72-byte password truncation caveat.",
      },
      {
        name: "PBKDF2-HMAC-SHA-512",
        status: "A",
        reference: "NIST SP 800-132, FIPS 180-4",
        parameters: ">= 210,000 iterations",
        notes: "FIPS-friendly choice when Argon2id/scrypt cannot be used.",
      },
      {
        name: "PBKDF2-HMAC-SHA-256",
        status: "A",
        reference: "NIST SP 800-132, FIPS 180-4",
        parameters: ">= 600,000 iterations",
        notes: "Widely supported CPU-hard KDF for FIPS environments.",
      },
      {
        name: "PBKDF2-HMAC-SHA-1",
        status: "L",
        reference: "NIST SP 800-132, FIPS 180-4",
        parameters: ">= 1,300,000 iterations",
        notes: "Legacy only—migrate to SHA-256/512 or Argon2id.",
      },
    ],
  },
  {
    id: "general-kdfs",
    title: "General Key Derivation Functions (Non-Password)",
    subtitle: "Derive subkeys from high-entropy secrets or shared Diffie-Hellman outputs.",
    rows: [
      {
        name: "HKDF (HMAC-based KDF)",
        status: "A",
        reference: "RFC 5869 (SHA-256+)",
        parameters: "Extract + Expand with context info",
        notes: "Standard KDF for TLS 1.3, HPKE, and key separation.",
      },
      {
        name: "TLS 1.2 PRF",
        status: "L",
        reference: "RFC 5246",
        parameters: "SHA-256/384 PRF",
        notes: "Legacy protocol KDF tied to TLS 1.2 handshakes.",
      },
      {
        name: "MD5-based KDFs / SHA-1-based KDFs",
        status: "D",
        reference: "Legacy PRFs",
        parameters: "Weak digest primitives",
        notes: "Disallowed under ASVS v5.0.0.",
      },
    ],
  },
  {
    id: "kex-dh",
    title: "Key Exchange (KEX) & Approved DH Groups",
    subtitle:
      "Minimum 112-bit KEX security (128-bit target per V11.2.3), NIST SP 800-56A/B & 800-77 compliance (no IKEv1 in production), and mandatory forward secrecy at L3 (V12.1.2, V11.6.2).",
    rows: [
      {
        name: "ECDH (Elliptic Curve Diffie-Hellman)",
        status: "A",
        reference: "NIST SP 800-56A / RFC 7748",
        parameters:
          "f >= 256–383 bits | Approved groups: P-224 (secp224r1), P-256, P-384, P-521, Curve25519, Curve448, K-233/283/409/571, B-233/283/409/571",
        notes: "Forward Secrecy: Yes. Prefer Curve25519 or P-256/P-384 for >= 128-bit security.",
      },
      {
        name: "FFDH (Finite Field Diffie-Hellman)",
        status: "A",
        reference: "RFC 7919 / RFC 3526",
        parameters:
          "L >= 3072, N >= 256 | Approved groups: MODP-2048/3072/4096/6144/8192 & ffdhe2048/3072/4096/6144/8192",
        notes: "Forward Secrecy: Yes. Prefer >= 3072-bit groups (MODP-2048/ffdhe2048 provide 112-bit security only).",
      },
      {
        name: "Hybrid PQC Key Agreement (mlkem768x25519)",
        status: "A",
        reference: "FIPS 203 + X25519",
        parameters: "ML-KEM-768 combined with X25519",
        notes: "Supported in Chrome 131+ and Firefox 132+; guards against Harvest-Now-Decrypt-Later.",
      },
      {
        name: "RSA-PKCS#1 v1.5 Key Transport",
        status: "D",
        reference: "No Forward Secrecy",
        parameters: "Static RSA key transport",
        notes: "Forward Secrecy: No. Disallowed under ASVS v5.0.0.",
      },
    ],
  },
  {
    id: "mac-algorithms",
    title: "Message Authentication Codes (MAC)",
    subtitle: "Authenticate message origin and integrity using symmetric secrets.",
    rows: [
      {
        name: "HMAC-SHA-256 / HMAC-SHA-384 / HMAC-SHA-512",
        status: "A",
        reference: "FIPS 198-1",
        parameters: ">= 256-bit key/hash",
        notes: "Standard general-purpose MAC and JWT HS256/384/512 foundation.",
      },
      {
        name: "KMAC128 / KMAC256",
        status: "A",
        reference: "NIST SP 800-185",
        parameters: "Keccak / cSHAKE MAC",
        notes: "Variable-length SHA-3 MAC without HMAC overhead.",
      },
      {
        name: "BLAKE3 (keyed_hash mode)",
        status: "A",
        reference: "BLAKE3 specification",
        parameters: "256-bit secret key",
        notes: "Fast built-in PRF/MAC mode in BLAKE3.",
      },
      {
        name: "AES-CMAC / AES-GMAC / Poly1305-AES",
        status: "A",
        reference: "SP 800-38B / SP 800-38D / Bernstein",
        parameters: "Requires unique nonce for GMAC/Poly1305",
        notes: "Block/Carter-Wegman MACs; never reuse GMAC or Poly1305 nonces.",
      },
      {
        name: "HMAC-SHA-1",
        status: "L",
        reference: "RFC 2104",
        parameters: "160-bit tag",
        notes: "Legacy only (e.g., TOTP compatibility RFC 6238); prefer HMAC-SHA-256+.",
      },
      {
        name: "HMAC-MD5",
        status: "D",
        reference: "RFC 6151 (weak)",
        parameters: "MD5 underlying primitive",
        notes: "Disallowed under ASVS v5.0.0.",
      },
    ],
  },
  {
    id: "digital-signatures",
    title: "Digital Signature Algorithms",
    subtitle:
      "Sign assertions, firmware, tokens, and API messages with constant-time verification and zero deterministic-nonce leaks.",
    rows: [
      {
        name: "EdDSA (Ed25519 / Ed448)",
        status: "A",
        reference: "RFC 8032 / FIPS 186-5",
        parameters: "Deterministic Edwards-curve signatures",
        notes: "Eliminates RNG nonce-reuse disasters like PS3 ECDSA break.",
      },
      {
        name: "XEdDSA (Curve25519 / Curve448)",
        status: "A",
        reference: "Signal XEdDSA spec",
        parameters: "Montgomery-curve key reuse for signing",
        notes: "Approved in Signal/E2EE protocols when sharing Curve25519 identity keys.",
      },
      {
        name: "ECDSA (P-256 / P-384 / P-521)",
        status: "A",
        reference: "FIPS 186-5",
        parameters: "RFC 6979 deterministic k or CSPRNG",
        notes: "Widely supported in WebAuthn, JWT (ES256/384/512), and TLS certificates.",
      },
      {
        name: "RSASSA-PSS",
        status: "A",
        reference: "RFC 8017 / FIPS 186-5",
        parameters: "RSA k >= 3072 (128-bit security) + SHA-256+",
        notes: "Provably secure probabilistic RSA signature padding (JWT PS256).",
      },
      {
        name: "RSASSA-PKCS#1 v1.5",
        status: "D",
        reference: "PKCS#1 v1.5",
        parameters: "Legacy padding oracle risks",
        notes: "Disallowed in Appendix C—migrate from RS256/PKCS#1 v1.5 to PS256/EdDSA/ECDSA.",
      },
      {
        name: "DSA (any key size)",
        status: "D",
        reference: "FIPS 186-4 / 186-5",
        parameters: "Finite-field signatures",
        notes: "Disallowed for any key size in Appendix C.",
      },
    ],
  },
];

export const APPENDIX_D_RECOMMENDATIONS: AppendixDRecommendation[] = [
  {
    id: "D1",
    title: "Vulnerability Disclosure (security.txt)",
    area: "Recommended Mechanism",
    summary:
      "Publish a standard `/.well-known/security.txt` (or root `/security.txt`) contact file so researchers can report issues safely.",
    implementationTip:
      "Include Contact, Expires, Preferred-Languages, and PGP keys per RFC 9116.",
  },
  {
    id: "D2",
    title: "Live Password Strength Feedback",
    area: "Recommended Mechanism",
    summary:
      "Provide a password strength meter alongside server-side breach checks (V6.2.4, V6.2.12) to nudge users toward longer passphrases.",
    implementationTip:
      "Pair client-side entropy guidance with clear feedback rather than symbol composition rules.",
  },
  {
    id: "D3",
    title: "Client-Side Input Validation as Bypass Tripwire",
    area: "Recommended Mechanism",
    summary:
      "Keep client-side validation active in addition to authoritative server validation (V2.2.2)—seeing invalid payloads hit the backend exposes client-bypass probes.",
    implementationTip:
      "Alert or log anomalous schema bypasses when payloads could not have passed UI validation.",
  },
  {
    id: "D4",
    title: "Search Engine Crawling Controls",
    area: "Recommended Mechanism",
    summary:
      "Prevent accidental indexing of sensitive or internal URLs using `robots.txt`, `X-Robots-Tag`, or robots HTML meta tags—while never trusting crawlers for real access control.",
    implementationTip:
      "Enforce authentication/authz first; apply `X-Robots-Tag: noindex, nofollow` as defense-in-depth.",
  },
  {
    id: "D5",
    title: "GraphQL Business-Layer Authorization",
    area: "Recommended Mechanism",
    summary:
      "Place authorization rules inside shared business-logic services rather than only in the GraphQL schema or resolver layer.",
    implementationTip:
      "Reuse one authorization engine across REST, GraphQL, and background workers.",
  },
  {
    id: "D6",
    title: "Centralized Reusable Security Principles",
    area: "Software Security Principles",
    summary:
      "Use vetted libraries, economy of design, centralized access-control enforcement points, and feature/attribute-based checks allocated via roles.",
    implementationTip:
      "Route every request through a single audited authorization layer to prevent copy-paste drift.",
  },
  {
    id: "D7",
    title: "SSDL, Threat Modeling & Functional Security Stories",
    area: "Software Security Processes",
    summary:
      "Integrate secure SDLC reviews, threat modeling on design/sprint changes, functional abuse-case constraints in user stories, and developer coding checklists (guided by OWASP SAMM).",
    implementationTip:
      "Back high-assurance codebases with source reviews against backdoors/Easter eggs for maximum-assurance apps.",
  },
  {
    id: "D8",
    title: "Configuration Drift Detection & 3P Hardening",
    area: "Software Security Processes",
    summary:
      "Detect and fix configuration drift across immutable/deployed infrastructure and harden third-party frameworks, libraries, and services per vendor baselines.",
    implementationTip:
      "Automate baseline drift audits in CI/CD alongside OWASP SAMM maturity tracking.",
  },
];
