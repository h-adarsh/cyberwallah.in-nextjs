export interface SecurityStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface SecurityMnemonic {
  title: string;
  phrase: string;
  breakdown: string;
}

export interface SecurityBeginnerSection {
  module: 1 | 2 | 3;
  slug: string;
  number: string;
  badge: string;
  title: string;
  cardSummary: string;
  image: string;
  imageAlt: string;
  intro: string;
  steps: SecurityStep[];
  mnemonic?: SecurityMnemonic;
  securityTakeaway: string;
  deepDiveHref: string;
  deepDiveLabel: string;
}

export interface SecurityModuleGroup {
  id: "module-1" | "module-2" | "module-3";
  moduleNumber: 1 | 2 | 3;
  badge: string;
  title: string;
  subtitle: string;
  lessonBadge: string;
  sections: SecurityBeginnerSection[];
}

export const SECURITY_HERO_META = {
  badge: "CYBERWALLAH SECURITY BASICS · 3 MODULES · 18 VISUAL LESSONS",
  title: "Security Basics for Beginners",
  subtitle:
    "Master cybersecurity from first principles in plain English—covering foundations (CIA Triad, hashing, phishing, malware), practical defense (Defense in Depth, 3-2-1 backups, patching, 2FA, Zero Trust), and everyday app, browser & cloud safety.",
};

