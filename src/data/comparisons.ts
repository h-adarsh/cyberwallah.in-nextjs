export interface ComparisonPair {
  id: string;
  title: string;
  tagline: string;
  leftTitle: string;
  rightTitle: string;
  rows: {
    aspect: string;
    left: string;
    right: string;
  }[];
  examTakeaway: string;
  relatedSlugs: string[];
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: "encryption-vs-hashing",
    title: "Encryption vs Hashing",
    tagline: "Reversible secrecy vs. one-way integrity fingerprints",
    leftTitle: "Encryption",
    rightTitle: "Hashing",
    rows: [
      { aspect: "Direction", left: "Two-way (reversible with key)", right: "One-way (irreversible)" },
      { aspect: "Primary Goal", left: "Confidentiality (CIA 'C')", right: "Integrity & Passwords (CIA 'I')" },
      { aspect: "Key Required?", left: "Yes (Secret or Public/Private)", right: "No (uses random Salt for passwords)" },
      { aspect: "Output Size", left: "Grows with input size", right: "Fixed length (e.g. 256 bits)" },
      { aspect: "Examples", left: "AES-256, ChaCha20, RSA", right: "SHA-256, Argon2id, bcrypt" },
    ],
    examTakeaway: "Never 'encrypt' user passwords when you only need to verify them—hash them with a unique random salt using Argon2id or bcrypt.",
    relatedSlugs: ["encryption", "hashing", "salting"],
  },
  {
    id: "authn-vs-authz",
    title: "Authentication vs Authorization",
    tagline: "Proving who you are vs. deciding what you can access",
    leftTitle: "Authentication (AuthN)",
    rightTitle: "Authorization (AuthZ)",
    rows: [
      { aspect: "Core Question", left: "\"Who are you?\"", right: "\"What are you allowed to do?\"" },
      { aspect: "Runs First?", left: "Always runs first at login", right: "Evaluated after identity is verified" },
      { aspect: "HTTP Error Code", left: "401 Unauthorized (Unauthenticated)", right: "403 Forbidden" },
      { aspect: "Mechanisms", left: "Passwords, Passkeys, MFA, OIDC", right: "RBAC, ABAC, IAM Policies, OAuth Scopes" },
      { aspect: "Classic Bug", left: "Credential stuffing / weak MFA", right: "IDOR / BOLA (reading another user's ID)" },
    ],
    examTakeaway: "OAuth 2.0 handles Authorization (permissions); OpenID Connect (OIDC) sits on top for Authentication (sign-in).",
    relatedSlugs: ["authentication-vs-authorization", "oauth-2", "bola-idor"],
  },
  {
    id: "tcp-vs-udp",
    title: "TCP vs UDP",
    tagline: "Reliable handshake delivery vs. ultra-fast streaming",
    leftTitle: "TCP (Layer 4)",
    rightTitle: "UDP (Layer 4)",
    rows: [
      { aspect: "Connection", left: "Connection-oriented (3-way handshake)", right: "Connectionless (fire-and-forget)" },
      { aspect: "Reliability", left: "Guaranteed order & retransmissions", right: "Best-effort, no retransmission" },
      { aspect: "Overhead", left: "Higher (20+ byte header)", right: "Minimal (8 byte header)" },
      { aspect: "Common Uses", left: "HTTPS (443), SSH (22), SMTP (25)", right: "DNS (53), DHCP, VoIP, Gaming, QUIC" },
      { aspect: "Attack Vector", left: "SYN Flood (exhausts connection table)", right: "UDP Amplification DDoS" },
    ],
    examTakeaway: "Use TCP when every byte must arrive intact; use UDP when low latency matters more than dropping an occasional frame.",
    relatedSlugs: ["tcp-3-way-handshake", "udp", "quic-http3"],
  },
  {
    id: "ids-vs-ips",
    title: "IDS vs IPS",
    tagline: "Security camera alert vs. inline automated blocker",
    leftTitle: "IDS (Detection)",
    rightTitle: "IPS (Prevention)",
    rows: [
      { aspect: "Placement", left: "Out-of-band (passive tap / SPAN)", right: "Inline (traffic passes through it)" },
      { aspect: "Action", left: "Detects & alerts SOC analysts", right: "Actively drops/blocks malicious packets" },
      { aspect: "Latency Risk", left: "Zero impact on network speed", right: "Small latency; false positives can block users" },
      { aspect: "Failure Mode", left: "Alerts stop, traffic keeps flowing", right: "Must fail-open or fail-closed" },
      { aspect: "Examples", left: "Zeek, Suricata (IDS mode)", right: "Snort IPS, Next-Gen Firewall IPS" },
    ],
    examTakeaway: "IDS = Passive detective control; IPS = Active preventive control sitting inline.",
    relatedSlugs: ["ids-vs-ips", "firewall", "siem"],
  },
  {
    id: "symmetric-vs-asymmetric",
    title: "Symmetric vs Asymmetric",
    tagline: "One shared secret key vs. Public + Private key pair",
    leftTitle: "Symmetric",
    rightTitle: "Asymmetric",
    rows: [
      { aspect: "Keys Used", left: "1 shared secret key", right: "2 keys: Public (encrypt) + Private (decrypt)" },
      { aspect: "Speed", left: "Very fast (hardware-accelerated)", right: "100x–1000x slower math" },
      { aspect: "Main Challenge", left: "Sharing the secret key safely first", right: "Verifying who owns the Public Key (PKI)" },
      { aspect: "Quantum Risk", left: "Needs double key size (AES-256 safe)", right: "Broken by Shor's algorithm (needs PQC)" },
      { aspect: "Algorithms", left: "AES, ChaCha20", right: "RSA, ECC (Curve25519), ML-KEM" },
    ],
    examTakeaway: "HTTPS uses Asymmetric crypto during the handshake to agree on a session key, then Symmetric crypto (AES/ChaCha20) for the rest of the traffic.",
    relatedSlugs: ["symmetric-encryption", "asymmetric-encryption", "ssl-tls"],
  },
  {
    id: "xss-vs-csrf",
    title: "XSS vs CSRF",
    tagline: "Running evil JS in user's browser vs. forging requests with cookies",
    leftTitle: "XSS (Cross-Site Scripting)",
    rightTitle: "CSRF (Request Forgery)",
    rows: [
      { aspect: "Trust Broken", left: "User's trust in a website", right: "Website's trust in a user's browser" },
      { aspect: "What Runs?", left: "Attacker's JavaScript inside target origin", right: "Silent forged HTTP request from another site" },
      { aspect: "Can Read Response?", left: "Yes (can steal tokens/DOM)", right: "No (blind one-way state change)" },
      { aspect: "Top Defenses", left: "Output encoding, CSP, HttpOnly cookies", right: "Anti-CSRF tokens, SameSite=Lax/Strict" },
      { aspect: "Severity", left: "Often Critical (full session/DOM control)", right: "High (unauthorized transfers/changes)" },
    ],
    examTakeaway: "SameSite cookies stop CSRF, NOT XSS! If an app has XSS, the attacker script runs on the same origin and bypasses CSRF tokens.",
    relatedSlugs: ["cross-site-scripting", "csrf", "cookies-security-flags"],
  },
];
