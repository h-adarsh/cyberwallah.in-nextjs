export type LearningCategory =
  | "International Security Standards"
  | "Cybersecurity Frameworks"
  | "Industry-Specific Standards and Assurance"
  | "Data Privacy Laws"
  | "Application Security Standards"
  | "Other Management System Standards";

export const LEARNING_CATEGORIES: Array<{
  id: LearningCategory;
  description: string;
}> = [
  {
    id: "International Security Standards",
    description:
      "Certifiable global management system standards published by ISO/IEC.",
  },
  {
    id: "Cybersecurity Frameworks",
    description:
      "Structured, voluntary risk-management and control-prioritization frameworks.",
  },
  {
    id: "Industry-Specific Standards and Assurance",
    description:
      "Sector regulations, payment card rules, and independent service-organization attestation.",
  },
  {
    id: "Data Privacy Laws",
    description:
      "Binding statutory laws governing how personal data is collected, processed, and protected.",
  },
  {
    id: "Application Security Standards",
    description:
      "Engineering verification benchmarks for building and testing secure software.",
  },
  {
    id: "Other Management System Standards",
    description:
      "Adjacent international management system standards sharing ISO's Annex SL structure.",
  },
];

export interface StandardEnrichment {
  learningCategory: LearningCategory;
  classification: string;
  complianceNature: string;
  primaryPurpose: string;
  applicabilitySummary: string;
  assessmentModel: string;
  officialUrl: string;
  officialAuthority: string;
}