export const SECURITY_MODULE_1_SECTIONS: SecurityBeginnerSection[] = [
  {
    module: 1,
    slug: "cia-triad",
    number: "1.1",
    badge: "SECTION 1.1",
    title: "The CIA Triad",
    cardSummary:
      "Learn the three golden rules behind every security tool, policy, and defense: Confidentiality, Integrity, and Availability.",
    image: "/images/security-basics/cia-triad.webp",
    imageAlt:
      "Beginner illustration showing the three pillars of the CIA Triad: Confidentiality as a locked safe, Integrity as a verified seal, and Availability as healthy online servers",
    intro:
      "Every single cybersecurity rule in the world boils down to protecting three simple things: keeping secrets private, keeping data honest, and keeping systems running when people need them.",
    steps: [
      {
        stepNumber: 1,
        title: "Confidentiality (Keep It Secret)",
        description:
          "Only the right people can read private data—like your messages, passwords, and medical records. Tools: encryption and passwords.",
      },
      {
        stepNumber: 2,
        title: "Integrity (Keep It Honest)",
        description:
          "Make sure nobody secretly alters your data on the way—for example, changing a ₹500 bank transfer to ₹50,000. Tools: hashing and digital signatures.",
      },
      {
        stepNumber: 3,
        title: "Availability (Keep It Up)",
        description:
          "Systems and websites must actually work when real users need them. Tools: backups and DDoS protection.",
      },
      {
        stepNumber: 4,
        title: "How Attacks Break Them",
        description:
          "Spying breaks C (Confidentiality), tampering breaks I (Integrity), and crashing a website with a DDoS flood breaks A (Availability).",
      },
    ],
    mnemonic: {
      title: "The CIA Triad",
      phrase: "C = Conceal · I = Intact · A = Accessible",
      breakdown:
        "Conceal secrets from spies, keep data intact from edits, and keep apps accessible to users.",
    },
    securityTakeaway:
      "Whenever you study a new attack, ask one quick question: Did it break Confidentiality, Integrity, or Availability?",
    deepDiveHref: "/dictionary/cia-triad",
    deepDiveLabel: "A–Z Dictionary: CIA Triad",
  },
  {
    module: 1,
    slug: "encoding-hashing-encryption",
    number: "1.2",
    badge: "SECTION 1.2",
    title: "Encoding vs. Hashing vs. Encryption",
    cardSummary:
      "Stop confusing these three! See why Encoding is for format, Hashing is one-way fingerprints, and Encryption uses a key.",
    image: "/images/security-basics/encoding-hashing-encryption.webp",
    imageAlt:
      "Beginner three-way comparison illustration separating reversible Encoding (format translator), one-way Hashing (digital fingerprint), and key-based Encryption (padlocked box)",
    intro:
      "Beginners often mix up Encoding, Hashing, and Encryption because all three turn readable text into weird characters. The secret is remembering why each one exists and whether you can reverse it.",
    steps: [
      {
        stepNumber: 1,
        title: "Encoding (Format Only — No Secret)",
        description:
          "Turns data into another format so computers can send it cleanly (like Base64). Anyone can reverse it instantly—no key needed.",
      },
      {
        stepNumber: 2,
        title: "Hashing (One-Way Fingerprint)",
        description:
          "Turns a password or file into a fixed scrambled code. You cannot turn a hash back into the original password!",
      },
      {
        stepNumber: 3,
        title: "Encryption (Two-Way Secret Lock)",
        description:
          "Scrambles a message with a key so only someone holding the matching key can unlock and read it again.",
      },
      {
        stepNumber: 4,
        title: "Why Websites Hash Passwords",
        description:
          "Even if a hacker steals a site's database, they only see one-way password hashes instead of your real passwords.",
      },
    ],
    mnemonic: {
      title: "Encode vs. Hash vs. Encrypt",
      phrase: "Encode to Share · Hash to Check · Encrypt to Hide",
      breakdown:
        "Encoding has no key, Hashing is one-way forever, and Encryption locks with a key.",
    },
    securityTakeaway:
      "Never use Base64 encoding to 'hide' passwords or API keys—it's just a disguise, not a lock.",
    deepDiveHref: "/dictionary/hashing",
    deepDiveLabel: "A–Z Dictionary: Hashing",
  },
  {
    module: 1,
    slug: "phishing-social-engineering",
    number: "1.3",
    badge: "SECTION 1.3",
    title: "Phishing & Social Engineering",
    cardSummary:
      "See why attackers trick humans with urgent fake emails and lookalike links instead of breaking tough firewalls.",
    image: "/images/security-basics/phishing-social-engineering.webp",
    imageAlt:
      "Beginner illustration of a sneaky phishing hook baiting an urgent message box with a lookalike paypa1.com link while a smart shield checks the sender",
    intro:
      "Why spend months trying to break through a strong firewall when you can just send one convincing email asking someone for their password? That's social engineering—hacking human trust.",
    steps: [
      {
        stepNumber: 1,
        title: "The Bait (Urgency & Fear)",
        description:
          'Scammers create panic—like "Your account will be closed in 10 minutes!"—so you click before thinking.',
      },
      {
        stepNumber: 2,
        title: "Lookalike Links",
        description:
          "A fake email pretends to be your bank or college, using tricky spelling like paypa1.com instead of paypal.com.",
      },
      {
        stepNumber: 3,
        title: "Different Flavors",
        description:
          "Phishing happens via email, Smishing via SMS texts, and Vishing via fake phone calls.",
      },
      {
        stepNumber: 4,
        title: "How to Spot & Stop It",
        description:
          "Slow down, check the real sender address, never share OTPs, and go directly to the official website yourself.",
      },
    ],
    mnemonic: {
      title: "The 3 Phishing Flavors",
      phrase: "Phishing = Email · Smishing = SMS · Vishing = Voice Call",
      breakdown:
        "Different delivery apps, same trick—pause whenever a message demands urgent action.",
    },
    securityTakeaway:
      "Even the best antivirus cannot protect you if you voluntarily type your password into a fake website.",
    deepDiveHref: "/dictionary/phishing",
    deepDiveLabel: "A–Z Dictionary: Phishing",
  },
  {
    module: 1,
    slug: "malware-types",
    number: "1.4",
    badge: "SECTION 1.4",
    title: "Types of Malware",
    cardSummary:
      "Meet the four classic digital troublemakers—Viruses, Worms, Trojans, and Ransomware—and how each one spreads.",
    image: "/images/security-basics/malware-types.webp",
    imageAlt:
      "Beginner four-character illustration comparing a Virus hiding in a file, a Worm spreading across cables alone, a Trojan fake gift box, and Ransomware locking files",
    intro:
      "Malware is short for 'malicious software'—any program built to harm, spy on, or lock up a computer. Knowing how each type spreads makes it much easier to avoid.",
    steps: [
      {
        stepNumber: 1,
        title: "Virus (Needs a Host)",
        description:
          "Hides inside a real file or app and only wakes up when you open or run it.",
      },
      {
        stepNumber: 2,
        title: "Worm (Spreads Alone)",
        description:
          "Travels across networks from computer to computer all by itself without needing anyone to click a file.",
      },
      {
        stepNumber: 3,
        title: "Trojan (Fake Gift)",
        description:
          "Pretends to be something fun or useful (like a free game or cracked app), while secretly running bad code in the background.",
      },
      {
        stepNumber: 4,
        title: "Ransomware (Digital Kidnapper)",
        description:
          "Locks all your photos and files with encryption and demands money to give you the unlock key.",
      },
    ],
    mnemonic: {
      title: "Virus vs. Worm vs. Trojan",
      phrase:
        "Virus = Click Me · Worm = Spreads Free · Trojan = Fake Gift · Ransom = Lock Files",
      breakdown:
        "Viruses need you to open them, worms crawl alone, trojans wear disguises, and ransomware locks your files.",
    },
    securityTakeaway:
      "Regular offline backups are the #1 cure for Ransomware—if your files are safely copied elsewhere, you never have to pay.",
    deepDiveHref: "/dictionary/ransomware",
    deepDiveLabel: "A–Z Dictionary: Ransomware",
  },
  {
    module: 1,
    slug: "authn-vs-authz",
    number: "1.5",
    badge: "SECTION 1.5",
    title: "Authentication vs. Authorization",
    cardSummary:
      "Understand the difference between proving who you are (AuthN) and deciding what you are allowed to touch (AuthZ).",
    image: "/images/security-basics/authn-vs-authz.webp",
    imageAlt:
      "Beginner comparison illustration showing AuthN checking an ID badge and 2FA code at the front desk, then AuthZ unlocking only the Student room while blocking Admin",
    intro:
      "Every login system asks two separate questions in order: First, who are you? (Authentication). Second, what are you allowed to do inside? (Authorization).",
    steps: [
      {
        stepNumber: 1,
        title: "AuthN (Who Are You?)",
        description:
          "Proving your identity using something you know (password), have (phone/2FA code), or are (fingerprint/face).",
      },
      {
        stepNumber: 2,
        title: "2FA / MFA (Extra Safety Net)",
        description:
          "Even if someone steals your password, they still can't get in without your second proof (like an authenticator app code).",
      },
      {
        stepNumber: 3,
        title: "AuthZ (What Can You Do?)",
        description:
          "Checking your role and permissions—a regular student can view grades, while only an admin can edit them.",
      },
      {
        stepNumber: 4,
        title: "Principle of Least Privilege",
        description:
          "Every user and app should only get the exact permissions they need—nothing extra.",
      },
    ],
    mnemonic: {
      title: "AuthN vs. AuthZ",
      phrase: "AuthN = Identity (Name) · AuthZ = Access (Zone)",
      breakdown:
        "N is for verifying your Name; Z is for which Zones and doors you're allowed to enter.",
    },
    securityTakeaway:
      "Skipping proper AuthZ checks causes Broken Access Control—the #1 web risk in OWASP Top 10, where a normal user peeks at someone else's data.",
    deepDiveHref: "/owasp",
    deepDiveLabel: "Explore OWASP Top 10 & Broken Access Control",
  },
  {
    module: 1,
    slug: "cwe-cve-cvss",
    number: "1.6",
    badge: "SECTION 1.6",
    title: "CWE, CVE & CVSS",
    cardSummary:
      "Learn the simple naming and scoring system security teams use to talk about software bugs without confusion.",
    image: "/images/security-basics/cwe-cve-cvss.webp",
    imageAlt:
      "Beginner three-part illustration explaining CWE as the flaw category (CWE-89), CVE as a specific bug ID card (CVE-2026-1234), and CVSS as a 0-to-10 danger meter",
    intro:
      "When researchers discover a new security bug, the whole world needs one shared label to describe what kind of flaw it is, which exact app has it, and how scary it is.",
    steps: [
      {
        stepNumber: 1,
        title: "CWE (The Bug Type)",
        description:
          "Describes the category of mistake in general (for example, CWE-89 means SQL Injection). Think of it as the disease name.",
      },
      {
        stepNumber: 2,
        title: "CVE (The Specific Case)",
        description:
          "A unique ID card given to one real-world bug in a specific product and version (like CVE-2026-1234).",
      },
      {
        stepNumber: 3,
        title: "CVSS (The Danger Score)",
        description:
          "Rates how serious a bug is from 0.0 (None) to 10.0 (Critical) so defenders know what to patch first.",
      },
      {
        stepNumber: 4,
        title: "Putting Them Together",
        description:
          'A security alert reads: "We found CVE-2026-1234 (a CWE-89 SQL Injection) scoring 9.8 Critical—patch it now!"',
      },
    ],
    mnemonic: {
      title: "CWE vs. CVE vs. CVSS",
      phrase:
        "CWE = Weakness Type · CVE = Exact Bug ID · CVSS = Severity Score",
      breakdown:
        "W for Weakness class, E for Exact event, SS for Severity Score (0–10).",
    },
    securityTakeaway:
      "When companies have 50 bugs to fix, CVSS scores help them fix the 9.0+ Critical doors first before fixing minor 2.0 ones.",
    deepDiveHref: "/cases",
    deepDiveLabel: "Explore Real-World Breach Case Studies",
  },
];

