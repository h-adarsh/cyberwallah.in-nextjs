import type { StandardProfileData } from "./types";

export const INDUSTRY_PROFILES: Record<string, StandardProfileData> = {
  "pci-dss": {
    slug: "pci-dss",
    overview: {
      officialName: "Payment Card Industry Data Security Standard (PCI DSS)",
      abbreviation: "PCI DSS",
      issuingAuthority: "PCI Security Standards Council (PCI SSC)",
      latestEdition: "v4.0.1 (2024) · 12 Core Requirements",
      classification: "Industry Security Standard (Contractually Enforced)",
      jurisdictionAndIndustry: "Global · Merchants, Payment Processors, Fintech & SaaS",
      officialUrl: "https://www.pcisecuritystandards.org/",
      officialLinkLabel: "Official PCI SSC Portal (pcisecuritystandards.org)",
    },
    simpleWords: {
      summary:
        "PCI DSS is the global security rulebook created by major card networks (Visa, Mastercard, Amex, Discover, JCB) to protect credit and debit card numbers wherever they are stored, processed, or transmitted.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "If you want to accept branded credit cards at your store or checkout page, the card networks require you to lock card numbers in an armored vault (or better yet, let a PCI-certified gateway like Stripe or Razorpay handle the vault so raw card numbers never touch your servers).",
    },
    whyItExists: {
      body:
        "Payment card theft (from database breaches or browser Magecart skimmers) causes direct financial fraud across borders. PCI DSS creates one uniform baseline of 12 technical and operational requirements so merchants and processors protect cardholder data consistently.",
      crossLink: {
        href: "/dictionary/pci-dss",
        label: "Review PCI DSS in the Dictionary",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Contractual Enforcement (Not a Government Statute)",
      leftBody:
        "PCI DSS is NOT a government law—it is enforced contractually through merchant agreements with acquiring banks and payment card brands. Even if you use hosted checkout, you still must verify your reduced scope via the appropriate SAQ.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "Every e-commerce site, retail merchant, payment aggregator, fintech, bank, and SaaS billing integration touching branded payment cards globally.",
    },
    coreRequirements: {
      heading: "5. The 6 Control Objectives & 12 Core Requirements (v4.0.1)",
      intro:
        "PCI DSS v4.0.1 groups 12 mandatory requirements into 6 control objectives protecting the Cardholder Data Environment (CDE).",
      accordions: [
        {
          code: "Req 1–2",
          title: "Build and Maintain a Secure Network and Systems",
          summary:
            "Install and maintain network security controls (firewalls/segmentation) and apply secure configurations instead of vendor defaults.",
        },
        {
          code: "Req 3–4",
          title: "Protect Account Data (Stored & In Transit)",
          summary:
            "Never store sensitive authentication data (CVV/PIN) after authorization; encrypt stored PAN and protect card data in transit with strong cryptography.",
        },
        {
          code: "Req 5–6",
          title: "Maintain a Vulnerability Management Program",
          summary:
            "Protect systems against malware and develop/maintain secure systems, patching, and payment-page script integrity (v4.0.1 client-side script checks).",
        },
        {
          code: "Req 7–9",
          title: "Implement Strong Access Control Measures",
          summary:
            "Restrict access by business need-to-know (Req 7), enforce MFA for CDE and remote access (Req 8), and restrict physical access (Req 9).",
        },
        {
          code: "Req 10–11",
          title: "Regularly Monitor and Test Networks",
          summary:
            "Log and monitor all access to system components and cardholder data (Req 10), and run quarterly ASV scans + annual pentests (Req 11).",
        },
        {
          code: "Req 12",
          title: "Maintain an Information Security Policy",
          summary:
            "Support information security with organizational policies, risk assessments, training, and incident response.",
        },
      ],
      cards: [
        {
          id: "saq",
          title: "Self-Assessment Questionnaire (SAQ)",
          badge: "Smaller / Outsourced Scope",
          description:
            "Used by merchants with lower transaction volumes or fully tokenized hosted checkouts (e.g., SAQ A).",
        },
        {
          id: "roc",
          title: "Report on Compliance (RoC)",
          badge: "QSA Audit · Level 1",
          description:
            "Full annual onsite/remote audit conducted by a Qualified Security Assessor (QSA) for high-volume merchants and processors.",
        },
        {
          id: "asv",
          title: "Approved Scanning Vendor (ASV)",
          badge: "Quarterly Scans",
          description:
            "External vulnerability scans required every quarter on internet-facing CDE endpoints.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (CDE Scope & Validation Workflow)",
      intro:
        "Smart engineering teams start by shrinking the Cardholder Data Environment (CDE) before testing controls.",
      workflowType: "CDE Scope & Validation Flow",
      steps: [
        {
          step: "1",
          title: "Map Card Flows",
          detail: "Trace everywhere PAN or CVV enters, moves through, or touches systems.",
        },
        {
          step: "2",
          title: "Minimize CDE Scope",
          detail: "Use tokenization / hosted checkout so raw card numbers bypass your servers.",
        },
        {
          step: "3",
          title: "Segment & Encrypt",
          detail: "Isolate any remaining CDE networks, ban CVV storage, and enforce TLS/MFA.",
        },
        {
          step: "4",
          title: "Scan & Pentest",
          detail: "Run quarterly ASV external scans, script checks, and annual penetration tests.",
        },
        {
          step: "5",
          title: "Validate (SAQ or QSA)",
          detail: "Complete the matching SAQ or undergo a full QSA Report on Compliance (RoC).",
        },
        {
          step: "6",
          title: "File Annual AoC",
          detail: "Submit the signed Attestation of Compliance (AoC) to your acquiring bank.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "An e-commerce startup builds a custom checkout form that posts raw credit card numbers to its own Node.js API.",
        },
        {
          title: "Problem & Requirement",
          text: "Their entire backend infrastructure falls inside CDE scope, triggering heavy PCI DSS QSA/logging obligations.",
        },
        {
          title: "Approach & Outcome",
          text: "They switch to tokenized hosted checkout elements so card data goes straight to the payment processor, shrinking scope to SAQ A.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "SAQ vs. QSA Report on Compliance (RoC) & ASV Scans",
      leftBody:
        "Depending on transaction volume and merchant level, validation is either a Self-Assessment Questionnaire (SAQ) submitted to the acquiring bank or a full annual audit by an independent Qualified Security Assessor (QSA), paired with quarterly ASV scans.",
      rightTitle: "What Assessors Verify",
      rightBody:
        "Accurate CDE network segmentation, zero prohibited CVV/PIN storage, MFA on all CDE access, passing quarterly ASV scans, and 12-month audit log retention.",
    },
    documentationAndEvidence: {
      requiredTitle: "Formal PCI DSS Validation Artifacts",
      requiredItems: [
        "Attestation of Compliance (AoC) and matching SAQ or QSA Report on Compliance (RoC)",
        "Cardholder data flow diagrams & network segmentation test results",
        "Four passing quarterly ASV external vulnerability scan reports per year",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Firewall rule reviews and MFA configuration screenshots for CDE admins",
        "Payment-page client-side script authorization inventory (v4.0.1)",
        "Annual penetration test report and remediation tickets",
      ],
    },
    consequencesAndImpact: {
      body:
        "Because PCI DSS is contractually enforced rather than a criminal statute, non-compliance does not lead to jail time—instead, card brands and acquiring banks impose monthly contractual fines, higher processing fees, mandatory forensic investigations after a breach, or revocation of card-acceptance privileges.",
    },
    officialReferences: {
      links: [
        {
          title: "PCI Security Standards Council",
          subtitle: "Official PCI DSS v4.0.1 Document Library (pcisecuritystandards.org)",
          href: "https://www.pcisecuritystandards.org/",
          external: true,
        },
        {
          title: "Compare PCI DSS vs HIPAA",
          subtitle: "Contrast contractual payment rules vs U.S. federal health law",
          href: "/standards?left=pci-dss&right=hipaa#compare",
        },
      ],
    },
  },

  hipaa: {
    slug: "hipaa",
    overview: {
      officialName: "Health Insurance Portability and Accountability Act (HIPAA)",
      abbreviation: "HIPAA",
      issuingAuthority: "U.S. Congress · Enforced by HHS Office for Civil Rights (OCR)",
      latestEdition: "HIPAA Privacy, Security & Breach Notification Rules",
      classification: "U.S. Federal Healthcare Law (Statute)",
      jurisdictionAndIndustry: "United States · Healthcare & HealthTech Vendors",
      officialUrl: "https://www.hhs.gov/hipaa/index.html",
      officialLinkLabel: "Official HHS HIPAA Portal (hhs.gov)",
    },
    simpleWords: {
      summary:
        "HIPAA is a U.S. federal law that requires hospitals, clinics, health insurers, and the software vendors working with them to keep patient medical records private and secure.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "Your medical chart is sensitive personal history. HIPAA makes sure neither your doctor (Covered Entity) nor the cloud software storing your lab results (Business Associate) can leave that chart unlocked or leak it without legal accountability.",
    },
    whyItExists: {
      body:
        "As healthcare digitized into electronic health records (ePHI) and cloud portals, patients needed enforceable legal guarantees that sensitive diagnoses, insurance records, and prescriptions remain confidential, accurate, and available when doctors need them.",
      crossLink: {
        href: "/basics/security/cia-triad",
        label: "Learn How Confidentiality, Integrity & Availability Apply",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Mandatory U.S. Federal Law (Covered Entities & Business Associates)",
      leftBody:
        "HIPAA is legally mandatory for U.S. Covered Entities (healthcare providers, health plans, clearinghouses) and their Business Associates—any cloud, AI, billing, or SaaS vendor that creates, receives, maintains, or transmits PHI on their behalf.",
      rightTitle: "Business Associate Agreements (BAAs)",
      rightBody:
        "Before a Covered Entity can put patient data into a cloud or SaaS tool, both parties must sign a legally binding Business Associate Agreement (BAA) defining safeguard and breach-reporting duties.",
      cautionNote:
        "There is NO official U.S. government 'HIPAA certification.' Private third-party 'HIPAA compliant' badges only attest to readiness—legal compliance is enforced by HHS OCR.",
    },
    coreRequirements: {
      heading: "5. The Three Core HIPAA Rules & Security Safeguards",
      intro:
        "HIPAA compliance rests on three interlocking federal rules, with the Security Rule dividing ePHI protections into Administrative, Physical, and Technical safeguards.",
      accordions: [
        {
          code: "Privacy Rule",
          title: "HIPAA Privacy Rule (45 CFR Part 164, Subpart E)",
          summary:
            "Governs permitted uses and disclosures of Protected Health Information (PHI) in any form (paper, verbal, electronic) and grants patient access rights.",
        },
        {
          code: "Security Rule",
          title: "HIPAA Security Rule (45 CFR Part 164, Subpart C)",
          summary:
            "Requires Administrative, Physical, and Technical safeguards specifically for electronic PHI (ePHI), anchored by a formal Risk Analysis.",
        },
        {
          code: "Breach Rule",
          title: "Breach Notification Rule (45 CFR §§ 164.400–414)",
          summary:
            "Requires notifying affected individuals and HHS OCR (within 60 days for breaches; media notice too if >= 500 individuals in a jurisdiction) when unsecured PHI is compromised.",
        },
      ],
      cards: [
        {
          id: "admin",
          title: "Administrative Safeguards",
          badge: "Governance & Risk",
          description:
            "Security Risk Analysis, appointed Privacy/Security Officers, workforce training, sanction policies, and contingency plans.",
        },
        {
          id: "physical",
          title: "Physical Safeguards",
          badge: "Facilities & Devices",
          description:
            "Facility access controls, workstation security, and secure disposal/wiping of media containing ePHI.",
        },
        {
          id: "technical",
          title: "Technical Safeguards",
          badge: "Access & Crypto",
          description:
            "Unique user IDs, role-based access control, automatic logoff, audit logs, transmission security, and encryption.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (HIPAA Safeguards & BAA Workflow)",
      intro:
        "Healthcare teams and Business Associates implement HIPAA through documented risk management and binding vendor agreements.",
      workflowType: "HIPAA Safeguards & BAA Flow",
      steps: [
        {
          step: "1",
          title: "Map PHI / ePHI Flows",
          detail: "Identify every app, database, log, and support tool touching patient data.",
        },
        {
          step: "2",
          title: "Execute BAAs",
          detail: "Sign Business Associate Agreements with all cloud, storage, and sub-vendors.",
        },
        {
          step: "3",
          title: "Run Risk Analysis",
          detail: "Document threats, vulnerabilities, and risk mitigation plans for ePHI.",
        },
        {
          step: "4",
          title: "Enforce Safeguards",
          detail: "Implement Administrative, Physical, and Technical controls (RBAC, encryption, logs).",
        },
        {
          step: "5",
          title: "Train Workforce",
          detail: "Train all staff with PHI access and document sanction/contingency procedures.",
        },
        {
          step: "6",
          title: "Maintain Breach Readiness",
          detail: "Test incident detection and 60-day Breach Notification workflows.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A telehealth SaaS startup in India builds an appointment and intake platform for U.S. clinics.",
        },
        {
          title: "Problem & Requirement",
          text: "U.S. clinics cannot onboard the platform unless the startup acts as a compliant Business Associate and signs a BAA.",
        },
        {
          title: "Approach & Outcome",
          text: "The startup hosts ePHI on BAA-covered cloud services, completes a HIPAA Risk Analysis, enforces RBAC/encryption/audit logs, and signs BAAs cleanly.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "HHS OCR Enforcement (No Official Government Certificate)",
      leftBody:
        "The U.S. Department of Health and Human Services (HHS) Office for Civil Rights (OCR) investigates breaches, complaints, and compliance audits. Private readiness assessments or HITRUST/SOC 2 reports help demonstrate diligence but are not government certifications.",
      rightTitle: "What Investigators Examine",
      rightBody:
        "Whether a thorough, up-to-date Security Risk Analysis exists, whether BAAs are signed with every sub-vendor, and whether encryption and access logs were actually operating before any incident.",
    },
    documentationAndEvidence: {
      requiredTitle: "Formally Required HIPAA Records",
      requiredItems: [
        "Documented HIPAA Security Risk Analysis & risk management plan (45 CFR §164.308)",
        "Signed Business Associate Agreements (BAAs) with Covered Entities and subcontractors",
        "Written Privacy, Security, and Breach Notification policies retained for at least 6 years",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Workforce HIPAA training completion logs and sanction policy acknowledgments",
        "Encrypted database/TLS configs and immutable ePHI access audit logs",
        "Contingency / backup restore test records",
      ],
    },
    consequencesAndImpact: {
      body:
        "HIPAA carries tiered civil monetary penalties enforced by HHS OCR (which scale by culpability tier and are periodically adjusted for inflation by HHS—verify exact current dollar caps on hhs.gov) plus potential criminal penalties for willful wrongful disclosure of PHI, alongside mandatory breach notifications and loss of U.S. healthcare contracts.",
    },
    officialReferences: {
      links: [
        {
          title: "HHS.gov Official HIPAA Portal",
          subtitle: "U.S. Department of Health & Human Services Office for Civil Rights",
          href: "https://www.hhs.gov/hipaa/index.html",
          external: true,
        },
        {
          title: "Compare HIPAA vs PCI DSS",
          subtitle: "Contrast statutory healthcare law vs contractual card rules",
          href: "/standards?left=hipaa&right=pci-dss#compare",
        },
      ],
    },
  },
};
