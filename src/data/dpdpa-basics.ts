export type DpdpaRuleTag = "LAW" | "PRACTICE";

export interface DpdpaTimelineMilestone {
  date: string;
  phase: string;
  status: string;
  summary: string;
}

export interface DpdpaKeyPoint {
  stepNumber: number;
  tag: DpdpaRuleTag;
  title: string;
  statutoryRef?: string;
  description: string;
}

export interface DpdpaTableRow {
  cells: string[];
  tag?: DpdpaRuleTag;
}

export interface DpdpaTable {
  title: string;
  tag?: DpdpaRuleTag;
  headers: string[];
  rows: DpdpaTableRow[];
}

export interface DpdpaMnemonic {
  title: string;
  phrase: string;
  breakdown: string;
}

export interface DpdpaRelatedLink {
  label: string;
  href: string;
}

export interface DpdpaModule {
  slug: string;
  number: string;
  badge: string;
  title: string;
  cardSummary: string;
  image: string;
  imageAlt: string;
  intro: string;
  keyPoints: DpdpaKeyPoint[];
  tables?: DpdpaTable[];
  codeSnippet?: {
    title: string;
    tag: DpdpaRuleTag;
    language: string;
    code: string;
  };
  mnemonic: DpdpaMnemonic;
  securityTakeaway: string;
  examTraps: string[];
  relatedLinks: DpdpaRelatedLink[];
}

export const DPDPA_DISCLAIMER =
  "Educational content based on the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025. Not legal advice.";

export const DPDPA_HERO_META = {
  badge: "CYBERWALLAH DPDPA BASICS · 6 VISUAL MODULES · INDIA PRIVACY LAW",
  title: "DPDPA Basics: India's Data Privacy Law",
  subtitle:
    "Master India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 in plain English—with strict LAW vs. PRACTICE tags, visual diagrams, engineering tables, and exam traps.",
};

export const DPDPA_PHASED_TIMELINE: DpdpaTimelineMilestone[] = [
  {
    date: "13 Nov 2025",
    phase: "G.S.R. 843(E)–846(E) · Rules Notified",
    status: "In Effect",
    summary:
      "DPDP Rules, 2025 officially notified. Core definitions and the Data Protection Board (Chairperson + 4 Members) established on paper; no Chairperson/Member appointments publicly notified yet as of Dec 2026.",
  },
  {
    date: "13 Nov 2026",
    phase: "Rule 4 & First Schedule · Consent Managers",
    status: "Live Now",
    summary:
      "Consent Manager registration went live on dpbi.gov.in (₹2 Cr minimum net worth, 7-year consent record retention). Standard apps and startups rarely need to register as a Consent Manager.",
  },
  {
    date: "13 May 2027",
    phase: "Full Enforcement Deadline",
    status: "Upcoming",
    summary:
      "Notice, consent, user rights, Rule 6 security safeguards, Rule 7 breach clocks, SDF duties, cross-border restrictions, Sec 33 penalties, and omission of IT Act Sec 43A (via Sec 44(2)) take full effect.",
  },
];

