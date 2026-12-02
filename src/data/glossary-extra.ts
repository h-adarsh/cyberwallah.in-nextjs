import type { GlossaryTerm } from "../types/glossary.ts";

export const GLOSSARY_EXTRA: GlossaryTerm[] = [
  // A
  {
    slug: "abac",
    term: "ABAC (Attribute-Based Access Control)",
    acronym: "ABAC",
    letter: "A",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "Dynamic access rules that check rich context—like who you are, what department you belong to, time of day, and whether your laptop is healthy—before granting entry.",
    technicalDefinition:
      "An access control paradigm that evaluates policies combining attributes of the subject (user role, clearance), resource (classification tag), action, and environment (IP, device posture, time).",
    realWorldExample:
      "A hospital rule allows doctors to view patient records ONLY if `doctor.department == patient.ward` AND `time` is during their shift AND `device.managed == true`.",
    realWorldUseCase:
      "Used in AWS IAM tag-based policies, Zero Trust gateways, and healthcare/banking systems where static roles alone are too broad.",
    examTip:
      "RBAC checks static job roles; ABAC checks dynamic attributes (user + resource + environment).",
    relatedSlugs: ["rbac", "access-control", "zero-trust"],
  },
  {
    slug: "adware-and-spyware",
    term: "Adware & Spyware",
    letter: "A",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Unwanted software that floods your screen with popup ads (Adware) or secretly watches your browsing, camera, or passwords behind your back (Spyware).",
    technicalDefinition:
      "Adware displays unwanted advertisements to generate revenue, while Spyware covertly collects user activity, keystrokes, credentials, or system telemetry without informed consent.",
    realWorldExample:
      "Installing a free browser extension that silently tracks every shopping URL you visit and sells your search history or injects affiliate ads.",
    realWorldUseCase:
      "Blocked by browser extension permission reviews, EDR/anti-malware scanners, and DNS ad/tracker blockers.",
    examTip:
      "Adware is usually an annoyance/privacy risk (PUP); Spyware (like keyloggers or Pegasus) is direct espionage/theft.",
    relatedSlugs: ["malware", "keylogger", "trojan-horse"],
  },

  // B
  {
    slug: "bgp-hijacking",
    term: "BGP Hijacking",
    acronym: "BGP",
    letter: "B",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "When a rogue or misconfigured ISP falsely tells the internet 'Send traffic for that bank's IP addresses to me instead!'—rerouting global traffic.",
    technicalDefinition:
      "The illegitimate announcement of IP prefix ownership via Border Gateway Protocol (BGP) route advertisements, diverting internet traffic toward an unauthorized Autonomous System.",
    realWorldExample:
      "In 2018, attackers hijacked BGP routes for Amazon Route 53 DNS servers for two hours to redirect cryptocurrency wallet traffic to a fake server.",
    realWorldUseCase:
      "Defended by telecom operators using RPKI (Resource Public Key Infrastructure) Route Origin Validation (ROV) and strict BGP prefix filtering.",
    examTip:
      "BGP trusts announcements by default—RPKI adds cryptographic proof of which Autonomous System owns an IP prefix.",
    relatedSlugs: ["bgp", "dns-spoofing", "mitm"],
  },
  {
    slug: "block-vs-stream-cipher",
    term: "Block vs Stream Cipher",
    letter: "B",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "A Block Cipher encrypts data in fixed-size chunks (like 16 bytes at a time); a Stream Cipher encrypts data continuously one bit or byte at a time.",
    technicalDefinition:
      "Symmetric encryption families where Block Ciphers (e.g., AES) transform fixed-length blocks using modes like GCM/CBC, whereas Stream Ciphers (e.g., ChaCha20) XOR plaintext with a pseudorandom keystream.",
    realWorldExample:
      "Encrypting a saved file on disk works great in fixed 128-bit blocks (AES); encrypting a live voice call stream bit-by-bit suits a stream cipher (ChaCha20) or counter mode.",
    realWorldUseCase:
      "Modern TLS 1.3 supports both `AES-GCM` (block cipher in AEAD counter mode) and `ChaCha20-Poly1305` (stream cipher, fast on mobile phones without AES hardware).",
    examTip:
      "Never use ECB (Electronic Codebook) mode on a block cipher—identical plaintext blocks produce identical ciphertext blocks (revealing patterns!).",
    relatedSlugs: ["aes", "chacha20", "symmetric-encryption"],
  },
  {
    slug: "broken-access-control",
    term: "Broken Access Control",
    letter: "B",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "When a website forgets to verify permissions on the backend—letting ordinary users open admin pages or read other people's private data.",
    technicalDefinition:
      "OWASP Top 10 #1 vulnerability category arising when authorization checks are missing, bypassable, or enforced only in the frontend UI, allowing unauthorized actions or data access.",
    realWorldExample:
      "Hiding the 'Delete User' button in React CSS, while leaving `DELETE /api/users/42` unprotected so anyone calling the API directly can delete accounts.",
    realWorldUseCase:
      "Prevented via server-side deny-by-default authorization middleware, object ownership checks, and automated API authorization tests.",
    examTip:
      "Frontend UI hiding is NOT security! Every API route must enforce AuthZ checks on the server.",
    relatedSlugs: ["owasp-top-10", "bola-idor", "access-control"],
  },

  // C
  {
    slug: "chacha20",
    term: "ChaCha20-Poly1305",
    letter: "C",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A super-fast modern stream encryption algorithm created by Daniel J. Bernstein that protects mobile HTTPS traffic and WireGuard VPNs without needing special CPU chips.",
    technicalDefinition:
      "An Authenticated Encryption with Associated Data (AEAD) cipher combining the ChaCha20 stream cipher (confidentiality) with the Poly1305 MAC (integrity/authenticity) using a 256-bit key and nonce.",
    realWorldExample:
      "Android smartphones without dedicated AES hardware instructions use ChaCha20-Poly1305 in Chrome and WireGuard VPNs to get fast, battery-friendly encryption.",
    realWorldUseCase:
      "Mandatory cipher option in TLS 1.3, WireGuard VPN, OpenSSH, and Signal.",
    examTip:
      "AEAD (like AES-GCM and ChaCha20-Poly1305) gives BOTH Confidentiality AND Integrity in one step.",
    relatedSlugs: ["aes", "block-vs-stream-cipher", "iv-nonce"],
  },
  {
    slug: "cidr-subnetting",
    term: "CIDR & Subnetting",
    acronym: "CIDR",
    letter: "C",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The `/24` or `/16` notation at the end of an IP address (`192.168.1.0/24`) that shows how big a network slice is and splits one big network into smaller secure zones.",
    technicalDefinition:
      "Classless Inter-Domain Routing (`IP/prefix-length`) specifies how many leading bits form the Network ID versus Host ID, enabling flexible subnet sizing and route aggregation.",
    realWorldExample:
      "`192.168.1.0/24` locks the first 24 bits (`192.168.1`), leaving 8 host bits (`2^8 - 2 = 254` usable device IPs). Splitting into `/25` creates two smaller subnets of 126 hosts each.",
    realWorldUseCase:
      "Used daily in AWS VPC design, firewall rules, BGP routing tables, and isolating campus labs into separate subnets.",
    commandSnippet: {
      label: "Inspect local IP & CIDR prefix on Linux/macOS",
      code: "ip addr show   # Linux\nifconfig en0   # macOS",
    },
    examTip:
      "Usable hosts in an IPv4 `/n` subnet = `2^(32 - n) - 2` (subtract 2 for Network Address and Broadcast Address).",
    relatedSlugs: ["ip-address", "vlan", "nat"],
  },
  {
    slug: "command-injection",
    term: "Command Injection (OS Injection)",
    acronym: "CMDi",
    letter: "C",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Tricking a web app that runs a server terminal command (like `ping`) into also running extra hacker shell commands chained with `;` or `&&`.",
    technicalDefinition:
      "An injection vulnerability where untrusted user input is passed unsanitized to a system shell interpreter (`exec`, `system`, `sh -c`), allowing arbitrary OS command execution.",
    realWorldExample:
      "A router diagnostics page runs `ping -c 2 <user_ip>`. Typing `8.8.8.8; cat /etc/passwd` causes the server shell to run `ping` and then dump system files.",
    realWorldUseCase:
      "Prevented by avoiding shell interpreters completely—use safe native APIs or `execFile` with strict argument arrays and input allowlists.",
    examTip:
      "Never pass user input into `sh -c`, `os.system()`, or `child_process.exec()`. Use `execFile`/`spawn` with `shell: false`.",
    relatedSlugs: ["sql-injection", "rce", "owasp-top-10"],
  },
  {
    slug: "cookies-security-flags",
    term: "Cookies & Security Flags",
    letter: "C",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Small browser storage tokens that keep you logged in—protected by three vital locks (`HttpOnly`, `Secure`, `SameSite`) so hackers can't steal or misuse them.",
    technicalDefinition:
      "HTTP state tokens sent via `Set-Cookie` headers whose exposure is governed by attributes: `HttpOnly` (blocks `document.cookie` JS access), `Secure` (HTTPS-only), and `SameSite` (controls cross-site sending).",
    realWorldExample:
      "If a site sets `Set-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax`, even an XSS script cannot read `sid` and an attacker's site cannot silently trigger a bank transfer.",
    realWorldUseCase:
      "Essential in every session-based authentication backend (Next.js, Express, Django, Spring).",
    commandSnippet: {
      label: "Recommended Session Cookie Header",
      code: "Set-Cookie: session=xyz; Path=/; HttpOnly; Secure; SameSite=Lax",
    },
    examTip:
      "HttpOnly defends against XSS cookie theft; SameSite defends against CSRF; Secure forces HTTPS encryption in transit.",
    relatedSlugs: ["session-hijacking", "cross-site-scripting", "csrf"],
  },
  {
    slug: "credential-stuffing",
    term: "Credential Stuffing",
    letter: "C",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Attackers taking millions of email+password pairs leaked from one breached website and automatically testing them on Netflix, Gmail, and bank logins.",
    technicalDefinition:
      "An automated account-takeover attack that replays breached username/password combinations across unrelated services, exploiting password reuse.",
    realWorldExample:
      "A small gaming forum gets breached in 2023; attackers feed those leaked pairs into a bot that tests them on Spotify and banking apps where victims reused the same password.",
    realWorldUseCase:
      "Mitigated with unique passwords (password managers), MFA/Passkeys, breached-password checks (HaveIBeenPwned API), and bot rate-limiting.",
    examTip:
      "Brute Force guesses patterns; Credential Stuffing replays real leaked pairs; Password Spraying tries 1–2 common passwords across thousands of accounts.",
    relatedSlugs: ["brute-force-attack", "mfa", "password-spraying"],
  },
  {
    slug: "cryptojacking",
    term: "Cryptojacking",
    letter: "C",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Hackers secretly hijacking your laptop, cloud server, or browser CPU/GPU to mine cryptocurrency for themselves while sticking you with the electricity/cloud bill.",
    technicalDefinition:
      "Unauthorized use of a victim's computing resources—via malicious scripts, compromised containers, or trojans—to perform cryptocurrency proof-of-work mining.",
    realWorldExample:
      "An attacker compromises an unpatched AWS EC2 server and spins up hidden Monero miners, causing the startup's monthly cloud bill to spike 10×.",
    realWorldUseCase:
      "Detected via cloud CPU/billing anomaly alerts, EDR process inspection, and strict Content Security Policy / container scanning.",
    examTip:
      "Unlike ransomware (loud extortion), cryptojacking tries to stay silent for months to keep mining.",
    relatedSlugs: ["malware", "edr", "vulnerability-cve"],
  },
  {
    slug: "cyber-kill-chain",
    term: "Cyber Kill Chain",
    letter: "C",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "A 7-step timeline showing how cyberattacks unfold—from researching a target to breaking in and stealing data—so defenders know where to break the chain early.",
    technicalDefinition:
      "A threat-modeling framework developed by Lockheed Martin defining seven stages of an intrusion: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command & Control (C2), and Actions on Objectives.",
    realWorldExample:
      "Stopping a phishing email at Stage 3 (Delivery) breaks the chain before Stage 4 (Exploitation) or Stage 7 (Ransomware/Exfiltration) ever happens.",
    realWorldUseCase:
      "Used by SOC teams and CISOs to map defensive controls (OSINT monitoring, email gateways, EDR, egress firewalls) across every intrusion stage.",
    examTip:
      "Memorize the 7 stages in order: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions on Objectives.",
    relatedSlugs: ["mitre-attack", "command-and-control", "defense-in-depth"],
  },

  // D
  {
    slug: "dark-web",
    term: "Dark Web (vs Deep Web)",
    letter: "D",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "The Deep Web is anything not indexed by Google (like your Gmail inbox or bank portal); the Dark Web is a small hidden corner requiring special software like Tor.",
    technicalDefinition:
      "The Deep Web comprises unindexed web pages behind logins or paywalls, whereas the Dark Web consists of overlay networks (such as Tor `.onion` services) providing anonymized routing.",
    realWorldExample:
      "Your university student portal is Deep Web; an anonymous Tor whistleblower dropbox or stolen-credential forum is Dark Web.",
    realWorldUseCase:
      "Threat intelligence teams monitor dark web leak sites to warn companies early when stolen employee credentials or databases appear for sale.",
    examTip:
      "90%+ of the internet is normal Deep Web (private portals, DBs)—only a tiny fraction is the Dark Web.",
    relatedSlugs: ["threat-intelligence", "osint", "data-exfiltration"],
  },
  {
    slug: "data-exfiltration",
    term: "Data Exfiltration",
    letter: "D",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "The stage where attackers secretly copy and sneak sensitive files, customer databases, or source code out of a hacked network.",
    technicalDefinition:
      "The unauthorized transfer of data from an organization's computers or cloud storage to an external destination, often disguised over HTTPS, DNS tunneling, or cloud drives.",
    realWorldExample:
      "Before triggering ransomware, attackers quietly upload 200 GB of customer Aadhaar/PAN scans to an external cloud bucket to double-extort the company.",
    realWorldUseCase:
      "Detected and blocked using Data Loss Prevention (DLP), egress firewall allowlists, CASB, and SIEM alerts on abnormal outbound data spikes.",
    examTip:
      "DLP (Data Loss Prevention) inspects outbound channels (email, USB, web uploads) to catch sensitive patterns like credit cards or keys.",
    relatedSlugs: ["ransomware", "command-and-control", "siem"],
  },
  {
    slug: "directory-traversal",
    term: "Directory Traversal (Path Traversal)",
    letter: "D",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Adding `../../` dots-and-slashes inside a file download URL to escape the intended folder and read private files elsewhere on the server.",
    technicalDefinition:
      "A web vulnerability allowing attackers to read or write arbitrary files outside the web root directory by manipulating file path inputs with `../` sequences.",
    realWorldExample:
      "Requesting `/download?file=../../../etc/shadow` or `..\\..\\Windows\\win.ini` on an unvalidated file server endpoint.",
    realWorldUseCase:
      "Fixed by resolving canonical paths (`path.resolve`), verifying the resolved path starts with the safe base directory, or mapping opaque IDs instead of filenames.",
    examTip:
      "Path Traversal reads files; LFI (Local File Inclusion) executes/includes them inside application logic.",
    relatedSlugs: ["file-inclusion", "url-encoding", "owasp-top-10"],
  },
  {
    slug: "dnssec",
    term: "DNSSEC (DNS Security Extensions)",
    acronym: "DNSSEC",
    letter: "D",
    category: "Networking",
    level: "Intermediate",
    plainEnglish:
      "Adding unforgeable cryptographic signatures to DNS answers so nobody can spoof or poison the IP address your domain points to.",
    technicalDefinition:
      "A suite of IETF specifications that adds cryptographic authentication (RRSIG, DNSKEY, DS records) to DNS responses to prevent cache poisoning and spoofing.",
    realWorldExample:
      "With DNSSEC enabled on a `.in` domain, if an attacker injects a fake `A` record IP on a local router, the resolver rejects it because the digital signature fails.",
    realWorldUseCase:
      "Enabled at domain registrars and authoritative DNS providers (Cloudflare, Route 53); note that DNSSEC signs DNS integrity—it does NOT encrypt queries (DoH/DoT does that).",
    examTip:
      "DNSSEC = Authenticity & Integrity (signatures, plaintext). DoH / DoT = Confidentiality (encrypted DNS queries).",
    relatedSlugs: ["dns", "dns-spoofing", "digital-signature"],
  },
  {
    slug: "dpdp-act",
    term: "DPDP Act (Digital Personal Data Protection)",
    acronym: "DPDP",
    letter: "D",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "India's data privacy law requiring apps and businesses to collect personal data only with clear user consent, protect it securely, and report breaches.",
    technicalDefinition:
      "India's Digital Personal Data Protection Act (2023) establishing obligations for Data Fiduciaries (consent, purpose limitation, security safeguards, breach notification) and rights for Data Principals.",
    realWorldExample:
      "An Indian EdTech startup must show a clear consent notice before collecting student phone numbers, encrypt stored PII, and delete data when the user withdraws consent.",
    realWorldUseCase:
      "Drives privacy compliance, consent banners, data minimization, and breach-response planning for startups operating in India alongside GDPR globally.",
    examTip:
      "DPDP roles to know: Data Principal (the user/individual) and Data Fiduciary (the organization processing the data).",
    relatedSlugs: ["gdpr", "grc", "encryption"],
  },

  // E
  {
    slug: "ecc",
    term: "Elliptic Curve Cryptography (ECC)",
    acronym: "ECC",
    letter: "E",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A modern public-key encryption math system that delivers the same security as huge RSA keys using much smaller, faster keys—perfect for phones and HTTPS.",
    technicalDefinition:
      "Public-key cryptography based on the algebraic structure of elliptic curves over finite fields (e.g., Curve25519, P-256), offering equivalent security to RSA at significantly smaller key sizes.",
    realWorldExample:
      "A 256-bit ECC key (`ECDSA` / `Ed25519`) gives roughly the same strength as a 3072-bit RSA key—making TLS handshakes and SSH logins much faster.",
    realWorldUseCase:
      "Standard in TLS 1.3 (`ECDHE`), GitHub SSH (`ssh-ed25519`), Bitcoin/Ethereum wallets, and Apple/Android Secure Enclaves.",
    commandSnippet: {
      label: "Generate modern Ed25519 ECC SSH key",
      code: "ssh-keygen -t ed25519 -C \"student@cyberwallah.in\"",
    },
    examTip:
      "256-bit ECC ≈ 3072-bit RSA in classical security strength—smaller keys, faster speed, lower battery use.",
    relatedSlugs: ["rsa", "asymmetric-encryption", "key-exchange"],
  },
  {
    slug: "evil-twin",
    term: "Evil Twin Wi-Fi Attack",
    letter: "E",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Setting up a fake Wi-Fi hotspot with the exact same name as a café, hotel, or campus Wi-Fi so phones connect to the attacker's laptop by mistake.",
    technicalDefinition:
      "A rogue wireless access point masquerading as a legitimate Wi-Fi SSID (often paired with deauthentication frames or a fake captive portal) to intercept traffic or harvest Wi-Fi passwords.",
    realWorldExample:
      "At a railway lounge, an attacker broadcasts `'RailWire_Free_WiFi'` with a stronger signal and serves a fake login page asking for phone OTP or email credentials.",
    realWorldUseCase:
      "Mitigated with WPA3, 802.1X enterprise certificates, Wireless Intrusion Prevention Systems (WIPS), and always using HTTPS + VPN on public Wi-Fi.",
    examTip:
      "An Evil Twin abuses the fact that devices auto-reconnect to known SSID names unless Enterprise 802.1X certificate pinning is used.",
    relatedSlugs: ["mitm", "vpn", "wep-wpa2-wpa3"],
  },

  // F
  {
    slug: "ftp-sftp",
    term: "FTP vs SFTP",
    acronym: "FTP / SFTP",
    letter: "F",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "FTP sends website files and passwords in plain readable text; SFTP transfers files safely inside an encrypted SSH tunnel.",
    technicalDefinition:
      "File Transfer Protocol (TCP ports 20/21) transfers files unencrypted in cleartext, whereas SSH File Transfer Protocol (SFTP, TCP port 22) runs securely over an encrypted SSH channel.",
    realWorldExample:
      "Uploading `index.html` with old FTP lets anyone sniffing Wi-Fi read your hosting password; switching to SFTP encrypts both login and files.",
    realWorldUseCase:
      "SFTP is standard for secure server file management, banking batch transfers, and automated enterprise data pipelines.",
    examTip:
      "FTP = Ports 20/21 (cleartext). FTPS = FTP + TLS (port 990/21). SFTP = File transfer over SSH (Port 22).",
    relatedSlugs: ["ssh", "port-and-socket", "http-https"],
  },

  // G
  {
    slug: "gdpr",
    term: "GDPR (General Data Protection Regulation)",
    acronym: "GDPR",
    letter: "G",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Europe's strict privacy law that applies to any global website serving EU citizens—giving users the right to delete their data and forcing fast breach reporting.",
    technicalDefinition:
      "A comprehensive EU data privacy regulation mandating lawful consent, data minimization, privacy by design, cross-border transfer safeguards, and 72-hour breach notification.",
    realWorldExample:
      "If `cyberwallah.in` serves students in Germany, users must be able to export or delete their account data and non-essential tracking cookies require opt-in consent.",
    realWorldUseCase:
      "Global privacy baseline influencing India's DPDP Act, California CCPA, and every SaaS privacy policy.",
    examTip:
      "Key GDPR rule for exams: severe data breaches must be reported to regulators within 72 hours.",
    relatedSlugs: ["dpdp-act", "grc", "cookies-security-flags"],
  },

  // H
  {
    slug: "hash-collision",
    term: "Hash Collision",
    letter: "H",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "When two completely different files or inputs accidentally (or intentionally) produce the exact same hash fingerprint—which breaks trust in old algorithms like MD5.",
    technicalDefinition:
      "An event where two distinct inputs `m1 ≠ m2` yield the identical digest `H(m1) == H(m2)`. Cryptographic hashes require strong collision resistance so finding collisions is computationally infeasible.",
    realWorldExample:
      "Researchers demonstrated MD5 collisions where two different executable files—one harmless and one malware—produced the identical MD5 hash.",
    realWorldUseCase:
      "Why industry migrated away from MD5 and SHA-1 to SHA-256 / SHA-3 for digital certificates, Git integrity, and malware verification.",
    examTip:
      "Collision resistance is why MD5 and SHA-1 are deprecated in TLS certificates and code signing—use SHA-256 or SHA-3.",
    relatedSlugs: ["hashing", "digital-signature", "certificate-authority"],
  },
  {
    slug: "hmac",
    term: "HMAC (Hash-based Message Authentication Code)",
    acronym: "HMAC",
    letter: "H",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A hash locked with a shared secret key—proving both that a message wasn't tampered with AND that it truly came from someone who knows the secret.",
    technicalDefinition:
      "A keyed-hash message authentication code (`HMAC-SHA256`) combining a cryptographic hash function with a shared secret key to verify both data integrity and sender authenticity.",
    realWorldExample:
      "When Razorpay or Stripe sends a payment webhook to your backend, it attaches an `HMAC-SHA256` signature header so hackers can't fake a `'Payment Successful'` POST request.",
    realWorldUseCase:
      "Used in webhook signature verification, API request signing (AWS SigV4), JWT `HS256` tokens, and TLS record integrity.",
    examTip:
      "Plain SHA-256 only checks accidental corruption (anyone can recompute it); HMAC uses a secret key so attackers cannot forge a matching tag.",
    relatedSlugs: ["hashing", "jwt", "api-security"],
  },

  // I
  {
    slug: "bola-idor",
    term: "IDOR / BOLA (Insecure Direct Object Reference)",
    acronym: "IDOR / BOLA",
    letter: "I",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Changing an ID number in a URL or API call—like switching `?invoice=105` to `?invoice=106`—and being able to view someone else's private invoice.",
    technicalDefinition:
      "An authorization flaw (called Broken Object Level Authorization in OWASP API Top 10) where an application uses user-supplied object IDs without verifying that the authenticated user owns or has permission for that object.",
    realWorldExample:
      "Student #101 opens `/api/marksheet?studentId=101`, changes `101` to `102` in DevTools, and downloads their classmate's grades because the backend forgot to check `session.userId === studentId`.",
    realWorldUseCase:
      "One of the most common high-payout bug bounty findings; fixed by enforcing server-side ownership checks on every database query (`WHERE id = $1 AND owner_id = $2`) and using UUIDs.",
    examTip:
      "UUIDs make IDs harder to guess, but UUIDs alone do NOT fix IDOR—you MUST enforce backend ownership checks!",
    relatedSlugs: ["broken-access-control", "api-security", "owasp-top-10"],
  },
  {
    slug: "insecure-deserialization",
    term: "Insecure Deserialization",
    letter: "I",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "When an app converts untrusted raw bytes or text back into live programming objects—letting attackers slip in trapdoor objects that execute code on the server.",
    technicalDefinition:
      "A vulnerability arising when applications deserialize untrusted data (e.g., Python `pickle`, Java `ObjectInputStream`, PHP `unserialize`) without validation, enabling gadget-chain RCE or privilege tampering.",
    realWorldExample:
      "A web app stores a serialized cookie object; an attacker modifies it with a `ysoserial` gadget payload so when the server deserializes the cookie, it runs a shell command.",
    realWorldUseCase:
      "Avoided by using safe data-only formats like JSON (`JSON.parse`), never passing untrusted data to `pickle`/`unserialize`, and enforcing strict schema validation.",
    examTip:
      "Never use Python `pickle.loads()` or Java `ObjectInputStream` on untrusted network input—always use safe JSON schemas.",
    relatedSlugs: ["rce", "owasp-top-10", "api-security"],
  },
  {
    slug: "ipsec",
    term: "IPsec (Internet Protocol Security)",
    acronym: "IPsec",
    letter: "I",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "A suite of protocols that encrypts and authenticates network traffic directly at the IP layer—widely used to link two office buildings over the internet.",
    technicalDefinition:
      "A Layer 3 security protocol suite providing authentication (AH), encryption/integrity (ESP), and key negotiation (IKEv2) in either Transport Mode (host-to-host) or Tunnel Mode (site-to-site VPN).",
    realWorldExample:
      "A bank connects its Mumbai HQ router and Delhi branch router using an IPsec Tunnel so all internal branch traffic travels encrypted across public telecom lines.",
    realWorldUseCase:
      "Enterprise site-to-site VPNs, AWS Site-to-Site VPN, and VoLTE mobile core security.",
    examTip:
      "Know the 2 IPsec headers: AH (Authentication Header — integrity only, no encryption) and ESP (Encapsulating Security Payload — encryption + integrity).",
    relatedSlugs: ["vpn", "osi-model", "encryption"],
  },
  {
    slug: "iso-27001",
    term: "ISO/IEC 27001",
    acronym: "ISO 27001",
    letter: "I",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "The world's most recognized international badge proving a company runs an organized, audited Information Security Management System (ISMS).",
    technicalDefinition:
      "An international standard specifying requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS) with Annex A security controls.",
    realWorldExample:
      "Before a big enterprise bank buys software from a startup, their procurement team asks: 'Are you ISO 27001 or SOC 2 certified?'",
    realWorldUseCase:
      "Core certification in GRC, cloud SaaS sales, IT consulting, and banking vendors worldwide.",
    examTip:
      "ISO 27001 certifies the *management system (ISMS)* via a Plan-Do-Check-Act (PDCA) cycle.",
    relatedSlugs: ["grc", "soc-2", "nist-csf"],
  },
  {
    slug: "iv-nonce",
    term: "Initialization Vector (IV) & Nonce",
    acronym: "IV / Nonce",
    letter: "I",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A fresh random starting number mixed into encryption each time so encrypting the exact same message twice produces completely different ciphertexts.",
    technicalDefinition:
      "A fixed-size random or non-repeating ('Number used ONCE') value supplied to a cipher mode (CBC, GCM, ChaCha20) alongside the secret key to guarantee semantic security.",
    realWorldExample:
      "If you encrypt `'YES'` twice with the same AES-GCM key and two different nonces, an attacker watching the wire cannot tell both messages were identical.",
    realWorldUseCase:
      "Critical in AES-GCM, ChaCha20-Poly1305, TLS records, and API replay protection.",
    examTip:
      "Reusing a Nonce with the same key in AES-GCM or ChaCha20 catastrophically breaks encryption confidentiality and integrity!",
    relatedSlugs: ["aes", "chacha20", "salting"],
  },

  // K
  {
    slug: "kdf",
    term: "Key Derivation Function (Argon2 / PBKDF2)",
    acronym: "KDF",
    letter: "K",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A deliberately slow, heavy-duty formula that stretches a human password or master secret into strong cryptographic keys or uncrackable password hashes.",
    technicalDefinition:
      "A cryptographic function (`Argon2id`, `bcrypt`, `scrypt`, `PBKDF2`, `HKDF`) that derives keys from passwords or high-entropy secrets using salts and adjustable work factors (iterations/memory).",
    realWorldExample:
      "SHA-256 can be guessed billions of times per second on a GPU; Argon2id intentionally uses RAM + CPU time per attempt so brute-forcing a password takes orders of magnitude longer.",
    realWorldUseCase:
      "Password storage in modern login systems, password managers (1Password/Bitwarden master keys), and disk encryption key setup.",
    examTip:
      "OWASP recommends Argon2id first for password hashing, followed by scrypt, bcrypt, or PBKDF2-HMAC-SHA256.",
    relatedSlugs: ["hashing", "salting", "brute-force-attack"],
  },

  // L
  {
    slug: "logic-bomb",
    term: "Logic Bomb",
    letter: "L",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Hidden malicious code planted inside software that stays completely quiet until a specific trigger happens—like a certain date or an employee getting fired.",
    technicalDefinition:
      "A covert code payload inserted into legitimate software designed to execute destructive actions when predefined logical conditions (date, event, absence of a user record) are met.",
    realWorldExample:
      "A disgruntled developer writes a script that wipes the company database if their name is ever removed from the HR payroll table.",
    realWorldUseCase:
      "Prevented via mandatory peer code reviews, Git audit trails, Least Privilege in production, and immediate access revocation during offboarding.",
    examTip:
      "A Logic Bomb has a trigger condition (time bomb is a date-based logic bomb) and usually relies on insider access or a Trojan.",
    relatedSlugs: ["backdoor", "trojan-horse", "least-privilege"],
  },

  // M
  {
    slug: "mitre-attack",
    term: "MITRE ATT&CK Framework",
    acronym: "ATT&CK",
    letter: "M",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "The giant global encyclopedia of real-world hacker tactics and techniques—used by defenders to check what attacks their security tools can actually detect.",
    technicalDefinition:
      "A globally accessible knowledge base of adversary Tactics, Techniques, and Procedures (TTPs) derived from real-world cyber intrusions, organized as a matrix from Initial Access to Impact.",
    realWorldExample:
      "When a SOC detects a suspicious PowerShell script, analysts tag it as `T1059.001 (Command and Scripting Interpreter: PowerShell)` so the whole team tracks coverage cleanly.",
    realWorldUseCase:
      "Used by SOCs, SIEM rule engineers, threat intelligence teams, and Purple Teams to test and benchmark detection gaps.",
    examTip:
      "ATT&CK stands for Adversarial Tactics, Techniques, and Common Knowledge. Tactics = the 'Why'; Techniques = the 'How'.",
    relatedSlugs: ["cyber-kill-chain", "threat-intelligence", "soc"],
  },
  {
    slug: "mpls",
    term: "MPLS (Multiprotocol Label Switching)",
    acronym: "MPLS",
    letter: "M",
    category: "Networking",
    level: "Intermediate",
    plainEnglish:
      "A fast telecom highway system that attaches short routing labels to packets so enterprise traffic zips between offices predictably.",
    technicalDefinition:
      "A high-performance Layer 2.5 packet-forwarding technique that routes packets based on short fixed-length path labels rather than repeatedly looking up long IP routing tables.",
    realWorldExample:
      "A bank leases an MPLS circuit from an ISP to connect 50 branches with guaranteed low-latency call/transaction priority.",
    realWorldUseCase:
      "Widely used in telecom core networks and enterprise WANs—though note MPLS is private routing, NOT encrypted by default unless paired with IPsec/SD-WAN.",
    examTip:
      "MPLS sits between Layer 2 and Layer 3 ('Layer 2.5') and does NOT encrypt traffic on its own!",
    relatedSlugs: ["bgp", "ipsec", "router-vs-switch"],
  },
  {
    slug: "mtu",
    term: "MTU (Maximum Transmission Unit)",
    acronym: "MTU",
    letter: "M",
    category: "Networking",
    level: "Intermediate",
    plainEnglish:
      "The maximum parcel size (usually 1500 bytes on Ethernet) that a single network packet can carry before it has to be chopped into smaller pieces.",
    technicalDefinition:
      "The largest protocol data unit (PDU) size in bytes that a network interface or link layer can transmit without IP fragmentation.",
    realWorldExample:
      "When you turn on a VPN, extra encryption headers get added—if the packet exceeds 1500 bytes and Path MTU Discovery is blocked by broken ICMP firewall rules, websites mysteriously hang!",
    realWorldUseCase:
      "Important when configuring WireGuard/IPsec VPN tunnels (e.g., setting MTU 1420) and troubleshooting packet fragmentation issues.",
    examTip:
      "Standard Ethernet MTU = 1500 bytes. Blocking all ICMP breaks Path MTU Discovery (PMTUD).",
    relatedSlugs: ["vpn", "icmp", "ip-address"],
  },

  // N
  {
    slug: "network-segmentation",
    term: "Network Segmentation",
    letter: "N",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Dividing one large flat network into separate fenced zones—like Guest Wi-Fi, Student PCs, Payment Servers, and CCTV—so a breach in one zone can't spread everywhere.",
    technicalDefinition:
      "The architectural practice of partitioning a network into isolated subnets or micro-segments (using VLANs, firewalls, VPCs, and ACLs) to enforce least privilege on internal traffic.",
    realWorldExample:
      "In the famous Target breach, hackers broke in through an HVAC vendor's billing portal and reached cash registers because the network wasn't properly segmented.",
    realWorldUseCase:
      "Mandatory for PCI-DSS card environments, healthcare IoT devices, cloud VPC architectures, and Zero Trust.",
    examTip:
      "Segmentation is the #1 network control to stop worms and lateral movement after an initial compromise.",
    relatedSlugs: ["vlan", "dmz", "lateral-movement"],
  },

  // O
  {
    slug: "oidc",
    term: "OpenID Connect (OIDC)",
    acronym: "OIDC",
    letter: "O",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "The identity layer built on top of OAuth 2.0 that actually handles 'Sign in with Google / GitHub' by handing the app a verified ID Token.",
    technicalDefinition:
      "An interoperable authentication protocol built on top of OAuth 2.0 that introduces a signed JWT `id_token` and `/userinfo` endpoint so clients can verify a user's identity.",
    realWorldExample:
      "When you click 'Continue with Google' on a coding platform, OIDC verifies who you are and hands the platform your signed name and email claims.",
    realWorldUseCase:
      "Modern standard for consumer social login, enterprise SSO (Okta, Auth0, Entra ID), and Kubernetes/cloud workload federation.",
    examTip:
      "OAuth 2.0 = Authorization (Access Token). OIDC = Authentication (ID Token on top of OAuth 2.0).",
    relatedSlugs: ["oauth-2", "jwt", "sso"],
  },
  {
    slug: "ospf",
    term: "OSPF (Open Shortest Path First)",
    acronym: "OSPF",
    letter: "O",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The smart internal routing protocol routers inside a campus or company use to automatically discover the fastest path around broken cables.",
    technicalDefinition:
      "An interior gateway link-state routing protocol using Dijkstra's shortest-path-first algorithm to compute optimal routes within a single Autonomous System (AS).",
    realWorldExample:
      "If a fiber cable between two campus buildings gets cut, OSPF routers detect the link drop and reroute student traffic along an alternate path within seconds.",
    realWorldUseCase:
      "Standard dynamic routing inside enterprise campuses, data centers, and ISP internal backbones; supports MD5/SHA authentication so rogue routers can't inject fake routes.",
    examTip:
      "OSPF = Interior Gateway Protocol (Link-State, uses Dijkstra). BGP = Exterior Gateway Protocol (Path-Vector between ISPs).",
    relatedSlugs: ["bgp", "router-vs-switch", "ip-address"],
  },

  // P
  {
    slug: "pam",
    term: "PAM (Privileged Access Management)",
    acronym: "PAM",
    letter: "P",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "A high-security vault and checkout system for 'super-admin' passwords and root access—recording sessions and expiring admin rights automatically after a task finishes.",
    technicalDefinition:
      "Security controls and tooling (password vaults, Just-in-Time elevation, session recording, credential rotation) governing high-privilege human and machine accounts.",
    realWorldExample:
      "Instead of 10 sysadmins sharing one permanent `root` password in a spreadsheet, PAM lets an engineer check out temporary 30-minute admin access after MFA + ticket approval, then rotates the password automatically.",
    realWorldUseCase:
      "Critical enterprise defense (CyberArk, HashiCorp Vault, AWS IAM Identity Center) for banking infrastructure and production databases.",
    examTip:
      "PAM enforces Just-in-Time (JIT) privilege and credential rotation on the highest-risk accounts ('the keys to the kingdom').",
    relatedSlugs: ["least-privilege", "iam", "privilege-escalation"],
  },
  {
    slug: "passkeys-fido2",
    term: "Passkeys & FIDO2 (WebAuthn)",
    acronym: "FIDO2",
    letter: "P",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Passwordless logins backed by cryptography on your phone or laptop—unlocked with your fingerprint or Face ID—that are completely immune to phishing sites.",
    technicalDefinition:
      "A passwordless authentication standard combining WebAuthn and CTAP2 where the user's device generates an asymmetric key pair bound strictly to the exact domain origin (`cyberwallah.in`).",
    realWorldExample:
      "Even if a phishing email tricks you onto `cyberwa11ah.in`, your Passkey refuses to sign the login challenge because the domain doesn't cryptographically match `cyberwallah.in`.",
    realWorldUseCase:
      "Supported across Google, Apple, Microsoft, GitHub, and modern banking apps as the strongest consumer/enterprise phishing-resistant MFA.",
    examTip:
      "Why are Passkeys phishing-resistant? WebAuthn binds the cryptographic signature directly to the browser's verified domain origin!",
    relatedSlugs: ["mfa", "phishing", "asymmetric-encryption"],
  },
  {
    slug: "password-spraying",
    term: "Password Spraying",
    letter: "P",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Trying ONE very common password (like `'Welcome@2026'`) against 5,000 different company accounts—so no single user gets locked out for too many wrong tries.",
    technicalDefinition:
      "A low-and-slow credential attack testing a small set of commonly used passwords across many usernames to evade per-account lockout thresholds.",
    realWorldExample:
      "Lockout policy triggers after 5 failed attempts on one user. The attacker tries `'India@123'` once on every employee email—and quietly breaks into 4 accounts without triggering lockouts.",
    realWorldUseCase:
      "Detected in SIEMs by spotting a single IP failing 1 login across dozens of distinct accounts; blocked by MFA and banning weak predictable passwords.",
    examTip:
      "Brute Force = many passwords on 1 user. Password Spraying = 1 common password across many users.",
    relatedSlugs: ["brute-force-attack", "credential-stuffing", "mfa"],
  },
  {
    slug: "pci-dss",
    term: "PCI-DSS (Payment Card Security)",
    acronym: "PCI-DSS",
    letter: "P",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "The mandatory security rulebook every company must follow if they store, process, or transmit credit/debit card numbers.",
    technicalDefinition:
      "The Payment Card Industry Data Security Standard—a contractual global security standard governing cardholder data environments (CDE) across 12 core requirement families.",
    realWorldExample:
      "An online store avoids heavy PCI-DSS audit scope by using Razorpay/Stripe hosted checkout tokenization so raw card numbers never touch the store's own server.",
    realWorldUseCase:
      "Enforced across e-commerce platforms, banks, payment gateways, and fintech startups handling Visa/Mastercard/RuPay cards.",
    examTip:
      "Never store the 3-digit CVV/CVC after authorization—PCI-DSS strictly forbids storing sensitive authentication data!",
    relatedSlugs: ["tokenization", "grc", "network-segmentation"],
  },
  {
    slug: "perfect-forward-secrecy",
    term: "Perfect Forward Secrecy (PFS)",
    acronym: "PFS",
    letter: "P",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "Ensuring that even if a hacker steals a website's main private key years later, they STILL cannot decrypt old recorded HTTPS traffic from today.",
    technicalDefinition:
      "A property of key-agreement protocols (such as Ephemeral Diffie-Hellman `ECDHE`) where each session negotiates temporary keys that are discarded afterward, isolating past sessions from future key compromise.",
    realWorldExample:
      "In TLS 1.3, every connection generates a fresh temporary `ECDHE` key pair and wipes it when the session ends—defeating 'record now, decrypt later' traffic capture.",
    realWorldUseCase:
      "Mandatory in TLS 1.3, Signal Messenger, WhatsApp, and modern VPNs (WireGuard).",
    examTip:
      "Static RSA key exchange lacked PFS; TLS 1.3 requires ephemeral Diffie-Hellman (`ECDHE`) so PFS is always on.",
    relatedSlugs: ["key-exchange", "ssl-tls", "quantum-safe-cryptography"],
  },

  // Q
  {
    slug: "quic-http3",
    term: "QUIC & HTTP/3",
    acronym: "QUIC",
    letter: "Q",
    category: "Networking",
    level: "Intermediate",
    plainEnglish:
      "The next-generation web transport protocol built on UDP with built-in TLS 1.3 encryption—making websites load faster and stay connected when your phone switches from Wi-Fi to 5G.",
    technicalDefinition:
      "An encrypted, multiplexed transport protocol (RFC 9000) running over UDP port 443 that integrates TLS 1.3 directly, eliminates head-of-line blocking, and supports connection migration.",
    realWorldExample:
      "You walk out of your hostel on a YouTube video—your phone jumps from Wi-Fi to mobile 5G, and QUIC keeps the stream alive smoothly without restarting TCP + TLS handshakes.",
    realWorldUseCase:
      "Used heavily by Google, YouTube, Cloudflare, Meta, and modern browsers as the foundation for HTTP/3.",
    examTip:
      "HTTP/1.1 & HTTP/2 run over TCP; HTTP/3 runs over QUIC (UDP port 443) with TLS 1.3 built in.",
    relatedSlugs: ["udp", "http-https", "ssl-tls"],
  },

  // R
  {
    slug: "race-condition",
    term: "Race Condition (TOCTOU)",
    acronym: "TOCTOU",
    letter: "R",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Sending two requests at the exact same millisecond before a server updates your balance—like redeeming a 1-time ₹500 coupon twice simultaneously.",
    technicalDefinition:
      "A concurrency flaw (Time-of-Check to Time-of-Use) where multiple parallel threads or requests access shared state without atomic locking, allowing logic bypasses.",
    realWorldExample:
      "A wallet has ₹100. Two parallel `POST /withdraw?amount=100` requests both pass the `'balance >= 100'` check at the same millisecond before either deducts ₹100.",
    realWorldUseCase:
      "Prevented using database transactions (`SELECT ... FOR UPDATE`), atomic updates (`UPDATE wallets SET bal = bal - 100 WHERE bal >= 100`), and idempotency keys.",
    examTip:
      "TOCTOU = Time-of-Check to Time-of-Use. Fix with atomic database constraints/locks, not application `if` checks.",
    relatedSlugs: ["api-security", "owasp-top-10", "broken-access-control"],
  },
  {
    slug: "rainbow-table",
    term: "Rainbow Table",
    letter: "R",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "A massive pre-calculated lookup cheat-sheet mapping millions of common passwords directly to their hashes—so hackers don't have to compute hashes from scratch.",
    technicalDefinition:
      "A precomputed time-memory tradeoff table storing hash chains used to rapidly reverse unsalted cryptographic password hashes back to plaintext passwords.",
    realWorldExample:
      "If a leaked database stored unsalted MD5 hashes, an attacker drops `5f4dcc3b5aa765d61d8327deb882cf99` into a rainbow table and gets `'password'` in milliseconds.",
    realWorldUseCase:
      "Completely defeated by unique per-user Salting combined with slow KDFs like Argon2id or bcrypt.",
    examTip:
      "Salting defeats Rainbow Tables because precomputing a table for every possible random salt is infeasible.",
    relatedSlugs: ["salting", "hashing", "kdf"],
  },
  {
    slug: "rarp",
    term: "RARP (Reverse ARP)",
    acronym: "RARP",
    letter: "R",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The older opposite of ARP—where a diskless device knows its own hardware MAC address and asks the network 'What is my IP address?' (mostly replaced by DHCP).",
    technicalDefinition:
      "A legacy Layer 2 protocol allowing a host to discover its assigned IPv4 address from a RARP server using its hardware MAC address; superseded by BOOTP and DHCP.",
    realWorldExample:
      "Early diskless lab terminals used RARP at boot to learn their IP before DHCP automated IP + gateway + DNS delivery.",
    realWorldUseCase:
      "Appears frequently in university computer networking exams alongside ARP and DHCP.",
    examTip:
      "ARP: knows IP -> asks for MAC. RARP: knows MAC -> asks for IP (replaced by DHCP).",
    relatedSlugs: ["arp", "dhcp", "mac-address"],
  },
  {
    slug: "rce",
    term: "Remote Code Execution (RCE)",
    acronym: "RCE",
    letter: "R",
    category: "Threats & Attacks",
    level: "Core Exam",
    plainEnglish:
      "The scariest software bug class: an attacker sends a request over the internet and makes your server run whatever code or commands they want.",
    technicalDefinition:
      "A critical vulnerability allowing an unauthenticated or remote attacker to execute arbitrary code or OS commands on a target machine across a network.",
    realWorldExample:
      "Log4Shell (`CVE-2021-44228`) let attackers send a single `${jndi:ldap://...}` string in a chat box or HTTP header and take over Java servers worldwide.",
    realWorldUseCase:
      "Highest-severity finding in pentests and bug bounties (CVSS 9–10); mitigated via input validation, safe serialization, sandboxing, and rapid patching.",
    examTip:
      "RCE often leads immediately to reverse shells, credential theft, or ransomware deployment.",
    relatedSlugs: ["command-injection", "insecure-deserialization", "vulnerability-cve"],
  },
  {
    slug: "red-blue-purple-team",
    term: "Red Team vs Blue Team vs Purple Team",
    letter: "R",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Red Team plays the ethical attacker trying to break in; Blue Team defends and monitors the SOC; Purple Team brings both together so defenses improve fast.",
    technicalDefinition:
      "Cybersecurity exercise roles: Red Team simulates realistic adversaries to test defenses; Blue Team operates detection, hardening, and incident response; Purple Team collaborates directly to tune detections against attacks.",
    realWorldExample:
      "Red Team runs a phishing + lateral movement drill while Blue Team watches SIEM alerts; together as a Purple Team they tune rules that missed the attack.",
    realWorldUseCase:
      "Structures cybersecurity careers and enterprise adversary-emulation programs.",
    examTip:
      "Red = Offense (simulate real threats). Blue = Defense (SOC, IR, Hardening). Purple = Collaborative feedback loop.",
    relatedSlugs: ["penetration-testing", "soc", "mitre-attack"],
  },
  {
    slug: "replay-attack",
    term: "Replay Attack",
    letter: "R",
    category: "Threats & Attacks",
    level: "Core Exam",
    plainEnglish:
      "Recording a valid login packet or payment approval and sending an exact copy of it again later to repeat the action—even without knowing what's inside!",
    technicalDefinition:
      "A network attack in which valid transmitted data or authentication tokens are captured and maliciously retransmitted to deceive the receiver into repeating an action.",
    realWorldExample:
      "If a wireless car key fob sends the exact same static unlock code every time, a thief with a radio recorder can replay it later to unlock your car.",
    realWorldUseCase:
      "Defeated using cryptographic Nonces, timestamps (Kerberos 5-minute window), rolling codes, and sequence numbers in TLS/HMAC.",
    examTip:
      "Encryption alone does NOT stop a Replay Attack—you need freshness guarantees (Nonces, timestamps, or sequence numbers)!",
    relatedSlugs: ["iv-nonce", "kerberos", "mitm"],
  },
  {
    slug: "risk-assessment",
    term: "Risk Assessment & Management",
    letter: "R",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "Figuring out what could go wrong, how likely it is, how much damage it would cost, and deciding whether to fix, transfer (insure), avoid, or accept it.",
    technicalDefinition:
      "The systematic identification, analysis, and evaluation of cybersecurity risks (`Risk = Threat × Vulnerability × Impact`) to prioritize controls cost-effectively.",
    realWorldExample:
      "A college decides spending ₹5 lakh to protect a public canteen menu PDF makes no sense, while spending ₹5 lakh on MFA + backups for the exam grades server is top priority.",
    realWorldUseCase:
      "Core management activity in ISO 27001, NIST CSF, and CISO budgeting.",
    examTip:
      "Know the 4 Risk Treatment options: Mitigate (add controls), Transfer (cyber insurance), Avoid (stop risky activity), Accept (document & monitor).",
    relatedSlugs: ["grc", "vulnerability-cve", "nist-csf"],
  },
  {
    slug: "rsa",
    term: "RSA Encryption",
    acronym: "RSA",
    letter: "R",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "The classic public-key cryptography algorithm built on the fact that multiplying two giant prime numbers is easy, but factoring the result back is insanely hard.",
    technicalDefinition:
      "An asymmetric cryptosystem (Rivest–Shamir–Adleman) relying on the computational difficulty of integer factorization of large semiprimes (`N = p × q`), used for digital signatures and key transport.",
    realWorldExample:
      "Classic TLS certificates and PGP keys often use `RSA-2048` or `RSA-4096` to verify signatures during HTTPS connections.",
    realWorldUseCase:
      "Still widespread in legacy PKI/X.509 certificates and digital signatures, though modern apps increasingly favor faster ECC (`Ed25519` / `ECDSA`) and Post-Quantum algorithms.",
    examTip:
      "RSA security relies on Prime Factorization; minimum recommended classical key size today is 2048 bits (never 512/1024!).",
    relatedSlugs: ["asymmetric-encryption", "ecc", "quantum-safe-cryptography"],
  },

  // S
  {
    slug: "saml",
    term: "SAML 2.0",
    acronym: "SAML",
    letter: "S",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "An XML-based enterprise Single Sign-On standard that lets employees sign into HR, Payroll, and Slack using their main company identity provider.",
    technicalDefinition:
      "Security Assertion Markup Language 2.0—an open XML standard for exchanging signed authentication and authorization assertions between an Identity Provider (IdP) and Service Provider (SP).",
    realWorldExample:
      "You visit your university's library portal (SP); it redirects you to the university login page (IdP), which posts back a signed SAML XML assertion logging you right in.",
    realWorldUseCase:
      "Dominant enterprise SSO protocol in Okta, Microsoft Entra ID, Salesforce, and AWS IAM federation; watch out for XML signature wrapping / XXE bugs in parsers.",
    examTip:
      "SAML 2.0 uses XML (mostly enterprise B2B SSO). OIDC/OAuth 2.0 uses JSON/JWT (modern web & mobile apps).",
    relatedSlugs: ["sso", "oidc", "xxe"],
  },
  {
    slug: "session-fixation",
    term: "Session Fixation",
    letter: "S",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Tricking a victim into logging in using a Session ID that the attacker ALREADY chose beforehand—so once the victim signs in, the attacker shares that active session.",
    technicalDefinition:
      "A session management vulnerability in which an application accepts a pre-supplied session identifier and fails to regenerate a fresh session ID upon authentication.",
    realWorldExample:
      "Attacker sends `shop.site/login?SID=EVIL123`. The victim logs in; if the server keeps `SID=EVIL123` instead of issuing a brand-new cookie ID, the attacker now owns the victim's logged-in account.",
    realWorldUseCase:
      "Prevented simply by regenerating a new random Session ID every time a user logs in or changes privilege level, and never accepting session IDs from URL parameters.",
    examTip:
      "Fix for Session Fixation: Always call `session.regenerate()` right after successful login!",
    relatedSlugs: ["session-hijacking", "cookies-security-flags", "owasp-top-10"],
  },
  {
    slug: "side-channel-attack",
    term: "Side-Channel Attack",
    letter: "S",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Instead of cracking an encryption formula mathematically, stealing secrets by measuring physical clues—like timing, power usage, CPU cache, or even keyboard sound.",
    technicalDefinition:
      "An attack leveraging unintended physical or implementation leakage (execution timing, electromagnetic radiation, power consumption, acoustic signals, or CPU speculative cache state) rather than algorithmic flaws.",
    realWorldExample:
      "If a password check fails in 1ms on a wrong first letter vs 5ms when the first 4 letters match, measuring response times lets an attacker guess the secret character by character.",
    realWorldUseCase:
      "Defended using constant-time cryptographic comparisons (`crypto.timingSafeEqual`), masked hardware smartcards, and CPU microcode mitigations (Spectre/Meltdown).",
    examTip:
      "Always use constant-time equality (`timingSafeEqual`) when comparing HMACs, API keys, or password reset tokens!",
    relatedSlugs: ["hmac", "encryption", "buffer-overflow"],
  },
  {
    slug: "smishing-and-vishing",
    term: "Smishing & Vishing",
    letter: "S",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Phishing moved off email: Smishing uses fake SMS/WhatsApp texts ('Your KYC is blocked!'), while Vishing uses manipulative phone calls or AI voice scams.",
    technicalDefinition:
      "Social engineering variants delivering fraudulent pretexts over SMS/messaging (Smishing) or voice telephone/VoIP calls (Vishing) to steal OTPs, banking credentials, or money.",
    realWorldExample:
      "An SMS claims `'India Post parcel address incomplete, pay ₹25 update fee'` linking to a fake UPI/card harvester.",
    realWorldUseCase:
      "Countered with telecom DLT sender verification, banking 'never share OTP' controls, call screening, and user education.",
    examTip:
      "Email = Phishing. SMS = Smishing. Voice call = Vishing. Targeted = Spear Phishing.",
    relatedSlugs: ["phishing", "social-engineering", "mfa"],
  },
  {
    slug: "smtp-imap-pop3",
    term: "SMTP, IMAP & POP3",
    acronym: "SMTP / IMAP",
    letter: "S",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The three classic email protocols: SMTP *sends* outgoing mail, while IMAP (syncs across devices) and POP3 (downloads & deletes) *receive* incoming mail.",
    technicalDefinition:
      "Application-layer email protocols: SMTP (ports 25/465/587) handles mail submission and relay; IMAP (ports 143/993) synchronizes server mailboxes across clients; POP3 (ports 110/995) downloads messages locally.",
    realWorldExample:
      "When you hit Send in Gmail or Thunderbird, SMTP hands the email to the mail server; IMAP keeps your phone and laptop inbox folders synced.",
    realWorldUseCase:
      "Secured using TLS (`STARTTLS`/port 465/993/995) plus SPF, DKIM, and DMARC DNS records to stop email spoofing and phishing.",
    examTip:
      "SMTP = Send (25/587). IMAP = Sync inbox (143/993). POP3 = Pull & download (110/995).",
    relatedSlugs: ["phishing", "dns", "port-and-socket"],
  },
  {
    slug: "snmp",
    term: "SNMP (Simple Network Management Protocol)",
    acronym: "SNMP",
    letter: "S",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "A monitoring protocol routers, switches, and printers use to report health stats (CPU, link up/down, traffic volume) to an admin dashboard.",
    technicalDefinition:
      "An application-layer protocol (UDP ports 161/162) for querying and configuring managed network devices via Management Information Bases (MIBs) and trap alerts.",
    realWorldExample:
      "A university network dashboard uses SNMP to graph campus switch bandwidth and immediately alert admins if a core router interface goes down.",
    realWorldUseCase:
      "Always enforce **SNMPv3** (which adds authentication + encryption)—legacy SNMPv1/v2c use plain `'public'`/`'private'` community strings that leak network maps to attackers!",
    examTip:
      "SNMPv1/v2c = plaintext community strings (insecure!). SNMPv3 = encrypted & authenticated.",
    relatedSlugs: ["router-vs-switch", "port-and-socket", "siem"],
  },
  {
    slug: "soc-2",
    term: "SOC 2 Compliance",
    acronym: "SOC 2",
    letter: "S",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "An independent CPA audit report proving a SaaS or cloud company actually follows strong security, availability, and privacy controls—not just promises on a website.",
    technicalDefinition:
      "An AICPA auditing standard evaluating service organization controls against five Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy.",
    realWorldExample:
      "Before a US enterprise signs up for a cloud HR tool, they request its **SOC 2 Type II** report verifying controls operated effectively over 6–12 months.",
    realWorldUseCase:
      "Major business milestone for B2B SaaS startups alongside ISO 27001.",
    examTip:
      "SOC 2 Type I = point-in-time design check; SOC 2 Type II = audited over months (much stronger!).",
    relatedSlugs: ["iso-27001", "grc", "cia-triad"],
  },
  {
    slug: "ssrf",
    term: "SSRF (Server-Side Request Forgery)",
    acronym: "SSRF",
    letter: "S",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Tricking a backend server into fetching an internal secret URL on your behalf—letting an outsider peek inside private cloud metadata or internal admin panels.",
    technicalDefinition:
      "A web vulnerability where an attacker induces the server-side application to make HTTP/network requests to unintended internal or external destinations.",
    realWorldExample:
      "A profile-photo importer fetches any URL you paste. An attacker pastes `http://169.254.169.254/latest/meta-data/` to steal AWS EC2 cloud IAM credentials!",
    realWorldUseCase:
      "Mitigated with AWS IMDSv2 (session tokens), strict URL domain allowlists, blocking private/loopback IP ranges after DNS resolution, and network egress controls.",
    examTip:
      "CSRF abuses the *user's browser*; SSRF abuses the *backend server* to reach internal private networks.",
    relatedSlugs: ["owasp-top-10", "api-security", "csrf"],
  },
  {
    slug: "sso",
    term: "Single Sign-On (SSO)",
    acronym: "SSO",
    letter: "S",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Logging in once with your main college or work account and automatically getting into email, GitHub, LMS, and Drive without typing separate passwords everywhere.",
    technicalDefinition:
      "An authentication architecture allowing a user to sign in once at a central Identity Provider (IdP) and seamlessly access multiple independent applications via SAML 2.0 or OIDC.",
    realWorldExample:
      "Signing into your college Microsoft/Google account once opens Moodle, campus Wi-Fi portal, and cloud labs with zero extra passwords.",
    realWorldUseCase:
      "Reduces password fatigue and lets IT enforce MFA + instant employee offboarding in one central place.",
    examTip:
      "SSO centralizes authentication—making MFA on that single IdP account absolutely mandatory!",
    relatedSlugs: ["saml", "oidc", "iam"],
  },
  {
    slug: "steganography",
    term: "Steganography",
    letter: "S",
    category: "Cryptography",
    level: "Beginner",
    plainEnglish:
      "Hiding a secret file or message *inside* an ordinary-looking photo, song, or PDF so nobody even suspects a secret is there.",
    technicalDefinition:
      "The practice of concealing data within another non-secret carrier medium (e.g., modifying Least Significant Bits of PNG pixels or audio samples) to hide the existence of communication.",
    realWorldExample:
      "Hiding a text config or malware payload inside the least-significant color bits of a normal JPEG/PNG wallpaper—to human eyes the image looks 100% unchanged.",
    realWorldUseCase:
      "Used in digital watermarking/copyright protection and studied in digital forensics / CTF challenges (`steghide`, `zsteg`).",
    examTip:
      "Encryption hides the *meaning* of data (scrambling); Steganography hides the *existence* of data!",
    relatedSlugs: ["encryption", "hashing", "osint"],
  },
  {
    slug: "stp",
    term: "STP (Spanning Tree Protocol)",
    acronym: "STP",
    letter: "S",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The safety guard on Ethernet switches that prevents infinite packet loops when two switches are connected with backup cables.",
    technicalDefinition:
      "A Layer 2 protocol (IEEE 802.1D / RSTP 802.1w) that creates a loop-free logical tree topology across redundant Ethernet switches by electing a Root Bridge and blocking redundant ports.",
    realWorldExample:
      "Without STP, connecting Switch A and Switch B with two cables for redundancy causes broadcast packets to spin infinitely and crash the LAN in seconds (a Broadcast Storm).",
    realWorldUseCase:
      "Configured on enterprise switches with BPDU Guard so attackers plugging a rogue switch into a wall jack can't hijack the Root Bridge.",
    examTip:
      "STP prevents Layer 2 Broadcast Storms; enable BPDU Guard & Root Guard to stop STP spoofing attacks.",
    relatedSlugs: ["router-vs-switch", "vlan", "arp"],
  },
  {
    slug: "stride-threat-modeling",
    term: "STRIDE Threat Modeling",
    acronym: "STRIDE",
    letter: "S",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "A 6-letter design checklist engineers run *before* writing code to spot how attackers might spoof, tamper, leak, or crash a new feature.",
    technicalDefinition:
      "A threat-modeling mnemonic created by Microsoft categorizing six threat classes: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.",
    realWorldExample:
      "Before building Cyberwallah's Phase 2 login, running STRIDE flags: Spoofing (use MFA/HTTPS), Tampering (sign tokens), Repudiation (audit logs), DoS (rate limits).",
    realWorldUseCase:
      "Used in secure software design reviews (SDLC) to fix architectural security flaws early when changes are cheap.",
    examTip:
      "STRIDE maps directly to security properties: Spoofing→AuthN, Tampering→Integrity, Repudiation→Logs, Info Disclosure→Confidentiality, DoS→Availability, Elevation→AuthZ.",
    relatedSlugs: ["cia-triad", "attack-surface", "risk-assessment"],
  },
  {
    slug: "supply-chain-attack",
    term: "Supply Chain Attack",
    letter: "S",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Instead of attacking a fortified company directly, hacking a trusted software library, npm package, or vendor update that the company installs automatically.",
    technicalDefinition:
      "A compromise targeting an upstream vendor, third-party dependency, CI/CD build pipeline, or software update mechanism to infect downstream consumers at scale.",
    realWorldExample:
      "The 2020 SolarWinds attack inserted a backdoor into an official signed software update—causing thousands of organizations to install malware themselves.",
    realWorldUseCase:
      "Mitigated using Software Bills of Materials (SBOM), lockfiles, dependency pinning, signed builds (SLSA), and auditing npm/PyPI packages.",
    examTip:
      "Typosquatting on npm/PyPI (e.g. `reqeusts` instead of `requests`) is a common open-source supply chain vector.",
    relatedSlugs: ["typosquatting", "backdoor", "digital-signature"],
  },

  // T
  {
    slug: "tokenization",
    term: "Tokenization",
    letter: "T",
    category: "Cryptography",
    level: "Beginner",
    plainEnglish:
      "Swapping sensitive data (like a 16-digit credit card number) for a meaningless random placeholder token—keeping the real card safely locked in one vault.",
    technicalDefinition:
      "A data-protection process replacing sensitive elements with non-sensitive surrogate equivalents (tokens) that have no mathematical reversibility outside a centralized secure token vault.",
    realWorldExample:
      "When you save your card on Swiggy or Zomato, the app stores a random token like `tok_9f2a8b` instead of your actual 16-digit card number.",
    realWorldUseCase:
      "Reduces PCI-DSS compliance scope across e-commerce, UPI/card networks, and healthcare records.",
    examTip:
      "Encryption can be reversed mathematically with a key; Tokenization requires looking up the token inside a secure vault.",
    relatedSlugs: ["pci-dss", "encryption", "data-exfiltration"],
  },
  {
    slug: "two-factor-authentication",
    term: "Two-Factor Authentication (2FA)",
    acronym: "2FA",
    letter: "T",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "A specific form of MFA using exactly two proofs of identity—usually your password plus a 6-digit authenticator app code or hardware tap.",
    technicalDefinition:
      "An authentication mechanism requiring two distinct factors from different categories (Knowledge, Possession, Inherence) prior to granting access.",
    realWorldExample:
      "Entering your GitHub password (Something you know) and approving the prompt in GitHub Mobile or TOTP app (Something you have).",
    realWorldUseCase:
      "Baseline minimum security control for student portals, developer accounts, email, and cloud dashboards; prefer TOTP/Passkeys over SMS 2FA (which risks SIM swapping).",
    examTip:
      "Authenticator apps (TOTP) and FIDO2 Passkeys are far safer than SMS 2FA because SMS can be intercepted via SIM swapping.",
    relatedSlugs: ["mfa", "passkeys-fido2", "smishing-and-vishing"],
  },
  {
    slug: "typosquatting",
    term: "Typosquatting",
    letter: "T",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Registering misspelled domain names or package names—like `cybrewallah.in` or `g00gle.com`—to catch people who make a quick typing mistake.",
    technicalDefinition:
      "A brand/dependency impersonation attack registering lookalike domains (often using homoglyphs or common typos) or software package names to phish users or deliver malware.",
    realWorldExample:
      "A developer accidentally types `npm install lodahs` instead of `lodash`, installing a malicious typosquatted package.",
    realWorldUseCase:
      "Defended by registering key domain variants defensively, checking package lockfiles, and using DNS/browser phishing protection.",
    examTip:
      "Lookalike Unicode characters (e.g., Cyrillic 'а' instead of Latin 'a') are called IDN Homograph Attacks.",
    relatedSlugs: ["phishing", "supply-chain-attack", "dns"],
  },

  // W
  {
    slug: "watering-hole-attack",
    term: "Watering Hole Attack",
    letter: "W",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Hacking a niche website or forum that your specific target group visits every day—like poisoning the watering hole in a jungle where animals come to drink.",
    technicalDefinition:
      "A targeted attack strategy where adversaries compromise a legitimate third-party website frequented by a specific industry or organization to infect visiting victims.",
    realWorldExample:
      "Instead of emailing a defense contractor directly, attackers hack a popular aerospace engineering news portal and serve an exploit only to visitors from the contractor's IP range.",
    realWorldUseCase:
      "Stopped by browser isolation, strict patching, EDR, and network monitoring for drive-by downloads.",
    examTip:
      "Watering Hole compromises a legitimate trusted site visited by the target—unlike Phishing which sends bait directly to the inbox.",
    relatedSlugs: ["phishing", "zero-day", "edr"],
  },
  {
    slug: "wep-wpa2-wpa3",
    term: "WEP vs WPA2 vs WPA3 (Wi-Fi Security)",
    acronym: "WPA3",
    letter: "W",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The evolution of Wi-Fi locks: WEP is completely broken in minutes, WPA2 is the long-time standard (with caveats), and WPA3 is the modern uncrackable upgrade.",
    technicalDefinition:
      "Wireless LAN encryption standards: deprecated WEP (weak RC4/24-bit IV), WPA2 (AES-CCMP, 4-way handshake), and WPA3 (SAE Simultaneous Authentication of Equals resisting offline dictionary attacks).",
    realWorldExample:
      "On WPA2, an attacker capturing the 4-way handshake can run offline password cracking against weak Wi-Fi passwords; WPA3's Dragonfly/SAE handshake blocks offline brute-forcing.",
    realWorldUseCase:
      "WPA3 (or WPA2/WPA3 Enterprise 802.1X with RADIUS) is recommended for all home, campus, and office Wi-Fi networks.",
    examTip:
      "WEP = RC4 (broken). WPA2 = AES-CCMP (4-way handshake). WPA3 = SAE (stops offline cracking + adds Forward Secrecy).",
    relatedSlugs: ["evil-twin", "aes", "brute-force-attack"],
  },
  {
    slug: "wireshark",
    term: "Wireshark",
    letter: "W",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The world's most popular free packet microscope—letting students and engineers watch every DNS, TCP, HTTP, and TLS packet live on their network.",
    technicalDefinition:
      "An open-source graphical network protocol analyzer (`tshark` CLI counterpart) that captures and decodes live or saved `.pcap` network packet frames across hundreds of protocols.",
    realWorldExample:
      "Open Wireshark, filter `tcp.port == 80` or `dns`, and immediately inspect whether an app is leaking plaintext logins or failing TLS handshakes.",
    realWorldUseCase:
      "Used daily in university networking labs, SOC malware PCAP analysis, and troubleshooting firewall/MTU drops.",
    commandSnippet: {
      label: "Useful Wireshark Display Filters",
      code: "dns || http || tls.handshake.type == 1",
    },
    examTip:
      "Capture Filter (`tcp port 443`) decides what gets recorded; Display Filter (`http.request`) filters what you view.",
    relatedSlugs: ["packet-sniffing", "tcp-3-way-handshake", "osi-model"],
  },

  // Z
  {
    slug: "zero-click-exploit",
    term: "Zero-Click Exploit",
    letter: "Z",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "An ultra-sophisticated attack that infects a phone or computer simply by receiving a silent message or image—without the victim tapping, clicking, or opening anything.",
    technicalDefinition:
      "An exploit targeting automatic parsing/rendering logic (such as iMessage image decoders or VoIP signaling) requiring zero user interaction to achieve code execution.",
    realWorldExample:
      "Spyware like Pegasus abused zero-click image/PDF parser bugs in messaging apps so merely receiving a crafted message compromised the device.",
    realWorldUseCase:
      "Why Apple Lockdown Mode, Android Memory Tagging, and automatic OS updates exist—reducing automatic media parsing attack surfaces.",
    examTip:
      "Zero-Day = unknown flaw (no patch). Zero-Click = requires zero user action (no tap/click).",
    relatedSlugs: ["zero-day", "exploit", "attack-surface"],
  },
];