export const SECURITY_MODULE_2_SECTIONS: SecurityBeginnerSection[] = [
  {
    module: 2,
    slug: "defense-in-depth",
    number: "2.1",
    badge: "SECTION 2.1",
    title: "Defense in Depth",
    cardSummary:
      "Learn why smart defenders never rely on just one lock—layering firewalls, passwords, updates, and encryption together.",
    image: "/images/security-basics/defense-in-depth.webp",
    imageAlt:
      "Beginner castle illustration showing four layered rings of Defense in Depth around your data: Firewall, Passwords and 2FA, Updates and Antivirus, and Encryption and Backups",
    intro:
      "A castle doesn't rely on one wooden door. It has a moat, thick walls, guards, and a locked treasure vault inside. In cybersecurity, stacking multiple protections like that is called Defense in Depth.",
    steps: [
      {
        stepNumber: 1,
        title: "Layer 1 — Network Gate (Firewall)",
        description:
          "Blocks unwanted traffic and unused ports before it ever reaches your apps.",
      },
      {
        stepNumber: 2,
        title: "Layer 2 — Identity Check (Passwords & 2FA)",
        description:
          "Proves who you are so stolen passwords alone aren't enough.",
      },
      {
        stepNumber: 3,
        title: "Layer 3 — Device Hygiene (Updates & Antivirus)",
        description:
          "Keeps laptops and phones patched against known bugs and malware.",
      },
      {
        stepNumber: 4,
        title: "Layer 4 — Data Protection (Encryption & Backups)",
        description:
          "Even if someone breaks all the way inside, they only find locked files—and you still have clean copies.",
      },
    ],
    mnemonic: {
      title: "Defense in Depth",
      phrase: "Layer Like an Onion (or Castle)",
      breakdown:
        "Never bet everything on one single lock—if one layer fails, the next one catches the attack.",
    },
    securityTakeaway:
      "Attackers only need to slip past weak spots; Defense in Depth forces them to break through many strong locks in a row.",
    deepDiveHref: "/dictionary/defense-in-depth",
    deepDiveLabel: "A–Z Dictionary: Defense in Depth",
  },
  {
    module: 2,
    slug: "backups-3-2-1-rule",
    number: "2.2",
    badge: "SECTION 2.2",
    title: "The 3-2-1 Backup Rule",
    cardSummary:
      "Discover the simple 3-2-1 formula that keeps your photos, schoolwork, and company files safe from crashes and ransomware.",
    image: "/images/security-basics/backups-3-2-1-rule.webp",
    imageAlt:
      "Beginner three-card illustration of the 3-2-1 Backup Rule: 3 Total Copies, 2 Storage Types, and 1 Offsite or Offline safe copy",
    intro:
      "Laptops break, phones get lost, and ransomware locks files. The 3-2-1 backup rule is the easiest habit in the world to make sure you never lose important data.",
    steps: [
      {
        stepNumber: 1,
        title: "3 Total Copies",
        description:
          "Keep your original working file plus at least two backup copies.",
      },
      {
        stepNumber: 2,
        title: "2 Different Storage Types",
        description:
          "Don't put everything on one laptop—mix storage like a laptop + external hard drive, or phone + cloud drive.",
      },
      {
        stepNumber: 3,
        title: "1 Offsite / Offline Copy",
        description:
          "Keep one copy disconnected from your Wi-Fi or stored in another location (like cloud backup or a drive kept in a drawer).",
      },
      {
        stepNumber: 4,
        title: "Test Your Backups",
        description:
          "A backup you never tried opening might be empty—check it once in a while!",
      },
    ],
    mnemonic: {
      title: "The 3-2-1 Rule",
      phrase: "3 Copies · 2 Places · 1 Offsite",
      breakdown:
        "Three copies total, on two different devices/services, with one safely away from your main computer.",
    },
    securityTakeaway:
      "If ransomware locks your laptop today, a disconnected 3-2-1 backup lets you wipe the device and restore everything safely for free.",
    deepDiveHref: "/dictionary/ransomware",
    deepDiveLabel: "A–Z Dictionary: Ransomware & Backup Recovery",
  },
  {
    module: 2,
    slug: "updates-and-patching",
    number: "2.3",
    badge: "SECTION 2.3",
    title: "Updates & Patching",
    cardSummary:
      "Understand why those 'Restart to Update' popups aren't annoying interruptions—they're patches sealing real hacker doors.",
    image: "/images/security-basics/updates-and-patching.webp",
    imageAlt:
      "Beginner three-step story showing a software bug found, an automatic patch update arriving to seal the crack, and a sparkling laptop with auto-updates enabled",
    intro:
      "Every piece of software—Windows, macOS, Android, Chrome, or your Wi-Fi router—has bugs. When developers find a dangerous security bug, they release a fix called a patch.",
    steps: [
      {
        stepNumber: 1,
        title: "A Bug Is Found",
        description:
          "A researcher or company discovers a hidden crack inside an app or operating system.",
      },
      {
        stepNumber: 2,
        title: "The Patch Is Built",
        description:
          "Developers write a small fix to seal that crack and push it out as an update.",
      },
      {
        stepNumber: 3,
        title: "Attackers Race You",
        description:
          "Once a patch is public, hackers inspect it to target people who haven't updated yet.",
      },
      {
        stepNumber: 4,
        title: "Auto-Updates Save Time",
        description:
          "Turning on automatic updates for your browser, phone, and laptop closes most doors while you sleep.",
      },
    ],
    mnemonic: {
      title: "What Is a Patch?",
      phrase: "Update Early = Seal the Door",
      breakdown:
        "Every delayed update leaves a known, publicly advertised crack open on your device.",
    },
    securityTakeaway:
      "Most real-world breaches don't use fancy movie-style zero-days—they exploit old, unpatched software that had a fix available for months.",
    deepDiveHref: "/dictionary/patch-management",
    deepDiveLabel: "A–Z Dictionary: Patch Management",
  },
  {
    module: 2,
    slug: "password-managers-2fa",
    number: "2.4",
    badge: "SECTION 2.4",
    title: "Password Managers & 2FA",
    cardSummary:
      "Stop reusing one password everywhere—see how a password manager and 2FA protect every account effortlessly.",
    image: "/images/security-basics/password-managers-2fa.webp",
    imageAlt:
      "Beginner illustration showing one strong passphrase unlocking a blue password vault sending unique random keys to apps while a 2FA app shield blocks thieves",
    intro:
      "Humans can't memorize 50 different random passwords, so we reuse the same one—and when one small website gets hacked, thieves try that exact password on your email and bank.",
    steps: [
      {
        stepNumber: 1,
        title: "One Strong Master Passphrase",
        description:
          "Remember one long, fun phrase (like 4 random words) to unlock your encrypted password manager vault.",
      },
      {
        stepNumber: 2,
        title: "Unique Passwords Everywhere",
        description:
          "Let the password manager create and remember a totally different 16-character password for every single site.",
      },
      {
        stepNumber: 3,
        title: "Turn On 2FA (Two-Factor Authentication)",
        description:
          "Add a second proof—like a 6-digit authenticator app code—so a stolen password alone can't open your account.",
      },
      {
        stepNumber: 4,
        title: "Authenticator App Over SMS",
        description:
          "App codes (or passkeys) are even safer than text-message OTPs because SIM-swap scammers can't intercept them.",
      },
    ],
    mnemonic: {
      title: "Password Safety",
      phrase: "1 Vault + Unique Keys + 2FA Lock",
      breakdown:
        "One strong passphrase unlocks your vault, every site gets its own password, and 2FA guards the door.",
    },
    securityTakeaway:
      "Enabling 2FA on your primary email account stops the vast majority of automated account-takeover attacks.",
    deepDiveHref: "/dictionary/mfa",
    deepDiveLabel: "A–Z Dictionary: Multi-Factor Authentication (MFA)",
  },
  {
    module: 2,
    slug: "zero-trust-basics",
    number: "2.5",
    badge: "SECTION 2.5",
    title: "Zero Trust Basics",
    cardSummary:
      "Learn the modern security mindset replacing old 'inside = safe' office networks: Never Trust, Always Verify.",
    image: "/images/security-basics/zero-trust-basics.webp",
    imageAlt:
      "Beginner split illustration comparing an old castle open inside with Zero Trust checking ID, device health, and permissions at every single door",
    intro:
      "Old networks worked like a castle: hard on the outside, soft on the inside. Once someone got past the front gate, they could wander anywhere. Zero Trust flips that rule completely.",
    steps: [
      {
        stepNumber: 1,
        title: "Never Trust by Location",
        description:
          "Being on the office Wi-Fi doesn't automatically make a device safe or trustworthy.",
      },
      {
        stepNumber: 2,
        title: "Verify Every Single Request",
        description:
          "Check who the user is (AuthN), what device they're using, and whether the device is updated and healthy.",
      },
      {
        stepNumber: 3,
        title: "Least Privilege Only",
        description:
          "Give each person access only to the exact app or file they need for their job—not the whole building.",
      },
      {
        stepNumber: 4,
        title: "Limit the Blast Radius",
        description:
          "If one account gets compromised, the attacker is stuck in one tiny room instead of taking over everything.",
      },
    ],
    mnemonic: {
      title: "Zero Trust Motto",
      phrase: "Never Trust, Always Verify",
      breakdown:
        "Verify identity, device health, and exact permissions at every door—even inside your own network.",
    },
    securityTakeaway:
      "Zero Trust protects modern remote work and cloud apps where employees log in from homes, cafes, and phones around the world.",
    deepDiveHref: "/dictionary/zero-trust",
    deepDiveLabel: "A–Z Dictionary: Zero Trust Architecture",
  },
  {
    module: 2,
    slug: "incident-response-steps",
    number: "2.6",
    badge: "SECTION 2.6",
    title: "Incident Response: What to Do If You Get Hacked",
    cardSummary:
      "Follow the 5 calm steps defenders use when an account is compromised or a device gets infected with malware.",
    image: "/images/security-basics/incident-response-steps.webp",
    imageAlt:
      "Beginner five-step stepping-stone illustration for Incident Response: Spot and Pause, Disconnect, Clean, Restore, and Learn",
    intro:
      "Mistakes happen to everyone—even experienced engineers click a bad link once in a while. What matters most is knowing the calm, step-by-step playbook to stop the damage fast.",
    steps: [
      {
        stepNumber: 1,
        title: "Spot & Pause (Identification)",
        description:
          "Notice warning signs like strange login alerts, slow popups, or locked files—don't ignore them.",
      },
      {
        stepNumber: 2,
        title: "Disconnect Fast (Containment)",
        description:
          "Turn off Wi-Fi or unplug the network cable so malware can't spread to other devices, and lock down affected accounts.",
      },
      {
        stepNumber: 3,
        title: "Clean It Out (Eradication)",
        description:
          "Run a trusted antivirus scan, remove sketchy apps, and change passwords from a different clean device.",
      },
      {
        stepNumber: 4,
        title: "Restore & Learn (Recovery & Lessons)",
        description:
          "Bring back clean files from your 3-2-1 backup, turn on 2FA, and note what happened so you're stronger next time.",
      },
    ],
    mnemonic: {
      title: "5-Step Response Playbook",
      phrase: "Spot → Disconnect → Clean → Restore → Learn",
      breakdown:
        "Calmly isolate the problem first, clean it from a safe device, restore backups, and improve your defenses.",
    },
    securityTakeaway:
      "The first 15 minutes after spotting a hack matter most—disconnecting early and securing your email account stops small mistakes from turning into big breaches.",
    deepDiveHref: "/dictionary/incident-response",
    deepDiveLabel: "A–Z Dictionary: Incident Response",
  },
];