export const STANDARD_ENRICHMENT: Record<string, StandardEnrichment> = {
  "iso-27001": {
    learningCategory: "International Security Standards",
    classification: "Certifiable International Standard",
    complianceNature: "Voluntary standard; often contractually required in B2B",
    primaryPurpose:
      "Establish, operate, and certify an Information Security Management System (ISMS).",
    applicabilitySummary:
      "Any organization globally; widely required by enterprise customers in SaaS, fintech, and IT services.",
    assessmentModel:
      "Two-stage external audit by an accredited Certification Body, plus annual surveillance.",
    officialUrl: "https://www.iso.org/standard/27001",
    officialAuthority: "ISO / IEC (JTC 1/SC 27)",
  },
  "nist-csf": {
    learningCategory: "Cybersecurity Frameworks",
    classification: "Cybersecurity Framework",
    complianceNature: "Voluntary guidance; widely adopted as a risk baseline",
    primaryPurpose:
      "Organize cybersecurity risk management across Govern, Identify, Protect, Detect, Respond, and Recover.",
    applicabilitySummary:
      "Organizations of any size or sector; US federal agencies and critical infrastructure use NIST guidance extensively.",
    assessmentModel:
      "Self-assessment or third-party maturity benchmarking (no official NIST certification exists).",
    officialUrl: "https://www.nist.gov/cyberframework",
    officialAuthority: "NIST (U.S. Department of Commerce)",
  },
  "cis-controls": {
    learningCategory: "Cybersecurity Frameworks",
    classification: "Prioritized Security Control Framework",
    complianceNature: "Voluntary technical baseline; referenced by regulators",
    primaryPurpose:
      "Provide a prioritized, actionable sequence of 18 technical safeguards (IG1, IG2, IG3) to stop common attacks.",
    applicabilitySummary:
      "IT, SecOps, and engineering teams looking for a concrete, ordered defense roadmap.",
    assessmentModel:
      "Internal gap assessment or CIS CSAT self-evaluation (no formal certification).",
    officialUrl: "https://www.cisecurity.org/controls",
    officialAuthority: "Center for Internet Security (CIS)",
  },
  "pci-dss": {
    learningCategory: "Industry-Specific Standards and Assurance",
    classification: "Industry Security Standard",
    complianceNature: "Contractually enforced by payment card brands and acquirers",
    primaryPurpose:
      "Protect cardholder data and sensitive authentication data across payment environments.",
    applicabilitySummary:
      "Any merchant, processor, or service provider that stores, processes, or transmits payment card data.",
    assessmentModel:
      "Self-Assessment Questionnaire (SAQ) or annual audit by a Qualified Security Assessor (QSA) with Report on Compliance (RoC).",
    officialUrl: "https://www.pcisecuritystandards.org/",
    officialAuthority: "PCI Security Standards Council (PCI SSC)",
  },
  hipaa: {
    learningCategory: "Industry-Specific Standards and Assurance",
    classification: "Federal Healthcare Regulation (US)",
    complianceNature: "Mandatory US federal law for covered entities & business associates",
    primaryPurpose:
      "Safeguard Protected Health Information (PHI) and electronic PHI (ePHI) via Privacy, Security, and Breach Notification Rules.",
    applicabilitySummary:
      "US healthcare providers, health plans, clearinghouses, and their Business Associates (including cloud/SaaS vendors).",
    assessmentModel:
      "Internal risk analysis and ongoing compliance; enforced via HHS OCR audits and breach investigations (no official HHS certification).",
    officialUrl: "https://www.hhs.gov/hipaa/index.html",
    officialAuthority: "U.S. Department of Health and Human Services (HHS OCR)",
  },
  "soc-2": {
    learningCategory: "Industry-Specific Standards and Assurance",
    classification: "Attestation Reporting Framework",
    complianceNature: "Voluntary market-driven assurance; common in SaaS procurement",
    primaryPurpose:
      "Provide independent CPA attestation over Security, Availability, Processing Integrity, Confidentiality, and Privacy controls.",
    applicabilitySummary:
      "B2B SaaS, cloud, and managed service providers handling customer data, especially in North America.",
    assessmentModel:
      "Independent examination by a licensed CPA firm issuing a Type I (point-in-time) or Type II (period-of-time) SOC 2 report.",
    officialUrl: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
    officialAuthority: "AICPA",
  },
  gdpr: {
    learningCategory: "Data Privacy Laws",
    classification: "Data Privacy Law (EU Regulation)",
    complianceNature: "Mandatory statutory law with extraterritorial reach",
    primaryPurpose:
      "Protect fundamental privacy rights and regulate personal data processing for individuals in the European Economic Area.",
    applicabilitySummary:
      "EU/EEA organizations and non-EU organizations offering goods/services to or monitoring individuals in the EU/EEA.",
    assessmentModel:
      "Accountability-based compliance (ROPAs, DPIAs) overseen by national Data Protection Authorities (DPAs).",
    officialUrl: "https://commission.europa.eu/law/law-topic/data-protection_en",
    officialAuthority: "European Union / National DPAs & EDPB",
  },
  "dpdp-act": {
    learningCategory: "Data Privacy Laws",
    classification: "Data Privacy Law (India)",
    complianceNature: "Mandatory Indian statutory law (phased commencement 2025–2027)",
    primaryPurpose:
      "Govern processing of digital personal data in India with clear consent, Data Principal rights, and breach obligations.",
    applicabilitySummary:
      "Organizations processing digital personal data in India, or outside India when offering goods/services to individuals in India.",
    assessmentModel:
      "Statutory compliance overseen by the Data Protection Board of India; Significant Data Fiduciaries have independent audit duties.",
    officialUrl: "https://www.meity.gov.in/",
    officialAuthority: "Ministry of Electronics and Information Technology (MeitY), India",
  },
  "owasp-web-asvs": {
    learningCategory: "Application Security Standards",
    classification: "Application Security Verification Standard",
    complianceNature: "Voluntary open standard; used in AppSec & VAPT",
    primaryPurpose:
      "Define testable application security requirements across L1, L2, and L3 alongside OWASP Top 10 risk awareness.",
    applicabilitySummary:
      "Web, API, mobile, and SaaS engineering teams, AppSec engineers, and penetration testers.",
    assessmentModel:
      "Internal AppSec verification or third-party VAPT assessment mapped to ASVS levels (no central OWASP certificate).",
    officialUrl: "https://owasp.org/www-project-application-security-verification-standard/",
    officialAuthority: "OWASP Foundation",
  },
  "iso-14001": {
    learningCategory: "Other Management System Standards",
    classification: "Certifiable Environmental Management Standard",
    complianceNature: "Voluntary international standard sharing ISO management structure",
    primaryPurpose:
      "Manage environmental responsibilities systematically through an Environmental Management System (EMS).",
    applicabilitySummary:
      "Organizations across manufacturing, cloud data centers, logistics, and enterprises pursuing ESG commitments.",
    assessmentModel:
      "Accredited third-party Stage 1 & Stage 2 certification audits with annual surveillance.",
    officialUrl: "https://www.iso.org/standard/60857.html",
    officialAuthority: "ISO (TC 207)",
  },
};

export interface FundamentalCard {
  id: string;
  title: string;
  summary: string;
  example: string;
  deepDive: string;
  learnMoreHref: string;
  learnMoreLabel: string;
}

