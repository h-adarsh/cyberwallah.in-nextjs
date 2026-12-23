export type StandardGroup =
  | "International General Standards"
  | "Industry-Specific Regulations"
  | "Data Privacy Laws"
  | "Application-Specific Standards";

export type StandardRegion = "Global" | "India" | "US" | "EU";

export type StandardIndustry =
  | "All Industries"
  | "SaaS / Cloud"
  | "Finance / Payments"
  | "Healthcare"
  | "Web & App Engineering";

export type EnforcementType =
  | "Mandatory Law / Regulation"
  | "Voluntary Framework / Standard";

export interface ChecklistItem {
  id: string;
  step: string;
  detail: string;
}

export interface SecurityStandard {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  group: StandardGroup;
  regions: StandardRegion[];
  industries: StandardIndustry[];
  enforcement: EnforcementType;
  latestVersion: string;
  keyControlMetric: string;
  tagline: string;
  overview: string;
  issuingBody: string;
  whereUsed: string;
  howUsedSummary: string;
  readinessChecklist: ChecklistItem[];
  certificationAndLicensing: {
    whoAudits: string;
    howCertified: string;
    costModel: string;
  };
  penaltiesAndBenefits: {
    penalties: string;
    benefits: string;
  };
  relatedGlossarySlugs: string[];
  owaspHubHref?: string;
}

export const STANDARD_GROUPS: StandardGroup[] = [
  "International General Standards",
  "Industry-Specific Regulations",
  "Data Privacy Laws",
  "Application-Specific Standards",
];

export const STANDARD_REGIONS: StandardRegion[] = [
  "Global",
  "India",
  "US",
  "EU",
];

export const STANDARD_INDUSTRIES: StandardIndustry[] = [
  "All Industries",
  "SaaS / Cloud",
  "Finance / Payments",
  "Healthcare",
  "Web & App Engineering",
];

