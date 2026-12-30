import { DPDPA_DISCLAIMER, DPDPA_MODULES } from "@/data/dpdpa-basics";
import type { StandardProfileData } from "./types";

export const PRIVACY_APPSEC_OTHER_PROFILES: Record<string, StandardProfileData> = {
  gdpr: {
    slug: "gdpr",
    overview: {
      officialName: "General Data Protection Regulation — Regulation (EU) 2016/679",
      abbreviation: "GDPR",
      issuingAuthority: "European Parliament & Council of the European Union",
      latestEdition: "Regulation (EU) 2016/679 (Enforced since May 2018)",
      classification: "Binding Data Privacy Law (EU Regulation)",
      jurisdictionAndIndustry: "EU / EEA + Extraterritorial Global Scope · All Industries",
      officialUrl: "https://commission.europa.eu/law/law-topic/data-protection_en",
      officialLinkLabel: "Official European Commission Data Protection Portal",
    },
    simpleWords: {
      summary:
        "GDPR is Europe's strict privacy law that gives individuals control over their personal data and requires any organization handling EU/EEA residents' data—anywhere in the world—to collect only what is needed, explain why, and protect it.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "Imagine lending your house key to a delivery service just so they can drop off one package. GDPR says they cannot copy your key, sell your address to advertisers, or keep your key forever—and if someone steals their keybox, they must warn authorities within 72 hours.",
    },
    whyItExists: {
      body:
        "Before GDPR, fragmented national privacy laws across Europe could not keep pace with global cloud platforms, behavioral tracking, and cross-border data flows. GDPR establishes one unified legal standard protecting fundamental privacy rights while holding organizations accountable.",
      crossLink: {
        href: "/dictionary/gdpr",
        label: "Review GDPR in the Dictionary",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Mandatory Statutory Law (Controller vs. Processor)",
      leftBody:
        "GDPR is binding law across all 27 EU member states + EEA, and applies extraterritorially to non-EU companies offering goods/services to or monitoring individuals in the EU/EEA. It distinguishes Data Controllers (who decide why/how data is processed) from Data Processors (vendors processing on a Controller's behalf).",
      rightTitle: "DPO & DPIA Triggers",
      rightBody:
        "Organizations conducting large-scale systematic monitoring or high-risk special-category processing must appoint a Data Protection Officer (DPO) and run Data Protection Impact Assessments (DPIAs).",
      cautionNote:
        "GDPR applicability depends on targeting/monitoring criteria and legal roles (Controller vs. Processor). Verify specific obligations with qualified privacy counsel.",
    },
    coreRequirements: {
      heading: "5. Core Principles, Lawful Bases & Data Subject Rights",
      intro:
        "GDPR is anchored by 7 processing principles, 6 lawful bases, 8 individual rights, and strict cross-border transfer rules.",
      accordions: [
        {
          code: "Art. 5",
          title: "7 Data Protection Principles",
          summary:
            "Lawfulness/fairness/transparency, purpose limitation, data minimization, accuracy, storage limitation, integrity & confidentiality (security), and accountability.",
        },
        {
          code: "Art. 6",
          title: "6 Lawful Bases for Processing",
          summary:
            "Every processing activity needs a valid basis: Consent (freely given, unambiguous), Contract, Legal Obligation, Vital Interests, Public Task, or Legitimate Interests.",
        },
        {
          code: "Art. 15–22",
          title: "Data Subject Rights (1-Month Response SLA)",
          summary:
            "Right to be informed, access (DSAR), rectification, erasure ('right to be forgotten'), restriction, data portability, objection, and safeguards around automated decision-making.",
        },
        {
          code: "Art. 33–34",
          title: "72-Hour Breach Notification",
          summary:
            "Controllers must notify the competent supervisory authority within 72 hours of becoming aware of a qualifying personal data breach, and inform affected individuals when risk is high.",
        },
      ],
      cards: [
        {
          id: "controller",
          title: "Data Controller",
          badge: "Determines Purpose & Means",
          description:
            "Decides why and how personal data is processed; bears primary accountability for lawful bases and user rights.",
        },
        {
          id: "processor",
          title: "Data Processor",
          badge: "Acts on Instructions",
          description:
            "Cloud/SaaS vendors processing data solely under a Controller's documented instructions via a Data Processing Agreement (DPA).",
        },
        {
          id: "transfers",
          title: "Cross-Border Transfers",
          badge: "Chapter V",
          description:
            "Moving EU/EEA data outside the EEA requires an adequacy decision, Standard Contractual Clauses (SCCs), or approved safeguards.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (Accountability & Privacy Lifecycle)",
      intro:
        "Organizations embed GDPR through data mapping, privacy-by-design engineering, and rights/breach workflows.",
      workflowType: "GDPR Accountability & Rights Flow",
      steps: [
        {
          step: "1",
          title: "Map Data & RoPA",
          detail: "Build a Record of Processing Activities listing personal data, flows, and retention.",
        },
        {
          step: "2",
          title: "Assign Lawful Basis",
          detail: "Document Consent, Contract, or Legitimate Interest; fix dark-pattern cookie banners.",
        },
        {
          step: "3",
          title: "Sign DPAs & SCCs",
          detail: "Execute Data Processing Agreements and transfer safeguards with sub-processors.",
        },
        {
          step: "4",
          title: "Build DSAR Workflows",
          detail: "Automate export, correction, and deletion requests within the 1-month window.",
        },
        {
          step: "5",
          title: "Run DPIAs & Secure PII",
          detail: "Minimize stored fields, encrypt PII, and run DPIAs for high-risk features.",
        },
        {
          step: "6",
          title: "Ready 72h Reporting",
          detail: "Maintain incident detection and supervisory authority escalation playbooks.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A SaaS productivity app based in Bengaluru launches a freemium plan with users signing up from Germany and France.",
        },
        {
          title: "Problem & Requirement",
          text: "Their analytics SDK sets tracking cookies before consent, and users have no way to export or delete account data.",
        },
        {
          title: "Approach & Outcome",
          text: "They deploy an equal Accept/Reject consent banner, sign DPAs + SCCs with cloud vendors, and add self-serve account export/deletion.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "National Data Protection Authorities (DPAs) & EDPB",
      leftBody:
        "GDPR is enforced by national supervisory authorities (such as CNIL in France or BfDI/state DPAs in Germany) coordinated through the European Data Protection Board (EDPB). There is no single mandatory 'GDPR certificate,' though ISO/IEC 27701 and DPIAs help demonstrate accountability.",
      rightTitle: "What Regulators Examine",
      rightBody:
        "Lawful basis records, transparent privacy notices, valid cookie consent, timely DSAR responses, vendor DPAs, transfer safeguards, and breach handling timelines.",
    },
    documentationAndEvidence: {
      requiredTitle: "Formally Required GDPR Accountability Records",
      requiredItems: [
        "Records of Processing Activities (RoPA — Article 30)",
        "Data Protection Impact Assessments (DPIAs) for high-risk processing (Article 35)",
        "Executed Data Processing Agreements (DPAs) & transfer safeguards (SCCs)",
        "Personal data breach register and 72-hour notification records (Article 33)",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Consent management logs showing opt-in timestamps without pre-ticked boxes",
        "DSAR ticket logs proving 1-month completion SLAs",
        "Encryption-at-rest/in-transit and data-retention purge job logs",
      ],
    },
    consequencesAndImpact: {
      body:
        "GDPR defines two statutory administrative fine tiers: up to €10 million or 2% of total worldwide annual turnover (whichever is higher) for administrative/operational violations, and up to €20 million or 4% of global annual turnover for core principle, consent, or user-rights violations—alongside processing bans and reputational damage.",
    },
    officialReferences: {
      links: [
        {
          title: "European Commission Data Protection Portal",
          subtitle: "Official EU legal framework & guidance (commission.europa.eu)",
          href: "https://commission.europa.eu/law/law-topic/data-protection_en",
          external: true,
        },
        {
          title: "Compare GDPR vs India's DPDP Act",
          subtitle: "Contrast EU and Indian privacy frameworks side-by-side",
          href: "/standards?left=gdpr&right=dpdp-act#compare",
        },
      ],
    },
  },

  "dpdp-act": {
    slug: "dpdp-act",
    overview: {
      officialName: "Digital Personal Data Protection Act, 2023 & DPDP Rules, 2025",
      abbreviation: "DPDP Act / DPDPA",
      issuingAuthority: "Parliament of India (MeitY) · Enforced by Data Protection Board of India",
      latestEdition: "Act 2023 · DPDP Rules, 2025 (G.S.R. 843(E)–846(E))",
      classification: "Binding Data Privacy Law (India Statute & Rules)",
      jurisdictionAndIndustry: "India + Extraterritorial Goods/Services to India · All Industries",
      officialUrl: "https://www.meity.gov.in/",
      officialLinkLabel: "Ministry of Electronics & IT (meity.gov.in)",
    },
    simpleWords: {
      summary:
        "India's DPDP Act 2023 (operationalized by the DPDP Rules 2025) is the law that protects digital personal data of individuals in India—requiring organizations to ask clearly before collecting data, protect it with reasonable security, and delete it when no longer needed.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "If you hand a clinic your phone number and ID to book one appointment, the DPDP Act says they must tell you in plain language why they need it, let you withdraw permission just as easily, keep it locked up safely, and erase it once the purpose ends.",
    },
    whyItExists: {
      body:
        "India's rapid digital growth across UPI, fintech, SaaS, healthcare, and e-commerce created a need for a dedicated, modern personal data protection law establishing clear rights for citizens ('Data Principals') and enforceable accountability for organizations ('Data Fiduciaries').",
      crossLink: {
        href: "/basics/dpdpa",
        label: "Learn DPDP Step-by-Step in DPDPA Basics (6 Modules)",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Mandatory Indian Law (Phased Commencement 2025–2027)",
      leftBody:
        "Applies to processing digital personal data within India, and outside India if linked to offering goods or services to individuals in India. The DPDP Rules, 2025 (notified 13 Nov 2025, G.S.R. 843(E)–846(E)) phase in obligations across three milestones ending 13 May 2027.",
      rightTitle: "Key Legal Roles",
      rightBody:
        "Data Principal (the individual), Data Fiduciary (organization determining purpose/means), Significant Data Fiduciary (SDF — subject to extra DPO, DPIA & independent audit duties), and Consent Manager.",
      cautionNote:
        "Obligations and effective dates depend on phased commencement milestones and statutory exemptions. Verify exact applicability against official MeitY gazette notifications and legal counsel.",
    },
    coreRequirements: {
      heading: "5. Key Roles, Obligations & Enforcement Timeline",
      intro:
        "The Act separates statutory rights and duties from operational mechanics (notices, security safeguards, breach alerts, SDF audits) specified in the DPDP Rules, 2025.",
      accordions: [
        {
          code: "Notice & Consent",
          title: "Itemized Plain-Language Notice & Consent",
          summary:
            "Data Fiduciaries must provide an itemized notice (in English or any 8th-Schedule Indian language) explaining what data is collected and why, with consent withdrawal as easy as giving consent.",
        },
        {
          code: "Children (<18)",
          title: "Verifiable Parental Consent & No Behavioral Tracking",
          summary:
            "Processing personal data of children (<18 years) requires verifiable parental consent and prohibits tracking, behavioral monitoring, or targeted advertising directed at children.",
        },
        {
          code: "Rule 6 Security",
          title: "Reasonable Security Safeguards & Breach Reporting",
          summary:
            "Organizations must implement technical safeguards (encryption, access control, logging, backup) and notify the Data Protection Board of India and affected individuals upon a personal data breach.",
        },
        {
          code: "SDF Duties",
          title: "Significant Data Fiduciary (SDF) Obligations",
          summary:
            "Designated SDFs must appoint an India-based Data Protection Officer (DPO), conduct periodic Data Protection Impact Assessments (DPIAs), and undergo independent Data Audits.",
        },
      ],
      cards: [
        {
          id: "phase-1",
          title: "13 Nov 2025",
          badge: "Notified · Active",
          description:
            "DPDP Rules 2025 notified (G.S.R. 843(E)–846(E)) establishing framework & Data Protection Board setup.",
        },
        {
          id: "phase-2",
          title: "13 Nov 2026",
          badge: "12-Month Milestone",
          description:
            "Consent Manager registration framework & operational readiness milestone.",
        },
        {
          id: "phase-3",
          title: "13 May 2027",
          badge: "18-Month Full Enforcement",
          description:
            "Full substantive fiduciary obligations, consent notices, rights, and penalty provisions take effect.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (DPDP Consent & Fiduciary Lifecycle)",
      intro:
        "Organizations align product flows, security controls, and retention schedules to the Data Principal's consent lifecycle.",
      workflowType: "DPDP Consent & Fiduciary Flow",
      steps: [
        {
          step: "1",
          title: "Inventory Digital PII",
          detail: "Map personal data collected across web, mobile, APIs, and processors.",
        },
        {
          step: "2",
          title: "Deploy Itemized Notices",
          detail: "Present clear purpose notices in English / 8th-Schedule languages before consent.",
        },
        {
          step: "3",
          title: "Gate Children's Data",
          detail: "Enforce verifiable parental consent (<18) and disable targeted ads to minors.",
        },
        {
          step: "4",
          title: "Harden Security Controls",
          detail: "Enforce encryption, least-privilege IAM, logging, and OWASP protections.",
        },
        {
          step: "5",
          title: "Honor Rights & Purge",
          detail: "Provide access/correction/erasure & grievance redressal; auto-purge expired data.",
        },
        {
          step: "6",
          title: "Board Breach Readiness",
          detail: "Prepare workflows to notify the Data Protection Board and affected individuals.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "An Indian ed-tech app collects student phone numbers, parent emails, and behavioral quiz analytics.",
        },
        {
          title: "Problem & Requirement",
          text: "Users under 18 require verifiable parental consent, and behavioral tracking/targeted ads for children are restricted.",
        },
        {
          title: "Approach & Outcome",
          text: "The team implements age-gating + parental consent verification, turns off ad trackers for minors, adds localized consent notices, and enforces retention limits.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "Data Protection Board of India & SDF Independent Audits",
      leftBody:
        "The Data Protection Board of India adjudicates non-compliance and breach inquiries. Organizations designated as Significant Data Fiduciaries (SDFs) must also undergo periodic independent Data Audits and DPIAs.",
      rightTitle: "What Regulators Evaluate",
      rightBody:
        "Valid consent logs, itemized notice clarity, grievance officer responsiveness, security safeguard effectiveness, retention/erasure adherence, and timely breach reporting.",
    },
    documentationAndEvidence: {
      requiredTitle: "Formally Required DPDP Compliance Artifacts",
      requiredItems: [
        "Itemized consent notices and verifiable consent/withdrawal audit logs",
        "Published DPO / Grievance Officer contact details & Data Principal request logs",
        "Data Protection Impact Assessments (DPIAs) & independent audit reports (for SDFs)",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Encryption, MFA, and access-review records supporting Rule 6 security safeguards",
        "Automated data retention & erasure job logs",
        "Incident response playbooks for notifying the Data Protection Board & users",
      ],
    },
    consequencesAndImpact: {
      body:
        "The DPDP Act prescribes tiered statutory financial penalties scaled by offense—including up to ₹200 crore for failing to report personal data breaches or breaching children's data obligations, and up to ₹250 crore for failing to maintain reasonable security safeguards to prevent a breach.",
    },
    officialReferences: {
      links: [
        {
          title: "MeitY Official Portal (India)",
          subtitle: "Ministry of Electronics and Information Technology (meity.gov.in)",
          href: "https://www.meity.gov.in/",
          external: true,
        },
        {
          title: "Compare DPDP Act vs GDPR",
          subtitle: "Side-by-side comparison of India's DPDP Act and EU GDPR",
          href: "/standards?left=dpdp-act&right=gdpr#compare",
        },
      ],
      attributionNote: DPDPA_DISCLAIMER,
    },
    companionTrack: {
      eyebrow: "Visual Companion Track · LAW vs. PRACTICE",
      heading: "Learn Step-by-Step in DPDPA Basics (6 Modules)",
      ctaHref: "/basics/dpdpa",
      ctaLabel: "Open DPDPA Basics",
      items: DPDPA_MODULES.map((mod) => ({
        badge: mod.badge,
        title: mod.title,
        href: `/basics/dpdpa/${mod.slug}`,
      })),
    },
  },

  "owasp-web-asvs": {
    slug: "owasp-web-asvs",
    overview: {
      officialName: "OWASP Top 10:2025 & OWASP ASVS v5.0.0",
      abbreviation: "OWASP ASVS / Top 10",
      issuingAuthority: "OWASP Foundation (Open Global Security Community)",
      latestEdition: "OWASP ASVS v5.0 (May 2025) & Top 10:2025",
      classification: "Application Security Verification Standard (Open Standard)",
      jurisdictionAndIndustry: "Global · Web, API, Mobile & LLM App Engineering",
      officialUrl:
        "https://owasp.org/www-project-application-security-verification-standard/",
      officialLinkLabel: "Official OWASP ASVS Project Page (owasp.org)",
    },
    simpleWords: {
      summary:
        "OWASP Top 10 lists the ten biggest ways web, API, mobile, and AI apps get hacked, while OWASP ASVS v5.0 is the detailed engineering checklist developers and pentesters use to verify an app is actually built securely.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "OWASP Top 10 is like a 'Top 10 Reasons Cars Crash' safety warning. OWASP ASVS is the full mechanic's inspection manual—listing exact brake, airbag, and seatbelt checks (Levels 1, 2, and 3) before the car leaves the factory.",
    },
    whyItExists: {
      body:
        "High-level governance standards say 'secure your software,' but developers need concrete, testable engineering rules for authentication, session management, input validation, cryptography, and API authorization. OWASP ASVS bridges that gap cleanly and openly.",
      crossLink: {
        href: "/owasp/asvs",
        label: "Explore All 345 Controls in the Interactive ASVS v5.0.0 Hub",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Voluntary Open Standard (Not a Certification or Law)",
      leftBody:
        "OWASP ASVS is 100% free, open source, and voluntary—there is no central OWASP government certificate and zero statutory OWASP fines. However, regulators and frameworks (like PCI DSS and fintech VAPT mandates) routinely reference OWASP testing.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "Web, API, mobile, and AI/LLM developers, AppSec engineers, QA teams, and VAPT penetration testers worldwide.",
    },
    coreRequirements: {
      heading: "5. ASVS Assurance Levels (L1, L2, L3) & Top 10 Coverage",
      intro:
        "Instead of one rigid bar for every app, ASVS v5.0 defines three progressive verification levels across 17 chapters and 345 requirements—paired with OWASP Top 10 risk awareness.",
      accordions: [
        {
          code: "Top 10:2025",
          title: "OWASP Top 10 Risk Tracks (Web, API, LLM, Mobile, CI/CD, Docker)",
          summary:
            "Covers the highest-impact real-world risk categories including Broken Access Control, Misconfiguration, Supply Chain, Injection, and Exceptional Conditions.",
        },
        {
          code: "Appendix C",
          title: "ASVS v5.0 Cryptography & Hash Standards",
          summary:
            "Specifies modern approved algorithms (Argon2id, AES-GCM, TLS 1.2/1.3, SHA-2/SHA-3) and flags legacy/broken primitives.",
        },
      ],
      cards: [
        {
          id: "asvs-l1",
          title: "ASVS Level 1 (Baseline)",
          badge: "Every Public App",
          description:
            "Essential hygiene against common automated and black-box vulnerabilities—suitable for all web apps and APIs.",
        },
        {
          id: "asvs-l2",
          title: "ASVS Level 2 (Standard)",
          badge: "Most SaaS & PII Apps",
          description:
            "Defense-in-depth requirements for applications handling sensitive customer PII, payments, or business workflows.",
        },
        {
          id: "asvs-l3",
          title: "ASVS Level 3 (High Assurance)",
          badge: "Banking & Critical Systems",
          description:
            "Rigorous verification for high-value financial, healthcare, defense, or critical infrastructure platforms.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (ASVS Level & SDLC Verification)",
      intro:
        "Engineering teams pick an ASVS target level early in design and verify controls continuously through CI/CD and VAPT.",
      workflowType: "ASVS Level & SDLC Verification",
      steps: [
        {
          step: "1",
          title: "Pick Target Level",
          detail: "Select L1, L2, or L3 based on data sensitivity and business risk.",
        },
        {
          step: "2",
          title: "Design Secure Auth & RBAC",
          detail: "Enforce deny-by-default authorization, MFA, and safe session tokens.",
        },
        {
          step: "3",
          title: "Harden Inputs & Crypto",
          detail: "Parameterize queries, enforce strict CSP, and use modern crypto (Appendix C).",
        },
        {
          step: "4",
          title: "Automate SAST / SCA",
          detail: "Scan dependencies (SBOM) and code flaws in every CI/CD pull request.",
        },
        {
          step: "5",
          title: "Verify via Manual VAPT",
          detail: "Test business logic, IDOR/BOLA, and edge cases against the ASVS checklist.",
        },
        {
          step: "6",
          title: "Retest & Sign Off",
          detail: "Remediate findings, retest fixes, and issue VAPT attestation reports.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A fintech API team prepares for an annual VAPT assessment required by a partner bank.",
        },
        {
          title: "Problem & Requirement",
          text: "Previous pentests repeatedly found IDOR/BOLA bugs and weak password hashing in legacy endpoints.",
        },
        {
          title: "Approach & Outcome",
          text: "The team adopts ASVS v5.0 Level 2 as its PR review baseline, enforces object-level auth checks + Argon2id, and passes VAPT cleanly.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "Internal AppSec & Third-Party VAPT (No OWASP Certificate)",
      leftBody:
        "OWASP is vendor-neutral and does NOT certify organizations, software, or vendors. Instead, internal AppSec teams and independent penetration-testing firms issue VAPT attestation reports mapped to ASVS levels.",
      rightTitle: "What VAPT Engineers Test",
      rightBody:
        "Object-level authorization (IDOR/BOLA), authentication/session resilience, injection defenses, CSP/XSS protections, dependency supply chain, and cryptographic hygiene.",
    },
    documentationAndEvidence: {
      requiredTitle: "Standard-Specific ASVS & VAPT Artifacts",
      requiredItems: [
        "Selected ASVS v5.0 verification checklist (L1 / L2 / L3) with pass/fail status",
        "Independent VAPT penetration test report and retest closure letter",
        "Software Bill of Materials (SBOM) & dependency vulnerability scan results",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Automated SAST/DAST CI/CD pipeline gate logs",
        "API authorization unit/integration test suites",
        "Production CSP headers and TLS/crypto configuration checks",
      ],
    },
    consequencesAndImpact: {
      body:
        "OWASP carries zero statutory government fines. However, shipping web apps or APIs vulnerable to OWASP Top 10 flaws leads directly to real-world breaches (SQLi, BOLA, token theft) and causes failures in PCI DSS, SOC 2, and banking security audits.",
    },
    officialReferences: {
      links: [
        {
          title: "Interactive OWASP ASVS v5.0.0 Hub (345 Controls)",
          subtitle: "Browse all 17 chapters, L1–L3 filters & presets on Cyberwallah",
          href: "/owasp/asvs",
        },
        {
          title: "ASVS Appendix C Crypto Standards Table",
          subtitle: "Approved ciphers, hashes & TLS requirements on Cyberwallah",
          href: "/owasp/asvs/crypto",
        },
        {
          title: "OWASP Web Top 10:2025 Guide",
          subtitle: "Explore A01–A10 risk briefings on Cyberwallah",
          href: "/owasp/web",
        },
        {
          title: "Official OWASP ASVS Project Page",
          subtitle: "Open Worldwide Application Security Project (owasp.org)",
          href: "https://owasp.org/www-project-application-security-verification-standard/",
          external: true,
        },
      ],
      attributionNote:
        "OWASP ASVS and OWASP Top 10 materials are open-source community standards licensed under CC BY-SA 4.0. OWASP is vendor-neutral and does not endorse or certify commercial products or organizations.",
    },
  },

  "iso-14001": {
    slug: "iso-14001",
    upfrontNotice: {
      title: "Important Clarification: Environmental Standard (Not Cybersecurity)",
      body:
        "ISO 14001 is an Environmental Management System (EMS) standard—NOT an information security standard. GRC, compliance, and cloud-operations teams still encounter it alongside ISO/IEC 27001 because both share ISO's Harmonised Structure (Clauses 4–10) and are frequently audited together in integrated management systems and ESG reviews.",
    },
    overview: {
      officialName: "ISO 14001 (Environmental Management Systems) & ISO 14000 Family",
      abbreviation: "ISO 14001",
      issuingAuthority: "International Organization for Standardization (ISO/TC 207/SC 1)",
      latestEdition: "ISO 14001:2026 (April 2026)",
      classification: "Certifiable Environmental Management Standard",
      jurisdictionAndIndustry: "Global · Manufacturing, Cloud Data Centers, Logistics & ESG",
      officialUrl: "https://www.iso.org/standard/60857.html",
      officialLinkLabel: "Official ISO 14001 Standard Page (iso.org)",
    },
    simpleWords: {
      summary:
        "ISO 14001 is an international rulebook that helps organizations measure, control, and continuously reduce their environmental impact—covering energy use, waste, emissions, water, and environmental legal compliance.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "Just as ISO/IEC 27001 gives a company a repeatable system to protect data, ISO 14001 gives a company (or a cloud data center) a repeatable system to track electricity, cooling water, e-waste, and pollution permits so sustainability isn't just a marketing slogan.",
    },
    whyItExists: {
      body:
        "Organizations face growing regulatory, supply-chain, and climate pressures to manage environmental risks systematically. ISO 14001 provides a globally recognized Environmental Management System (EMS) framework—and shares ISO's Harmonised Structure (Clauses 4–10) so companies can integrate it cleanly with ISO 9001 (quality) and ISO/IEC 27001 (security).",
      crossLink: {
        href: "/standards/iso-27001",
        label: "See How ISO/IEC 27001 Shares Clauses 4–10",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Voluntary Certification (Often Requested in ESG & RFPs)",
      leftBody:
        "ISO 14001 is voluntary—no general law mandates ISO 14001 certification. However, underlying environmental permits and pollution laws are mandatory, and enterprise/public-sector RFPs increasingly require ISO 14001 for ESG assurance.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "Manufacturing plants, cloud/colocation data centers (energy, cooling, e-waste), logistics fleets, energy firms, and global enterprise supply chains.",
    },
    coreRequirements: {
      heading: "5. Harmonised Structure (Clauses 4–10) & Key EMS Pillars",
      intro:
        "ISO 14001 uses the same Clauses 4–10 backbone as ISO/IEC 27001, tailored to environmental aspects, life-cycle impacts, and compliance obligations.",
      accordions: [
        {
          code: "Clauses 4–5",
          title: "Context, Climate/Ecosystems & Leadership",
          summary:
            "Determine internal/external environmental conditions (including climate and biodiversity context), interested-party expectations, EMS scope, and leadership policy.",
        },
        {
          code: "Clause 6",
          title: "Planning: Environmental Aspects, Legal Register & Change",
          summary:
            "Identify significant environmental aspects across the life cycle, maintain an environmental compliance obligations register, plan risks/opportunities, and manage EMS changes.",
        },
        {
          code: "Clauses 7–8",
          title: "Support, Operational Control & Emergency Preparedness",
          summary:
            "Ensure competence and awareness, control operations and externally provided processes/suppliers, and maintain tested environmental emergency response plans.",
        },
        {
          code: "Clauses 9–10",
          title: "Performance Evaluation & Continual Improvement",
          summary:
            "Monitor environmental KPIs, evaluate legal compliance, run internal EMS audits and management reviews, and correct nonconformities.",
        },
      ],
      cards: [
        {
          id: "plan",
          title: "Plan (PDCA)",
          badge: "Aspects & Legal Register",
          description:
            "Map environmental aspects, life-cycle impacts, regulatory permits, and measurable sustainability objectives.",
        },
        {
          id: "do",
          title: "Do (PDCA)",
          badge: "Operations & Suppliers",
          description:
            "Execute operational controls, supplier sustainability rules, staff training, and emergency spill/accident drills.",
        },
        {
          id: "check",
          title: "Check (PDCA)",
          badge: "Audits & Compliance Eval",
          description:
            "Measure energy/waste/emissions KPIs, evaluate legal compliance, and run independent internal EMS audits.",
        },
        {
          id: "act",
          title: "Act (PDCA)",
          badge: "Management Review",
          description:
            "Review audit findings at leadership level, address nonconformities, and continually improve environmental performance.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (PDCA Environmental Lifecycle)",
      intro:
        "Organizations operate their EMS continuously around the Plan-Do-Check-Act (PDCA) loop.",
      workflowType: "PDCA Environmental Lifecycle",
      steps: [
        {
          step: "1",
          title: "Define EMS Scope",
          detail: "Set boundaries across sites, data centers, facilities, and processes (Clause 4).",
        },
        {
          step: "2",
          title: "Map Aspects & Life Cycle",
          detail: "Identify energy, water, waste, emissions, and supplier impacts (Clause 6.1.2).",
        },
        {
          step: "3",
          title: "Track Legal Obligations",
          detail: "Build a compliance register of environmental laws and permits (Clause 6.1.3).",
        },
        {
          step: "4",
          title: "Operate & Prepare",
          detail: "Enforce operational controls and rehearse emergency response drills (Clause 8).",
        },
        {
          step: "5",
          title: "Audit & Evaluate",
          detail: "Monitor KPIs, evaluate legal compliance, and run internal audits (Clause 9).",
        },
        {
          step: "6",
          title: "Certify & Improve",
          detail: "Complete Stage 1/2 external certification audits and improve continually.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A regional cloud colocation operator bids to host enterprise workloads requiring verified ESG commitments.",
        },
        {
          title: "Problem & Requirement",
          text: "Enterprise RFPs ask for formal environmental governance covering power usage, cooling water, and e-waste disposal.",
        },
        {
          title: "Approach & Outcome",
          text: "The operator integrates ISO 14001 alongside its existing ISO/IEC 27001 ISMS, passes Stage 1 & 2 audits, and qualifies for ESG-gated RFPs.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "Accredited Stage 1 & Stage 2 Certification Audits",
      leftBody:
        "Independent accredited Certification Bodies (BSI, DNV, TÜV, SGS, NABCB-accredited auditors) conduct Stage 1 documentation review and Stage 2 operational verification, followed by annual surveillance and 3-year recertification.",
      rightTitle: "What Auditors Evaluate",
      rightBody:
        "Whether significant environmental aspects are accurately identified, whether the legal compliance register is current, and whether operational controls and emergency drills are actively practiced.",
    },
    documentationAndEvidence: {
      requiredTitle: "Formally Required EMS Documents & Records",
      requiredItems: [
        "EMS Scope (Clause 4.3) & Environmental Policy (Clause 5.2)",
        "Significant environmental aspects & compliance obligations records (Clause 6.1)",
        "Operational control, emergency drill, internal audit & management review records",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Utility energy/water meters, e-waste recycling manifests, and emissions logs",
        "Environmental permit renewal & periodic compliance evaluation sheets",
        "Supplier sustainability questionnaires and emergency drill notes",
      ],
    },
    consequencesAndImpact: {
      body:
        "ISO 14001 itself is voluntary with no direct ISO-imposed statutory fines. However, failing to comply with underlying national/local environmental laws tracked in your EMS register can trigger regulatory fines or facility shutdowns, and losing ISO 14001 certification can disqualify vendors from ESG-gated enterprise and public-sector RFPs.",
    },
    officialReferences: {
      links: [
        {
          title: "ISO 14001 Official Page",
          subtitle: "International Organization for Standardization (iso.org)",
          href: "https://www.iso.org/standard/60857.html",
          external: true,
        },
        {
          title: "Compare ISO 14001 vs ISO/IEC 27001",
          subtitle: "See how both share ISO's Harmonised Structure",
          href: "/standards?left=iso-14001&right=iso-27001#compare",
        },
      ],
      attributionNote:
        "Edition note: Existing Cyberwallah dataset lists ISO 14001:2026 (April 2026); verify current published edition status directly on iso.org before citing in formal audits.",
    },
  },
};