export const FUNDAMENTALS_CARDS: FundamentalCard[] = [
  {
    id: "what-are-standards",
    title: "What Are Security Standards?",
    summary:
      "A security standard is a documented, repeatable set of rules and safeguards that explains how an organization should protect its systems and data.",
    example:
      "Just like building codes specify fire exits and wiring safety before a building opens, ISO/IEC 27001 specifies risk reviews, access controls, and incident plans.",
    deepDive:
      "Standards remove guesswork. Instead of every company inventing security from scratch, teams follow a proven blueprint created by international experts—and can prove to customers that their controls meet a recognized bar.",
    learnMoreHref: "/standards/iso-27001",
    learnMoreLabel: "See ISO/IEC 27001 example",
  },
  {
    id: "standards-vs-frameworks-vs-regulations",
    title: "Standards vs Frameworks vs Regulations",
    summary:
      "Regulations are laws you must obey; standards are specific, often certifiable rulebooks; frameworks are flexible guides for organizing security.",
    example:
      "GDPR and India's DPDP Act are laws. ISO/IEC 27001 is a certifiable standard. NIST CSF 2.0 is a voluntary framework you tailor to your risk.",
    deepDive:
      "Many organizations use all three together: a framework (like NIST CSF) helps design the program, a standard (like ISO 27001) proves it to enterprise buyers, and privacy laws (like GDPR or DPDP) set mandatory legal boundaries.",
    learnMoreHref: "#compare",
    learnMoreLabel: "Compare them side-by-side",
  },
  {
    id: "what-is-compliance",
    title: "What Is Compliance?",
    summary:
      "Compliance means meeting—and being able to demonstrate with evidence—the security or privacy rules that apply to your organization.",
    example:
      "Having a password policy on paper is not compliance. Enforcing MFA across all staff accounts and keeping logs to prove it is compliance.",
    deepDive:
      "Compliance is not a one-time checklist. Whether it is a statutory law, a payment card requirement, or an annual SOC 2 audit, organizations must keep controls operating continuously and retain timestamped evidence.",
    learnMoreHref: "/basics/security",
    learnMoreLabel: "Explore Security Basics",
  },
  {
    id: "why-need-compliance",
    title: "Why Do Organizations Need Compliance?",
    summary:
      "Organizations pursue compliance to win enterprise trust, satisfy contracts, avoid regulatory penalties, and reduce real breach risk.",
    example:
      "A B2B SaaS startup often cannot close a bank or enterprise deal until it presents a SOC 2 Type II report or ISO/IEC 27001 certificate.",
    deepDive:
      "Beyond legal duties and customer questionnaires, structured security programs catch misconfigurations, clarify who owns risk, and prevent costly breaches before attackers exploit them.",
    learnMoreHref: "/cases",
    learnMoreLabel: "See real-world breach cases",
  },
];

export const DISCOVERY_INDUSTRIES = [
  "SaaS / Cloud Software",
  "FinTech / Payments / E-commerce",
  "Healthcare / HealthTech",
  "Enterprise IT / Consulting",
  "Other / General Business",
] as const;

export const DISCOVERY_REGIONS = [
  "India",
  "European Union (EU / EEA)",
  "United States",
  "Global / Multiple Regions",
] as const;

export const DISCOVERY_DATA_TYPES = [
  "Personal Data (names, emails, IDs)",
  "Payment Card Data",
  "Health / Medical Records (PHI)",
  "Business / Enterprise Customer Data",
] as const;

export const DISCOVERY_ACTIVITIES = [
  "Developing Web, Mobile, or API Apps",
  "Selling B2B Software to Enterprises",
  "Hosting or Processing Customer Workloads",
] as const;

export const DISCOVERY_OBJECTIVES = [
  "Win enterprise customer trust / certification",
  "Meet legal & privacy obligations",
  "Build a foundational security program",
] as const;

export interface DiscoveryRecommendation {
  slug: string;
  reason: string;
  applicabilityNote: string;
}

