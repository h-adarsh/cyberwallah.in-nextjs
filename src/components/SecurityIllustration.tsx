import { existsSync } from "node:fs";
import path from "node:path";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { ImageLightbox } from "@/components/ImageLightbox";
import { getImageDimensions } from "@/data/image-dimensions";
import type { SecurityBeginnerSection } from "@/data/security-basics";

export interface SecurityIllustrationProps {
  section: SecurityBeginnerSection;
  priority?: boolean;
  zoomable?: boolean;
  caption?: string;
  sizes: string;
  className?: string;
}

const SLUG_VISUALS: Record<
  string,
  {
    ribbonTitle: string;
    ribbonSubtitle: string;
    leftNode: { title: string; detail: string; accent: string };
    centerNode: { title: string; detail: string; accent: string };
    rightNode: { title: string; detail: string; accent: string };
    remember: string;
  }
> = {
  "defense-in-depth": {
    ribbonTitle: "DEFENSE IN DEPTH",
    ribbonSubtitle: "Layer multiple locks like a castle instead of just one!",
    leftNode: { title: "FIREWALL + 2FA", detail: "Gate & Identity Check", accent: "#67e8f9" },
    centerNode: { title: "UPDATES + AV", detail: "Patched Device Hygiene", accent: "#fbbf24" },
    rightNode: { title: "ENCRYPT + BACKUP", detail: "Locked Vault & Spare Key", accent: "#59d499" },
    remember: "Layer Like an Onion (or Castle)—never bet on one single lock!",
  },
  "backups-3-2-1-rule": {
    ribbonTitle: "THE 3-2-1 BACKUP RULE",
    ribbonSubtitle: "The easiest habit to never lose photos or work!",
    leftNode: { title: "3 COPIES", detail: "Original + 2 Backups", accent: "#67e8f9" },
    centerNode: { title: "2 DEVICES", detail: "Laptop + SSD or Cloud", accent: "#fbbf24" },
    rightNode: { title: "1 OFFSITE", detail: "Offline & Safe From Attacks", accent: "#59d499" },
    remember: "3 Copies · 2 Places · 1 Offsite!",
  },
  "updates-and-patching": {
    ribbonTitle: "UPDATES & PATCHING",
    ribbonSubtitle: "Restart-to-Update patches real hacker doors!",
    leftNode: { title: "BUG FOUND", detail: "Crack Spotted in App", accent: "#fb7185" },
    centerNode: { title: "PATCH BUILT", detail: "Fix Seals the Hole", accent: "#fbbf24" },
    rightNode: { title: "AUTO-UPDATE", detail: "Closed While You Sleep", accent: "#59d499" },
    remember: "Update Early = Seal the Door!",
  },
  "password-managers-2fa": {
    ribbonTitle: "PASSWORD MANAGERS & 2FA",
    ribbonSubtitle: "1 Vault + Unique Keys + 2FA Lock!",
    leftNode: { title: "1 MASTER PHRASE", detail: "Unlocks Encrypted Vault", accent: "#67e8f9" },
    centerNode: { title: "UNIQUE KEYS", detail: "Different Passwords Everywhere", accent: "#fbbf24" },
    rightNode: { title: "2FA APP CODE", detail: "Blocks Stolen Passwords", accent: "#59d499" },
    remember: "1 Vault + Unique Keys + 2FA Lock!",
  },
  "zero-trust-basics": {
    ribbonTitle: "ZERO TRUST BASICS",
    ribbonSubtitle: "Never Trust, Always Verify—even inside your network!",
    leftNode: { title: "NO BLIND TRUST", detail: "Location Isn't Proof", accent: "#fb7185" },
    centerNode: { title: "VERIFY EVERY STEP", detail: "Identity + Device Health", accent: "#fbbf24" },
    rightNode: { title: "LEAST PRIVILEGE", detail: "Tiny Blast Radius", accent: "#59d499" },
    remember: "Never Trust, Always Verify!",
  },
  "incident-response-steps": {
    ribbonTitle: "INCIDENT RESPONSE STEPS",
    ribbonSubtitle: "Five calm steps when something goes wrong!",
    leftNode: { title: "SPOT & DISCONNECT", detail: "Pause + Cut Wi-Fi", accent: "#fb7185" },
    centerNode: { title: "CLEAN & SECURE", detail: "Scan + New Passwords", accent: "#fbbf24" },
    rightNode: { title: "RESTORE & LEARN", detail: "3-2-1 Backup + 2FA", accent: "#59d499" },
    remember: "Spot → Disconnect → Clean → Restore → Learn!",
  },
  "sessions-vs-tokens-jwt": {
    ribbonTitle: "SESSIONS VS. TOKENS (JWT)",
    ribbonSubtitle: "Two ways apps remember you after login!",
    leftNode: { title: "SESSION COOKIE", detail: "Server Holds Database Ticket", accent: "#67e8f9" },
    centerNode: { title: "SIGNED JWT", detail: "App Carries VIP Pass", accent: "#fbbf24" },
    rightNode: { title: "AUTO EXPIRY", detail: "Short Lifetime Protects You", accent: "#59d499" },
    remember: "Session = Server Remembers · Token = You Carry the Pass!",
  },
  "permissions-and-roles": {
    ribbonTitle: "PERMISSIONS & ROLES (RBAC)",
    ribbonSubtitle: "Only the keys you need, nothing extra!",
    leftNode: { title: "ROLES", detail: "Student · Teacher · Admin", accent: "#67e8f9" },
    centerNode: { title: "PERMISSIONS", detail: "View vs. Edit vs. Delete", accent: "#fbbf24" },
    rightNode: { title: "LEAST PRIVILEGE", detail: "Admin Keys Locked Tight", accent: "#59d499" },
    remember: "Only the Keys You Need, Nothing More!",
  },
  "safe-browsing-basics": {
    ribbonTitle: "SAFE BROWSING BASICS",
    ribbonSubtitle: "Trust red browser alerts and audit extensions!",
    leftNode: { title: "RED WARNINGS", detail: "Close Deceptive Sites Fast", accent: "#fb7185" },
    centerNode: { title: "SCARE POPUPS", detail: "Ignore Fake Virus Ads", accent: "#fbbf24" },
    rightNode: { title: "EXTENSIONS", detail: "Keep Only Trusted Tools", accent: "#59d499" },
    remember: "Read Warnings · Skip Popups · Trim Extensions!",
  },
  "email-safety-spf-dkim-dmarc": {
    ribbonTitle: "SPF · DKIM · DMARC",
    ribbonSubtitle: "Three email ID checks stopping fake bank scams!",
    leftNode: { title: "SPF", detail: "Approved Sender List", accent: "#67e8f9" },
    centerNode: { title: "DKIM", detail: "Tamper-Proof Wax Seal", accent: "#fbbf24" },
    rightNode: { title: "DMARC", detail: "Inbox vs. Spam/Block Rule", accent: "#59d499" },
    remember: "SPF = Sender Truck · DKIM = Wax Seal · DMARC = Gatekeeper!",
  },
  "cloud-and-data-privacy": {
    ribbonTitle: "CLOUD & DATA PRIVACY",
    ribbonSubtitle: "Shared responsibility keeps folders from leaking!",
    leftNode: { title: "REAL SERVERS", detail: "Cloud Runs on Real Hardware", accent: "#67e8f9" },
    centerNode: { title: "LINK SETTINGS", detail: "Avoid Public Folder Leaks", accent: "#fbbf24" },
    rightNode: { title: "YOU GUARD DOOR", detail: "Strong Passwords + 2FA", accent: "#59d499" },
    remember: "They Guard the Building · You Guard the Door!",
  },
  "security-checklist-finale": {
    ribbonTitle: "YOUR FIRST SECURITY CHECKLIST",
    ribbonSubtitle: "Six everyday habits blocking most common cyberattacks!",
    leftNode: { title: "LOCK + PATCH", detail: "2FA Vault + Auto-Updates", accent: "#67e8f9" },
    centerNode: { title: "PAUSE + BACKUP", detail: "Spot Scams + 3-2-1 Rule", accent: "#fbbf24" },
    rightNode: { title: "ENCRYPT + TRIM", detail: "HTTPS/Wi-Fi + Private Links", accent: "#59d499" },
    remember: "Lock · Patch · Pause · Backup · Encrypt · Trim!",
  },
  "cia-triad": {
    ribbonTitle: "THE CIA TRIAD",
    ribbonSubtitle: "Three golden rules keeping data private, honest, and online!",
    leftNode: { title: "CONFIDENTIALITY", detail: "Keep Secrets Locked", accent: "#67e8f9" },
    centerNode: { title: "INTEGRITY", detail: "Keep Data Honest", accent: "#fbbf24" },
    rightNode: { title: "AVAILABILITY", detail: "Keep Apps Online", accent: "#59d499" },
    remember: "C = Conceal · I = Intact · A = Accessible!",
  },
  "encoding-hashing-encryption": {
    ribbonTitle: "ENCODE · HASH · ENCRYPT",
    ribbonSubtitle: "Format sharing vs. one-way fingerprint vs. secret key lock!",
    leftNode: { title: "ENCODING", detail: "Reversible Format (Base64)", accent: "#67e8f9" },
    centerNode: { title: "HASHING", detail: "One-Way Fingerprint", accent: "#fbbf24" },
    rightNode: { title: "ENCRYPTION", detail: "Locked With a Key", accent: "#59d499" },
    remember: "Encode to Share · Hash to Check · Encrypt to Hide!",
  },
  "phishing-social-engineering": {
    ribbonTitle: "PHISHING & SOCIAL TRICKS",
    ribbonSubtitle: "Hacking human trust with fake urgency and lookalike links!",
    leftNode: { title: "FAKE URGENCY", detail: "10-Min Panic Bait", accent: "#fb7185" },
    centerNode: { title: "LOOKALIKE LINK", detail: "paypa1.com vs paypal.com", accent: "#fbbf24" },
    rightNode: { title: "CHECK & PAUSE", detail: "Email · SMS · Voice", accent: "#59d499" },
    remember: "Phishing = Email · Smishing = SMS · Vishing = Voice Call!",
  },
  "malware-types": {
    ribbonTitle: "TYPES OF MALWARE",
    ribbonSubtitle: "How Viruses, Worms, Trojans, and Ransomware spread!",
    leftNode: { title: "VIRUS & WORM", detail: "Host File vs. Self-Spread", accent: "#67e8f9" },
    centerNode: { title: "TROJAN", detail: "Sneaky Fake Free Gift", accent: "#fbbf24" },
    rightNode: { title: "RANSOMWARE", detail: "Locks Files for Money", accent: "#fb7185" },
    remember: "Virus = Click Me · Worm = Spreads Free · Trojan = Fake Gift · Ransom = Lock Files!",
  },
  "authn-vs-authz": {
    ribbonTitle: "AUTHN VS. AUTHZ",
    ribbonSubtitle: "Proving who you are vs. deciding what doors open!",
    leftNode: { title: "1. AUTHN", detail: "Check ID + 2FA Code", accent: "#67e8f9" },
    centerNode: { title: "2. AUTHZ", detail: "Student vs. Admin Role", accent: "#fbbf24" },
    rightNode: { title: "LEAST PRIVILEGE", detail: "Only Needed Doors Open", accent: "#59d499" },
    remember: "AuthN = Identity (Name) · AuthZ = Access (Zone)!",
  },
  "cwe-cve-cvss": {
    ribbonTitle: "CWE · CVE · CVSS",
    ribbonSubtitle: "One shared system for naming and scoring software bugs!",
    leftNode: { title: "CWE-89", detail: "Weakness Category Type", accent: "#67e8f9" },
    centerNode: { title: "CVE-2026-1234", detail: "Exact Real-World Bug ID", accent: "#fbbf24" },
    rightNode: { title: "CVSS 9.8", detail: "0–10 Danger Score", accent: "#fb7185" },
    remember: "CWE = Weakness Type · CVE = Exact Bug ID · CVSS = Severity Score!",
  },
};