export const SECURITY_MODULE_3_SECTIONS: SecurityBeginnerSection[] = [
  {
    module: 3,
    slug: "sessions-vs-tokens-jwt",
    number: "3.1",
    badge: "SECTION 3.1",
    title: "Sessions vs. Tokens / JWT",
    cardSummary:
      "See the two ways modern websites and mobile apps remember you after login: server-side Sessions vs. signed Tokens (JWT).",
    image: "/images/security-basics/sessions-vs-tokens-jwt.webp",
    imageAlt:
      "Beginner comparison illustration showing server-side Sessions as a coat-check ticket stored in a database versus JWT Tokens as a signed VIP passport badge",
    intro:
      "Once you log in, apps don't ask for your password on every single click. Instead, they give you a temporary pass using one of two methods: a Session or a Token (JWT).",
    steps: [
      {
        stepNumber: 1,
        title: "Session (Coat-Check Ticket)",
        description:
          "The server saves your login info in its own database and hands your browser a random ticket ID inside a cookie.",
      },
      {
        stepNumber: 2,
        title: "Token / JWT (Signed VIP Pass)",
        description:
          "The server hands your app a tiny signed badge containing your user ID and role. Any server with the matching secret key can verify it instantly.",
      },
      {
        stepNumber: 3,
        title: "Where Each Shines",
        description:
          "Sessions are easy to cancel immediately (great for banking websites); JWT tokens are super fast across mobile apps and multiple servers.",
      },
      {
        stepNumber: 4,
        title: "Expiration Matters",
        description:
          "Both passes should expire automatically after a short time so a stolen pass doesn't work forever.",
      },
    ],
    mnemonic: {
      title: "Sessions vs. Tokens",
      phrase: "Session = Server Remembers · Token = You Carry the Pass",
      breakdown:
        "Sessions look up a ticket ID on the server; JWTs carry a signed mini-passport inside every request.",
    },
    securityTakeaway:
      "Anyone who steals a valid session cookie or JWT token can pretend to be you until it expires or gets revoked.",
    deepDiveHref: "/dictionary/jwt",
    deepDiveLabel: "A–Z Dictionary: JSON Web Token (JWT)",
  },
  {
    module: 3,
    slug: "permissions-and-roles",
    number: "3.2",
    badge: "SECTION 3.2",
    title: "Permissions & Roles: Least Privilege",
    cardSummary:
      "Learn how Role-Based Access Control (RBAC) ensures students, teachers, and admins only see the buttons they actually need.",
    image: "/images/security-basics/permissions-and-roles.webp",
    imageAlt:
      "Beginner illustration of Role-Based Access Control showing Student, Teacher, and Admin keycards opening only the doors matching Least Privilege",
    intro:
      "Imagine handing every visitor to a school the master key to the principal's office. That would be chaos! Apps prevent that by grouping users into Roles with specific Permissions.",
    steps: [
      {
        stepNumber: 1,
        title: "What Is a Role?",
        description:
          "A label for what someone does—like Student, Teacher, Editor, or Admin.",
      },
      {
        stepNumber: 2,
        title: "What Is a Permission?",
        description:
          "A specific action allowed—like view grades, edit grades, or delete user.",
      },
      {
        stepNumber: 3,
        title: "Least Privilege Rule",
        description:
          "Every user and app should start with zero access and receive only the minimum permissions needed to finish their task.",
      },
      {
        stepNumber: 4,
        title: "Why It Limits Damage",
        description:
          "If a regular student's account gets hacked, the attacker can't delete the whole school database.",
      },
    ],
    mnemonic: {
      title: "Least Privilege",
      phrase: "Only the Keys You Need, Nothing More",
      breakdown:
        "Group users into Roles (RBAC) and always keep Admin keys strictly limited.",
    },
    securityTakeaway:
      "Giving everyone 'Admin' just to make setup faster is one of the most common—and costliest—security mistakes in real companies.",
    deepDiveHref: "/dictionary/rbac",
    deepDiveLabel: "A–Z Dictionary: Role-Based Access Control (RBAC)",
  },
  {
    module: 3,
    slug: "safe-browsing-basics",
    number: "3.3",
    badge: "SECTION 3.3",
    title: "Safe Browsing Basics",
    cardSummary:
      "Understand browser security warnings, sneaky fake popups, and why installing too many extensions creates hidden risks.",
    image: "/images/security-basics/safe-browsing-basics.webp",
    imageAlt:
      "Beginner browser safety illustration showing red deceptive site warning alerts, fake scare popups blocked, and audited browser extensions",
    intro:
      "Your web browser (Chrome, Firefox, Safari, Edge) is the app you use most every day—and it already has built-in bodyguards designed to warn you before you hit a dangerous page.",
    steps: [
      {
        stepNumber: 1,
        title: "Respect Warning Screens",
        description:
          'If your browser shows a bright red "Deceptive site ahead" or "Not Secure" warning, close the tab instead of clicking through.',
      },
      {
        stepNumber: 2,
        title: "Ignore Fake Scare Popups",
        description:
          'Flashing boxes claiming "Your PC has 5 viruses! Call now!" are ads trying to panic you—real antivirus software doesn\'t live in random browser popups.',
      },
      {
        stepNumber: 3,
        title: "Be Picky With Extensions",
        description:
          "Every browser extension can often read the websites you visit. Only install ones you truly need from trusted developers.",
      },
      {
        stepNumber: 4,
        title: "Keep Your Browser Updated",
        description:
          "Browser updates silently patch newly discovered bugs every few weeks.",
      },
    ],
    mnemonic: {
      title: "Safe Browsing",
      phrase: "Read Warnings · Skip Popups · Trim Extensions",
      breakdown:
        "Trust your browser's red alerts, close scary ads, and remove extensions you no longer use.",
    },
    securityTakeaway:
      "A single malicious browser extension can quietly copy passwords, cookies, and web history straight from your open tabs.",
    deepDiveHref: "/dictionary/cookies-security-flags",
    deepDiveLabel: "A–Z Dictionary: Cookies & Browser Flags",
  },
  {
    module: 3,
    slug: "email-safety-spf-dkim-dmarc",
    number: "3.4",
    badge: "SECTION 3.4",
    title: "Email Safety: SPF, DKIM & DMARC",
    cardSummary:
      "Learn in plain English how email providers check whether a message really came from your bank—or a scammer in disguise.",
    image: "/images/security-basics/email-safety-spf-dkim-dmarc.webp",
    imageAlt:
      "Beginner three-step email authentication illustration showing SPF sender check, DKIM wax seal signature, and DMARC inbox gatekeeper",
    intro:
      "Anyone on the internet can write a fake 'From:' address on an email, just like writing someone else's return address on a paper envelope. SPF, DKIM, and DMARC are the three ID checks email servers use to stop fakes.",
    steps: [
      {
        stepNumber: 1,
        title: "SPF (Allowed Sender List)",
        description:
          "Checks if the email came from an approved server listed by the real company.",
      },
      {
        stepNumber: 2,
        title: "DKIM (Tamper-Proof Wax Seal)",
        description:
          "Adds a hidden digital signature proving the email wasn't secretly changed on the way.",
      },
      {
        stepNumber: 3,
        title: "DMARC (The Final Rule)",
        description:
          "Tells your inbox what to do if SPF and DKIM fail—let it in, send it to Spam, or block it completely.",
      },
      {
        stepNumber: 4,
        title: "Still Stay Alert",
        description:
          "Even emails that pass all three checks can be dangerous if a real account got hacked!",
      },
    ],
    mnemonic: {
      title: "SPF · DKIM · DMARC",
      phrase: "SPF = Sender Truck · DKIM = Wax Seal · DMARC = Gatekeeper",
      breakdown:
        "Check where it came from, verify it wasn't altered, then decide Inbox vs. Spam/Block.",
    },
    securityTakeaway:
      "These three checks are the main reason most obvious fake bank and brand-impersonation emails land straight in your Spam folder.",
    deepDiveHref: "/learn/major-dns-records-and-security",
    deepDiveLabel: "Lesson 2.4: Major DNS Records & SPF/DKIM/DMARC",
  },
  {
    module: 3,
    slug: "cloud-and-data-privacy",
    number: "3.5",
    badge: "SECTION 3.5",
    title: "Cloud & Data Privacy Basics",
    cardSummary:
      "Understand what 'the cloud' actually is, the Shared Responsibility model, and why public folder links leak private files.",
    image: "/images/security-basics/cloud-and-data-privacy.webp",
    imageAlt:
      "Beginner illustration of the cloud as real data center servers showing Shared Responsibility between the cloud building guard and your private folder locks",
    intro:
      "When you save photos or school projects to Google Drive, iCloud, or AWS, they aren't floating in the sky—they live on real computers inside huge data centers owned by someone else.",
    steps: [
      {
        stepNumber: 1,
        title: "The Cloud Is Real Servers",
        description:
          "You're renting space and computing power from a cloud provider instead of running a giant server at home.",
      },
      {
        stepNumber: 2,
        title: "Private vs. 'Anyone With the Link'",
        description:
          "Setting a folder to Public makes it readable by anyone who guesses or finds the URL.",
      },
      {
        stepNumber: 3,
        title: "Shared Responsibility",
        description:
          "The cloud provider guards the building and physical servers; you are responsible for strong passwords, 2FA, and who you share folders with.",
      },
      {
        stepNumber: 4,
        title: "Delete What You Don't Need",
        description:
          "Old unused files and forgotten test links are easy targets if left sitting around forever.",
      },
    ],
    mnemonic: {
      title: "Cloud Privacy Rule",
      phrase: "They Guard the Building · You Guard the Door",
      breakdown:
        "Cloud providers protect the hardware; you control passwords, 2FA, and sharing settings.",
    },
    securityTakeaway:
      "Many major company data leaks happen not because hackers broke into the cloud, but because someone accidentally left a storage folder set to 'Public'.",
    deepDiveHref: "/standards/soc-2",
    deepDiveLabel: "Standards Hub: SOC 2 Cloud Trust Criteria",
  },
  {
    module: 3,
    slug: "security-checklist-finale",
    number: "3.6",
    badge: "SECTION 3.6",
    title: "Your First Security Checklist",
    cardSummary:
      "Wrap up all 18 Security Basics lessons with 6 simple everyday habits that block the majority of common cyberattacks.",
    image: "/images/security-basics/security-checklist-finale.webp",
    imageAlt:
      "Beginner celebration infographic summarizing six daily security habits: 2FA locks, auto-updates, pausing before clicks, 3-2-1 backups, HTTPS/Wi-Fi safety, and trimming permissions",
    intro:
      "You made it through all 3 modules of Security Basics! Before jumping into advanced labs or OWASP Top 10, lock in these six everyday habits—they protect both beginners and pros.",
    steps: [
      {
        stepNumber: 1,
        title: "Unique Passwords + 2FA",
        description:
          "Use a password manager and turn on authenticator-app 2FA on your email and key accounts.",
      },
      {
        stepNumber: 2,
        title: "Turn On Auto-Updates",
        description:
          "Patch your phone, laptop, browser, and router promptly.",
      },
      {
        stepNumber: 3,
        title: "Pause Before Clicking",
        description:
          "Spot urgent phishing emails, fake popups, and lookalike links before typing any password.",
      },
      {
        stepNumber: 4,
        title: "Keep 3-2-1 Backups",
        description:
          "Keep 3 copies, 2 storage types, and 1 offline/offsite copy safe from ransomware.",
      },
      {
        stepNumber: 5,
        title: "Check HTTPS & Wi-Fi",
        description:
          "Use WPA2/WPA3 at home and be careful on open public Wi-Fi.",
      },
      {
        stepNumber: 6,
        title: "Review Sharing & Permissions",
        description:
          "Keep folders private by default and remove old unused apps or extensions.",
      },
    ],
    mnemonic: {
      title: "The Big 6 Habits",
      phrase: "Lock · Patch · Pause · Backup · Encrypt · Trim",
      breakdown:
        "Strong locks (2FA), updated apps, careful clicks, 3-2-1 backups, HTTPS/VPN, and minimal permissions.",
    },
    securityTakeaway:
      "You now have the full visual foundation across Networking Basics (18) and Security Basics (18). Ready for the next level? Explore /owasp, /cases, or /learn!",
    deepDiveHref: "/owasp",
    deepDiveLabel: "Explore OWASP Top 10 & VAPT Hub",
  },
];