export function computeDiscoveryRecommendations(input: {
  industry: string;
  regions: string[];
  dataTypes: string[];
  activities: string[];
  objective: string;
}): DiscoveryRecommendation[] {
  const recs: DiscoveryRecommendation[] = [];
  const add = (slug: string, reason: string, applicabilityNote: string) => {
    if (!recs.some((r) => r.slug === slug)) {
      recs.push({ slug, reason, applicabilityNote });
    }
  };

  const handlesCards = input.dataTypes.includes("Payment Card Data");
  const handlesHealth = input.dataTypes.includes("Health / Medical Records (PHI)");
  const handlesPersonal = input.dataTypes.includes("Personal Data (names, emails, IDs)");
  const isIndia =
    input.regions.includes("India") ||
    input.regions.includes("Global / Multiple Regions");
  const isEU =
    input.regions.includes("European Union (EU / EEA)") ||
    input.regions.includes("Global / Multiple Regions");
  const isUS =
    input.regions.includes("United States") ||
    input.regions.includes("Global / Multiple Regions");
  const isSaaSOrB2B =
    input.industry === "SaaS / Cloud Software" ||
    input.activities.includes("Selling B2B Software to Enterprises") ||
    input.activities.includes("Hosting or Processing Customer Workloads");

  if (handlesCards || input.industry === "FinTech / Payments / E-commerce") {
    add(
      "pci-dss",
      "Relevant whenever you store, process, or transmit payment card data.",
      "Contractually required by card networks and acquiring banks; scope can often be reduced via tokenized payment gateways."
    );
  }

  if (handlesHealth || input.industry === "Healthcare / HealthTech") {
    add(
      "hipaa",
      "Relevant if you handle Protected Health Information (PHI) for US healthcare entities.",
      "Mandatory US federal law where applicable as a Covered Entity or Business Associate."
    );
  }

  if (isIndia && (handlesPersonal || input.objective === "Meet legal & privacy obligations")) {
    add(
      "dpdp-act",
      "Relevant when processing digital personal data in India or offering goods/services to individuals in India.",
      "Mandatory Indian statutory law (phased enforcement under DPDP Rules 2025, where applicable)."
    );
  }

  if (isEU && (handlesPersonal || input.objective === "Meet legal & privacy obligations")) {
    add(
      "gdpr",
      "Relevant when processing personal data of individuals located in the EU/EEA.",
      "Mandatory EU regulation with extraterritorial scope where applicable."
    );
  }

  if (isSaaSOrB2B || input.objective === "Win enterprise customer trust / certification") {
    add(
      "iso-27001",
      "Global certifiable standard for proving an Information Security Management System (ISMS).",
      "Voluntary standard, frequently required in global B2B enterprise procurement."
    );
    if (isUS || input.industry === "SaaS / Cloud Software") {
      add(
        "soc-2",
        "Independent CPA attestation widely requested by US and global SaaS enterprise buyers.",
        "Voluntary market-driven attestation; complements rather than replaces ISO/IEC 27001."
      );
    }
  }

  if (input.activities.includes("Developing Web, Mobile, or API Apps")) {
    add(
      "owasp-web-asvs",
      "Provides testable engineering requirements (L1–L3) for web apps, APIs, and mobile backends.",
      "Voluntary AppSec standard used by developers and VAPT teams."
    );
  }

  if (
    input.objective === "Build a foundational security program" ||
    recs.length < 2
  ) {
    add(
      "nist-csf",
      "Flexible risk-management framework to structure security governance, detection, and response.",
      "Voluntary framework suitable as a foundational program baseline."
    );
    add(
      "cis-controls",
      "Prioritized technical safeguards (IG1–IG3) to harden endpoints, identities, and networks.",
      "Voluntary technical baseline ideal for practical IT & security teams."
    );
  }

  return recs;
}

export const COMPARISON_INSIGHTS: Array<{
  pair: [string, string];
  note: string;
}> = [
  {
    pair: ["iso-27001", "soc-2"],
    note: "ISO/IEC 27001 and SOC 2 are not interchangeable. ISO 27001 certifies an Information Security Management System globally, whereas SOC 2 is an independent CPA attestation report over Trust Services Criteria—many B2B SaaS teams pursue both.",
  },
  {
    pair: ["gdpr", "dpdp-act"],
    note: "GDPR and India's DPDP Act share core privacy principles like consent and breach reporting, but differ in legal bases, extraterritorial triggers, Significant Data Fiduciary obligations, and penalty tiers.",
  },
  {
    pair: ["nist-csf", "cis-controls"],
    note: "NIST CSF 2.0 defines *what* security outcomes an organization should govern and manage, while CIS Controls v8.1 provides *prioritized technical steps* (IG1–IG3) to implement them.",
  },
  {
    pair: ["pci-dss", "hipaa"],
    note: "PCI DSS is a contractually enforced payment-industry standard, whereas HIPAA is a US federal statute governing Protected Health Information (PHI).",
  },
];

export function getComparisonInsight(slugA: string, slugB: string): string | null {
  for (const item of COMPARISON_INSIGHTS) {
    if (
      (item.pair[0] === slugA && item.pair[1] === slugB) ||
      (item.pair[0] === slugB && item.pair[1] === slugA)
    ) {
      return item.note;
    }
  }
  return null;
}