export function SecurityIllustration({
  section,
  priority = false,
  zoomable = false,
  caption,
  sizes,
  className = "object-cover",
}: SecurityIllustrationProps) {
  const diskPath = path.join(
    process.cwd(),
    "public",
    section.image.replace(/^\//, ""),
  );
  const fileExists = existsSync(diskPath);

  if (fileExists) {
    const { width, height } = getImageDimensions(section.image);
    const loading = priority ? "eager" : "lazy";
    const fetchPriority = priority ? "high" : undefined;

    if (zoomable) {
      return (
        <ImageLightbox
          src={section.image}
          alt={section.imageAlt}
          width={width}
          height={height}
          caption={caption ?? `${section.number} — ${section.title}`}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          sizes={sizes}
          imageClassName={`h-auto w-full ${className}`}
          buttonAriaLabel={`Zoom diagram: ${section.title}`}
        />
      );
    }

    return (
      <CyberwallahImage
        src={section.image}
        alt={section.imageAlt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes={sizes}
        fallbackIcon="shield"
        wrapperClassName="w-full"
        className={`h-auto w-full ${className}`}
      />
    );
  }

  const visual = SLUG_VISUALS[section.slug];

  return (
    <div
      role="img"
      aria-label={section.imageAlt}
      className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_50%_20%,#26235c_0%,#131634_55%,#0b0d1f_100%)] p-3 sm:p-4"
    >
      <div className="mx-auto w-fit max-w-full rounded-xl border border-[#7CA8C4] bg-[#FAF3E0] px-3 py-1 text-center shadow-md sm:px-4 sm:py-1.5">
        <p className="font-sans text-[11px] font-extrabold tracking-wide text-[#0f3d5e] sm:text-xs">
          {visual?.ribbonTitle ?? section.title.toUpperCase()}
        </p>
        <p className="hidden text-[10px] font-medium text-slate-700 sm:block">
          {visual?.ribbonSubtitle ?? section.cardSummary}
        </p>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 px-1 py-2 sm:gap-3 sm:px-3">
        {[visual?.leftNode, visual?.centerNode, visual?.rightNode].map(
          (node, idx) =>
            node && (
              <div
                key={node.title}
                className="flex flex-col items-center justify-center rounded-xl border border-white/15 bg-[#121735]/90 p-2 text-center shadow-inner sm:p-3"
              >
                <span
                  className="mb-1 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: node.accent }}
                />
                <p
                  className="font-sans text-[10px] font-bold tracking-wide sm:text-xs"
                  style={{ color: node.accent }}
                >
                  {idx + 1}. {node.title}
                </p>
                <p className="mt-0.5 text-[9px] leading-snug text-slate-200 sm:text-[11px]">
                  {node.detail}
                </p>
              </div>
            ),
        )}
      </div>

      <div className="mx-auto w-full max-w-[94%] rounded-full border border-[#7CA8C4] bg-[#FAF3E0] px-3 py-1 text-center">
        <p className="truncate font-sans text-[9px] font-semibold text-slate-900 sm:text-[11px]">
          <span className="font-extrabold text-[#c2410c]">REMEMBER:</span>{" "}
          {visual?.remember ?? section.securityTakeaway}
        </p>
      </div>
    </div>
  );
}
