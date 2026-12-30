import type { StandardProfileData } from "./types";

export const FRAMEWORKS_PROFILES: Record<string, StandardProfileData> = {
  "nist-csf": {
    slug: "nist-csf",
    overview: {
      officialName: "NIST Cybersecurity Framework (CSF) 2.0",
      abbreviation: "NIST CSF 2.0",
      issuingAuthority: "National Institute of Standards and Technology (U.S. Dept. of Commerce)",
      latestEdition: "CSF 2.0 (Feb 2024) · 6 Core Functions",
      classification: "Cybersecurity Risk-Management Framework",
      jurisdictionAndIndustry: "Global · All Industries & Critical Infrastructure",
      officialUrl: "https://www.nist.gov/cyberframework",
      officialLinkLabel: "Official NIST CSF 2.0 Portal (nist.gov)",
    },
    simpleWords: {
      summary:
        "NIST CSF 2.0 is a free, plain-English map that helps any organization organize its cybersecurity work into six practical buckets: Govern, Identify, Protect, Detect, Respond, and Recover.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "Think of NIST CSF like a city's emergency preparedness plan: you decide who is in charge (Govern), map every bridge and hospital (Identify), install locks and fire sprinklers (Protect), set up smoke alarms (Detect), train firefighters (Respond), and keep backup generators ready (Recover).",
    },
    whyItExists: {
      body:
        "Many teams buy security tools without a coherent strategy—strong at prevention, blind to detection, or unprepared for recovery. NIST CSF 2.0 gives executives, engineers, and regulators one shared vocabulary to measure risk and balance defenses across the full attack lifecycle.",
      crossLink: {
        href: "/diagrams",
        label: "Explore Visual Security Diagrams",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Voluntary Guidance (Not Certifiable)",
      leftBody:
        "NIST CSF 2.0 is completely voluntary and carries no statutory fines or official NIST certification. U.S. federal contractors or regulated sectors may adopt aligned controls through separate rules.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "Startups building a security roadmap from scratch, enterprise CISOs reporting to boards, SOC teams, and critical infrastructure operators worldwide.",
    },
    coreRequirements: {
      heading: "5. Core Functions, Profiles & Implementation Tiers",
      intro:
        "CSF 2.0 organizes outcomes into 6 Core Functions, uses Organizational Profiles to compare current vs. target states, and scores maturity with Implementation Tiers (1–4).",
      accordions: [
        {
          code: "Profile",
          title: "Organizational Profiles (Current vs. Target)",
          summary:
            "A Current Profile captures what security outcomes you achieve today; a Target Profile defines where business risk requires you to be next.",
        },
        {
          code: "Tiers 1–4",
          title: "Implementation Tiers (Partial to Adaptive)",
          summary:
            "Tiers 1 (Partial), 2 (Risk Informed), 3 (Repeatable), and 4 (Adaptive) describe how formal and integrated your risk-management practices are—not a pass/fail grade.",
        },
      ],
      cards: [
        {
          id: "govern",
          title: "Govern (GV)",
          badge: "New in CSF 2.0",
          description:
            "Establish cybersecurity strategy, roles, policies, oversight, and supply-chain risk expectations.",
        },
        {
          id: "identify",
          title: "Identify (ID)",
          badge: "Visibility",
          description:
            "Understand assets, data flows, suppliers, and business risks so you know what to defend.",
        },
        {
          id: "protect",
          title: "Protect (PR)",
          badge: "Prevention",
          description:
            "Apply safeguards like MFA, least-privilege IAM, encryption, hardening, and staff awareness.",
        },
        {
          id: "detect",
          title: "Detect (DE)",
          badge: "Monitoring",
          description:
            "Spot anomalies, suspicious logins, and adversary activity quickly via telemetry and SIEM alerts.",
        },
        {
          id: "respond",
          title: "Respond (RS)",
          badge: "Containment",
          description:
            "Contain incidents, coordinate communications, and preserve forensic evidence using rehearsed playbooks.",
        },
        {
          id: "recover",
          title: "Recover (RC)",
          badge: "Resilience",
          description:
            "Restore systems cleanly from tested backups and communicate recovery progress to stakeholders.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (Profile-Based Implementation Workflow)",
      intro:
        "Instead of a rigid audit checklist, teams use NIST CSF 2.0 as an iterative gap-closing cycle.",
      workflowType: "6-Function Profile Workflow",
      steps: [
        {
          step: "1",
          title: "Prioritize & Scope",
          detail: "Align leadership on business mission, risk appetite, and critical systems (Govern).",
        },
        {
          step: "2",
          title: "Orient Assets & Risks",
          detail: "Map systems, data, vendors, and regulatory obligations (Identify).",
        },
        {
          step: "3",
          title: "Create Current Profile",
          detail: "Benchmark which CSF outcomes are already met across all 6 functions.",
        },
        {
          step: "4",
          title: "Define Target Profile",
          detail: "Pick target outcomes and Implementation Tier based on risk and budget.",
        },
        {
          step: "5",
          title: "Close Priority Gaps",
          detail: "Map concrete safeguards (e.g., CIS Controls or NIST SP 800-53) to close top gaps.",
        },
        {
          step: "6",
          title: "Measure & Communicate",
          detail: "Track maturity progress and report clear risk metrics to leadership.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A growing logistics company has firewalls and antivirus, but no incident plan or backup testing.",
        },
        {
          title: "Problem & Requirement",
          text: "Their board asks how prepared they are against ransomware and wants quarterly progress tracking.",
        },
        {
          title: "Approach & Outcome",
          text: "The security lead scores a CSF 2.0 Current Profile, spots gaps in Detect, Respond, and Recover, rolls out SIEM alerts + immutable backups, and reports Tier progress clearly.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "No Official Certification (Self or Third-Party Maturity Review)",
      leftBody:
        "There is no official NIST CSF certificate. Organizations evaluate themselves internally or hire an independent assessor to benchmark maturity against a Target Profile.",
      rightTitle: "What Assessors Look For",
      rightBody:
        "Evidence that risk governance (GV) drives technical priorities, informative references are mapped consistently, and gaps between Current and Target Profiles are actively tracked.",
    },
    documentationAndEvidence: {
      requiredTitle: "Standard-Specific CSF Artifacts",
      requiredItems: [
        "Current Profile and Target Profile scoring across Govern, Identify, Protect, Detect, Respond, Recover",
        "Target Implementation Tier rationale aligned to business risk appetite",
        "Action plan / gap remediation roadmap mapped to Informative References",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Asset & vendor inventory spreadsheets or CMDB exports",
        "SIEM alert rules, incident tabletop notes, and backup restore test logs",
        "Board cybersecurity risk briefing decks",
      ],
    },
    consequencesAndImpact: {
      body:
        "Because NIST CSF 2.0 is a voluntary framework, there are zero statutory fines for not using it. However, failing to manage the underlying risks it highlights leaves organizations exposed to ransomware, downtime, and enterprise customer skepticism.",
    },
    officialReferences: {
      links: [
        {
          title: "NIST CSF 2.0 Official Documentation",
          subtitle: "National Institute of Standards and Technology (nist.gov)",
          href: "https://www.nist.gov/cyberframework",
          external: true,
        },
        {
          title: "Compare NIST CSF 2.0 vs CIS Controls",
          subtitle: "See how high-level outcomes pair with technical safeguards",
          href: "/standards?left=nist-csf&right=cis-controls#compare",
        },
      ],
    },
  },

  "cis-controls": {
    slug: "cis-controls",
    overview: {
      officialName: "CIS Critical Security Controls v8.1",
      abbreviation: "CIS Controls",
      issuingAuthority: "Center for Internet Security (CIS)",
      latestEdition: "v8.1 (June 2024) · 18 Controls · 153 Safeguards",
      classification: "Prioritized Technical Security Framework",
      jurisdictionAndIndustry: "Global · IT, Cloud, SecOps & Engineering",
      officialUrl: "https://www.cisecurity.org/controls",
      officialLinkLabel: "Official CIS Controls v8.1 Portal (cisecurity.org)",
    },
    simpleWords: {
      summary:
        "The CIS Controls are a prioritized, hands-on technical checklist that tells IT and security teams which concrete defenses to turn on first—like inventorying devices, enforcing MFA, patching software, and keeping offline backups.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "If governance frameworks are like a nutrition philosophy, CIS Controls are a step-by-step recipe: start with the 56 essential cyber-hygiene steps (IG1) before moving on to advanced enterprise defenses (IG2 and IG3).",
    },
    whyItExists: {
      body:
        "Small and mid-sized teams often get overwhelmed by hundreds of abstract policy clauses. CIS distills real-world attack telemetry into 18 prioritized controls (153 specific safeguards) so defenders block the most common attack paths first.",
      crossLink: {
        href: "/basics/security",
        label: "Review Core Defense Concepts in Security Basics",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Voluntary Technical Baseline (Not a Law)",
      leftBody:
        "CIS Controls are voluntary and carry no statutory penalties. Some U.S. state 'safe harbor' cybersecurity laws and cyber-insurers recognize documented CIS implementation favorably.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "IT administrators, SecOps teams, managed service providers (MSPs), and startups looking for an ordered engineering playbook—often mapped into NIST CSF or ISO 27001.",
    },
    coreRequirements: {
      heading: "5. Implementation Groups (IG1, IG2, IG3) & Key Control Families",
      intro:
        "CIS v8.1 organizes 18 Controls and 153 Safeguards into three Implementation Groups so organizations scale defenses based on size and threat profile.",
      accordions: [
        {
          code: "CIS 1–6",
          title: "Asset, Data, Configuration & Access Hygiene",
          summary:
            "Enterprise/software inventories (1–2), data protection (3), secure configuration (4), account management (5), and access control/MFA (6).",
        },
        {
          code: "CIS 7–12",
          title: "Vulnerability, Logging, Malware & Network Defense",
          summary:
            "Continuous vulnerability management (7), audit log management (8), email/browser protections (9), malware defenses/EDR (10), data recovery (11), and network infrastructure (12).",
        },
        {
          code: "CIS 13–18",
          title: "Monitoring, Awareness, Vendors, AppSec & Testing",
          summary:
            "Network monitoring (13), security awareness (14), service provider management (15), application security (16), incident response (17), and penetration testing (18).",
        },
      ],
      cards: [
        {
          id: "ig1",
          title: "Implementation Group 1 (IG1)",
          badge: "56 Safeguards · Essential Hygiene",
          description:
            "Foundational cyber hygiene for every organization—even small teams with limited dedicated IT staff.",
        },
        {
          id: "ig2",
          title: "Implementation Group 2 (IG2)",
          badge: "Adds 74 Safeguards",
          description:
            "For organizations with dedicated IT/security staff managing more complex infrastructure and sensitive data.",
        },
        {
          id: "ig3",
          title: "Implementation Group 3 (IG3)",
          badge: "All 153 Safeguards",
          description:
            "For mature security teams defending high-value targets against sophisticated adversaries.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (IG1 → IG3 Prioritized Rollout)",
      intro:
        "Teams progress step-by-step rather than attempting all 153 safeguards on day one.",
      workflowType: "IG1→IG3 Prioritized Rollout",
      steps: [
        {
          step: "1",
          title: "Select Implementation Group",
          detail: "Start with IG1 (56 safeguards) as your non-negotiable baseline.",
        },
        {
          step: "2",
          title: "Baseline via CIS CSAT",
          detail: "Score current safeguard coverage using the free CIS CSAT self-assessment tool.",
        },
        {
          step: "3",
          title: "Lock Down Identity & Assets",
          detail: "Inventory devices/apps (CIS 1–2) and enforce MFA + least privilege (CIS 5–6).",
        },
        {
          step: "4",
          title: "Harden & Patch Systems",
          detail: "Apply CIS Benchmarks (CIS 4) and automate vulnerability patching (CIS 7).",
        },
        {
          step: "5",
          title: "Enable EDR, Logs & Backups",
          detail: "Deploy endpoint detection, centralize logs, and test isolated backups (CIS 8, 10, 11).",
        },
        {
          step: "6",
          title: "Scale to IG2 / IG3",
          detail: "Add network monitoring, AppSec, and pentesting (CIS 13, 16, 18) as you grow.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A 60-person engineering firm just bought cyber insurance, and the insurer asks about MFA, EDR, and offline backups.",
        },
        {
          title: "Problem & Requirement",
          text: "Their IT lead needs a concrete checklist without hiring external compliance consultants.",
        },
        {
          title: "Approach & Outcome",
          text: "The team completes CIS IG1 (56 safeguards), applies CIS Benchmarks to cloud servers, lowers insurance premiums, and blocks common phishing/ransomware paths.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "Self-Assessment & Benchmark Scanning (No Official Certificate)",
      leftBody:
        "CIS does not issue an official organizational certification. Teams measure progress via the free CIS CSAT tool or automated CIS-CAT hardening scanners, or have an MSP/auditor review alignment.",
      rightTitle: "What Assessors Check",
      rightBody:
        "Concrete technical configurations: MFA coverage, patch SLAs, benchmark pass rates, EDR deployment, and verified backup restoration tests.",
    },
    documentationAndEvidence: {
      requiredTitle: "Standard-Specific CIS Artifacts",
      requiredItems: [
        "CIS CSAT self-assessment scores by Control and Implementation Group (IG1–IG3)",
        "CIS Benchmark hardening reports for OS, cloud, and container baselines",
        "Hardware and authorized software inventory records (CIS 1 & 2)",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "IdP screenshots proving MFA enforcement across admin and standard accounts",
        "Patch management reports and vulnerability scan closure logs",
        "Immutable backup restore verification tickets",
      ],
    },
    consequencesAndImpact: {
      body:
        "CIS Controls are voluntary with no government fines for non-adoption. However, skipping basic IG1 hygiene (such as MFA, patching, and backups) is the leading root cause of preventable ransomware and credential-theft incidents—and can raise cyber-insurance costs or void coverage.",
    },
    officialReferences: {
      links: [
        {
          title: "CIS Controls v8.1 Official Page",
          subtitle: "Center for Internet Security (cisecurity.org)",
          href: "https://www.cisecurity.org/controls",
          external: true,
        },
        {
          title: "Compare CIS Controls vs NIST CSF 2.0",
          subtitle: "See how technical safeguards complement governance outcomes",
          href: "/standards?left=cis-controls&right=nist-csf#compare",
        },
      ],
    },
  },

  "soc-2": {
    slug: "soc-2",
    overview: {
      officialName: "SOC 2 (System and Organization Controls 2)",
      abbreviation: "SOC 2",
      issuingAuthority: "American Institute of Certified Public Accountants (AICPA)",
      latestEdition: "AICPA Trust Services Criteria (Security + 4 Optional)",
      classification: "Independent CPA Attestation Reporting Framework",
      jurisdictionAndIndustry: "Global (Origin: US) · B2B SaaS, Cloud & Service Orgs",
      officialUrl:
        "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
      officialLinkLabel: "Official AICPA SOC 2 Overview (aicpa-cima.com)",
    },
    simpleWords: {
      summary:
        "SOC 2 is an independent audit report—signed by a licensed CPA firm—that proves to your B2B customers that your cloud or SaaS company actually follows its own security promises.",
      analogyTitle: "Everyday Analogy",
      analogyBody:
        "Saying 'trust us, our SaaS is secure' is like a restaurant claiming its kitchen is spotless. A SOC 2 Type II report is like an independent health inspector checking the kitchen unannounced over several months and signing a detailed report you can share with buyers under NDA.",
    },
    whyItExists: {
      body:
        "Enterprise buyers used to send 300-question security spreadsheets to every SaaS vendor. SOC 2 standardizes that trust review into a single, independent CPA attestation report tailored to the controls of a specific service organization.",
      crossLink: {
        href: "/standards?left=iso-27001&right=soc-2#compare",
        label: "Compare SOC 2 vs ISO/IEC 27001",
      },
    },
    whoDoesItApplyTo: {
      leftTitle: "Voluntary Market-Driven Attestation (Not a Law or Certificate)",
      leftBody:
        "SOC 2 is NOT a government law and NOT a 'certification'—it is an attestation report issued by a licensed CPA firm. However, enterprise SaaS buyers (especially in North America) frequently require it before signing contracts.",
      rightTitle: "Who Uses It Most",
      rightBody:
        "B2B SaaS startups, cloud platforms, managed service providers, and fintech/AI API companies selling to enterprise customers.",
    },
    coreRequirements: {
      heading: "5. Trust Services Criteria & Report Types (Type I vs. Type II)",
      intro:
        "SOC 2 evaluates controls against AICPA's Trust Services Criteria. Security (Common Criteria) is mandatory; four additional criteria are optional.",
      accordions: [
        {
          code: "Type I",
          title: "SOC 2 Type I (Point-in-Time Design)",
          summary:
            "Evaluates whether your controls are suitably designed as of a specific single date. Faster to complete, often used as a stepping stone.",
        },
        {
          code: "Type II",
          title: "SOC 2 Type II (Operating Effectiveness Over Time)",
          summary:
            "Tests whether your controls operated consistently over an observation window (typically 3 to 12 months). This is what most enterprise buyers expect.",
        },
      ],
      cards: [
        {
          id: "security",
          title: "Security (Required)",
          badge: "Common Criteria · Mandatory",
          description:
            "Protects systems against unauthorized access, covering IAM, MFA, change management, monitoring, and vendor risk.",
        },
        {
          id: "availability",
          title: "Availability (Optional)",
          badge: "Uptime & SLAs",
          description:
            "Addresses system uptime, failover, disaster recovery, and capacity monitoring when SLAs are critical.",
        },
        {
          id: "confidentiality",
          title: "Confidentiality (Optional)",
          badge: "NDA / IP Data",
          description:
            "Covers protection and disposal of confidential business data (contracts, source code, financial records).",
        },
        {
          id: "processing-integrity",
          title: "Processing Integrity (Optional)",
          badge: "Accuracy",
          description:
            "Ensures system processing is complete, valid, accurate, timely, and authorized (common in billing/fintech).",
        },
        {
          id: "privacy",
          title: "Privacy (Optional)",
          badge: "Personal Info",
          description:
            "Covers collection, use, retention, disclosure, and disposal of personal information per privacy notices.",
        },
      ],
    },
    howItWorks: {
      heading: "6. How Does It Work? (Type I → Type II Attestation Workflow)",
      intro:
        "Unlike ISO 27001's fixed Annex A controls, SOC 2 tests the controls you design to meet the selected Trust Services Criteria.",
      workflowType: "Type I → Type II Attestation",
      steps: [
        {
          step: "1",
          title: "Scope System & Criteria",
          detail: "Pick the product/platform boundary and criteria (Security + optional criteria).",
        },
        {
          step: "2",
          title: "Map & Remediate Gaps",
          detail: "Enforce SSO/MFA, PR code reviews, access reviews, and vendor checks.",
        },
        {
          step: "3",
          title: "Optional Type I Audit",
          detail: "Have a CPA verify control design at a single point in time.",
        },
        {
          step: "4",
          title: "Type II Observation Window",
          detail: "Operate controls and collect automated evidence across 3–12 months.",
        },
        {
          step: "5",
          title: "CPA Sampling & Testing",
          detail: "Independent CPA tests evidence samples and system description.",
        },
        {
          step: "6",
          title: "Share Report Under NDA",
          detail: "Deliver the signed SOC 2 report to enterprise prospects and renew annually.",
        },
      ],
    },
    realWorldExample: {
      cards: [
        {
          title: "Situation",
          text: "A 30-person SaaS analytics startup wants to close a $150k/year deal with a U.S. enterprise buyer.",
        },
        {
          title: "Problem & Requirement",
          text: "Procurement refuses to review a 300-row spreadsheet and asks for a SOC 2 Type II report.",
        },
        {
          title: "Approach & Outcome",
          text: "The startup completes a Type I report in 6 weeks to unblock initial security review, then runs a 6-month Type II observation window with a licensed CPA firm.",
        },
      ],
    },
    auditAndAssessment: {
      leftTitle: "Performed Exclusively by Licensed CPA Firms",
      leftBody:
        "Only an independent licensed Certified Public Accountant (CPA) firm can issue an official AICPA SOC 2 attestation report. It is not a public badge—reports are shared confidentially with customers under NDA.",
      rightTitle: "What the CPA Evaluates",
      rightBody:
        "Whether your System Description accurately reflects reality, whether controls are suitably designed (Type I), and whether sampled evidence proves they operated consistently throughout the audit period (Type II).",
    },
    documentationAndEvidence: {
      requiredTitle: "Formal SOC 2 Examination Artifacts",
      requiredItems: [
        "Management's System Description and Assertion",
        "Control matrix mapped to selected AICPA Trust Services Criteria",
        "Population & sample evidence across the Type II observation window",
      ],
      illustrativeTitle: "Illustrative Operational Evidence",
      illustrativeItems: [
        "Pull request approval logs showing peer review before production deploys",
        "Quarterly user access review sign-offs and offboarding tickets",
        "Annual penetration test report and AWS/GCP subservice SOC 2 reviews",
      ],
    },
    consequencesAndImpact: {
      body:
        "SOC 2 is voluntary with no government statutory fines. However, lacking a current SOC 2 Type II report routinely stalls or blocks U.S. and global enterprise SaaS sales, and a qualified or adverse CPA opinion damages buyer trust.",
    },
    officialReferences: {
      links: [
        {
          title: "AICPA SOC 2 Official Overview",
          subtitle: "American Institute of Certified Public Accountants (aicpa-cima.com)",
          href: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
          external: true,
        },
        {
          title: "Compare SOC 2 vs ISO/IEC 27001",
          subtitle: "Understand why many SaaS teams pursue both",
          href: "/standards?left=soc-2&right=iso-27001#compare",
        },
      ],
    },
  },
};
