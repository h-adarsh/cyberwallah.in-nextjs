import type { UncoveredGuide } from "./types";

export const HOW_PHISHING_WORKS: UncoveredGuide = {
  slug: "how-phishing-works",
  title: "How Do Phishing & Credential Theft Work?",
  shortTitle: "How Phishing Works",
  seoTitle: "How Do Phishing & Credential Theft Work? | Security Uncovered",
  seoDescription:
    "Understand the full phishing attack chain defensively—from lookalike lures and Adversary-in-the-Middle (AiTM) proxies that steal session cookies to why FIDO2 passkeys stop them.",
  directAnswer:
    "Modern phishing tricks a user into interacting with a lookalike domain or Adversary-in-the-Middle (AiTM) proxy that relays login credentials and one-time MFA codes to the real service in real time—capturing a valid session cookie. Phishing-resistant MFA (FIDO2/WebAuthn passkeys) defeats this because the browser cryptographically binds authentication to the genuine domain.",
  category: "cyberattacks",
  difficulty: "Beginner",
  readTime: "6 min read",
  keywords: [
    "phishing",
    "credential theft",
    "aitm",
    "adversary in the middle",
    "session cookie",
    "mfa bypass",
    "passkey",
    "fido2",
    "dmarc",
  ],
  realWorldScenario: {
    title: "An Urgent 'Shared Invoice — Password Expires Today' Email",
    narrative:
      "An employee receives a clean, well-formatted email claiming a shared finance document requires immediate re-authentication. Clicking the link opens a page that looks identical to the company's real SSO portal—and even prompts for their 6-digit authenticator code—yet seconds later an attacker is logged into their mailbox.",
  },
  whatIsIt: {
    summary:
      "Phishing is a social-engineering attack that uses deceptive messages and lookalike infrastructure to steal credentials, one-time codes, or active session tokens—turning human urgency into unauthorized account access.",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "Think of basic password + OTP phishing like a fake bank booth set up in front of the real bank. You hand your ID and one-time slip to the fake clerk, who sprints inside the real bank, hands your slip to the genuine teller, and walks out with a valid visitor badge (the session cookie). A FIDO2 passkey is like a smart badge that checks the building's exact GPS coordinates before unlocking—it refuses to work at the fake booth.",
  },
  architectureDisclaimer:
    "Simplified conceptual attack-and-defense chain for educational awareness. This walkthrough explains defensive mechanics only and excludes exploit templates or phishing tooling.",
  flowSteps: [
    {
      id: "phish-step-1",
      stepNumber: 1,
      actor: "Attacker Lure & Pretext",
      shortActor: "Lure Email",
      title: "Craft Urgency & Lookalike Identity",
      shortSummary: "Message creates time pressure and mimics a trusted sender.",
      whatHappens:
        "The attacker sends an email or chat message claiming an invoice is overdue or a password expires in 30 minutes, using a display name matching HR or Finance and a lookalike domain (billing-alert.example).",
      securityMechanism:
        "Email authentication standards—SPF, DKIM, and DMARC—help mail servers verify whether a message genuinely came from the claimed domain.",
      riskAtThisStep:
        "Lookalike domains registered separately from the real brand can pass their own SPF/DKIM checks while still fooling hurried readers.",
      defenseAtThisStep:
        "Enforce DMARC reject policies on your own domains, tag external emails clearly, and treat sudden urgency around logins or payments as a red flag.",
      technicalNote:
        "Authentication-Results: spf=pass (sender@billing-alert.example); dmarc=none (not company.example)",
    },
    {
      id: "phish-step-2",
      stepNumber: 2,
      actor: "Email Gateway & Link Click",
      shortActor: "URL Click",
      title: "Link Bypasses Filters or Redirects",
      shortSummary: "User clicks a link routed through legitimate-looking redirects.",
      whatHappens:
        "The link may bounce through a compromised website or URL shortener before landing on the credential-harvesting page, evading static blocklists.",
      securityMechanism:
        "Secure email gateways and modern browsers check links at click-time against reputation feeds and Safe Browsing lists.",
      riskAtThisStep:
        "Newly registered domains or links hosted on abused cloud storage/redirect services often appear clean during the first few hours.",
      defenseAtThisStep:
        "Open sensitive portals from saved bookmarks rather than email links, and enable click-time URL inspection.",
    },
    {
      id: "phish-step-3",
      stepNumber: 3,
      actor: "Lookalike Page or AiTM Proxy",
      shortActor: "Proxy / Page",
      title: "Relay Login & OTP in Real Time",
      shortSummary: "Adversary-in-the-Middle forwards your inputs to the real login.",
      whatHappens:
        "Instead of just saving your password in a database, an Adversary-in-the-Middle (AiTM) reverse proxy forwards your username, password, and even your 6-digit OTP or push approval straight to the real SSO server.",
      securityMechanism:
        "Phishing-resistant MFA (FIDO2/WebAuthn passkeys) checks the browser's actual domain origin cryptographically—refusing to sign challenges on a proxy domain.",
      riskAtThisStep:
        "Standard SMS codes, TOTP 6-digit apps, and simple 'Approve' push prompts can all be relayed if the user types or approves them on a fake domain.",
      defenseAtThisStep:
        "Roll out FIDO2 security keys or device-bound passkeys for workforce and high-value accounts.",
      technicalNote: "Browser origin: https://login-company.example  !=  https://sso.company.example",
    },
    {
      id: "phish-step-4",
      stepNumber: 4,
      actor: "Session Cookie Capture",
      shortActor: "Token Theft",
      title: "Steal the Valid Session Cookie",
      shortSummary: "Proxy intercepts the authenticated session cookie returned by SSO.",
      whatHappens:
        "Once the real server accepts the relayed MFA check, it sends back a signed session cookie. Sitting in the middle, the proxy copies that cookie before redirecting the user away.",
      securityMechanism:
        "Conditional Access and token-binding controls can tie sessions to managed device compliance or network posture.",
      riskAtThisStep:
        "Because the session cookie proves MFA already succeeded, the attacker can replay it from another machine without needing the OTP again.",
      defenseAtThisStep:
        "Require compliant/managed devices for corporate SSO and alert on impossible travel or sudden session-cookie reuse from new ASNs.",
    },
    {
      id: "phish-step-5",
      stepNumber: 5,
      actor: "Post-Access Abuse",
      shortActor: "Session Abuse",
      title: "Establish Persistence & Pivot",
      shortSummary: "Attacker attempts mailbox rules, MFA changes, or OAuth grants.",
      whatHappens:
        "Using the stolen session, the attacker searches for financial threads, tries to add a backup MFA method, or sets inbox rules to hide security alerts.",
      securityMechanism:
        "Identity providers can require fresh phishing-resistant re-authentication before allowing MFA changes or sensitive account updates.",
      riskAtThisStep:
        "If the victim doesn't report the mistake quickly, silent inbox rules can let attackers launch internal phishing from the real account.",
      defenseAtThisStep:
        "Require step-up MFA for security-settings changes and monitor for new inbox forwarding/hiding rules.",
    },
    {
      id: "phish-step-6",
      stepNumber: 6,
      actor: "User Report & SOC Containment",
      shortActor: "Defense & Stop",
      title: "Revoke Sessions, Reset & Harden",
      shortSummary: "Revoking active sessions cuts off stolen cookies immediately.",
      whatHappens:
        "The employee reports the suspicious login within minutes. The SOC revokes all active SSO sessions (invalidating the stolen cookie), resets the password, audits mailbox rules, and upgrades the account to passkeys.",
      securityMechanism:
        "Session revocation invalidates stolen cookies immediately—whereas changing only the password often leaves existing session cookies alive.",
      riskAtThisStep:
        "Only changing the password without revoking active sessions can leave the attacker logged in until the cookie expires.",
      defenseAtThisStep:
        "Make reporting effortless with a 'Report Phish' button and automate session revocation + persistence checks on confirmed phishes.",
      technicalNote: "1) Revoke active sessions  2) Reset password  3) Audit MFA/inbox rules",
    },
  ],
  securityMechanisms: [
    {
      title: "Origin-Bound Phishing-Resistant MFA (FIDO2 / Passkeys)",
      detail:
        "WebAuthn/FIDO2 binds the cryptographic signature to the genuine domain in the browser, making AiTM proxy relays fail automatically.",
    },
    {
      title: "Email Authentication (SPF, DKIM, DMARC)",
      detail:
        "Prevents attackers from spoofing your exact corporate domain, forcing them onto lookalike domains that gateways and users can spot more easily.",
    },
    {
      title: "Device Posture & Conditional Access",
      detail:
        "Requiring a managed, healthy device blocks attackers from replaying stolen session cookies from unmanaged infrastructure.",
    },
  ],
  attackSurface: [
    {
      title: "Urgency & Authority Pretexts",
      detail:
        "Modern lures use clean branding and realistic business workflows (invoices, HR notices, shared docs) rather than obvious typos.",
    },
    {
      title: "Legacy MFA Relay (SMS / TOTP / Push)",
      detail:
        "Any MFA factor that relies on the user typing a code or tapping 'Approve' without verifying the domain origin can be relayed by an AiTM proxy.",
    },
    {
      title: "Password-Only Recovery",
      detail:
        "Resetting a password without revoking active session cookies fails to kick out an attacker holding a stolen cookie.",
    },
  ],
  realWorldScenarios: [
    {
      title: "Lookalike Invoice Portal With TOTP Relay",
      outcome:
        "An employee enters their password and 6-digit authenticator code into a lookalike login page; the attacker captures the session cookie.",
      prevention:
        "Migrating users to FIDO2 passkeys blocks the relay at Step 3, while fast reporting + session revocation stops Step 5.",
    },
    {
      title: "Mobile APK Lure Outside Official App Stores",
      outcome:
        "A chat message urges a victim to install an 'official update' APK, stealing OTP SMS messages and banking credentials.",
      prevention:
        "Never sideload APKs from messaging links; keep OS app-installation protections enabled.",
    },
  ],
  defenseMechanisms: [
    {
      title: "Phishing-Resistant MFA (FIDO2 / WebAuthn)",
      detail:
        "Recommended by CISA and NIST as the strongest defense against credential phishing and AiTM proxies.",
      limitation:
        "Does not protect against malware already running inside the user's unlocked local browser session.",
    },
    {
      title: "Blameless Rapid Reporting",
      detail:
        "Encouraging employees to report mistakes immediately shrinks attacker dwell time from days to minutes.",
    },
  ],
  practicalExample: {
    title: "Spot the Lookalike Domain vs. Genuine Origin (Illustrative)",
    summary:
      "Even when an email passes its own SPF/DKIM checks, the sender domain and browser address bar reveal it is not your company's real origin.",
    codeSnippet: `From: "Finance Billing" <notices@billing-alert.example>
Authentication-Results: spf=pass smtp.mailfrom=billing-alert.example; dmarc=none
Link Destination: https://sso-portal.billing-alert.example/auth
Expected Genuine Origin: https://sso.company.example/auth`,
  },
  knowledgeCheck: [
    {
      id: "phish-q1",
      question:
        "How can an Adversary-in-the-Middle (AiTM) phishing page bypass a standard 6-digit TOTP authenticator code?",
      options: [
        "By guessing all 1,000,000 possible 6-digit codes offline in one millisecond",
        "By relaying the user's password and 6-digit code to the real service in real time and capturing the resulting session cookie",
        "By disabling HTTPS encryption inside the user's Wi-Fi router",
        "By converting the 6-digit code into an email SPF record",
      ],
      correctIndex: 1,
      explanation:
        "An AiTM proxy sits between the victim and the genuine login server, forwarding credentials and the 6-digit code immediately so the real server issues a valid session cookie that the proxy steals.",
    },
    {
      id: "phish-q2",
      question:
        "Why do FIDO2/WebAuthn passkeys defeat lookalike-domain phishing proxies?",
      options: [
        "They automatically delete suspicious emails before they reach your inbox",
        "They hide your username so the login form stays blank",
        "The browser cryptographically binds the authentication challenge to the exact genuine domain origin",
        "They send the verification code over SMS instead of HTTPS",
      ],
      correctIndex: 2,
      explanation:
        "The browser supplies the real domain origin to the authenticator. If the user is on a lookalike domain, the cryptographic signature does not match the genuine site's origin and the login fails.",
    },
    {
      id: "phish-q3",
      question:
        "If an employee realizes they just entered their credentials on a phishing site, what must happen alongside resetting their password?",
      options: [
        "Wait 30 days to see if any suspicious emails appear",
        "Revoke all active SSO/app sessions and check for unauthorized MFA or inbox rules",
        "Clear the browser's CSS cache and restart the monitor",
        "Share the phishing link with coworkers so they can test their passwords",
      ],
      correctIndex: 1,
      explanation:
        "Changing a password alone may leave stolen session cookies active. Revoking all active sessions invalidates stolen cookies immediately, and auditing MFA/inbox rules removes attacker persistence.",
    },
  ],
  faqs: [
    {
      question: "Does seeing the HTTPS padlock mean a login page is safe?",
      answer:
        "No. The padlock only means your connection to that server is encrypted—attackers easily obtain free TLS certificates for lookalike domains. Always check the actual domain name, or use passkeys/password managers that refuse to autofill on lookalikes.",
    },
    {
      question: "Why doesn't 'just check for bad grammar' work anymore?",
      answer:
        "Attackers routinely use polished templates and AI-written text that match real corporate tone. Technical controls like passkeys, DMARC, and URL inspection matter far more than spotting typos.",
    },
  ],
  references: [
    {
      title: "CISA — Phishing-Resistant MFA Guidance",
      subtitle: "Why FIDO2/WebAuthn protects against AiTM phishing proxies",
      href: "https://www.cisa.gov/MFA",
    },
    {
      title: "W3C WebAuthn Specification",
      subtitle: "Origin-bound public-key authentication standard behind passkeys",
      href: "https://www.w3.org/TR/webauthn-2/",
    },
  ],
  relatedLinks: [
    {
      title: "How a SOC Detects & Responds",
      subtitle: "See how defenders triage and contain stolen-session alerts",
      href: "/security-uncovered/how-soc-works",
      badge: "Uncovered",
    },
    {
      title: "WhatsApp Parivahan APK Scam",
      subtitle: "Real-world Indian mobile phishing & malicious APK case study",
      href: "/cases/whatsapp-parivahan-apk-scam",
      badge: "Case Study",
    },
    {
      title: "Passkeys & FIDO2 Glossary",
      subtitle: "Quick reference on origin-bound phishing-resistant login",
      href: "/dictionary/passkeys-fido2",
      badge: "Dictionary",
    },
    {
      title: "How OAuth 2.0 Works",
      subtitle: "Understand consent phishing and token scopes",
      href: "/security-uncovered/how-oauth-works",
      badge: "Uncovered",
    },
  ],
};