export const DPDPA_MODULES: DpdpaModule[] = [
  {
    slug: "foundations-and-characters",
    number: "1",
    badge: "MODULE 1",
    title: "Foundations & The 4 Characters",
    cardSummary:
      "See who the law applies to (Sec 3), why India skipped a separate 'Sensitive Personal Data' tier, and meet P-F-P-C: Principal, Fiduciary, Processor & Consent Manager.",
    image: "/images/dpdpa/foundations-and-characters.webp",
    imageAlt:
      "Isometric apartment workflow showing a user handing locked data to a Fiduciary building manager, a supervised Processor technician, and a Consent Manager wall dashboard",
    intro:
      "India's Digital Personal Data Protection Act, 2023 (DPDPA) protects personal data that is collected digitally—or collected on paper and scanned into a computer later. Before learning rules or penalties, meet the 4 characters named in every section of the law.",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Sec 3 · Scope & Territory",
        title: "Applies in India & Overseas",
        description:
          "Applies to processing digital personal data inside India, AND outside India whenever a foreign company offers goods or services to people in India (extraterritorial reach). Purely personal/household use is exempt.",
      },
      {
        stepNumber: 2,
        tag: "LAW",
        statutoryRef: "No Sensitive Tier",
        title: "One Unified 'Personal Data' Rule",
        description:
          "Unlike the old IT Act 2000 rules or EU GDPR, DPDPA has NO separate legal category for 'Sensitive Personal Data' (SPDI)—health, financial, biometric, and email data all share the exact same baseline protections.",
      },
      {
        stepNumber: 3,
        tag: "LAW",
        statutoryRef: "Sec 2(j) · Sec 2(i)",
        title: "Data Principal vs. Data Fiduciary",
        description:
          "The Data Principal is YOU—the real human individual whose data it is (including parents/guardians acting for minors <18). The Data Fiduciary is the company, app, bank, or government body deciding WHY and HOW that data is processed.",
      },
      {
        stepNumber: 4,
        tag: "LAW",
        statutoryRef: "Sec 8(1)–(2) · Sec 6(9), Rule 4",
        title: "Data Processor & Consent Manager",
        description:
          "A Data Processor is a helper vendor (cloud host, payment gateway, email API) processing data strictly under a valid contract (Sec 8(2))—yet the Fiduciary stays legally liable (Sec 8(1)). A Consent Manager (live 13 Nov 2026 on dpbi.gov.in) is a registered, data-blind dashboard (₹2 Cr net worth, 7-yr records); almost no startup needs to register as one.",
      },
    ],
    tables: [
      {
        title: "The 4 Characters of DPDPA (P-F-P-C)",
        tag: "LAW",
        headers: ["Character", "Statutory Ref", "Plain-English Role", "Real-World Example"],
        rows: [
          {
            cells: [
              "Data Principal",
              "Sec 2(j)",
              "The human individual the data belongs to",
              "A student signing up for an app or hospital portal",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Data Fiduciary",
              "Sec 2(i)",
              "Decides WHY & HOW data is used; legally liable",
              "An e-commerce app, bank, SaaS vendor, or university",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Data Processor",
              "Sec 8(2)",
              "Works on the Fiduciary's behalf under contract",
              "AWS hosting your DB, Razorpay, or an analytics tool",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Consent Manager",
              "Sec 6(9), Rule 4",
              "Interoperable, data-blind consent dashboard",
              "Registered portal (₹2 Cr net worth, 7-yr logs) on dpbi.gov.in",
            ],
            tag: "LAW",
          },
        ],
      },
    ],
    mnemonic: {
      title: "The 4 DPDPA Characters",
      phrase: "P-F-P-C · Principal gives, Fiduciary decides, Processor works, Consent Manager tracks",
      breakdown:
        "Don't mix up who gets sued! Processors do the technical lifting, but the Data Fiduciary holds primary legal responsibility (Sec 8(1)).",
    },
    securityTakeaway:
      "Even if a bug or leak happens inside a third-party cloud vendor or API (Data Processor), the primary company (Data Fiduciary) answers to regulators first—so vendor contracts and access limits are critical.",
    examTraps: [
      "Trap: Thinking 'Data Principal' means a school principal or senior engineer. Under Sec 2(j), Data Principal = the everyday user whose data is collected.",
      "Trap: Looking for 'Sensitive Personal Data' (SPDI) tiers in DPDPA. Unlike GDPR Art. 9 and old IT Act rules, DPDPA treats all personal data under one unified standard.",
      "Trap: Assuming every SaaS startup must register as a Consent Manager on dpbi.gov.in. Only standalone interoperable consent-dashboard platforms need Rule 4 registration (with ₹2 Cr net worth).",
    ],
    relatedLinks: [
      { label: "PII (Personally Identifiable Info)", href: "/dictionary/pii" },
      { label: "GDPR Overview", href: "/dictionary/gdpr" },
      { label: "GRC (Governance, Risk & Compliance)", href: "/dictionary/grc" },
      { label: "DPDP Act & Rules 2025 Full Profile", href: "/standards/dpdp-act" },
    ],
  },
  {
    slug: "notice-consent-rights-duties",
    number: "2",
    badge: "MODULE 2",
    title: "Notice, Consent, Rights & Duties",
    cardSummary:
      "Learn the 5 rules for valid consent (No Check, No Sneak), build a clean Consent Register schema, and master all 5 User Rights (A-C-E-G-N) plus the 1 Statutory Duty.",
    image: "/images/dpdpa/notice-consent-rights-duties.webp",
    imageAlt:
      "Side-by-side comparison of dark-pattern pre-checked consent popup versus clean unbundled toggles with a withdraw switch and five user rights shield cards",
    intro:
      "Collecting personal data in India now starts with transparency before a single form is submitted. Dark patterns like pre-ticked checkboxes, buried privacy links, and all-or-nothing popups break the law once full enforcement begins on 13 May 2027.",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Sec 5 & Rule 3",
        title: "Standalone Plain-Language Notice",
        description:
          "Before or at collection, give a standalone notice (not hidden inside 40 pages of Terms & Conditions) explaining what data is collected, the exact purpose, how to withdraw consent, and how to file a grievance.",
      },
      {
        stepNumber: 2,
        tag: "LAW",
        statutoryRef: "Sec 6",
        title: "5 Conditions for Valid Consent",
        description:
          "Consent must be FREE, SPECIFIC, INFORMED, UNCONDITIONAL, and UNAMBIGUOUS via clear affirmative action (such as an unchecked opt-in click). Bundled 'accept analytics or you cannot sign up' walls fail when analytics isn't necessary for the core service.",
      },
      {
        stepNumber: 3,
        tag: "LAW",
        statutoryRef: "Sec 6(4)–(6)",
        title: "Withdrawal As Easy As Opt-In",
        description:
          "Users must be able to withdraw consent as easily as they gave it. Earlier processing stays lawful, AND the Fiduciary must instruct every Data Processor to stop processing that user's data too.",
      },
      {
        stepNumber: 4,
        tag: "LAW",
        statutoryRef: "Sec 11–15 & Rule 14",
        title: "5 User Rights + 1 Statutory Duty",
        description:
          "Users hold 5 rights: Access, Correction, Erasure, Grievance Redressal (must contact the company first—90-day cap—before appealing to the Board), and Nomination (acts only on death or incapacity). Users also owe 1 Duty (Sec 15): no impersonation or fake complaints (up to ₹10,000 penalty).",
      },
    ],
    tables: [
      {
        title: "5 Data Principal Rights + 1 Duty (Sec 11–15)",
        tag: "LAW",
        headers: ["Letter", "Right / Duty", "Section", "How It Works"],
        rows: [
          {
            cells: [
              "A",
              "Access",
              "Sec 11",
              "Request a summary of personal data processed + identities of third parties it was shared with",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "C",
              "Correction",
              "Sec 12",
              "Update, complete, or fix inaccurate or outdated personal records",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "E",
              "Erasure",
              "Sec 12",
              "Delete personal data unless another Indian law requires keeping it",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "G",
              "Grievance Redressal",
              "Sec 13, Rule 14",
              "Must complain to the company first (90-day response cap) before escalating to the DPB",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "N",
              "Nomination",
              "Sec 14",
              "Nominate another individual to exercise rights strictly upon death or incapacity",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Duty",
              "Honest Use",
              "Sec 15",
              "No impersonation, suppressed facts, or fake/frivolous complaints (up to ₹10,000 fine)",
            ],
            tag: "LAW",
          },
        ],
      },
    ],
    codeSnippet: {
      title: "Engineering Pattern: Audit-Ready Consent Register Schema",
      tag: "PRACTICE",
      language: "sql",
      code: `CREATE TABLE consent_register (
  consent_id       UUID PRIMARY KEY,
  user_id          UUID NOT NULL,
  purpose          TEXT NOT NULL,          -- e.g. 'product_analytics', 'marketing_email'
  notice_version   TEXT NOT NULL,          -- exact Rule 3 notice version shown
  status           TEXT NOT NULL,          -- 'granted' | 'withdrawn'
  granted_at       TIMESTAMPTZ NOT NULL,
  withdrawal_date  TIMESTAMPTZ NULL
);`,
    },
    mnemonic: {
      title: "Consent & Rights Memory Tricks",
      phrase: "No Check, No Sneak (Consent) · A-C-E-G-N (Rights)",
      breakdown:
        "Never pre-check boxes or sneak consent into Terms. And remember the 5 rights: Access, Correction, Erasure, Grievance, Nomination.",
    },
    securityTakeaway:
      "Storing proof of WHAT notice version a user saw and WHEN they opted in—plus propagating withdrawal webhooks to vendors—is both legal evidence and essential privacy engineering.",
    examTraps: [
      "Trap: Letting users file a grievance straight to the Data Protection Board first. Under Sec 13(3) & Rule 14, users MUST exhaust the Fiduciary's grievance channel (capped at 90 days) before escalating.",
      "Trap: Treating pre-ticked checkboxes or 'Continue = You agree to marketing' banners as valid. Sec 6 requires clear, affirmative, unbundled action.",
    ],
    relatedLinks: [
      { label: "Cookies & Consent Flags", href: "/dictionary/cookies-security-flags" },
      { label: "PII (Personally Identifiable Info)", href: "/dictionary/pii" },
      { label: "GDPR Overview", href: "/dictionary/gdpr" },
      { label: "DPDP Act & Rules 2025 Full Profile", href: "/standards/dpdp-act" },
    ],
  },
  {
    slug: "compliance-governance-sdfs",
    number: "3",
    badge: "MODULE 3",
    title: "Compliance, Governance & SDFs",
    cardSummary:
      "Understand India's proportionate tiers—Regular Fiduciary vs. Significant Data Fiduciary (SDF)—plus India's Negative-List (blacklist) cross-border transfer rule.",
    image: "/images/dpdpa/compliance-governance-sdfs.webp",
    imageAlt:
      "Two-part diagram showing a balanced scale between a Regular Fiduciary and an SDF tower with DPO, DPIA, and Audit badges, beside a world map illustrating blacklist data transfers",
    intro:
      "Small startups should not face the same paperwork burden as giant banks or social media platforms. DPDPA uses proportionate regulation—keeping baseline rules practical for SMEs while adding strict governance for Significant Data Fiduciaries (SDFs).",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Sec 10 & Rule 13",
        title: "Significant Data Fiduciaries (SDFs)",
        description:
          "The Central Government notifies specific companies as SDFs based on data volume, sensitivity, risk to user rights, electoral democracy, or national security. SDFs must appoint an India-based DPO reporting directly to the Board.",
      },
      {
        stepNumber: 2,
        tag: "LAW",
        statutoryRef: "Rule 13(1)–(3)",
        title: "SDF Annual Audits, DPIAs & Algorithmic Check",
        description:
          "Every SDF must run an annual Data Protection Impact Assessment (DPIA), hire an independent data auditor every year, and verify under Rule 13(3) that its technical algorithms do not pose risks to Data Principals' rights.",
      },
      {
        stepNumber: 3,
        tag: "LAW",
        statutoryRef: "Sec 16 & Rule 15",
        title: "Cross-Border Transfers: Negative List (Blacklist)",
        description:
          "India allows cross-border personal data flows globally by default UNLESS the Central Government publishes a restricted country on a negative list (blacklist)—while stricter sectoral laws like RBI payment data localization still apply.",
      },
      {
        stepNumber: 4,
        tag: "PRACTICE",
        statutoryRef: "Not Statutory Under DPDPA",
        title: "RoPA & Data Mapping",
        description:
          "Maintaining a Record of Processing Activities (RoPA) comes from EU GDPR Art. 30 and is NOT an explicit DPDPA statutory requirement—yet building a clean data inventory is smart engineering PRACTICE so you can answer Access/Erasure requests fast.",
      },
    ],
    tables: [
      {
        title: "Regular Data Fiduciary vs. Significant Data Fiduciary (SDF)",
        tag: "LAW",
        headers: ["Requirement", "Regular Data Fiduciary", "Significant Data Fiduciary (SDF)"],
        rows: [
          {
            cells: [
              "Notice, Consent & User Rights",
              "Required (Sec 5, 6, 11–14)",
              "Required (Sec 5, 6, 11–14)",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "India-Based DPO",
              "Optional (Grievance contact required)",
              "Mandatory; reports to Governing Board (Sec 10)",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Annual DPIA & Independent Audit",
              "Not mandated by statute",
              "Mandatory annually (Rule 13)",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Algorithmic Due Diligence",
              "Not separately mandated",
              "Mandatory risk check on algorithms (Rule 13(3))",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Record of Processing Activities (RoPA)",
              "PRACTICE only (helpful inventory)",
              "PRACTICE (supports mandatory audits)",
            ],
            tag: "PRACTICE",
          },
        ],
      },
      {
        title: "Cross-Border Data Transfers: India DPDPA vs. EU GDPR",
        tag: "LAW",
        headers: ["Model", "India DPDPA (Sec 16)", "EU GDPR (Ch. V)"],
        rows: [
          {
            cells: [
              "Transfer Approach",
              "Negative List (Blacklist) — open unless blocked",
              "Whitelist / Adequacy — blocked unless approved (SCCs, adequacy)",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Sectoral Overrides",
              "RBI localization & sectoral rules still override",
              "National security & local archival laws",
            ],
            tag: "LAW",
          },
        ],
      },
    ],
    mnemonic: {
      title: "SDF Extras & Cross-Border Model",
      phrase: "DPO · DPIA · Audit · Algo (SDFs) · Negative List = Open Unless Blocked",
      breakdown:
        "Remember SDFs add the 4 extra governance duties, while Sec 16 lets cloud servers work worldwide except countries explicitly blacklisted (subject to RBI/sectoral rules).",
    },
    securityTakeaway:
      "Even as a Regular Fiduciary, knowing every database, third-party SaaS vendor, and region holding Indian user data keeps both customer trust and sectoral audits (RBI/SEBI/IRDAI) under control.",
    examTraps: [
      "Trap: Claiming DPDPA requires every company to keep all data inside India. Wrong—Sec 16 uses a Negative List (allowed globally unless restricted), though RBI payment localization still applies to payment systems.",
      "Trap: Saying DPDPA legally requires a RoPA (Record of Processing Activities). RoPA is GDPR Art. 30 and helpful PRACTICE—not an explicit DPDPA statutory obligation.",
    ],
    relatedLinks: [
      { label: "GDPR Overview", href: "/dictionary/gdpr" },
      { label: "Risk Assessment", href: "/dictionary/risk-assessment" },
      { label: "GRC Frameworks", href: "/dictionary/grc" },
      { label: "DPDP Act & Rules 2025 Full Profile", href: "/standards/dpdp-act" },
    ],
  },
  {
    slug: "enforcement-breach-penalties",
    number: "4",
    badge: "MODULE 4",
    title: "Enforcement, Breach Clocks & Penalties",
    cardSummary:
      "Master the 0-6-72 breach clock, why zero harm threshold means every personal data breach must be reported, and Sec 33 penalty ceilings up to ₹250 Crore.",
    image: "/images/dpdpa/enforcement-breach-penalties.webp",
    imageAlt:
      "Three glowing stopwatches labeled 0 Without Delay, 6 HR CERT-In, and 72 HR Board Report above an alarm bell connecting to a user inbox and regulator building",
    intro:
      "When personal data leaks, guesswork disappears and strict statutory clocks start ticking. Under DPDPA, there is NO 'minor breach' loophole—every personal data breach triggers notification duties starting 13 May 2027.",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Sec 8(6) & Rule 7",
        title: "Zero Harm Threshold — Report Every Breach",
        description:
          "Unlike some global laws that let companies skip reporting if risk feels low, DPDPA has ZERO harm threshold. Every personal data breach must be reported to BOTH affected Data Principals (without delay, plain language) and the Data Protection Board.",
      },
      {
        stepNumber: 2,
        tag: "LAW",
        statutoryRef: "Rule 7 + CERT-In 2022 Directions",
        title: "The 0–6–72 Triple Clock",
        description:
          "Alert affected users and send an initial concise intimation to the DPB WITHOUT DELAY (0), send CERT-In incident notice within 6 HOURS under CERT-In's separate existing mandate, and submit the full factual breach report to the DPB within 72 HOURS.",
      },
      {
        stepNumber: 3,
        tag: "LAW",
        statutoryRef: "Sec 33 & Schedule · Consolidated Fund",
        title: "Penalty Ceilings (No User Compensation)",
        description:
          "Penalties scale up to ₹250 Cr (missing security safeguards), ₹200 Cr (breach notice or children's data failure), ₹150 Cr (SDF duties), and ₹50 Cr (catch-all). All fines go to the Consolidated Fund of India—individuals do NOT receive statutory damages under DPDPA.",
      },
      {
        stepNumber: 4,
        tag: "LAW",
        statutoryRef: "Sec 29 · Sec 32 · Sec 44(2)",
        title: "Appeals (TDSAT 60 Days) & Undertakings",
        description:
          "Fiduciaries can appeal Board orders to TDSAT within 60 days (Sec 29), or offer a voluntary undertaking (Sec 32) which, once accepted, bars further proceedings on those issues. On 13 May 2027, Sec 44(2) also omits IT Act Sec 43A.",
      },
    ],
    tables: [
      {
        title: "Breach Reporting Clocks (Rule 7 & CERT-In)",
        tag: "LAW",
        headers: ["Clock", "Recipient", "What Must Be Sent", "Governing Law"],
        rows: [
          {
            cells: [
              "0 (Without Delay)",
              "Affected Users + DPB",
              "Plain-language user alert (impact + safety steps) + brief initial DPB intimation",
              "DPDPA Sec 8(6), Rule 7",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "6 Hours",
              "CERT-In",
              "Mandatory cyber incident notice (runs independently alongside DPDPA)",
              "CERT-In Directions (IT Act Sec 70B)",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "72 Hours",
              "Data Protection Board",
              "Detailed breach facts, scope, timeline, impact & remediation steps taken",
              "Rule 7(2)",
            ],
            tag: "LAW",
          },
        ],
      },
      {
        title: "Statutory Penalty Ceilings (Sec 33 & Schedule)",
        tag: "LAW",
        headers: ["Violation", "Statutory Reference", "Maximum Penalty"],
        rows: [
          {
            cells: [
              "Failure to maintain reasonable security safeguards",
              "Sec 8(5)",
              "Up to ₹250 Crore",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Failure to report a breach OR protect children's data (<18)",
              "Sec 8(6) / Sec 9",
              "Up to ₹200 Crore",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Failure of Significant Data Fiduciary (SDF) extra duties",
              "Sec 10",
              "Up to ₹150 Crore",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Notice, consent, user rights, or catch-all breach",
              "Schedule Item 5",
              "Up to ₹50 Crore",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Data Principal impersonation or fake/frivolous complaint",
              "Sec 15",
              "Up to ₹10,000",
            ],
            tag: "LAW",
          },
        ],
      },
    ],
    mnemonic: {
      title: "Breach Notification Clocks",
      phrase: "0-6-72 · Without delay (Users/DPB) · 6 hrs (CERT-In) · 72 hrs (Full DPB Report)",
      breakdown:
        "Don't sit on an incident deciding whether it feels 'serious enough'—DPDPA has zero harm threshold once personal data is exposed.",
    },
    securityTakeaway:
      "Having pre-written user notification templates, on-call IR contacts, and centralized audit logs before an incident occurs turns a 6-hour/72-hour scramble into a calm checklist.",
    examTraps: [
      "Trap: Expecting users to win cash compensation from a ₹250 Cr DPDPA fine. Wrong—penalties go to the Consolidated Fund of India, and IT Act Sec 43A user compensation is omitted on 13 May 2027 (Sec 44(2)).",
      "Trap: Ignoring the 6-hour CERT-In deadline because you filed with the DPB. Both clocks are independent legal duties.",
      "Trap: Skipping breach notification because data 'probably wasn't misused'. DPDPA enforces a zero harm threshold.",
    ],
    relatedLinks: [
      { label: "Incident Response", href: "/dictionary/incident-response" },
      { label: "SIEM Monitoring", href: "/dictionary/siem" },
      { label: "Data Loss Prevention (DLP)", href: "/dictionary/data-loss-prevention" },
      { label: "DPDP Act & Rules 2025 Full Profile", href: "/standards/dpdp-act" },
    ],
  },
  {
    slug: "practical-security-engineering",
    number: "5",
    badge: "MODULE 5",
    title: "Practical Security & Engineering Skills",
    cardSummary:
      "Separate Rule 6's 7 legal security expectations (LAW) from your tech stack like TLS 1.3, AES-256 & Argon2 (PRACTICE), plus solve the 1-year log vs. erasure trap.",
    image: "/images/dpdpa/practical-security-engineering.webp",
    imageAlt:
      "Cutaway isometric server fortress showing four defense layers: encryption lock, MFA badge access gate, 1-year logging camera reel, and mirrored backup vault",
    intro:
      "Failing to protect personal data carries the single highest DPDPA fine—up to ₹250 Crore under Sec 8(5). Notice carefully what the Rules actually mandate (`LAW`) versus which specific protocols and tools engineers choose (`PRACTICE`).",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Rule 6 · 7 Minimum Measures",
        title: "What Rule 6 Actually Mandates",
        description:
          "Rule 6 requires 7 outcome-based safeguards: (1) encryption, obfuscation, masking, or tokenization, (2) strict access controls, (3) access logs & unauthorized-activity monitoring, (4) backups & business continuity, (5) keeping logs & relevant data for at least 1 year (Rule 6(1)(e), Rule 8(3)), (6) security clauses in vendor/processor contracts (Rule 6(1)(f)), and (7) appropriate technical & organizational measures.",
      },
      {
        stepNumber: 2,
        tag: "PRACTICE",
        statutoryRef: "Engineering Implementation",
        title: "Recommended Security Stack (Not Named in Rule 6)",
        description:
          "DPDP Rules 2025 do NOT name specific protocols or tools. In engineering PRACTICE, teams satisfy Rule 6 using TLS 1.3 in transit, AES-256 at rest, MFA + RBAC, bcrypt/Argon2 password hashing, WAF/IDS, SIEM alerts, and regular VAPT.",
      },
      {
        stepNumber: 3,
        tag: "PRACTICE",
        statutoryRef: "Sec 8(7) vs. Rule 6(1)(e) / 8(3)",
        title: "The Engineer's Trap: Erasure vs. 1-Year Logs",
        description:
          "Sec 8(7) says erase user data once purpose ends—yet Rule 6(1)(e) & Rule 8(3) require retaining access logs for at least 1 year! Solution: delete the active user profile while isolating immutable security audit logs in a separate, locked-down log store.",
      },
      {
        stepNumber: 4,
        tag: "LAW",
        statutoryRef: "Sec 8(1)–(2) · Rule 6(1)(f)",
        title: "Third-Party Vendor & Offboarding Risk",
        description:
          "Because the Fiduciary stays legally liable for Processor mistakes (Sec 8(1)), include Rule 6(1)(f) security terms in vendor contracts, run periodic vendor security checks (PRACTICE), and enforce cryptographic deletion when ending a SaaS contract.",
      },
    ],
    tables: [
      {
        title: "Rule 6 Statutory Outcomes (LAW) vs. Engineering Stack (PRACTICE)",
        headers: ["Defense Area", "Rule 6 Legal Mandate (LAW)", "Engineering Controls (PRACTICE)"],
        rows: [
          {
            cells: [
              "Data Protection",
              "Encryption, obfuscation, masking, or tokenization",
              "TLS 1.3, AES-256, KMS keys, Argon2/bcrypt password hashing",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Access Control",
              "Prevent unauthorized access to computer resources",
              "MFA, RBAC, Least Privilege IAM, SSO",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Visibility & Retention",
              "Logging, monitoring & minimum 1-year log retention",
              "Centralized SIEM alerts in isolated immutable 1-yr storage",
            ],
            tag: "LAW",
          },
          {
            cells: [
              "Resilience & Vendors",
              "Backups/continuity + processor security contracts (Rule 6(1)(f))",
              "3-2-1 encrypted backups, regular VAPT, vendor offboarding wipe",
            ],
            tag: "PRACTICE",
          },
        ],
      },
    ],
    mnemonic: {
      title: "Rule 6 Safeguards",
      phrase: "L-E-A-B · Logs 1 yr · Encryption/Masking · Access control · Backups (+ Vendor Clauses)",
      breakdown:
        "Rule 6 sets the legal goals (L-E-A-B); your engineering team picks strong standards like TLS 1.3, AES-256, MFA, SIEM, and Argon2 as PRACTICE.",
    },
    securityTakeaway:
      "Never put raw personal data (emails, phone numbers, Aadhaar, tokens) inside plaintext application logs—you need 1-year audit logs to pass Rule 6, not a second leak waiting in log storage.",
    examTraps: [
      "Trap: Writing in an interview or exam that 'Rule 6 mandates AES-256, TLS 1.3, WAF, or Argon2'. False—Rule 6 requires reasonable safeguards like encryption, masking, access control, backups, and 1-year logging (LAW); specific ciphers/tools are engineering PRACTICE.",
      "Trap: Hard-deleting 30-day security logs alongside user erasure—violates the 1-year minimum log retention under Rule 6(1)(e) and Rule 8(3).",
    ],
    relatedLinks: [
      { label: "Encryption Basics", href: "/dictionary/encryption" },
      { label: "Tokenization", href: "/dictionary/tokenization" },
      { label: "MFA & RBAC", href: "/dictionary/rbac" },
      { label: "KDF (Argon2 / bcrypt)", href: "/dictionary/kdf" },
    ],
  },
  {
    slug: "ai-and-dpdpa-compliance",
    number: "6",
    badge: "MODULE 6",
    title: "AI & DPDPA Compliance",
    cardSummary:
      "See why DPDPA still governs LLM prompts, RAG pipelines, public scrapes (Sec 3(c)(ii)), training consent, and the 5 core ML privacy threats.",
    image: "/images/dpdpa/ai-and-dpdpa-compliance.webp",
    imageAlt:
      "Modern isometric developer terminal piping text through a glowing PII Filter box before entering an AI neural network brain orbited by rate-limit lock and privacy shield icons",
    intro:
      "The words 'AI' and 'LLM' never appear inside the DPDP Act 2023—yet the law applies in full whenever digital personal data touches model training, fine-tuning, RAG vector databases, or user prompts. Only Rule 13(3) (SDF algorithmic due diligence) speaks to algorithms directly.",
    keyPoints: [
      {
        stepNumber: 1,
        tag: "LAW",
        statutoryRef: "Sec 6 · Purpose Limitation",
        title: "Training on Existing User Data = New Purpose",
        description:
          "If a user signed up for customer support or banking, using their historical chats or invoices to train or fine-tune an AI model is a NEW purpose—requiring a standalone notice and fresh unbundled opt-in consent.",
      },
      {
        stepNumber: 2,
        tag: "PRACTICE",
        statutoryRef: "Prompt Hygiene & Zero-Retention",
        title: "Prompts Are Data Transfers",
        description:
          "Sending names, phone numbers, or Aadhaar IDs to a third-party LLM API shares personal data with a vendor. Strip/redact PII locally before prompts leave your server, and prefer zero-data-retention enterprise APIs or self-hosted models.",
      },
      {
        stepNumber: 3,
        tag: "LAW",
        statutoryRef: "Sec 3(c)(ii)",
        title: "Public Web Data Exemption Has Strict Limits",
        description:
          "Publicly available data is exempt ONLY when the Data Principal made it public themselves (or a law required publishing it). Leaked dumps, unauthorized scrapes, or private-group leaks remain strictly covered by DPDPA.",
      },
      {
        stepNumber: 4,
        tag: "PRACTICE",
        statutoryRef: "Sec 12 vs. Model Weights",
        title: "Erasure vs. Trained Weights & ML Threats",
        description:
          "Deleting a row in Postgres does NOT erase data memorized inside LLM weights (unsettled legally in India—plan short training retention, RAG instead of fine-tuning, and retraining/unlearning workflows). Defend against model extraction, membership inference, data poisoning, adversarial inputs, and model inversion.",
      },
    ],
    tables: [
      {
        title: "AI / ML Privacy Threat Model & Engineering Defenses",
        tag: "PRACTICE",
        headers: ["ML Threat", "What Attackers Do", "Recommended Control (PRACTICE)"],
        rows: [
          {
            cells: [
              "Model Extraction",
              "Query API thousands of times to steal a clone of your model",
              "API rate limiting, strict auth tokens, anomaly detection",
            ],
            tag: "PRACTICE",
          },
          {
            cells: [
              "Membership Inference",
              "Test whether a specific person's record was in the training set",
              "Differential privacy, deduplication, overfitting limits",
            ],
            tag: "PRACTICE",
          },
          {
            cells: [
              "Data Poisoning",
              "Slip corrupted samples into training data to hijack outputs",
              "Signed/validated training datasets & outlier filtering",
            ],
            tag: "PRACTICE",
          },
          {
            cells: [
              "Adversarial & Prompt Injection",
              "Craft tricky inputs to leak system prompts or private RAG context",
              "Input sanitization, AI guardrails, scoped RAG permissions",
            ],
            tag: "PRACTICE",
          },
          {
            cells: [
              "Model Inversion",
              "Reconstruct training faces or private records from confidence scores",
              "Never expose raw weights or verbose prediction probabilities",
            ],
            tag: "PRACTICE",
          },
        ],
      },
    ],
    mnemonic: {
      title: "AI & DPDPA Checklist",
      phrase: "T-P-S-E · Training needs consent · Prompts strip PII · Self-published public data only · Erasure needs planning",
      breakdown:
        "Keep user facts inside access-controlled RAG indexes (easy to delete under Sec 12) instead of baking personal data directly into model weights.",
    },
    securityTakeaway:
      "Retrieval-Augmented Generation (RAG) with local PII redaction lets you delete or correct a user's record in seconds under Sec 12—whereas personal data baked into fine-tuned model weights is notoriously hard to erase.",
    examTraps: [
      "Trap: Scraping any open website or leaked dataset for LLM training assuming 'if it's online, it's exempt'. Sec 3(c)(ii) exempts data ONLY if the Data Principal themselves made it public (or a law required publishing).",
      "Trap: Assuming 'DPDPA doesn't mention AI, so AI apps are exempt'. Any processing of digital personal data—including AI inference and RAG embeddings—falls directly under DPDPA.",
    ],
    relatedLinks: [
      { label: "AI Guardrails", href: "/dictionary/ai-guardrails" },
      { label: "Prompt Injection", href: "/dictionary/prompt-injection" },
      { label: "Data Exfiltration", href: "/dictionary/data-exfiltration" },
      { label: "DPDP Act & Rules 2025 Full Profile", href: "/standards/dpdp-act" },
    ],
  },
];

export function getDpdpaModuleBySlug(slug: string): DpdpaModule | undefined {
  return DPDPA_MODULES.find((item) => item.slug === slug);
}
