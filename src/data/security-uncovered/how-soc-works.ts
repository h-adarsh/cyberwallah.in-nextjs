import type { UncoveredGuide } from "./types";

export const HOW_SOC_WORKS: UncoveredGuide = {
  slug: "how-soc-works",
  title: "How Does a SOC Detect & Respond to an Alert?",
  shortTitle: "How a SOC Works",
  seoTitle: "How Does a SOC Detect & Respond to an Alert? | Security Uncovered",
  seoDescription:
    "Follow a 02:14 AM suspicious PowerShell alert from raw endpoint telemetry and SIEM correlation through L1 triage, L2 containment, and detection tuning.",
  directAnswer:
    "A Security Operations Center (SOC) detects and contains cyber threats by continuously collecting telemetry from endpoints, identities, and networks, correlating signals into prioritized alerts, triaging context to separate false positives from real incidents, isolating compromised hosts without wiping forensic evidence, and tuning rules afterward.",
  category: "security-operations",
  difficulty: "Beginner",
  readTime: "7 min read",
  keywords: [
    "soc",
    "security operations center",
    "siem",
    "triage",
    "alert fatigue",
    "incident response",
    "containment",
    "edr",
    "false positive",
  ],
  realWorldScenario: {
    title: "An Unusual 02:14 AM Login and Encoded PowerShell Command",
    narrative:
      "At 02:14 AM local time, an employee's corporate laptop authenticates to VPN from an unfamiliar country, and seconds later spawns an encoded PowerShell download command. Neither event alone proves an attack—people travel and admins script—but together they trigger a high-priority alert for the on-duty SOC analyst.",
  },
  whatIsIt: {
    summary:
      "A Security Operations Center (SOC) is the combination of people, documented response playbooks, and monitoring tools responsible for spotting suspicious activity across an organization and stopping it before damage spreads.",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "Think of a SOC like an airport air-traffic and security operations desk. Cameras, badge readers, and radar sensors stream thousands of harmless movements every minute. Instead of evacuating the terminal every time a door opens, analysts correlate signals—an unscheduled gate entry plus an unattended bag—verify whether it is a crew member or a real threat, lock down only the affected zone, and update procedures so false alarms don't overwhelm the team.",
  },
  architectureDisclaimer:
    "Simplified conceptual SOC workflow for learning. Exact tiering (L1/L2/L3 vs. unified engineering), tooling (SIEM/SOAR/EDR), and automation vary by organization size and maturity.",
  flowSteps: [
    {
      id: "soc-step-1",
      stepNumber: 1,
      actor: "Corporate Laptop & Identity Provider",
      shortActor: "Endpoint",
      title: "Raw Telemetry Is Generated",
      shortSummary: "Endpoint, VPN, and identity logs record the login and process launch.",
      whatHappens:
        "The identity provider logs a VPN sign-in from an unusual ASN/location, while the laptop's EDR agent records PowerShell launching with an encoded command-line flag.",
      securityMechanism:
        "Structured audit logging captures who authenticated, from which IP, which parent process spawned PowerShell, and the exact command-line arguments.",
      riskAtThisStep:
        "Critical blind spots occur if laptops aren't running EDR, PowerShell script-block logging is disabled, or personal/BYOD devices bypass telemetry.",
      defenseAtThisStep:
        "Ensure consistent baseline logging across endpoints, identity providers, and cloud/SaaS control planes before an incident happens.",
      technicalNote:
        '{"ts":"2026-10-12T02:14:09Z","host":"CORP-LT-408","user":"m.rao","proc":"powershell.exe","parent":"winword.exe"}',
    },
    {
      id: "soc-step-2",
      stepNumber: 2,
      actor: "Log Collectors & Normalization Pipeline",
      shortActor: "Log Pipeline",
      title: "Collect, Parse & Enrich Events",
      shortSummary: "Logs are shipped, normalized to a common schema, and enriched.",
      whatHappens:
        "Telemetry ships securely to a central log pipeline, which normalizes timestamps to UTC, maps fields like source_ip and username, and enriches the IP with geolocation and threat context.",
      securityMechanism:
        "Normalization lets analysts and rules query across completely different vendors (Windows, macOS, Okta, AWS) using one consistent field structure.",
      riskAtThisStep:
        "Clock skew across servers, dropped log bursts, or unparsed custom logs can hide the true sequence of attacker actions.",
      defenseAtThisStep:
        "Enforce NTP time synchronization, monitor log-collector health, and drop noisy debug fields rather than dropping security events.",
    },
    {
      id: "soc-step-3",
      stepNumber: 3,
      actor: "SIEM & Behavioral Detection Engine",
      shortActor: "SIEM Rules",
      title: "Correlate Signals Into a Prioritized Alert",
      shortSummary: "A correlation rule links the odd login and PowerShell execution.",
      whatHappens:
        "Instead of paging an analyst for every single PowerShell launch, the SIEM correlates 'new country VPN login' + 'Office parent process spawning encoded PowerShell' within 5 minutes and raises one high-severity alert.",
      securityMechanism:
        "Multi-signal correlation dramatically reduces alert fatigue while catching combinations that single-event signatures miss.",
      riskAtThisStep:
        "Poorly tuned rules flood analysts with false positives, causing real attacker alerts to get buried in the queue.",
      defenseAtThisStep:
        "Measure rule precision regularly and tie alerts to clear MITRE ATT&CK behaviors rather than brittle single indicators.",
      technicalNote:
        "rule: Suspicious_Office_Spawned_Encoded_PowerShell_After_Anomalous_Login (severity=high)",
    },
    {
      id: "soc-step-4",
      stepNumber: 4,
      actor: "L1 SOC Analyst (Triage)",
      shortActor: "L1 Triage",
      title: "Verify Context & Rule Out Benign Activity",
      shortSummary: "Analyst checks user travel, device owner, and blast radius.",
      whatHappens:
        "The L1 analyst opens the alert, inspects the decoded command, checks if m.rao has approved travel or an IT ticket, and sees that winword.exe spawned the script—ruling out a routine IT admin script.",
      securityMechanism:
        "Context-driven triage distinguishes True Positives (real attacks) from Benign True Positives (authorized admin work) and False Positives (broken rule).",
      riskAtThisStep:
        "Rushing to close alerts without checking parent processes or neighboring identity logs can let an active intrusion continue.",
      defenseAtThisStep:
        "Follow a structured triage checklist: who, what host, parent process, network destinations, and related identity events.",
    },
    {
      id: "soc-step-5",
      stepNumber: 5,
      actor: "L2 Analyst / Incident Responder",
      shortActor: "L2 / IR",
      title: "Contain the Host & Preserve Evidence",
      shortSummary: "Network-isolate the laptop and revoke active tokens before wiping.",
      whatHappens:
        "Confirmed as a likely compromise, L2 uses EDR to network-isolate CORP-LT-408 (cutting attacker C2 traffic while keeping the forensics channel open) and revokes m.rao's active SSO/VPN sessions.",
      securityMechanism:
        "Containment stops lateral movement and data exfiltration immediately while preserving volatile memory, process trees, and disk artifacts for root-cause analysis.",
      riskAtThisStep:
        "Immediately re-imaging or powering off the laptop destroys memory evidence and leaves attacker persistence or stolen cloud tokens active.",
      defenseAtThisStep:
        "Isolate first, revoke identity tokens and credentials second, and collect forensic triage artifacts before rebuilding.",
      technicalNote: "edr_action=network_contain host=CORP-LT-408; idp_action=revoke_sessions user=m.rao",
    },
    {
      id: "soc-step-6",
      stepNumber: 6,
      actor: "SOC Engineering & Post-Incident Review",
      shortActor: "Tune & Close",
      title: "Eradicate, Recover & Tune Detections",
      shortSummary: "Remove root cause, restore a clean machine, and harden controls.",
      whatHappens:
        "After confirming how the malicious document arrived and verifying no other hosts contacted the payload URL, IT rebuilds the laptop, blocks the delivery vector, and updates email/macro policies.",
      securityMechanism:
        "Closed-loop lessons learned convert every incident into stronger preventive controls and sharper detection coverage.",
      riskAtThisStep:
        "Closing a ticket right after containment without checking other endpoints or fixing the entry gap invites repeat compromise.",
      defenseAtThisStep:
        "Sweep the environment for the same indicators, document timeline and root cause, and run a blameless post-incident review.",
    },
  ],
  securityMechanisms: [
    {
      title: "People + Process + Technology",
      detail:
        "Tools alone do not stop breaches. A SOC relies on clear escalation playbooks, defined severity SLAs, and trained analysts who understand business context.",
    },
    {
      title: "Multi-Layer Telemetry",
      detail:
        "Combining endpoint (EDR), identity (IdP/SSO), and network/cloud logs prevents attackers from hiding in the gap between systems.",
    },
    {
      title: "Evidence-Preserving Containment",
      detail:
        "Host network isolation and identity session revocation halt attacker movement in seconds without erasing the forensic trail needed to scope the breach.",
    },
  ],
  attackSurface: [
    {
      title: "Alert Fatigue",
      detail:
        "Thousands of low-value alerts desensitize analysts, increasing the chance that a subtle real intrusion is missed or auto-closed.",
    },
    {
      title: "Logging Blind Spots",
      detail:
        "Unmanaged devices, shadow SaaS apps, or disabled audit logs leave the SOC blind during the earliest—and cheapest to stop—stages of an attack.",
    },
    {
      title: "Premature Wiping",
      detail:
        "Re-imaging a machine before checking identity tokens, mail rules, or lateral movement often leaves the attacker logged in elsewhere.",
    },
  ],
  realWorldScenarios: [
    {
      title: "Benign True Positive: IT Software Rollout",
      outcome:
        "An automated patch tool runs PowerShell across 200 laptops at midnight, firing an execution alert.",
      prevention:
        "L1 verifies the signed parent service account and change ticket, then SOC engineering adds a narrow, signed-binary exception to cut noise.",
    },
    {
      title: "True Positive: Stolen Session + Endpoint Loader",
      outcome:
        "An attacker reuses stolen credentials to access VPN and drops a loader via a macro document.",
      prevention:
        "Correlating anomalous login + suspicious parent process catches the chain early, enabling host isolation and session revocation within minutes.",
    },
  ],
  defenseMechanisms: [
    {
      title: "Structured Triage Playbooks",
      detail:
        "Standardize what L1 checks (user, host criticality, parent process, external IP) so decisions stay fast and consistent even at 2 AM.",
      limitation:
        "Playbooks must be updated whenever new cloud apps or attack techniques appear.",
    },
    {
      title: "Detection-as-Code & Rule Tuning",
      detail:
        "Version-control SIEM/EDR rules, test them against benign baselines, and retire noisy rules that never produce actionable findings.",
    },
  ],
  practicalExample: {
    title: "Normalized Correlation Event (Illustrative)",
    summary:
      "Notice how the SIEM combines two separate telemetry sources—an identity login and an endpoint process event—into one actionable triage record.",
    codeSnippet: `{
  "alert_id": "SOC-2026-8841",
  "severity": "high",
  "user": "m.rao@corp.example",
  "host": "CORP-LT-408",
  "signals": [
    "idp.vpn_login_anomalous_asn",
    "edr.winword_spawned_encoded_powershell"
  ],
  "recommended_action": "Verify travel/ticket; if unconfirmed, isolate host and revoke SSO sessions."
}`,
  },
  knowledgeCheck: [
    {
      id: "soc-q1",
      question:
        "During L2 containment of a confirmed compromised laptop, why does a SOC usually network-isolate the host before re-imaging it?",
      options: [
        "To let the attacker finish downloading files so the logs are longer",
        "To stop attacker traffic immediately while preserving forensic evidence and scoping the breach",
        "Because re-imaging a laptop requires disabling all corporate firewalls first",
        "To automatically reset every user's password across the entire company",
      ],
      correctIndex: 1,
      explanation:
        "Network isolation cuts off command-and-control and lateral movement immediately while keeping memory and disk artifacts intact so responders can see how the breach started and whether other accounts or hosts were affected.",
    },
    {
      id: "soc-q2",
      question:
        "What is the primary goal of correlating multiple log sources (like VPN logins and endpoint process trees) inside a SIEM?",
      options: [
        "To replace endpoint antivirus software completely",
        "To store unparsed raw text files without timestamps",
        "To reduce alert fatigue and surface suspicious combinations that single events miss",
        "To encrypt user passwords inside browser cookies",
      ],
      correctIndex: 2,
      explanation:
        "Single events—like launching PowerShell—happen constantly during normal IT work. Correlating them with anomalous logins or unusual parent processes surfaces real threats with far fewer false alarms.",
    },
    {
      id: "soc-q3",
      question:
        "Which term describes an alert that accurately matched a rule, but turned out to be authorized IT maintenance rather than an attack?",
      options: [
        "Benign True Positive",
        "False Negative",
        "Zero-Day Exploit",
        "Shadow IT",
      ],
      correctIndex: 0,
      explanation:
        "A Benign True Positive means the detection fired accurately on the expected behavior (e.g., an admin running a script), but the activity was authorized. Tracking these helps SOC engineers tune out noisy maintenance patterns safely.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a SOC and a SIEM?",
      answer:
        "A SIEM (Security Information and Event Management) is a software platform that collects and correlates logs. A SOC is the team, processes, and full toolset (including SIEM, EDR, and playbooks) that monitors and responds to incidents.",
    },
    {
      question: "What do L1, L2, and L3 mean in a SOC?",
      answer:
        "L1 typically handles initial alert triage and common playbooks, L2 performs deeper investigation and containment, and L3 leads advanced threat hunting, forensics, and detection engineering—though smaller teams often blend these roles.",
    },
  ],
  references: [
    {
      title: "NIST SP 800-61r3 — Incident Response Recommendations",
      subtitle: "Authoritative lifecycle guidance aligned with NIST CSF 2.0",
      href: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
    },
    {
      title: "MITRE ATT&CK® Framework",
      subtitle: "Adversary tactics and techniques used to map SOC detections",
      href: "https://attack.mitre.org/",
    },
  ],
  relatedLinks: [
    {
      title: "NIST CSF 2.0 Profile",
      subtitle: "See how Detect, Respond, and Recover fit into governance",
      href: "/standards/nist-csf",
      badge: "Standard",
    },
    {
      title: "ISO/IEC 27001 Profile",
      subtitle: "Logging, monitoring, and incident management controls",
      href: "/standards/iso-27001",
      badge: "Standard",
    },
    {
      title: "Operation FlightNight (Slack C2)",
      subtitle: "Real-world case where SOC detection and containment mattered",
      href: "/cases/operation-flightnight-slack-c2",
      badge: "Case Study",
    },
    {
      title: "SOC & SIEM Dictionary Terms",
      subtitle: "Quick reference for SOC roles and SIEM log pipelines",
      href: "/dictionary/soc",
      badge: "Dictionary",
    },
  ],
};