export const SECURITY_MODULES: SecurityModuleGroup[] = [
  {
    id: "module-1",
    moduleNumber: 1,
    badge: "MODULE 1",
    title: "Module 1: Cybersecurity Foundations",
    subtitle:
      "Six visual beginner lessons covering the core security concepts behind every defense, login check, and real-world incident.",
    lessonBadge: "6 Visual Lessons",
    sections: SECURITY_MODULE_1_SECTIONS,
  },
  {
    id: "module-2",
    moduleNumber: 2,
    badge: "MODULE 2",
    title: "Module 2: Practical Cyber Defense & Everyday Safety",
    subtitle:
      "Build smart everyday security habits—layering defenses, keeping 3-2-1 backups, patching early, using 2FA vaults, Zero Trust, and incident response.",
    lessonBadge: "6 Visual Lessons",
    sections: SECURITY_MODULE_2_SECTIONS,
  },
  {
    id: "module-3",
    moduleNumber: 3,
    badge: "MODULE 3",
    title: "Module 3: Everyday App, Browser & Cloud Safety",
    subtitle:
      "Finish your beginner security track with Sessions vs. JWTs, Least Privilege roles, Safe Browsing, Email ID checks (SPF/DKIM/DMARC), Cloud Privacy, and your 6-habit checklist.",
    lessonBadge: "6 Visual Lessons",
    sections: SECURITY_MODULE_3_SECTIONS,
  },
];

export const SECURITY_BEGINNER_SECTIONS: SecurityBeginnerSection[] = [
  ...SECURITY_MODULE_1_SECTIONS,
  ...SECURITY_MODULE_2_SECTIONS,
  ...SECURITY_MODULE_3_SECTIONS,
];

export function getSecuritySectionBySlug(
  slug: string,
): SecurityBeginnerSection | undefined {
  return SECURITY_BEGINNER_SECTIONS.find((section) => section.slug === slug);
}

export function getSecurityModuleForSlug(
  slug: string,
): SecurityModuleGroup | undefined {
  return SECURITY_MODULES.find((mod) =>
    mod.sections.some((section) => section.slug === slug),
  );
}
