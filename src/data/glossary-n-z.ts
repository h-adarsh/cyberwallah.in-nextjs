import type { GlossaryTerm } from "../types/glossary.ts";

export const GLOSSARY_N_Z: GlossaryTerm[] = [
  // N
  {
    slug: "nat",
    term: "Network Address Translation",
    acronym: "NAT",
    letter: "N",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The router trick that lets all 10 phones and laptops in your home share a single public internet IP address.",
    technicalDefinition:
      "A Layer 3/Layer 4 router process that rewrites private source/destination IP addresses and port numbers (PAT) in packet headers as traffic crosses between a private LAN and the public internet.",
    realWorldExample:
      "Your laptop (`192.168.1.5`) and phone (`192.168.1.9`) both browse websites using your ISP's one public IP (`49.36.x.x`)—the router tracks port numbers so replies go back to the right device.",
    realWorldUseCase:
      "Used in every home Wi-Fi router, office gateway, and AWS NAT Gateway to conserve IPv4 addresses and hide internal private IP layouts.",
    examTip:
      "NAT was created mainly to save scarce IPv4 addresses, NOT as a replacement for a firewall—always pair it with proper firewall rules.",
    relatedSlugs: ["ip-address", "gateway", "router-vs-switch"],
  },
  {
    slug: "nist-csf",
    term: "NIST Cybersecurity Framework",
    acronym: "NIST CSF",
    letter: "N",
    category: "Defense & Operations",
    level: "Core Exam",
    plainEnglish:
      "A widely respected playbook from the U.S. government that organizes how any company should prepare for, detect, and recover from cyberattacks.",
    technicalDefinition:
      "A voluntary risk-management framework (NIST CSF 2.0) structured around six core functions: Govern, Identify, Protect, Detect, Respond, and Recover.",
    realWorldExample:
      "A startup CEO uses NIST CSF like a health checkup: 'Identify' lists all laptops/cloud apps, 'Protect' turns on MFA, 'Detect' watches logs, and 'Recover' tests backups.",
    realWorldUseCase:
      "Used by CISOs, auditors, and GRC teams globally to measure security maturity and align engineering teams with business risk.",
    examTip:
      "NIST CSF 2.0 added 'Govern' as the 6th core function alongside Identify, Protect, Detect, Respond, Recover.",
    relatedSlugs: ["grc", "incident-response", "cia-triad"],
  },
  {
    slug: "nmap",
    term: "Nmap (Port Scanning)",
    letter: "N",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The famous open-source 'network radar' tool that knocks on a server's doors (ports) to discover what services and versions are running.",
    technicalDefinition:
      "Network Mapper (`nmap`) is a utility for network discovery and security auditing that sends crafted TCP/UDP/ICMP probes to identify live hosts, open ports, running services, and OS fingerprints.",
    realWorldExample:
      "Before launching a new college server, an admin runs `nmap -sV myserver` and discovers port 3306 (MySQL) was accidentally left exposed to the public internet.",
    realWorldUseCase:
      "Used by sysadmins for inventory checks and by ethical hackers during authorized reconnaissance (never scan external targets without permission).",
    commandSnippet: {
      label: "Authorized local service & port discovery",
      code: "nmap -sV -Pn 192.168.1.1",
    },
    examTip:
      "`nmap -sS` performs a stealth SYN (half-open) scan that doesn't complete the full TCP 3-way handshake.",
    relatedSlugs: ["port-and-socket", "tcp-3-way-handshake", "attack-surface"],
  },

  // O
  {
    slug: "oauth-2",
    term: "OAuth 2.0",
    letter: "O",
    category: "Access & Cloud",
    level: "Intermediate",
    plainEnglish:
      "The standard behind 'Continue with Google' or letting a calendar app read your schedule without ever handing over your Google password.",
    technicalDefinition:
      "An open authorization framework (RFC 6749) enabling third-party applications to obtain limited, scoped access to a user's resources via short-lived access tokens without sharing raw credentials.",
    realWorldExample:
      "You connect a resume builder to your Google Drive: Google asks 'Allow Read-Only Drive access?' and hands the app a scoped token instead of your password.",
    realWorldUseCase:
      "Powers API integrations across Google, GitHub, Microsoft, and fintech Open Banking; paired with OpenID Connect (OIDC) when used for user sign-in.",
    examTip:
      "OAuth 2.0 is for Authorization (permissions/tokens); OpenID Connect (OIDC) sits on top of OAuth 2.0 to provide Authentication (login).",
    relatedSlugs: ["authentication-vs-authorization", "jwt", "api-security"],
  },
  {
    slug: "osi-model",
    term: "OSI 7-Layer Model",
    acronym: "OSI",
    letter: "O",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "A 7-floor conceptual map showing how data travels from the app on your screen down to electrical/Wi-Fi signals and back up on another device.",
    technicalDefinition:
      "The Open Systems Interconnection reference model standardizing network communication into seven abstraction layers: Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), and Application (7).",
    realWorldExample:
      "Sending a WhatsApp message goes from App (Layer 7) -> Encryption (Layer 6) -> TCP ports (Layer 4) -> IP routing (Layer 3) -> Wi-Fi MAC frames (Layer 2) -> Radio waves (Layer 1).",
    realWorldUseCase:
      "Used constantly in networking interviews, packet troubleshooting (Wireshark), and mapping where firewalls, switches, and WAFs operate.",
    diagramId: "osi-model",
    examTip:
      "Classic mnemonic top-down (7 to 1): 'All People Seem To Need Data Processing' (Application, Presentation, Session, Transport, Network, Data Link, Physical).",
    relatedSlugs: ["tcp-3-way-handshake", "ip-address", "mac-address"],
  },
  {
    slug: "osint",
    term: "Open-Source Intelligence",
    acronym: "OSINT",
    letter: "O",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Gathering useful security clues purely from publicly available information—search engines, public code repos, DNS records, and social media.",
    technicalDefinition:
      "The collection and analysis of publicly accessible data sources (WHOIS, certificate transparency logs, Shodan, GitHub, social profiles) for threat intelligence or authorized reconnaissance.",
    realWorldExample:
      "A defender checks public GitHub repositories and discovers a developer accidentally pushed an AWS secret key in a public commit.",
    realWorldUseCase:
      "Used by SOC teams, journalists, bug bounty hunters, and threat intelligence analysts to map exposed domains and leaked credentials.",
    examTip:
      "OSINT uses 100% public, passive information—no active probing or hacking of private servers is involved.",
    relatedSlugs: ["ethical-hacking", "threat-intelligence", "dns"],
  },
  {
    slug: "owasp-top-10",
    term: "OWASP Top 10",
    acronym: "OWASP",
    letter: "O",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "The industry's gold-standard 'Most Dangerous Web App Bugs' list that every web developer and security tester learns first.",
    technicalDefinition:
      "A regularly updated consensus awareness document by the Open Worldwide Application Security Project ranking the ten most critical web application security risks.",
    realWorldExample:
      "Before shipping a web app, developers check the OWASP Top 10 to ensure they didn't leave Broken Access Control, SQL Injection, or Security Misconfigurations.",
    realWorldUseCase:
      "Used as a baseline checklist in code reviews, penetration tests, compliance audits (PCI-DSS), and university application security courses.",
    examTip:
      "Broken Access Control sits at #1 in the modern OWASP Top 10, followed by Cryptographic Failures and Injection.",
    relatedSlugs: ["sql-injection", "cross-site-scripting", "access-control"],
  },

  // P
  {
    slug: "packet-sniffing",
    term: "Packet Sniffing",
    letter: "P",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "Capturing and inspecting the tiny data envelopes (packets) flying across a network—like using X-ray glasses on network traffic.",
    technicalDefinition:
      "The interception and logging of network traffic frames/packets passing over an interface (often in promiscuous mode) using tools like Wireshark or `tcpdump`.",
    realWorldExample:
      "A network student opens Wireshark to watch DNS lookups and the TCP 3-way handshake happen live—and sees why unencrypted HTTP passwords are dangerous.",
    realWorldUseCase:
      "Essential for network troubleshooting, malware traffic analysis in SOCs, and demonstrating why TLS encryption is mandatory everywhere.",
    examTip:
      "Encryption (HTTPS/TLS/SSH) does NOT stop packet sniffing from capturing packets—it makes the captured payload unreadable!",
    relatedSlugs: ["http-https", "mitm", "osi-model"],
  },
  {
    slug: "patch-management",
    term: "Patch Management",
    letter: "P",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Regularly updating software, phones, and servers to fix newly discovered security holes before attackers exploit them.",
    technicalDefinition:
      "The systematic process of identifying, testing, prioritizing, and deploying software updates (patches) to remediate known vulnerabilities across endpoints and infrastructure.",
    realWorldExample:
      "The WannaCry ransomware outbreak spread globally largely because organizations hadn't applied a Windows SMB patch released two months earlier.",
    realWorldUseCase:
      "Managed across fleets using automated tools (Dependabot, OS auto-updates, Intune, Ansible) prioritized by CVSS severity and active exploitation.",
    examTip:
      "Always test critical patches in staging before mass rollout so an update doesn't break production availability.",
    relatedSlugs: ["vulnerability-cve", "zero-day", "ransomware"],
  },
  {
    slug: "penetration-testing",
    term: "Penetration Testing",
    acronym: "Pentest",
    letter: "P",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "A simulated, authorized cyberattack on an app or network to measure how far a real hacker could actually get—and how to fix it.",
    technicalDefinition:
      "A structured, time-boxed security evaluation following scoping, reconnaissance, exploitation, post-exploitation, and remediation reporting phases.",
    realWorldExample:
      "A bank hires pentesters for 2 weeks; they chain an outdated API endpoint with a weak password to reach a test account, then present a remediation report.",
    realWorldUseCase:
      "Required annually by PCI-DSS, SOC 2, and enterprise security programs after major product releases.",
    examTip:
      "Know the 3 testing boxes: Black Box (zero internal info), Gray Box (partial info/test login), White Box (full source code + architecture).",
    relatedSlugs: ["ethical-hacking", "vulnerability-cve", "owasp-top-10"],
  },
  {
    slug: "phishing",
    term: "Phishing",
    letter: "P",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Fake emails, SMS texts, or lookalike login pages pretending to be a trusted brand or boss to trick you into handing over passwords or money.",
    technicalDefinition:
      "A social engineering attack delivering deceptive messages via email, SMS (smishing), or voice (vishing) to harvest credentials, authorize fraud, or deliver malware.",
    realWorldExample:
      "An urgent email from `support@paypa1-verify.in` warns your account will lock in 2 hours unless you sign in at their fake clone page.",
    realWorldUseCase:
      "Defended using email authentication (SPF, DKIM, DMARC), security awareness training, and phishing-resistant FIDO2 Passkeys.",
    examTip:
      "Phishing = mass fake emails; Spear Phishing = targeted at one specific person; Whaling = targeting CEOs/executives.",
    relatedSlugs: ["social-engineering", "mfa", "dns-spoofing"],
  },
  {
    slug: "pki",
    term: "Public Key Infrastructure",
    acronym: "PKI",
    letter: "P",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "The complete trust ecosystem—Certificate Authorities, digital certificates, and revocation lists—that lets browsers verify websites safely.",
    technicalDefinition:
      "The set of hardware, software, policies, Certificate Authorities, and X.509 standards required to create, distribute, store, validate, and revoke public-key digital certificates.",
    realWorldExample:
      "PKI is why Chrome trusts `cyberwallah.in`'s public key automatically without you ever having to call the site owner to ask for it.",
    realWorldUseCase:
      "Underpins HTTPS on the web, corporate Wi-Fi (802.1X), smartcards, VPN authentication, and encrypted government IDs.",
    examTip:
      "If a private key leaks, PKI revokes the certificate using CRL (Certificate Revocation List) or OCSP (Online Certificate Status Protocol).",
    relatedSlugs: ["certificate-authority", "x509-certificate", "asymmetric-encryption"],
  },
  {
    slug: "port-and-socket",
    term: "Port & Socket",
    letter: "P",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "If an IP address is a building's street address, a Port is the specific apartment number (like 443 for HTTPS or 22 for SSH) for each running app.",
    technicalDefinition:
      "A 16-bit logical endpoint number (0–65535) used by TCP/UDP to multiplex applications on one host; a Socket is the combined pair `IP_Address:Port`.",
    realWorldExample:
      "One server at `203.0.113.10` can host a website on port `443`, SSH admin login on port `22`, and email on port `25` at the same time.",
    realWorldUseCase:
      "Firewall rules, `netstat`/`ss` checks, and Nmap scans all inspect open ports to minimize exposed services.",
    examTip:
      "Memorize Well-Known Ports (0–1023): 20/21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP.",
    relatedSlugs: ["nmap", "firewall", "tcp-3-way-handshake"],
  },
  {
    slug: "privilege-escalation",
    term: "Privilege Escalation",
    acronym: "PrivEsc",
    letter: "P",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "When an attacker starts with a basic, low-level guest account and exploits a bug or misconfiguration to become full System Administrator (`root`).",
    technicalDefinition:
      "Exploiting OS flaws, misconfigured permissions, or credential weaknesses to gain higher access rights than originally authorized (Vertical) or access another peer's account (Horizontal).",
    realWorldExample:
      "A hacker gains a limited `www-data` web shell, notices an unsafe `sudo` rule, and elevates themselves to full Linux `root` control.",
    realWorldUseCase:
      "Prevented through Least Privilege, regular patching, `sudo` auditing, and hardened container/IAM policies.",
    examTip:
      "Vertical PrivEsc = normal user -> Admin/root. Horizontal PrivEsc = User A reading User B's account data (like IDOR).",
    relatedSlugs: ["least-privilege", "lateral-movement", "backdoor"],
  },
  {
    slug: "proxy-server",
    term: "Proxy Server (Forward vs Reverse)",
    letter: "P",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "A middleman server that makes web requests on your behalf (Forward Proxy) or protects backend servers by receiving visitor traffic first (Reverse Proxy).",
    technicalDefinition:
      "An intermediary server sitting between clients and destination servers to filter requests, cache content, mask client/server IPs, or enforce security policies.",
    realWorldExample:
      "A college campus uses a Forward Proxy to block unsafe sites and cache downloads; Cloudflare/NGINX acts as a Reverse Proxy in front of `cyberwallah.in` to hide origin server IPs.",
    realWorldUseCase:
      "Used for corporate web filtering, Burp Suite web security testing (intercepting HTTP requests), load balancing, and DDoS shielding.",
    examTip:
      "Forward Proxy protects/controls *clients* going out; Reverse Proxy protects/scales *servers* receiving traffic in.",
    relatedSlugs: ["load-balancer", "waf", "vpn"],
  },

  // Q
  {
    slug: "quarantine",
    term: "Quarantine (Malware Containment)",
    letter: "Q",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Locking a suspicious file or infected laptop in an isolated 'digital isolation room' so it cannot run or spread while you investigate.",
    technicalDefinition:
      "A defensive containment state where potentially malicious files are encrypted/permission-restricted or endpoints are network-isolated by EDR/AV to prevent execution or lateral spread.",
    realWorldExample:
      "Windows Defender catches a suspicious `.exe` inside a ZIP attachment, moves it into Quarantine so it can't execute, and lets an admin inspect or delete it safely.",
    realWorldUseCase:
      "Standard automated response in endpoint security (AV/EDR), email gateways (suspicious attachments), and NAC (Network Access Control) for unpatched laptops.",
    examTip:
      "Quarantining is safer than immediately deleting during Incident Response if you still need the sample for forensic evidence.",
    relatedSlugs: ["edr", "incident-response", "sandbox"],
  },
  {
    slug: "quantum-safe-cryptography",
    term: "Quantum-Safe Cryptography (PQC)",
    acronym: "PQC",
    letter: "Q",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "Next-generation encryption math designed so even future super-powerful quantum computers won't be able to crack today's secrets.",
    technicalDefinition:
      "Post-Quantum Cryptography encompasses cryptographic algorithms (such as lattice-based ML-KEM and ML-DSA standardized by NIST) resistant to attacks from large-scale quantum computers running Shor's algorithm.",
    realWorldExample:
      "Because 'Harvest Now, Decrypt Later' attackers save encrypted government data today hoping to crack RSA later, Chrome and Cloudflare already deploy hybrid post-quantum TLS.",
    realWorldUseCase:
      "Adopted in modern TLS 1.3 (`X25519MLKEM768`), VPNs, and long-term healthcare/banking archives.",
    examTip:
      "Quantum computers threaten RSA/ECC (asymmetric) far more severely than AES-256 or SHA-256 (symmetric/hashing).",
    relatedSlugs: ["asymmetric-encryption", "ssl-tls", "aes"],
  },

  // R
  {
    slug: "ransomware",
    term: "Ransomware",
    letter: "R",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Malware that locks up all your files with unbreakable encryption and demands money (ransom) to give you the decryption key.",
    technicalDefinition:
      "Extortion malware that encrypts victim filesystems and backups—often exfiltrating sensitive data beforehand ('double extortion')—and demands payment for decryption.",
    realWorldExample:
      "A hospital clicks a malicious attachment; overnight every workstation shows a red ransom note demanding cryptocurrency before patient scheduling systems can boot.",
    realWorldUseCase:
      "Prevented via immutable offline backups (3-2-1 rule), MFA on VPN/RDP, EDR behavioral blocking, and timely patching.",
    examTip:
      "Remember the 3-2-1 backup defense against ransomware: 3 copies, 2 media types, 1 offsite/immutable copy.",
    relatedSlugs: ["malware", "edr", "air-gap"],
  },
  {
    slug: "rbac",
    term: "Role-Based Access Control",
    acronym: "RBAC",
    letter: "R",
    category: "Access & Cloud",
    level: "Core Exam",
    plainEnglish:
      "Assigning permissions to job roles (like `Student`, `Instructor`, `Admin`) instead of configuring rights one person at a time.",
    technicalDefinition:
      "An access control model that maps permissions to organizational roles and assigns users to those roles, simplifying administration and enforcing Least Privilege.",
    realWorldExample:
      "In a college LMS, creating a `TeachingAssistant` role lets you add or remove 20 TAs in one click without manually editing 500 file permissions.",
    realWorldUseCase:
      "Standard across SaaS apps, Kubernetes RBAC, corporate Active Directory groups, and PostgreSQL/Supabase row policies.",
    examTip:
      "RBAC assigns permissions -> Roles -> Users. ABAC (Attribute-Based) adds dynamic context like time-of-day or device location.",
    relatedSlugs: ["access-control", "least-privilege", "iam"],
  },
  {
    slug: "reverse-shell",
    term: "Reverse Shell",
    letter: "R",
    category: "Threats & Attacks",
    level: "Intermediate",
    plainEnglish:
      "Instead of a hacker trying to connect inward past a firewall, the compromised server itself initiates an outbound connection back to the attacker's terminal.",
    technicalDefinition:
      "A post-exploitation session in which the target host opens an outbound network connection to a listener controlled by the operator, binding a command shell to that socket.",
    realWorldExample:
      "Firewalls block incoming connections, so after an RCE bug, the payload tells the server to connect *out* on port 443—which firewalls usually allow—giving a remote prompt.",
    realWorldUseCase:
      "Used legitimately in pentesting demos to prove remote code execution impact; defenders block it with strict outbound egress firewall rules and EDR process monitoring.",
    examTip:
      "Bind Shell = target listens, attacker connects in. Reverse Shell = attacker listens, target connects out (bypasses inbound firewalls).",
    relatedSlugs: ["command-and-control", "firewall", "backdoor"],
  },
  {
    slug: "rootkit",
    term: "Rootkit",
    letter: "R",
    category: "Threats & Attacks",
    level: "Core Exam",
    plainEnglish:
      "Stealth malware that buries itself deep inside the operating system kernel so even antivirus and Task Manager can't see it.",
    technicalDefinition:
      "A collection of malicious tools designed to maintain privileged ('root') persistence while actively hiding its processes, files, and network connections from OS inspection APIs.",
    realWorldExample:
      "A kernel-mode rootkit hooks system calls so whenever you run `ls` or `ps`, it strips its own malicious files and processes out of the output.",
    realWorldUseCase:
      "Blocked by UEFI Secure Boot, kernel driver signing, and offline forensic disk scanning rather than trusting the compromised OS itself.",
    examTip:
      "Because a rootkit lies to the OS about what's running, remediation often requires wiping and reinstalling from clean media.",
    relatedSlugs: ["backdoor", "malware", "privilege-escalation"],
  },
  {
    slug: "router-vs-switch",
    term: "Router vs Switch",
    letter: "R",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "A Switch connects devices inside the *same* local network using MAC addresses; a Router connects *different* networks together using IP addresses.",
    technicalDefinition:
      "A Switch operates primarily at OSI Layer 2 to forward Ethernet frames within a LAN using MAC tables, whereas a Router operates at Layer 3 to forward IP packets across distinct subnets and networks.",
    realWorldExample:
      "In a computer lab, 30 PCs plug into a Switch to talk fast locally; that Switch plugs into one Router that connects the lab to the rest of the campus and internet.",
    realWorldUseCase:
      "Switches segment collision domains and enforce VLANs; Routers perform NAT, BGP/OSPF routing, and perimeter ACL filtering.",
    examTip:
      "Switch = Layer 2, MAC addresses, same LAN. Router = Layer 3, IP addresses, connects different networks.",
    relatedSlugs: ["osi-model", "mac-address", "ip-address"],
  },

  // S
  {
    slug: "salting",
    term: "Salting",
    letter: "S",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "Adding a unique random sprinkle of characters to every user's password before hashing it—so two identical passwords produce completely different hashes.",
    technicalDefinition:
      "Prepending or appending a unique, cryptographically random value (a salt) per password prior to key derivation/hashing to defeat precomputed lookup and rainbow table attacks.",
    realWorldExample:
      "If Adarsh and Priya both choose `'Cyber123!'`, random salts (`x9Kp` vs `m2Qz`) ensure the database stores two totally unrelated hashes.",
    realWorldUseCase:
      "Automatically built into modern password hashing libraries (`argon2`, `bcrypt`) used in every secure login backend.",
    diagramId: "hashing-salting",
    examTip:
      "A salt does NOT need to be secret—it just needs to be unique per user and random so rainbow tables fail.",
    relatedSlugs: ["hashing", "brute-force-attack", "encryption"],
  },
  {
    slug: "sandbox",
    term: "Sandbox",
    letter: "S",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "A tightly walled-off playpen where suspicious files or untrusted code can run safely without touching your real operating system or files.",
    technicalDefinition:
      "An isolated execution environment that restricts system calls, filesystem access, and network capabilities for untrusted programs or malware analysis.",
    realWorldExample:
      "Every browser tab in Chrome runs in its own sandbox so a buggy website can't directly read files in your Documents folder; SOC analysts also detonate suspicious email attachments inside virtual sandboxes.",
    realWorldUseCase:
      "Used in web browsers, mobile OS app isolation (Android/iOS), Docker containers, and automated email malware detonation.",
    examTip:
      "Sandboxing enforces containment—even if code executes, it cannot escape its isolated boundary.",
    relatedSlugs: ["quarantine", "malware", "edr"],
  },
  {
    slug: "session-hijacking",
    term: "Session & Cookie Hijacking",
    letter: "S",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Stealing someone's active login cookie or session ID so you instantly become logged into their account without needing their password.",
    technicalDefinition:
      "An attack in which an adversary obtains or predicts a valid session token (via XSS, unencrypted sniffing, or session fixation) to impersonate an authenticated user.",
    realWorldExample:
      "If a site stores session tokens over plain HTTP or readable JS cookies, an attacker grabbing that cookie string can paste it into their own browser and take over the session.",
    realWorldUseCase:
      "Prevented with HTTPS-only (`Secure`), JavaScript-inaccessible (`HttpOnly`), `SameSite` cookie flags, and rotating session IDs on login.",
    examTip:
      "Always set the golden trio on auth cookies: `HttpOnly` (blocks JS/XSS), `Secure` (HTTPS only), and `SameSite=Lax/Strict` (blocks CSRF).",
    relatedSlugs: ["cross-site-scripting", "csrf", "http-https"],
  },
  {
    slug: "siem",
    term: "Security Information and Event Management",
    acronym: "SIEM",
    letter: "S",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "The central 'security control tower' that collects logs from every firewall, laptop, and cloud server—and spots attack patterns across them.",
    technicalDefinition:
      "A centralized platform that aggregates, normalizes, correlates, and retains security logs from diverse sources in real time to power alerting, threat hunting, and compliance.",
    realWorldExample:
      "A firewall alone just sees one blocked IP, and Active Directory sees one failed login—a SIEM correlates 50 failed logins + 1 sudden VPN login from another country at 3 AM into one critical alert.",
    realWorldUseCase:
      "Core daily tool inside every SOC (Splunk, Microsoft Sentinel, Elastic Security, Wazuh).",
    examTip:
      "SIEM = Log aggregation + correlation + alerting. SOAR adds automated playbook actions on top.",
    relatedSlugs: ["soc", "edr", "ids-vs-ips"],
  },
  {
    slug: "soc",
    term: "Security Operations Center",
    acronym: "SOC",
    letter: "S",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "The 24/7 cyber defense team and command room that monitors alerts, investigates suspicious activity, and responds to attacks.",
    technicalDefinition:
      "A centralized organizational unit combining people, processes, and technology (SIEM, EDR, SOAR, threat intel) to continuously monitor, detect, analyze, and respond to cybersecurity incidents.",
    realWorldExample:
      "Like an emergency 112/911 dispatch center for a company's digital infrastructure: Tier 1 triages alerts, Tier 2 investigates deeper, and Tier 3 hunts hidden threats.",
    realWorldUseCase:
      "Entry-level cybersecurity career launchpad (SOC Analyst Tier 1) across banks, tech companies, and Managed Security Service Providers (MSSPs).",
    examTip:
      "SOC monitors & detects continuously; Incident Response (CSIRT) executes containment & recovery during major breaches.",
    relatedSlugs: ["siem", "edr", "incident-response"],
  },
  {
    slug: "social-engineering",
    term: "Social Engineering",
    letter: "S",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Hacking humans instead of computers—using urgency, fear, greed, or fake authority to manipulate people into breaking security rules.",
    technicalDefinition:
      "Psychological manipulation techniques that exploit human trust and cognitive biases to obtain confidential information, physical access, or unauthorized actions.",
    realWorldExample:
      "A caller pretending to be 'IT Support' urges an employee to read out their 6-digit OTP 'to fix an email outage immediately'.",
    realWorldUseCase:
      "Mitigated through zero-exception verification policies, phishing drills, hardware MFA, and clear reporting channels.",
    examTip:
      "Common social engineering variants: Phishing (email), Vishing (voice), Smishing (SMS), Pretexting (fake story), Baiting (left USB), Tailgating (following through a locked door).",
    relatedSlugs: ["phishing", "mfa", "cia-triad"],
  },
  {
    slug: "sql-injection",
    term: "SQL Injection",
    acronym: "SQLi",
    letter: "S",
    category: "Web Security",
    level: "Core Exam",
    plainEnglish:
      "Typing clever database commands inside a normal website search or login box so the backend database gets tricked into leaking or deleting data.",
    technicalDefinition:
      "An injection vulnerability where untrusted user input is concatenated directly into a SQL query string rather than bound via parameterized statements, allowing attackers to alter query structure.",
    realWorldExample:
      "Typing `' OR '1'='1` in a poorly coded login form turns `WHERE user='...'` into a condition that is always true—logging in without a password.",
    realWorldUseCase:
      "Completely prevented by using Parameterized Queries / Prepared Statements (or safe ORMs like Prisma/SQLAlchemy), never string concatenation.",
    commandSnippet: {
      label: "Safe Parameterized Query (PostgreSQL / Node)",
      code: "await db.query(\"SELECT id, email FROM users WHERE email = $1\", [userInput]);",
    },
    diagramId: "sqli-defense",
    examTip:
      "The #1 defense against SQLi is Parameterized Queries (Prepared Statements)—not blacklisting the word `SELECT`.",
    relatedSlugs: ["owasp-top-10", "waf", "cross-site-scripting"],
  },
  {
    slug: "ssh",
    term: "Secure Shell",
    acronym: "SSH",
    letter: "S",
    category: "Networking",
    level: "Beginner",
    plainEnglish:
      "The encrypted remote-control terminal engineers use to safely manage Linux servers over the internet.",
    technicalDefinition:
      "A cryptographic network protocol (TCP port 22) providing secure encrypted remote command-line login, port forwarding, and file transfers (SFTP/SCP) over insecure networks.",
    realWorldExample:
      "A developer runs `ssh ubuntu@server-ip` from their Mac to deploy updates on a cloud VPS—replacing the old, unencrypted Telnet protocol.",
    realWorldUseCase:
      "Used by DevOps/cloud engineers everywhere with Ed25519 SSH keys instead of passwords, plus `scp`/`sftp` and Git over SSH.",
    examTip:
      "Telnet = Port 23 (cleartext, insecure). SSH = Port 22 (encrypted replacement).",
    relatedSlugs: ["asymmetric-encryption", "port-and-socket", "brute-force-attack"],
  },
  {
    slug: "ssl-tls",
    term: "SSL / TLS",
    acronym: "TLS",
    letter: "S",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "The cryptographic armor behind the browser padlock (`https://`) that proves you're on the real website and encrypts everything you send.",
    technicalDefinition:
      "Transport Layer Security (successor to deprecated SSL) is a cryptographic protocol providing privacy, data integrity, and endpoint authentication between communicating applications.",
    realWorldExample:
      "When you visit `cyberwallah.in`, TLS 1.3 verifies the site's certificate and negotiates an encrypted channel in milliseconds before any page data moves.",
    realWorldUseCase:
      "Secures HTTPS websites, email transport (STARTTLS), APIs, and chat apps; modern systems enforce TLS 1.2 / 1.3 and disable old SSLv3/TLS 1.0.",
    commandSnippet: {
      label: "Inspect live TLS certificate & cipher via OpenSSL",
      code: "openssl s_client -connect cyberwallah.in:443 -tls1_3",
    },
    diagramId: "tls-handshake",
    examTip:
      "All versions of SSL (SSL 2.0/3.0) are broken and deprecated—we still call them 'SSL certs' casually, but production runs TLS 1.2 or 1.3.",
    relatedSlugs: ["http-https", "certificate-authority", "key-exchange"],
  },
  {
    slug: "symmetric-encryption",
    term: "Symmetric Encryption",
    letter: "S",
    category: "Cryptography",
    level: "Core Exam",
    plainEnglish:
      "Encryption where the exact same secret key both locks (encrypts) and unlocks (decrypts) the message—like a single house key.",
    technicalDefinition:
      "A class of cryptographic algorithms (such as AES and ChaCha20) in which identical or trivially related keys are shared by both sender and receiver for encryption and decryption.",
    realWorldExample:
      "Locking a ZIP file with a password and texting your teammate that password separately so they can unzip it.",
    realWorldUseCase:
      "Handles high-speed bulk encryption in HTTPS sessions, disk encryption, database encryption, and Wi-Fi traffic.",
    diagramId: "symmetric-vs-asymmetric",
    examTip:
      "Symmetric = fast & great for big files, but struggles with Key Distribution (how to safely share the key first).",
    relatedSlugs: ["aes", "asymmetric-encryption", "encryption"],
  },

  // T
  {
    slug: "tcp-3-way-handshake",
    term: "TCP 3-Way Handshake",
    acronym: "SYN / SYN-ACK / ACK",
    letter: "T",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The polite 3-step greeting (`SYN` -> `SYN-ACK` -> `ACK`) two computers exchange to confirm both sides are ready before sending reliable data.",
    technicalDefinition:
      "The connection-establishment sequence of the Transmission Control Protocol (Layer 4) that synchronizes sequence numbers and confirms bidirectional readiness prior to data transfer.",
    realWorldExample:
      "Like a phone call: 'Hey, can you hear me?' (`SYN`) -> 'Yes I hear you, can you hear me?' (`SYN-ACK`) -> 'Yep, let's talk!' (`ACK`).",
    realWorldUseCase:
      "Happens before every HTTPS web load, SSH connection, and database query; abused in SYN Flood DDoS attacks and leveraged by Nmap stealth scans.",
    diagramId: "tcp-handshake",
    examTip:
      "TCP is connection-oriented and reliable (3-way handshake, sequence numbers, retransmissions); UDP is connectionless and fast.",
    relatedSlugs: ["udp", "ddos", "nmap"],
  },
  {
    slug: "threat-intelligence",
    term: "Threat Intelligence",
    acronym: "CTI",
    letter: "T",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "Actionable knowledge about who is attacking, what tools they're using right now, and which malicious IPs or file hashes to block before they hit you.",
    technicalDefinition:
      "Evidence-based context (Indicators of Compromise, TTPs, threat actor profiles) collected and analyzed to inform proactive detection and risk decisions.",
    realWorldExample:
      "A threat feed warns banks about a new phishing domain pattern targeting Indian UPI users, so SOC teams preemptively block those domains.",
    realWorldUseCase:
      "Shared via STIX/TAXII feeds, MISP platforms, and mapped to the MITRE ATT&CK matrix inside SIEMs.",
    examTip:
      "Know the Pyramid of Pain: Hash values & IPs are easy for attackers to change; TTPs (Tactics, Techniques, Procedures) are hardest to change.",
    relatedSlugs: ["siem", "osint", "honeypot"],
  },
  {
    slug: "trojan-horse",
    term: "Trojan Horse",
    letter: "T",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Malware disguised as a useful, harmless program—like a fake 'free Photoshop crack' or game cheat that secretly opens a backdoor.",
    technicalDefinition:
      "Malicious software masquerading as legitimate software to trick users into executing it; unlike viruses or worms, Trojans generally do not self-replicate.",
    realWorldExample:
      "A student downloads `'Free_Exam_Notes_Viewer.exe'` from a shady blog; it opens a PDF while silently installing a keylogger in the background.",
    realWorldUseCase:
      "One of the most common initial-access malware types delivered via cracked software sites and fake browser update popups.",
    examTip:
      "Unlike a Worm, a Trojan does NOT self-propagate across networks—it relies on tricking a human to run it.",
    relatedSlugs: ["malware", "backdoor", "worm"],
  },

  // U
  {
    slug: "udp",
    term: "User Datagram Protocol",
    acronym: "UDP",
    letter: "U",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "The fast, lightweight 'throw it over the fence' transport protocol that sends packets quickly without waiting for a handshake or delivery receipt.",
    technicalDefinition:
      "A connectionless Layer 4 transport protocol offering minimal header overhead and low latency without guaranteed delivery, ordering, or congestion handshakes.",
    realWorldExample:
      "In a live Zoom call or BGMI/Valorant match, if one audio/frame packet drops 200ms ago, you don't want the game pausing to resend old audio—you just want the next live frame immediately.",
    realWorldUseCase:
      "Powers DNS lookups (port 53), DHCP, VoIP video calls, online gaming, and modern HTTP/3 (QUIC).",
    examTip:
      "TCP = Reliable, ordered, slower (Web, SSH, Email). UDP = Fast, connectionless, best-effort (DNS, Video, Gaming).",
    relatedSlugs: ["tcp-3-way-handshake", "dns", "osi-model"],
  },
  {
    slug: "url-encoding",
    term: "URL Encoding & Path Traversal",
    letter: "U",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Converting special symbols into `%` codes (like `%20` for a space) so URLs stay valid—which attackers also try to abuse to sneak past basic filters.",
    technicalDefinition:
      "Percent-encoding translates reserved or unsafe ASCII/UTF-8 bytes into `%HH` hex triplets in URIs; improper decoding order can enable double-encoding or path traversal (`%2e%2e%2f`) bypasses.",
    realWorldExample:
      "A naive filter blocks `../`, so an attacker sends `%2e%2e%2f` (URL-encoded `../`) hoping the server checks the string *before* decoding it.",
    realWorldUseCase:
      "Important in web application firewalls, API parsers, and secure file-download endpoints (normalize paths before checking permissions!).",
    examTip:
      "Always canonicalize/decode user paths FIRST, then validate against an allowlist or base directory.",
    relatedSlugs: ["file-inclusion", "waf", "owasp-top-10"],
  },

  // V
  {
    slug: "vlan",
    term: "Virtual LAN",
    acronym: "VLAN",
    letter: "V",
    category: "Networking",
    level: "Core Exam",
    plainEnglish:
      "Logically splitting one physical office switch into separate isolated mini-networks—so Campus Guest Wi-Fi cannot reach the Exam Server room.",
    technicalDefinition:
      "A Layer 2 network segmentation technique (IEEE 802.1Q) that partitions a single physical switch infrastructure into multiple isolated broadcast domains.",
    realWorldExample:
      "On one campus switch, Ports 1–12 are tagged VLAN 10 (Students), Ports 13–20 are VLAN 20 (Faculty), and Ports 21–24 are VLAN 30 (CCTV)—requiring a router/firewall to talk between them.",
    realWorldUseCase:
      "Fundamental enterprise defense for network segmentation, isolating IoT cameras/printers, and limiting malware lateral movement.",
    examTip:
      "VLANs operate at Layer 2 using IEEE 802.1Q tagging and reduce broadcast domains while boosting security segmentation.",
    relatedSlugs: ["router-vs-switch", "lateral-movement", "defense-in-depth"],
  },
  {
    slug: "vpn",
    term: "Virtual Private Network",
    acronym: "VPN",
    letter: "V",
    category: "Access & Cloud",
    level: "Beginner",
    plainEnglish:
      "An encrypted private tunnel across the public internet that hides your traffic from public Wi-Fi snoops and lets remote workers reach internal company tools.",
    technicalDefinition:
      "An encrypted point-to-point or site-to-site network tunnel (using protocols like WireGuard, IPsec, or OpenVPN) encapsulating packets over untrusted networks.",
    realWorldExample:
      "Working from a railway station Wi-Fi, turning on your company VPN wraps every packet inside encryption until it reaches the office gateway safely.",
    realWorldUseCase:
      "Used for secure remote access to corporate intranets, connecting branch offices (Site-to-Site IPsec), and protecting privacy on untrusted Wi-Fi.",
    diagramId: "mitm-vs-vpn",
    examTip:
      "A consumer VPN hides your traffic from your ISP/local Wi-Fi, NOT from websites you log into (cookies & accounts still identify you).",
    relatedSlugs: ["mitm", "encryption", "zero-trust"],
  },
  {
    slug: "vulnerability-cve",
    term: "Vulnerability & CVE",
    acronym: "CVE / CVSS",
    letter: "V",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "A Vulnerability is a bug or weakness in software; a CVE is its official global 'ID card number' (like `CVE-2024-3094`) so everyone can track and patch it.",
    technicalDefinition:
      "A flaw in software, hardware, or configuration that can be exploited to compromise security, cataloged via Common Vulnerabilities and Exposures (CVE) and scored 0–10 by CVSS.",
    realWorldExample:
      "When a critical flaw like Log4Shell (`CVE-2021-44228`, CVSS 10.0) is published, security teams worldwide search that exact CVE number to patch affected Java servers.",
    realWorldUseCase:
      "Used in vulnerability scanners (Nessus, Trivy), GitHub Dependabot alerts, and patch prioritization workflows.",
    examTip:
      "Risk = Threat × Vulnerability × Impact. A CVE without an active exploit or exposure may carry lower immediate risk than a 7.5 CVE actively abused online.",
    relatedSlugs: ["exploit", "zero-day", "patch-management"],
  },

  // W
  {
    slug: "waf",
    term: "Web Application Firewall",
    acronym: "WAF",
    letter: "W",
    category: "Web Security",
    level: "Beginner",
    plainEnglish:
      "A specialized bodyguard sitting right in front of your website that inspects HTTP/HTTPS requests and blocks SQL injection, XSS, and bad bots.",
    technicalDefinition:
      "A Layer 7 application-level firewall that filters, monitors, and blocks malicious HTTP/S traffic targeting web applications and APIs.",
    realWorldExample:
      "When an automated scanner blasts `/login?id=' OR 1=1--` at your site, Cloudflare WAF spots the SQLi signature and returns `403 Forbidden` before your app server even wakes up.",
    realWorldUseCase:
      "Deployed via Cloudflare, AWS WAF, or ModSecurity as a virtual patch shield—though developers must still fix bugs in source code!",
    examTip:
      "Network Firewall filters IPs/Ports (Layers 3–4); WAF inspects HTTP payloads, cookies, and parameters (Layer 7).",
    relatedSlugs: ["firewall", "sql-injection", "cross-site-scripting"],
  },
  {
    slug: "whitelisting-vs-blacklisting",
    term: "Whitelisting vs Blacklisting (Allowlisting)",
    letter: "W",
    category: "Defense & Operations",
    level: "Beginner",
    plainEnglish:
      "Blocklisting bans known bad items ('keep these troublemakers out'); Allowlisting only permits approved items ('only people on the VIP list enter').",
    technicalDefinition:
      "Access control strategies comparing default-permit lists that deny specific known threats (blocklisting) against default-deny lists that permit only explicitly verified entities (allowlisting).",
    realWorldExample:
      "An antivirus database is a blocklist (blocks known malware hashes); a locked-down bank ATM is an allowlist (only digitally signed bank software is allowed to run).",
    realWorldUseCase:
      "Allowlisting is preferred for input validation, firewall rules (`default deny`), and critical server application control.",
    examTip:
      "Allowlisting (default-deny) is stronger against unknown/zero-day threats than blocklisting (default-allow).",
    relatedSlugs: ["least-privilege", "firewall", "zero-day"],
  },
  {
    slug: "worm",
    term: "Worm",
    letter: "W",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "Self-spreading malware that copies itself automatically from computer to computer across a network—without anyone needing to click a file.",
    technicalDefinition:
      "A standalone self-replicating malware program that actively scans networks and exploits vulnerabilities to propagate across hosts without requiring a host file or user interaction.",
    realWorldExample:
      "Once one unpatched PC on a campus LAN caught WannaCry, its worm module automatically scanned nearby PCs on TCP port 445 (SMB) and infected the whole lab in minutes.",
    realWorldUseCase:
      "Stopped by network segmentation (VLANs), disabling unnecessary SMB/RPC ports, and rapid security patching.",
    examTip:
      "Virus = needs a host file + human action to spread. Worm = standalone + self-spreads automatically across networks.",
    relatedSlugs: ["malware", "trojan-horse", "vlan"],
  },

  // X
  {
    slug: "x509-certificate",
    term: "X.509 Certificate",
    letter: "X",
    category: "Cryptography",
    level: "Intermediate",
    plainEnglish:
      "The standardized digital ID card file format that holds a website's domain name, public key, expiration date, and Certificate Authority signature.",
    technicalDefinition:
      "An ITU-T standard format defining public-key digital certificates used in TLS/SSL, S/MIME, and code signing to bind an identity to a public key.",
    realWorldExample:
      "Click the padlock icon in your browser -> 'Certificate is valid' -> you are literally inspecting the server's X.509 certificate details (Issuer, Subject Alternative Name, Validity Dates).",
    realWorldUseCase:
      "Issued automatically via ACME (Let's Encrypt) for every HTTPS domain and used in mutual TLS (mTLS) between backend microservices.",
    examTip:
      "An X.509 cert contains the *Public* Key and CA signature—never the server's Private Key!",
    relatedSlugs: ["certificate-authority", "pki", "ssl-tls"],
  },
  {
    slug: "xxe",
    term: "XML External Entity (XXE)",
    acronym: "XXE",
    letter: "X",
    category: "Web Security",
    level: "Intermediate",
    plainEnglish:
      "Tricking an app that reads XML files into opening secret local server files or making unwanted internal network requests.",
    technicalDefinition:
      "A web vulnerability occurring when an XML parser processes untrusted XML containing external Document Type Definition (DTD) entity references, enabling file disclosure or SSRF.",
    realWorldExample:
      "An SVG or DOCX upload feature parses XML with external entities enabled; an attacker embeds `SYSTEM 'file:///etc/passwd'` to leak server files.",
    realWorldUseCase:
      "Prevented by disabling DTDs and external entity resolution in XML parsers (or using JSON instead of XML for APIs).",
    examTip:
      "Fix for XXE: Disable external DTDs (`disallow-doctype-decl`) in your XML parser configuration.",
    relatedSlugs: ["file-inclusion", "owasp-top-10", "api-security"],
  },

  // Y
  {
    slug: "yara-rules",
    term: "YARA Rules",
    acronym: "YARA",
    letter: "Y",
    category: "Defense & Operations",
    level: "Intermediate",
    plainEnglish:
      "Custom 'search patterns' written by malware hunters to identify and classify specific malware families inside files or memory.",
    technicalDefinition:
      "An open-source pattern-matching tool and rule syntax ('Yet Another Recursive Acronym') allowing analysts to describe malware signatures using text strings, hex sequences, and boolean conditions.",
    realWorldExample:
      "After discovering a new ransomware sample, an analyst writes a 10-line YARA rule matching its unique ransom note string and mutex so every SOC scanner catches variants instantly.",
    realWorldUseCase:
      "Used daily in threat hunting, VirusTotal Retrohunt, EDR scanners, and Incident Response triage.",
    examTip:
      "Think of YARA as `grep` specifically supercharged for malware hunters and incident responders.",
    relatedSlugs: ["malware", "threat-intelligence", "edr"],
  },

  // Z
  {
    slug: "zero-day",
    term: "Zero-Day Vulnerability",
    acronym: "0-Day",
    letter: "Z",
    category: "Threats & Attacks",
    level: "Beginner",
    plainEnglish:
      "A brand-new software security flaw that hackers discover and exploit *before* the software maker even knows it exists—meaning zero days of patch protection.",
    technicalDefinition:
      "A previously unknown software or hardware vulnerability for which no vendor patch or signature exists at the time of discovery or active exploitation.",
    realWorldExample:
      "An attacker finds an unreported flaw in a popular browser and uses it before Google/Mozilla even gets a bug report or releases an update.",
    realWorldUseCase:
      "Because signature antivirus can't recognize an unknown zero-day yet, defenders rely on behavioral EDR, sandboxing, Least Privilege, and Zero Trust containment.",
    examTip:
      "Zero-Day Vulnerability = unknown flaw; Zero-Day Exploit = attack code using it before a patch exists.",
    relatedSlugs: ["vulnerability-cve", "exploit", "edr"],
  },
  {
    slug: "zero-trust",
    term: "Zero Trust Architecture",
    acronym: "ZTA",
    letter: "Z",
    category: "Access & Cloud",
    level: "Core Exam",
    plainEnglish:
      "Never trust any user or device automatically—even if they are sitting inside the office Wi-Fi or connected to a VPN. Always verify every request.",
    technicalDefinition:
      "A security architecture model (NIST SP 800-207) built on 'never trust, always verify,' enforcing continuous authentication, device posture checks, and micro-segmented least-privilege access per request.",
    realWorldExample:
      "Even after logging in at HQ, accessing the payroll database still verifies your MFA session, checks that your laptop disk is encrypted and patched, and grants access only to payroll—nothing else.",
    realWorldUseCase:
      "Modern cloud-first enterprise security replacing flat castle-and-moat VPN networks (Google BeyondCorp, Cloudflare Zero Trust).",
    diagramId: "zero-trust",
    examTip:
      "Zero Trust assumes breach: verify explicitly, use Least Privilege access, and segment networks so lateral movement fails.",
    relatedSlugs: ["least-privilege", "mfa", "lateral-movement"],
  },
];
