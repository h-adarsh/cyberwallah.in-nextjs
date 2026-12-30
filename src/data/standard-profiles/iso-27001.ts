import type { StandardProfileData } from "./types";

export const ISO_27001_PROFILE: StandardProfileData = {
  slug: "iso-27001",
  overview: {
    officialName: "ISO/IEC 27001:2022",
    abbreviation: "ISO 27001",
    issuingAuthority: "ISO & IEC (JTC 1/SC 27)",
    latestEdition: "2022 Edition · 93 Annex A Controls",
    classification: "Certifiable International Standard",
    jurisdictionAndIndustry: "Global · All Industries",
    officialUrl: "https://www.iso.org/standard/27001",
    officialLinkLabel: "Official ISO/IEC 27001 Standard Page",
  },
  simpleWords: {
    summary:
      "ISO/IEC 27001 is an international rulebook that teaches an organization how to build a repeatable system for keeping sensitive information safe—called an Information Security Management System (ISMS).",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "Buying a single lock for your front door is a security tool. Having a routine where you lock every door at night, check who has spare keys, test the smoke alarms, and know who to call if a window breaks is a management system. ISO 27001 is that complete routine—and an independent inspector can certify that you actually follow it.",
  },
  whyItExists: {
    body:
      "Before ISO 27001, every company handled security differently, and buyers had no reliable way to tell whether a vendor actually protected customer data. ISO 27001 solves this by giving organizations a structured way to protect the three pillars of information security—Confidentiality, Integrity, and Availability (the CIA Triad).",
    crossLink: {
      href: "/basics/security/cia-triad",
      label: "Learn the CIA Triad in Security Basics",
    },
  },
  whoDoesItApplyTo: {
    leftTitle: "Voluntary & Commercial Adoption",
    leftBody:
      "ISO/IEC 27001 is a voluntary standard—no general law forces every company to get certified. However, enterprise B2B customers, banks, and government procurement teams routinely require it in vendor contracts.",
    rightTitle: "Who Uses It Most",
    rightBody:
      "SaaS startups, cloud providers, IT/outsourcing firms, fintechs, healthcare vendors, and global enterprises across India, the EU, the US, and APAC.",
  },
  coreRequirements: {
    heading: "5. Core Principles & Requirements (Clauses 4–10 + 93 Controls)",
    intro:
      "ISO/IEC 27001:2022 has two parts: mandatory management clauses (4–10) and 93 reference controls in Annex A grouped into 4 themes.",
    accordions: [
      {
        code: "Clause 4",
        title: "Context of the Organization",
        summary:
          "Define internal/external issues, interested parties, and the exact boundary (scope) of your ISMS.",
      },
      {
        code: "Clause 5",
        title: "Leadership",
        summary:
          "Top management establishes the information security policy, assigns roles, and demonstrates commitment.",
      },
      {
        code: "Clause 6",
        title: "Planning",
        summary:
          "Perform risk assessment, define risk treatment plans, produce the Statement of Applicability (SoA), and set security objectives.",
      },
      {
        code: "Clause 7",
        title: "Support",
        summary:
          "Provide people, competence, security awareness, communication, and controlled documented information.",
      },
      {
        code: "Clause 8",
        title: "Operation",
        summary:
          "Execute planned security processes, perform periodic risk assessments, and carry out risk treatment.",
      },
      {
        code: "Clause 9",
        title: "Performance Evaluation",
        summary:
          "Monitor and measure controls, conduct independent internal ISMS audits, and hold management reviews.",
      },
      {
        code: "Clause 10",
        title: "Improvement",
        summary:
          "Investigate nonconformities, take corrective actions, and continually improve the ISMS.",
      },
    ],
    cards: [
      {
        id: "organizational",
        title: "Organizational Controls",
        badge: "37 Controls (A.5)",
        description:
          "Information security policies, supplier security, threat intelligence, cloud service security, and incident management.",
      },
      {
        id: "people",
        title: "People Controls",
        badge: "8 Controls (A.6)",
        description:
          "Pre-employment screening, terms of employment, security awareness training, remote working, and disciplinary process.",
      },
      {
        id: "physical",
        title: "Physical Controls",
        badge: "14 Controls (A.7)",
        description:
          "Physical perimeters, office entry badges, equipment maintenance, clear desk/screen, and secure media disposal.",
      },
      {
        id: "technological",
        title: "Technological Controls",
        badge: "34 Controls (A.8)",
        description:
          "Endpoint protection, privileged access, MFA, cryptography, logging, vulnerability management, and secure coding.",
      },
    ],
  },
  howItWorks: {
    heading: "6. How Does It Work? (10-Step ISMS Lifecycle)",
    intro:
      "Organizations build and run their ISMS as a continuous Plan-Do-Check-Act cycle rather than a one-time project.",
    workflowType: "10-Step ISMS Lifecycle",
    steps: [
      {
        step: "1",
        title: "Define ISMS Scope",
        detail: "Choose which teams, apps, offices, and cloud accounts are covered.",
      },
      {
        step: "2",
        title: "Identify Assets & Risks",
        detail: "Inventory data, systems, and owners; spot threats and weaknesses.",
      },
      {
        step: "3",
        title: "Risk Assessment",
        detail: "Score likelihood and impact to prioritize what matters most.",
      },
      {
        step: "4",
        title: "Risk Treatment",
        detail: "Decide to mitigate, transfer, avoid, or formally accept each risk.",
      },
      {
        step: "5",
        title: "Select Controls & SoA",
        detail: "Map the 93 Annex A controls and document inclusions/exclusions.",
      },
      {
        step: "6",
        title: "Implement & Operate",
        detail: "Roll out policies, MFA, backups, vendor checks, and training.",
      },
      {
        step: "7",
        title: "Monitor & Measure",
        detail: "Track metrics, logs, and control health continuously.",
      },
      {
        step: "8",
        title: "Internal Audit",
        detail: "Verify independently that controls actually work in practice.",
      },
      {
        step: "9",
        title: "Management Review",
        detail: "Leadership reviews audit results, risks, and resources.",
      },
      {
        step: "10",
        title: "Certification & Improve",
        detail: "Pass Stage 1 & Stage 2 external audits and keep improving.",
      },
    ],
  },
  realWorldExample: {
    cards: [
      {
        title: "Situation",
        text: "A 45-person B2B SaaS startup in Bengaluru wants to sign a major European bank as a customer.",
      },
      {
        title: "Problem & Requirement",
        text: "The bank's procurement team blocks onboarding because the startup has ad-hoc security practices and no independent assurance.",
      },
      {
        title: "Approach & Outcome",
        text: "The startup scopes its cloud platform under ISO/IEC 27001:2022, completes risk treatment, passes Stage 1 & 2 audits, and closes the enterprise deal.",
      },
    ],
  },
  auditAndAssessment: {
    leftTitle: "Who Audits & How Certification Works",
    leftBody:
      "Audits are performed by independent, accredited Certification Bodies (such as BSI, TÜV, SGS, DNV, or NABCB-accredited firms). Certification follows Stage 1 (documentation & design review) and Stage 2 (sampling operational evidence), followed by annual surveillance audits and a 3-year recertification cycle.",
    rightTitle: "What Auditors Evaluate",
    rightBody:
      "Auditors check whether your ISMS scope matches reality, whether your risk assessment drives your Statement of Applicability (SoA), and whether staff actually follow documented controls—not just whether policies exist.",
  },
  documentationAndEvidence: {
    requiredTitle: "Formally Required ISMS Documents & Records",
    requiredItems: [
      "ISMS Scope (Clause 4.3) & Information Security Policy (Clause 5.2)",
      "Risk assessment & treatment process + results (Clauses 6.1.2, 6.1.3, 8.2, 8.3)",
      "Statement of Applicability (SoA) covering all 93 Annex A controls",
      "Competence, monitoring, internal audit & management review records (Clauses 7.2, 9.1–9.3, 10.2)",
    ],
    illustrativeTitle: "Illustrative Operational Evidence",
    illustrativeItems: [
      "Quarterly user access reviews & MFA enforcement screenshots",
      "Vulnerability scan reports & patch SLA tickets",
      "Security awareness training completion logs",
      "Incident response drill notes & vendor security reviews",
    ],
  },
  consequencesAndImpact: {
    body:
      "Because ISO/IEC 27001 is a voluntary standard rather than a government statute, failing an audit does not trigger statutory government fines by itself. Instead, the impact is commercial and operational: suspended or revoked certification, breached enterprise customer contracts, lost B2B deals, and unmitigated breach exposure.",
  },
  officialReferences: {
    links: [
      {
        title: "ISO/IEC 27001:2022 Official Page",
        subtitle: "International Organization for Standardization (iso.org)",
        href: "https://www.iso.org/standard/27001",
        external: true,
      },
      {
        title: "Compare ISO/IEC 27001 vs SOC 2",
        subtitle: "See how certification differs from CPA attestation",
        href: "/standards?left=iso-27001&right=soc-2#compare",
      },
    ],
  },
};