export const SECURITY_STANDARDS: SecurityStandard[] = [
  {
    slug: "iso-27001",
    code: "ISO 27001",
    name: "ISO/IEC 27001 & 27002",
    shortName: "ISO/IEC 27001",
    group: "International General Standards",
    regions: ["Global", "India", "EU", "US"],
    industries: ["All Industries", "SaaS / Cloud", "Finance / Payments"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "2022 Edition · 93 Annex A Controls",
    keyControlMetric: "ISMS Clauses (4–10) + 93 Controls across 4 Themes",
    tagline:
      "The global gold standard for building, operating, and certifying an Information Security Management System (ISMS).",
    overview:
      "ISO/IEC 27001 defines the requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS) to safeguard confidentiality, integrity, and availability of sensitive organizational and customer data. Companion standard ISO/IEC 27002 provides detailed implementation guidance for each security control.",
    issuingBody:
      "International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC), via Joint Technical Committee ISO/IEC JTC 1/SC 27.",
    whereUsed:
      "Adopted worldwide across IT/SaaS providers, banks, fintechs, healthcare vendors, telecoms, and government contractors—especially common in enterprise B2B procurement across India, Europe, APAC, and North America.",
    howUsedSummary:
      "Organizations define their ISMS scope, perform a formal risk assessment, pick applicable controls from Annex A's 93 controls (grouped into Organizational, People, Physical, and Technological themes), write a Statement of Applicability (SoA), run internal audits, and close gaps before external audit.",
    readinessChecklist: [
      {
        id: "scope",
        step: "Define ISMS scope & context",
        detail:
          "Document business units, cloud infrastructure, offices, and data flows covered by the ISMS (Clauses 4.1–4.3).",
      },
      {
        id: "policy",
        step: "Establish top-management security policy",
        detail:
          "Assign executive ownership, roles, and measurable information security objectives (Clause 5 & 6.2).",
      },
      {
        id: "risk-assessment",
        step: "Conduct formal risk assessment & treatment plan",
        detail:
          "Identify assets, threats, vulnerabilities, and risk owners; decide whether to mitigate, transfer, avoid, or accept each risk.",
      },
      {
        id: "soa-93",
        step: "Map 93 Annex A controls & write Statement of Applicability (SoA)",
        detail:
          "Evaluate all 93 ISO/IEC 27001:2022 controls (Organizational, People, Physical, Technological) and justify inclusions/exclusions.",
      },
      {
        id: "evidence",
        step: "Operate controls & collect audit evidence",
        detail:
          "Run access reviews, MFA enforcement, vulnerability scans, vendor checks, and incident drills with timestamped logs.",
      },
      {
        id: "internal-audit",
        step: "Run internal ISMS audit & management review",
        detail:
          "Verify control effectiveness independently (Clause 9.2–9.3) and resolve nonconformities prior to external audit.",
      },
      {
        id: "stage-audit",
        step: "Complete Stage 1 & Stage 2 certification audits",
        detail:
          "Pass accredited Certification Body documentation review (Stage 1) and operational implementation testing (Stage 2).",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Independent accredited Certification Bodies (such as BSI, TÜV, SGS, DNV, or NABCB-accredited auditors).",
      howCertified:
        "Requires passing Stage 1 (design/documentation) and Stage 2 (operating effectiveness) audits, followed by annual surveillance audits and a 3-year recertification cycle.",
      costModel:
        "Paid standard document (~CHF 120–170 from ISO) plus external Certification Body audit fees (typically several thousand USD depending on headcount and scope).",
    },
    penaltiesAndBenefits: {
      penalties:
        "No direct government statutory fine by itself, though failed audits block certification renewal and breach contractual enterprise security clauses—costing major B2B deals.",
      benefits:
        "Globally recognized independent trust seal that accelerates enterprise vendor onboarding, satisfies regulatory baselines (such as RBI/DPDP readiness), and lowers breach risk.",
    },
    relatedGlossarySlugs: ["iso-27001", "grc", "risk-assessment", "cia-triad"],
  },
  {
    slug: "nist-csf",
    code: "NIST CSF 2.0",
    name: "NIST Cybersecurity Framework (CSF)",
    shortName: "NIST CSF 2.0",
    group: "International General Standards",
    regions: ["US", "Global"],
    industries: ["All Industries", "SaaS / Cloud", "Finance / Payments"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "CSF 2.0 (Feb 2024) · 6 Core Functions",
    keyControlMetric: "Govern · Identify · Protect · Detect · Respond · Recover",
    tagline:
      "Flexible, risk-based lifecycle framework widely used to structure national and enterprise cybersecurity programs.",
    overview:
      "Created by the U.S. National Institute of Standards and Technology, NIST CSF organizes cybersecurity outcomes into plain-language tiers and six core functions—adding 'Govern' in CSF 2.0 alongside Identify, Protect, Detect, Respond, and Recover—so executives and engineers speak one shared risk language.",
    issuingBody:
      "National Institute of Standards and Technology (NIST), U.S. Department of Commerce.",
    whereUsed:
      "Originally built for U.S. critical infrastructure (energy, banking, defense suppliers), now used globally by startups, enterprises, SOC teams, and board risk committees across every sector.",
    howUsedSummary:
      "Teams assess their Current Profile against the 6 CSF functions, define a Target Profile aligned to business risk tolerance and Implementation Tiers (1–4), map technical controls (e.g., NIST SP 800-53 or CIS Controls) to close priority gaps, and track maturity over time.",
    readinessChecklist: [
      {
        id: "govern",
        step: "Govern (GV): Align cybersecurity with business risk & roles",
        detail:
          "Establish leadership oversight, risk strategy, supply-chain security policy, and clear accountability.",
      },
      {
        id: "identify",
        step: "Identify (ID): Inventory assets, data flows & crown jewels",
        detail:
          "Catalog hardware, cloud workloads, SaaS apps, third-party APIs, and top business risks.",
      },
      {
        id: "protect",
        step: "Protect (PR): Enforce preventive security controls",
        detail:
          "Roll out MFA, least-privilege IAM, encryption at rest/in transit, endpoint hardening, and security training.",
      },
      {
        id: "detect",
        step: "Detect (DE): Monitor anomalies & security telemetry",
        detail:
          "Centralize logs in SIEM/SOC tooling and alert quickly on suspicious logins, malware, or unauthorized access.",
      },
      {
        id: "respond",
        step: "Respond (RS): Prepare & rehearse incident containment",
        detail:
          "Maintain tested incident response playbooks, escalation paths, and forensic evidence procedures.",
      },
      {
        id: "recover",
        step: "Recover (RC): Restore services cleanly from tested backups",
        detail:
          "Verify immutable offline backups, RTO/RPO targets, and stakeholder communications after disruptions.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "No official NIST CSF certification exists; organizations run self-assessments or independent gap assessments by consulting firms.",
      howCertified:
        "Used as an internal governance and maturity roadmap (often mapped alongside SOC 2 or ISO 27001 audits rather than certified separately).",
      costModel:
        "100% Free — all NIST CSF 2.0 PDFs, Informative References, and Implementation Examples are public domain.",
    },
    penaltiesAndBenefits: {
      penalties:
        "Voluntary framework with no direct fines, though U.S. federal contracts or sector regulators (e.g., NYDFS, defense/CMMC) frequently mandate aligned controls.",
      benefits:
        "Free, intuitive lifecycle structure across prevention, detection, and recovery—ideal for building a real security program from scratch or answering SOC/GRC interview questions.",
    },
    relatedGlossarySlugs: ["nist-csf", "incident-response", "siem", "zero-trust"],
  },
  {
    slug: "cis-controls",
    code: "CIS Controls v8.1",
    name: "CIS Critical Security Controls",
    shortName: "CIS Controls",
    group: "International General Standards",
    regions: ["Global", "US"],
    industries: ["All Industries", "SaaS / Cloud", "Web & App Engineering"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "v8.1 (June 2024) · 18 Controls",
    keyControlMetric: "18 Controls · 153 Safeguards across IG1 / IG2 / IG3",
    tagline:
      "Prioritized, hands-on technical hygiene checklist built to stop the most common real-world cyberattacks.",
    overview:
      "Whereas ISO 27001 and NIST CSF focus heavily on governance and management processes, the CIS Critical Security Controls provide a crisp, prioritized technical defense playbook—telling engineers exactly what to lock down first across endpoints, accounts, cloud, and networks.",
    issuingBody:
      "Center for Internet Security (CIS), a global nonprofit cybersecurity community.",
    whereUsed:
      "Widely adopted by IT ops, SecOps, MSPs, and growing startups worldwide—and used as a practical implementation baseline mapped directly to NIST CSF, ISO 27001, and PCI DSS.",
    howUsedSummary:
      "Organizations pick their Implementation Group based on risk and team size: IG1 (56 essential cyber-hygiene safeguards for every company), IG2 (medium/complex orgs), or IG3 (mature security teams defending against advanced threats), paired with OS/cloud CIS Benchmarks.",
    readinessChecklist: [
      {
        id: "inventories",
        step: "CIS 1 & 2: Maintain hardware & authorized software inventories",
        detail:
          "Track every laptop, server, VM, and allowed application; remove unauthorized or unsupported tools.",
      },
      {
        id: "data-secure-config",
        step: "CIS 3 & 4: Classify sensitive data & harden configs (CIS Benchmarks)",
        detail:
          "Disable default accounts, close unused ports, enforce disk encryption, and apply OS/cloud hardening baselines.",
      },
      {
        id: "iam-mfa",
        step: "CIS 5 & 6: Lock down accounts, admin privileges & MFA",
        detail:
          "Enforce MFA everywhere, separate standard vs. admin accounts, and revoke dormant credentials quickly.",
      },
      {
        id: "vuln-logs",
        step: "CIS 7 & 8: Patch vulnerabilities & centralize audit logs",
        detail:
          "Run automated OS/app vulnerability scanning, patch critical flaws rapidly, and retain structured logs.",
      },
      {
        id: "malware-recovery",
        step: "CIS 10 & 11: Deploy EDR/anti-malware & isolated backups",
        detail:
          "Protect endpoints with modern EDR and maintain encrypted, immutable backups tested for restoration.",
      },
      {
        id: "awareness-ir",
        step: "CIS 14 & 17: Train staff against phishing & test incident response",
        detail:
          "Run regular phishing awareness training and yearly tabletop exercises.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "No formal 'CIS certification' for organizations; third-party assessors or MSPs verify CIS alignment as part of security audits or cyber-insurance reviews.",
      howCertified:
        "Teams track safeguard scores using the free CIS CSAT (Controls Self Assessment Tool) and CIS-CAT hardening scanners.",
      costModel:
        "Free PDF framework & Community Benchmarks; optional CIS SecureSuite membership unlocks automated scanning benchmarks and enterprise tools.",
    },
    penaltiesAndBenefits: {
      penalties:
        "No statutory penalties for non-use, though insurers and state laws (e.g., 'safe harbor' cybersecurity statutes in several U.S. states) reward proven CIS adoption.",
      benefits:
        "Gives small teams immediate, actionable priorities (IG1 first!) without months of paperwork—stopping ransomware, credential theft, and misconfigurations fast.",
    },
    relatedGlossarySlugs: ["least-privilege", "mfa", "patch-management", "edr"],
  },
  {
    slug: "pci-dss",
    code: "PCI DSS v4.0.1",
    name: "PCI DSS (Payment Card Industry Data Security Standard)",
    shortName: "PCI DSS",
    group: "Industry-Specific Regulations",
    regions: ["Global", "India", "US", "EU"],
    industries: ["Finance / Payments", "SaaS / Cloud", "Web & App Engineering"],
    enforcement: "Mandatory Law / Regulation",
    latestVersion: "v4.0.1 (2024) · 12 Core Requirements",
    keyControlMetric: "12 Requirements across 6 Control Objectives (SAQ / QSA)",
    tagline:
      "Mandatory technical & operational standard for any business that stores, processes, or transmits payment card data.",
    overview:
      "PCI DSS protects cardholder data (PAN, expiry date, CVV/CVC, cardholder name) across merchants, payment gateways, banks, and SaaS billing integrations. Even startups using Stripe or Razorpay must verify their scope and complete the proper Self-Assessment Questionnaire (SAQ).",
    issuingBody:
      "PCI Security Standards Council (PCI SSC), founded by Visa, Mastercard, American Express, Discover, and JCB.",
    whereUsed:
      "Mandatory globally for every e-commerce merchant, fintech, payment processor, POS vendor, and bank touching branded credit or debit cards (including RBI-regulated Indian payment aggregators).",
    howUsedSummary:
      "Companies isolate the Cardholder Data Environment (CDE) via network segmentation, avoid storing sensitive auth data (CVV), enforce strong TLS & encryption, implement MFA on all admin/CDE access, scan continuously (ASV), and submit an annual SAQ or full QSA Report on Compliance (RoC).",
    readinessChecklist: [
      {
        id: "scope-cde",
        step: "Map cardholder data flows & minimize CDE scope",
        detail:
          "Use hosted checkout / tokenization so raw card numbers never hit your app servers whenever possible.",
      },
      {
        id: "network-firewall",
        step: "Segment CDE networks & maintain strict firewall rules",
        detail:
          "Separate payment systems from general corporate or public servers; change all vendor defaults (Req 1 & 2).",
      },
      {
        id: "protect-stored",
        step: "Never store CVV/PIN & encrypt stored PAN with strong crypto",
        detail:
          "Mask PAN in UIs and manage cryptographic keys securely with rotation (Req 3 & 4).",
      },
      {
        id: "access-mfa",
        step: "Enforce least privilege & MFA for all CDE & remote access",
        detail:
          "Authenticate every non-console admin login and remote user with MFA (Req 7 & 8).",
      },
      {
        id: "vuln-asv",
        step: "Run quarterly ASV external scans, SAST/DAST & annual pentests",
        detail:
          "Patch critical vulnerabilities promptly and verify payment scripts (Req 6 & 11 — incl. v4.0.1 client-side script checks).",
      },
      {
        id: "logging-saq",
        step: "Log all CDE access & complete annual SAQ or QSA RoC",
        detail:
          "Monitor logs daily, keep 12-month audit retention, and file Attestation of Compliance (AoC).",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Qualified Security Assessors (QSAs) & Approved Scanning Vendors (ASVs) for large/Level-1 merchants, or acquiring-bank verified Self-Assessment Questionnaires (SAQs) for smaller merchants.",
      howCertified:
        "Annual cycle resulting in an Attestation of Compliance (AoC) plus quarterly passing external ASV vulnerability scans.",
      costModel:
        "Standard documents are free on pcisecuritystandards.org; ASV scans & QSA audits are paid services (higher cost as transaction volume increases).",
    },
    penaltiesAndBenefits: {
      penalties:
        "Card brands & acquiring banks impose monthly fines ($5,000–$100,000+/month), higher transaction fees, forensic audit costs after breaches, or complete revocation of card-processing ability.",
      benefits:
        "Dramatically reduces payment fraud & card-skimming breaches (like Magecart), keeps merchant processing active, and builds checkout trust.",
    },
    relatedGlossarySlugs: ["pci-dss", "tokenization", "encryption", "vapt"],
  },
  {
    slug: "hipaa",
    code: "HIPAA",
    name: "HIPAA (Health Insurance Portability & Accountability Act)",
    shortName: "HIPAA",
    group: "Industry-Specific Regulations",
    regions: ["US"],
    industries: ["Healthcare", "SaaS / Cloud"],
    enforcement: "Mandatory Law / Regulation",
    latestVersion: "HIPAA Privacy, Security & Breach Notification Rules",
    keyControlMetric: "Administrative · Physical · Technical Safeguards for ePHI",
    tagline:
      "Mandatory U.S. federal healthcare law protecting patient medical records and electronic Protected Health Information (ePHI).",
    overview:
      "HIPAA sets strict legal protections for medical records and health data (PHI / ePHI). Any U.S. healthcare provider, insurer ('Covered Entity') or cloud/AI vendor handling patient health data on their behalf ('Business Associate') must implement Administrative, Physical, and Technical Safeguards.",
    issuingBody:
      "U.S. Congress & enforced by the U.S. Department of Health and Human Services (HHS) Office for Civil Rights (OCR).",
    whereUsed:
      "Required across U.S. hospitals, clinics, health insurers, telehealth startups, medical billing vendors, and global SaaS/engineering teams building healthcare software for U.S. clients.",
    howUsedSummary:
      "Organizations sign Business Associate Agreements (BAAs) with cloud/software vendors, run a HIPAA Risk Analysis, enforce unique user IDs, access controls, encryption, audit logs, physical facility controls, and notify HHS/affected patients within 60 days if unsecured PHI is breached.",
    readinessChecklist: [
      {
        id: "baa",
        step: "Identify PHI flows & sign Business Associate Agreements (BAAs)",
        detail:
          "Ensure every cloud host, database, logging vendor, or contractor touching ePHI signs a BAA before onboarding.",
      },
      {
        id: "risk-analysis",
        step: "Conduct & document an annual HIPAA Security Risk Analysis",
        detail:
          "Assess threats and vulnerabilities to ePHI confidentiality, integrity, and availability (45 CFR §164.308).",
      },
      {
        id: "admin-safeguards",
        step: "Administrative Safeguards: Privacy/Security Officer & training",
        detail:
          "Appoint responsible officers, train workforce members, and maintain sanction & contingency plans.",
      },
      {
        id: "technical-safeguards",
        step: "Technical Safeguards: RBAC, encryption, MFA & audit logs",
        detail:
          "Enforce unique logins, auto-logoff, encryption in transit/at rest, and immutable ePHI access audit trails.",
      },
      {
        id: "physical-safeguards",
        step: "Physical Safeguards: Facility access & device disposal",
        detail:
          "Lock down workstations/servers handling ePHI and securely wipe retired storage media.",
      },
      {
        id: "breach-rule",
        step: "Breach Notification Plan (60-day reporting SLA)",
        detail:
          "Prepare incident investigation steps to notify affected individuals, HHS OCR, and media (for >= 500 records) cleanly.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Enforced and audited by HHS OCR (especially following breaches or complaints). Note: There is NO official government 'HIPAA certification'—private badges only confirm third-party readiness.",
      howCertified:
        "Vendors demonstrate compliance via documented Risk Analyses, BAAs, and independent attestation reports (often combined with SOC 2 Type II or HITRUST CSF).",
      costModel:
        "Law/regulation text is free; optional third-party readiness audits or HITRUST certification carry consulting & auditor costs.",
    },
    penaltiesAndBenefits: {
      penalties:
        "Tiered HHS OCR civil fines (hundreds to tens of thousands per violation, exceeding $2M+/year per violation category) plus criminal charges for willful wrongful disclosure of PHI.",
      benefits:
        "Mandatory prerequisite to sell software or health services into U.S. hospitals and protects patients against sensitive medical identity exposure.",
    },
    relatedGlossarySlugs: ["pii", "rbac", "encryption", "incident-response"],
  },
  {
    slug: "soc-2",
    code: "SOC 2",
    name: "SOC 2 (System and Organization Controls 2)",
    shortName: "SOC 2",
    group: "Industry-Specific Regulations",
    regions: ["US", "Global"],
    industries: ["SaaS / Cloud", "Web & App Engineering", "Finance / Payments"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "AICPA Trust Services Criteria (Security + 4 Optional)",
    keyControlMetric: "Security (Required) · Availability · Processing Integrity · Confidentiality · Privacy",
    tagline:
      "The go-to customer-trust audit report proving how B2B SaaS and cloud companies protect customer data.",
    overview:
      "SOC 2 is an auditing framework developed by the AICPA specifically for service organizations (cloud platforms, SaaS startups, managed providers). Unlike ISO 27001's one-size certification, SOC 2 evaluates controls customized to your company against the Trust Services Criteria—producing either a Type I (design at a point in time) or Type II (proven operation over 3–12 months) attestation report.",
    issuingBody:
      "American Institute of Certified Public Accountants (AICPA).",
    whereUsed:
      "Practically mandatory in B2B sales for North American and global SaaS companies—including Indian SaaS startups selling to U.S. & enterprise buyers.",
    howUsedSummary:
      "Companies pick relevant Trust Services Criteria (Security is mandatory; Availability, Confidentiality, Processing Integrity, and Privacy are optional), implement controls across access, change management, monitoring, and vendor risk, collect automated evidence over an audit window, and undergo testing by a licensed CPA firm.",
    readinessChecklist: [
      {
        id: "criteria",
        step: "Select Trust Services Criteria & Type I vs. Type II scope",
        detail:
          "Start with Security (Common Criteria), and add Availability or Confidentiality if enterprise SLAs require them.",
      },
      {
        id: "iam-change",
        step: "Enforce SSO/MFA, RBAC & peer-reviewed CI/CD changes",
        detail:
          "Verify every production deployment has PR review/approval and access reviews happen quarterly.",
      },
      {
        id: "policies-hr",
        step: "Roll out background checks, security training & written policies",
        detail:
          "Document onboarding/offboarding checklists, acceptable use, and annual employee acknowledgments.",
      },
      {
        id: "monitoring",
        step: "Configure cloud vulnerability scanning, alerts & incident response",
        detail:
          "Show auditors active alerting on production infra, timely patching, and tested backup restores.",
      },
      {
        id: "vendor-risk",
        step: "Review subservice providers & annual pentests",
        detail:
          "Collect SOC 2 reports from AWS/GCP/Cloudflare and remediate external VAPT findings.",
      },
      {
        id: "cpa-audit",
        step: "Complete CPA Type I or Type II observation window",
        detail:
          "Provide sample evidence across the 3–12 month Type II period to earn your clean CPA attestation report.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Must be performed and signed by an independent licensed CPA firm (Certified Public Accountant).",
      howCertified:
        "Outputs a detailed confidential SOC 2 Report (shared with enterprise prospects under NDA) rather than a public badge; renewed annually for Type II continuity.",
      costModel:
        "Trust Services Criteria PDF is free/low-cost; CPA audit fees + compliance automation tools typically cost several thousand to tens of thousands of USD annually.",
    },
    penaltiesAndBenefits: {
      penalties:
        "No government fines for lacking SOC 2, though enterprise buyers routinely stall or reject SaaS deals without a current SOC 2 Type II report—and a qualified/adverse CPA opinion hurts customer credibility.",
      benefits:
        "Eliminates repetitive 300-question enterprise security questionnaires and unlocks high-value U.S. & global B2B contracts fast.",
    },
    relatedGlossarySlugs: ["soc-2", "grc", "sso", "mfa"],
  },
  {
    slug: "gdpr",
    code: "GDPR",
    name: "GDPR (General Data Protection Regulation)",
    shortName: "GDPR",
    group: "Data Privacy Laws",
    regions: ["EU", "Global"],
    industries: ["All Industries", "SaaS / Cloud", "Web & App Engineering"],
    enforcement: "Mandatory Law / Regulation",
    latestVersion: "Regulation (EU) 2016/679 (Enforced since May 2018)",
    keyControlMetric: "7 Principles · 8 Data Subject Rights · 72h Breach Notification",
    tagline:
      "The world's strictest data privacy law governing personal data of people inside the European Union & EEA.",
    overview:
      "GDPR applies to ANY organization worldwide—even outside Europe—if it offers goods/services to or monitors the behavior of individuals in the EU/EEA. It mandates explicit legal bases for collecting personal data, Privacy by Design, strict cross-border transfer safeguards, user deletion/access rights, and a 72-hour breach reporting clock.",
    issuingBody:
      "European Parliament & Council of the European Union; enforced by National Data Protection Authorities (DPAs) coordinated via the EDPB.",
    whereUsed:
      "Enforced across all 27 EU member states + EEA, and followed globally by SaaS apps, ad-tech, websites, analytics platforms, and enterprises serving European users.",
    howUsedSummary:
      "Organizations maintain Records of Processing Activities (RoPA), collect clear opt-in consent (no pre-ticked boxes!), honor Subject Access & Erasure ('Right to be Forgotten') requests within 30 days, sign Data Processing Agreements (DPAs), encrypt/minimize PII, and report qualifying breaches within 72 hours.",
    readinessChecklist: [
      {
        id: "lawful-basis",
        step: "Map personal data & document a valid Lawful Basis",
        detail:
          "Identify Consent, Contract, Legal Obligation, or Legitimate Interest for every user data field collected.",
      },
      {
        id: "consent-cookies",
        step: "Fix privacy notices & cookie banners (no dark patterns)",
        detail:
          "Provide transparent privacy notices and equal 'Accept' / 'Reject' choices before non-essential trackers load.",
      },
      {
        id: "dsar",
        step: "Build workflows for User Rights (Access, Rectify, Delete, Export)",
        detail:
          "Respond cleanly to Data Subject Access & Erasure requests within the statutory 1-month deadline.",
      },
      {
        id: "dpa-transfers",
        step: "Sign Vendor DPAs & secure cross-border data transfers (SCCs)",
        detail:
          "Review sub-processors and apply Standard Contractual Clauses when EU data leaves the EEA.",
      },
      {
        id: "privacy-design",
        step: "Apply Data Minimization, Encryption & DPIAs",
        detail:
          "Only store needed fields, run Data Protection Impact Assessments (DPIAs) for high-risk profiling, and encrypt PII.",
      },
      {
        id: "breach-72h",
        step: "Enforce 72-hour breach notification readiness",
        detail:
          "Detect incidents quickly so supervisory authorities can be notified within 72 hours when personal data is at risk.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Enforced and audited by EU national Data Protection Authorities (e.g., CNIL in France, ICO in UK GDPR, BfDI in Germany).",
      howCertified:
        "Mandatory statutory compliance (not an optional certificate), though organizations use DPO appointments, DPIAs, and ISO 27701 to evidence conformance.",
      costModel:
        "Free official legal text (EUR-Lex); compliance involves internal engineering, legal review, and optional Data Protection Officer (DPO) staffing.",
    },
    penaltiesAndBenefits: {
      penalties:
        "Two severe tiers: up to €10M or 2% of global annual turnover (lower tier), and up to €20M or 4% of global annual turnover (whichever is higher) for core violations.",
      benefits:
        "Earns European enterprise & user trust, curbs risky shadow data collection, and satisfies baseline privacy laws across multiple countries simultaneously.",
    },
    relatedGlossarySlugs: ["gdpr", "pii", "encryption", "data-breach"],
  },
  {
    slug: "dpdp-act",
    code: "DPDP Act",
    name: "DPDP Act 2023 & DPDP Rules 2025 (Digital Personal Data Protection, India)",
    shortName: "DPDP Act & Rules 2025",
    group: "Data Privacy Laws",
    regions: ["India", "Global"],
    industries: ["All Industries", "SaaS / Cloud", "Finance / Payments", "Healthcare", "Web & App Engineering"],
    enforcement: "Mandatory Law / Regulation",
    latestVersion: "Act 2023 · DPDP Rules, 2025 (G.S.R. 843(E)–846(E))",
    keyControlMetric: "Phased Enforcement (Nov 2025 – May 2027) · Up to ₹250 Cr",
    tagline:
      "India's comprehensive data privacy law (DPDP Act 2023) and implementing framework (DPDP Rules 2025) governing digital personal data inside India and overseas.",
    overview:
      "The Digital Personal Data Protection (DPDP) Act, 2023—operationalized by the DPDP Rules, 2025 notified on 13 Nov 2025 (G.S.R. 843(E)–846(E))—governs how organizations ('Data Fiduciaries') process digital personal data of individuals ('Data Principals') in India and abroad when offering goods or services to people in India. Enforcement phases in across three milestones ending 13 May 2027.",
    issuingBody:
      "Parliament of India (Ministry of Electronics and Information Technology — MeitY); enforced by the Data Protection Board of India.",
    whereUsed:
      "Mandatory across Indian startups, banks, fintechs, ed-tech, e-commerce, telecoms, healthcare apps, and foreign platforms serving users located in India.",
    howUsedSummary:
      "Fiduciaries must show clear itemized consent notices (available in English and 8th-Schedule Indian languages), process data strictly for specified lawful purposes, verify verifiable parental consent for children (<18), safeguard data with reasonable security controls, delete data once purpose ends, and report personal data breaches promptly.",
    readinessChecklist: [
      {
        id: "notice-consent",
        step: "Show clear itemized Consent Notices in plain language",
        detail:
          "Explain exactly what personal data is collected and why, with simple withdrawal equally easy as giving consent.",
      },
      {
        id: "rights-grievance",
        step: "Enable Data Principal access, correction, erasure & grievance officer",
        detail:
          "Publish Data Protection Officer / Grievance contact details and respond to user deletion/correction requests.",
      },
      {
        id: "children-data",
        step: "Protect Children's Data (<18 years) cleanly",
        detail:
          "Obtain verifiable parental consent and avoid behavioral tracking or targeted advertising aimed at children.",
      },
      {
        id: "security-safeguards",
        step: "Enforce reasonable technical security & access controls",
        detail:
          "Apply encryption, MFA, least-privilege IAM, logging, and OWASP coding controls to prevent data breaches.",
      },
      {
        id: "retention-purge",
        step: "Erase personal data once purpose is fulfilled or consent withdrawn",
        detail:
          "Enforce automated retention limits and delete inactive records unless another Indian law requires keeping them.",
      },
      {
        id: "breach-board",
        step: "Prepare breach reporting to the Data Protection Board & affected users",
        detail:
          "Document incident response triggers to notify the Board and every affected individual without undue delay.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Enforced by the Data Protection Board of India; Significant Data Fiduciaries (SDFs) must also appoint an India-based DPO and undergo independent Data Audits & DPIAs.",
      howCertified:
        "Statutory legal compliance rather than an optional certificate; organizations demonstrate compliance through audit trails, consent logs, and SDF independent data audits.",
      costModel:
        "Free official statute text (MeitY / India Code); internal engineering for consent management and SDF audit fees apply as applicable.",
    },
    penaltiesAndBenefits: {
      penalties:
        "Heavy financial penalties scaled by offense—up to ₹200 crore for failing to notify breaches or protect children's data, and up to ₹250 crore for failing to maintain reasonable security safeguards.",
      benefits:
        "Eliminates regulatory risk in India's booming fintech/SaaS market, aligns products with global privacy standards (like GDPR), and protects user trust.",
    },
    relatedGlossarySlugs: ["dpdp-act", "gdpr", "pii", "cookies-security-flags"],
  },
  {
    slug: "owasp-web-asvs",
    code: "OWASP ASVS v5.0",
    name: "OWASP Top 10:2025 & OWASP ASVS",
    shortName: "OWASP Top 10 & ASVS",
    group: "Application-Specific Standards",
    regions: ["Global", "India", "US", "EU"],
    industries: ["Web & App Engineering", "SaaS / Cloud", "Finance / Payments"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "OWASP ASVS v5.0 (May 2025) & Top 10:2025",
    keyControlMetric: "ASVS Levels L1 · L2 · L3 + Top 10:2025 (Web, API, LLM, Mobile)",
    tagline:
      "The developer & VAPT benchmark for testing and engineering secure web, API, mobile, and LLM applications.",
    overview:
      "While OWASP Top 10:2025 highlights the ten most critical real-world risk categories (Broken Access Control, Misconfiguration, Supply Chain, Injection, Exceptional Conditions), the OWASP Application Security Verification Standard (ASVS v5.0, released May 2025) gives engineering and QA teams concrete, testable security requirements across 3 assurance levels (L1, L2, L3).",
    issuingBody:
      "Open Worldwide Application Security Project (OWASP Foundation) — open global security community.",
    whereUsed:
      "Used by web/mobile developers, AppSec engineers, VAPT pentesters, fintech compliance audits (RBI/PCI-DSS), and security hiring interviews worldwide.",
    howUsedSummary:
      "Teams choose an ASVS v5.0 target level—Level 1 (baseline hygiene for every app), Level 2 (standard for apps handling sensitive PII/business data), or Level 3 (high-assurance banking/healthcare/critical systems)—pair it with OWASP Top 10 VAPT testing, and verify controls in CI/CD & code review.",
    readinessChecklist: [
      {
        id: "asvs-level",
        step: "Choose your OWASP ASVS v5.0 target level (L1, L2, or L3)",
        detail:
          "Baseline every public app at Level 1; enforce Level 2 for SaaS/PII apps and Level 3 for banking or critical infrastructure.",
      },
      {
        id: "auth-access",
        step: "Verify deny-by-default authorization & strong authentication",
        detail:
          "Test object-level IDOR/BOLA authorization on every API route and enforce phishing-resistant MFA + safe sessions.",
      },
      {
        id: "input-output",
        step: "Validate inputs, parameterize queries & enforce strict CSP",
        detail:
          "Stop SQLi, XSS, SSRF, and command injection using prepared statements, schema checks, and output encoding.",
      },
      {
        id: "supply-chain-crypto",
        step: "Audit dependencies (SBOM/SCA) & enforce modern TLS + Argon2id",
        detail:
          "Track third-party libraries cleanly (OWASP A03) and avoid broken hashes/ciphers (OWASP A04).",
      },
      {
        id: "errors-logging",
        step: "Fail closed on exceptions & log security events centrally",
        detail:
          "Hide stack traces in production (OWASP A10) and alert on brute-force or access denials (OWASP A09).",
      },
      {
        id: "vapt-retest",
        step: "Run SAST, DAST & periodic manual VAPT before major releases",
        detail:
          "Automate security gates in CI/CD and verify fixes via independent penetration testing.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "No central OWASP 'government certificate' exists; internal AppSec teams and third-party VAPT firms issue assessment/remediation attestation reports mapped to ASVS v5.0 & OWASP Top 10.",
      howCertified:
        "Organizations complete ASVS verification checklists plus manual VAPT sign-offs (often required before fintech/enterprise go-live).",
      costModel:
        "100% Free & Open Source (Creative Commons / Apache licenses on owasp.org); only third-party VAPT consulting is paid if outsourced.",
    },
    penaltiesAndBenefits: {
      penalties:
        "Direct PCI DSS & regulatory failures if web apps ship vulnerable to OWASP Top 10 flaws—plus preventable breaches from SQLi, IDOR, or leaked tokens.",
      benefits:
        "Translates abstract legal rules into concrete developer test cases, embeds security left into SDLC, and serves as the universal VAPT interview language.",
    },
    relatedGlossarySlugs: ["owasp-asvs", "owasp-top-10", "vapt", "sast-dast-sca"],
    owaspHubHref: "/owasp",
  },
  {
    slug: "iso-14001",
    code: "ISO 14000 / 14001",
    name: "ISO 14000 Family & ISO 14001:2026 Environmental Management Systems",
    shortName: "ISO 14000 / ISO 14001",
    group: "International General Standards",
    regions: ["Global", "India", "EU", "US"],
    industries: ["All Industries", "SaaS / Cloud", "Finance / Payments"],
    enforcement: "Voluntary Framework / Standard",
    latestVersion: "ISO 14001:2026 (April 2026)",
    keyControlMetric: "EMS Clauses 4–10 (Harmonised Structure) + PDCA Lifecycle",
    tagline:
      "The international standard for Environmental Management Systems (EMS), updated in April 2026 for climate resilience, biodiversity, and supply-chain sustainability.",
    overview:
      "The ISO 14000 family—anchored by its flagship certifiable standard ISO 14001 (alongside ISO 14004 implementation guidance and ISO 19011 auditing guidelines)—enables organizations to systematically manage environmental aspects, legal compliance, pollution prevention, and resource efficiency using the Plan-Do-Check-Act (PDCA) cycle. Published on April 15, 2026, ISO 14001:2026 succeeds ISO 14001:2015 by aligning with ISO's Harmonised Structure (matching ISO/IEC 27001), embedding climate change and biodiversity context (Clauses 4.1–4.2), adding dedicated EMS change management (Clause 6.3), and broadening life-cycle controls over externally provided processes and suppliers.",
    issuingBody:
      "International Organization for Standardization (ISO), prepared by Technical Committee ISO/TC 207 (Environmental management), Subcommittee SC 1.",
    whereUsed:
      "Adopted globally across manufacturing, data centers/cloud infrastructure (energy, cooling, e-waste, Scope 2/3 emissions), energy, construction, logistics, and ESG-driven enterprise supply chains in India, the EU, the US, and worldwide.",
    howUsedSummary:
      "Organizations define EMS boundaries, evaluate environmental aspects (emissions, water, waste, energy, biodiversity, and externally provided services), track applicable legal & regulatory permits, set measurable environmental objectives, enforce operational and emergency controls, and continuously improve via internal audits and management reviews.",
    readinessChecklist: [
      {
        id: "ems-context-climate",
        step: "Map organizational context, climate risks & biodiversity impacts (Clauses 4.1–4.2)",
        detail:
          "Document internal/external environmental conditions including climate change, ecosystem health, pollution, resource availability, and interested-party expectations.",
      },
      {
        id: "ems-aspects-lifecycle",
        step: "Identify significant environmental aspects across the life cycle (Clause 6.1.2)",
        detail:
          "Catalog direct emissions, energy, water, waste, and indirect supply-chain impacts covering design, procurement, operations, and end-of-life disposal.",
      },
      {
        id: "ems-legal-compliance",
        step: "Maintain a compliance register of environmental laws & permits (Clause 6.1.3)",
        detail:
          "Track national, state, and local pollution/e-waste regulations plus voluntary ESG commitments, and schedule periodic compliance evaluations.",
      },
      {
        id: "ems-risk-change",
        step: "Plan risks, opportunities & formal EMS change management (Clauses 6.1.4–6.3)",
        detail:
          "Address environmental risks (6.1.4–6.1.5) and follow ISO 14001:2026's dedicated Clause 6.3 process when modifying facilities, suppliers, or cloud workloads.",
      },
      {
        id: "ems-operations-emergency",
        step: "Enforce operational controls, supplier rules & emergency drills (Clause 8)",
        detail:
          "Control significant aspects across operations and externally provided services, and maintain tested spill/accident emergency response procedures.",
      },
      {
        id: "ems-audit-review",
        step: "Measure KPIs, run internal audits & conduct management review (Clauses 9–10)",
        detail:
          "Monitor calibrated environmental metrics, resolve nonconformities with corrective actions, and transition ISO 14001:2015 systems to 2026 before 2029.",
      },
    ],
    certificationAndLicensing: {
      whoAudits:
        "Accredited third-party certification bodies (BSI, DNV, TÜV, SGS, NABCB-accredited auditors in India) conduct Stage 1 & Stage 2 certification and annual surveillance audits.",
      howCertified:
        "Implement an EMS aligned to Clauses 4–10, complete internal audits and management review, pass external certification audits (valid 3 years), or transition existing 2015 certificates within the 3-year window to 2029.",
      costModel:
        "The official ISO 14001 standard document must be purchased from ISO or national bodies (BIS in India, BSI, ANSI); external audit fees depend on site count and workforce size.",
    },
    penaltiesAndBenefits: {
      penalties:
        "While ISO 14001 itself is voluntary, failing to maintain underlying environmental compliance can lead to regulatory fines, plant shutdowns, ESG audit rejection, and disqualification from government or enterprise RFPs.",
      benefits:
        "Demonstrates credible ESG and sustainability governance, cuts energy/waste operating costs, integrates smoothly with ISO/IEC 27001 & ISO 9001 via Harmonised Structure, and wins green enterprise & public-sector contracts.",
    },
    relatedGlossarySlugs: ["iso-27001", "grc", "risk-assessment"],
  },
];

export function getStandardBySlug(slug: string): SecurityStandard | undefined {
  return SECURITY_STANDARDS.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase(),
  );
}
