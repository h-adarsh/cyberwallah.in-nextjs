import type { UncoveredGuide } from "./types";

export const HOW_OAUTH_WORKS: UncoveredGuide = {
  slug: "how-oauth-works",
  title: "How Do OAuth 2.0 & Access Tokens Work?",
  shortTitle: "How OAuth 2.0 Works",
  seoTitle: "How Do OAuth 2.0 & Access Tokens Work? | Security Uncovered",
  seoDescription:
    "Trace the OAuth 2.0 Authorization Code + PKCE flow step by step—from login redirect, state, and scopes to token exchange, Bearer API calls, and refresh-token risks.",
  directAnswer:
    "OAuth 2.0 lets a user grant a third-party app limited, revocable access to their data without sharing their password. Using the modern Authorization Code + PKCE flow, the app redirects you to the trusted Authorization Server, receives a one-time code verified by state and code_verifier, and exchanges it on the back channel for a short-lived access token.",
  category: "app-infrastructure",
  difficulty: "Intermediate",
  readTime: "7 min read",
  keywords: [
    "oauth",
    "oauth 2.0",
    "pkce",
    "oidc",
    "access token",
    "refresh token",
    "bearer token",
    "authorization code",
    "scopes",
  ],
  realWorldScenario: {
    title: "Connecting NotePulse to Read Only Your Calendar Titles",
    narrative:
      "You sign into a productivity app called NotePulse and click 'Connect Calendar' so it can display your upcoming meeting titles. Instead of asking for your email password, NotePulse sends you to your provider's consent screen, asks only for calendar.readonly, and receives a scoped token that you can revoke anytime.",
  },
  whatIsIt: {
    summary:
      "OAuth 2.0 is an industry-standard authorization framework for delegated access. When paired with OpenID Connect (OIDC), it can also verify who you are (authentication) using an ID token—while OAuth itself governs what the app is allowed to access on your behalf.",
    analogyTitle: "Everyday Analogy",
    analogyBody:
      "OAuth is like a hotel valet key. Instead of handing a valet your master house keys and bank card (your password), you show your ID at the front desk (the Authorization Server) and ask them to issue a temporary key card (the access token) that only opens the car door and expires at 6 PM.",
  },
  architectureDisclaimer:
    "Simplified conceptual Authorization Code + PKCE flow for learning. Enterprise deployments may add OIDC id_tokens, JWT signing keys (JWKS), or sender-constrained tokens (DPoP/mTLS).",
  flowSteps: [
    {
      id: "oauth-step-1",
      stepNumber: 1,
      actor: "Client App (NotePulse)",
      shortActor: "User / App",
      title: "Generate PKCE Challenge & Redirect",
      shortSummary: "App creates a state token and PKCE code_challenge before redirecting.",
      whatHappens:
        "NotePulse generates a random secret (code_verifier), hashes it into a code_challenge, creates a random anti-CSRF state value, and redirects your browser to the Authorization Server.",
      securityMechanism:
        "PKCE (Proof Key for Code Exchange) binds the authorization request to the exact client session that started it, stopping attackers from redeeming an intercepted code.",
      riskAtThisStep:
        "Omitting state or using a weak/predictable redirect_uri lets attackers trick browsers into linking the wrong account (login CSRF) or leaking codes.",
      defenseAtThisStep:
        "Always include an unguessable state parameter, use PKCE (S256), and register exact allowlisted redirect URIs.",
      technicalNote:
        "GET /authorize?response_type=code&client_id=notepulse&scope=calendar.readonly&state=x9k2&code_challenge=E9M...&code_challenge_method=S256",
    },
    {
      id: "oauth-step-2",
      stepNumber: 2,
      actor: "Authorization Server",
      shortActor: "Auth Server",
      title: "Verify Client & Present Login",
      shortSummary: "Provider checks redirect_uri and handles your login directly.",
      whatHappens:
        "The Authorization Server validates NotePulse's client_id and exact redirect_uri, then prompts you to sign in on its own trusted domain—NotePulse never sees your password.",
      securityMechanism:
        "Password entry stays strictly on the identity provider's origin, where phishing-resistant MFA (like passkeys) and risk checks can protect the login.",
      riskAtThisStep:
        "Wildcard redirect_uri configurations (e.g., *.notepulse.example) can allow open-redirect chains that leak authorization codes.",
      defenseAtThisStep:
        "Enforce exact string matching on redirect_uri and avoid wildcard or open-redirect patterns.",
    },
    {
      id: "oauth-step-3",
      stepNumber: 3,
      actor: "User Consent Screen",
      shortActor: "Login & Consent",
      title: "Review & Approve Least-Privilege Scopes",
      shortSummary: "You inspect the requested permissions before approving.",
      whatHappens:
        "You see a clear consent screen: 'NotePulse wants to view your calendar event titles (read-only).' You approve only that scope.",
      securityMechanism:
        "Granular scopes restrict what the resulting token can do—even if NotePulse is later breached, a calendar.readonly token cannot delete emails or transfer funds.",
      riskAtThisStep:
        "Illicit consent grants trick users into approving over-broad scopes like Mail.ReadWrite or offline_access for shady third-party apps.",
      defenseAtThisStep:
        "Request only the minimum scopes needed, and enforce organizational app-consent policies so users cannot grant high-risk scopes blindly.",
    },
    {
      id: "oauth-step-4",
      stepNumber: 4,
      actor: "Browser Callback",
      shortActor: "Auth Code",
      title: "Return Short-Lived Code & Verify state",
      shortSummary: "Provider redirects back with a one-time code and matching state.",
      whatHappens:
        "The Authorization Server redirects your browser back to NotePulse's callback URL with a short-lived, single-use authorization code and the original state.",
      securityMechanism:
        "NotePulse verifies that the returned state matches the user's browser session before accepting the code, blocking cross-site request forgery.",
      riskAtThisStep:
        "Passing tokens directly in the URL fragment (the legacy Implicit Flow) exposed tokens in browser history and referrer headers.",
      defenseAtThisStep:
        "Use Authorization Code + PKCE instead of Implicit Flow so actual access tokens never travel through browser URLs.",
      technicalNote: "302 https://app.notepulse.example/callback?code=spl_882a...&state=x9k2",
    },
    {
      id: "oauth-step-5",
      stepNumber: 5,
      actor: "Token Endpoint (Back-Channel)",
      shortActor: "Token Exchange",
      title: "Exchange Code + PKCE Verifier for Tokens",
      shortSummary: "App trades the code and code_verifier server-to-server for tokens.",
      whatHappens:
        "NotePulse sends a direct HTTPS POST to the Token Endpoint with the authorization code, client credentials (if confidential), and the original code_verifier. The server returns a short-lived access_token and optional refresh_token.",
      securityMechanism:
        "Even if an attacker intercepted the code in Step 4, they cannot exchange it without the secret code_verifier held only by NotePulse.",
      riskAtThisStep:
        "Storing long-lived refresh tokens unencrypted or logging token responses exposes persistent access if app servers or CI runners are compromised.",
      defenseAtThisStep:
        "Keep access tokens short-lived (minutes), encrypt refresh tokens at rest, and enable refresh-token rotation with reuse detection.",
      technicalNote:
        "POST /oauth/token (grant_type=authorization_code, code=spl_882a..., code_verifier=raw_secret)",
    },
    {
      id: "oauth-step-6",
      stepNumber: 6,
      actor: "Resource Server (Calendar API)",
      shortActor: "API Access",
      title: "Validate Token, Audience & Scope on Every Call",
      shortSummary: "API checks signature, expiry, aud, and scope before returning data.",
      whatHappens:
        "NotePulse calls the Calendar API with Authorization: Bearer <access_token>. The API verifies the token signature/introspection, checks that aud matches this API, confirms exp hasn't passed, and enforces calendar.readonly.",
      securityMechanism:
        "Stateless or introspected validation ensures expired, revoked, or under-scoped tokens are rejected with HTTP 401/403.",
      riskAtThisStep:
        "APIs that accept tokens without checking aud (audience) or scope can fall victim to token-confusion or privilege escalation.",
      defenseAtThisStep:
        "Validate issuer (iss), audience (aud), expiry (exp), and exact required scopes on every protected API endpoint.",
      technicalNote: "GET /v1/events  |  Authorization: Bearer eyJhbGciOi... (aud=calendar.api, scope=calendar.readonly)",
    },
  ],
  securityMechanisms: [
    {
      title: "Delegated Access Without Password Sharing",
      detail:
        "Users never type their primary password into third-party apps, keeping authentication isolated at the trusted identity provider.",
    },
    {
      title: "PKCE + State Anti-Hijack Controls",
      detail:
        "State blocks login CSRF on the callback, while PKCE prevents stolen authorization codes from being redeemed by another party.",
    },
    {
      title: "Least-Privilege Scopes & Short Lifetimes",
      detail:
        "Short-lived access tokens limit exposure window, while narrow scopes cap what a compromised integration can read or modify.",
    },
  ],
  attackSurface: [
    {
      title: "Leaked Refresh Tokens",
      detail:
        "Because refresh tokens can mint fresh access tokens silently, stealing them from a SaaS vendor or CI runner can grant months of persistent access.",
    },
    {
      title: "Over-Broad OAuth Consents",
      detail:
        "Users clicking 'Allow' on apps requesting full mailbox or admin scopes create high-impact third-party supply-chain risk.",
    },
    {
      title: "Missing Audience or Redirect Validation",
      detail:
        "Loose redirect_uri matching or skipping aud checks allows tokens meant for one service to be replayed against another.",
    },
  ],
  realWorldScenarios: [
    {
      title: "Third-Party SaaS OAuth Token Breach",
      outcome:
        "Attackers compromise a connected integration vendor and steal stored OAuth refresh tokens for hundreds of customer tenants.",
      prevention:
        "Scope integrations strictly to least privilege, monitor anomalous API pulls from OAuth apps, and maintain an inventory so tokens can be revoked rapidly.",
    },
    {
      title: "Illicit Consent Phishing",
      outcome:
        "An attacker tricks an employee into approving a malicious OAuth app named 'Security Scanner' on the real identity provider.",
      prevention:
        "Restrict third-party app consent to reviewed/verified publishers and require admin approval for sensitive scopes.",
    },
  ],
  defenseMechanisms: [
    {
      title: "Authorization Code + PKCE Everywhere",
      detail:
        "OAuth 2.0 Security Best Current Practice (RFC 9700) deprecates Implicit and Resource Owner Password Credentials flows in favor of Authorization Code + PKCE.",
      limitation:
        "PKCE protects the code exchange, not a compromised browser extension or leaked bearer token after issuance.",
    },
    {
      title: "Refresh Token Rotation & Revocation",
      detail:
        "Issue a new refresh token on each use and invalidate the token family if reuse is detected, cutting off stolen refresh tokens fast.",
    },
  ],
  practicalExample: {
    title: "Illustrative Token Exchange & API Call (Sanitized)",
    summary:
      "NotePulse exchanges the one-time code + PKCE verifier on its backend, then presents the short-lived Bearer token to the Calendar API.",
    codeSnippet: `POST https://auth.provider.example/oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&client_id=notepulse-web
&code=spl_882a91f0
&redirect_uri=https://app.notepulse.example/callback
&code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk`,
  },
  knowledgeCheck: [
    {
      id: "oauth-q1",
      question:
        "In the OAuth 2.0 Authorization Code + PKCE flow, what specific attack does the state parameter protect against?",
      options: [
        "Brute-forcing the user's password on the login form",
        "Cross-Site Request Forgery (login CSRF) on the callback URL",
        "Encrypting the access token inside the browser's URL bar",
        "Compressing JSON payloads sent to the Resource Server",
      ],
      correctIndex: 1,
      explanation:
        "The state parameter is bound to the user's current browser session. When the callback returns, the app checks that state matches—preventing an attacker from injecting their own authorization code into a victim's session.",
    },
    {
      id: "oauth-q2",
      question:
        "What is the key difference between OAuth 2.0 and OpenID Connect (OIDC)?",
      options: [
        "OAuth 2.0 handles delegated authorization (access), while OIDC adds an identity layer (authentication) on top",
        "OAuth 2.0 requires sharing passwords with third-party apps, while OIDC does not",
        "OIDC is only for mobile apps, while OAuth 2.0 only works for backend databases",
        "OAuth 2.0 replaces TLS encryption on all HTTP connections",
      ],
      correctIndex: 0,
      explanation:
        "OAuth 2.0 answers 'what is this app allowed to access?' using access tokens. OpenID Connect builds on OAuth 2.0 by adding an ID token and userinfo endpoint to answer 'who is the signed-in user?'",
    },
    {
      id: "oauth-q3",
      question:
        "Why are leaked OAuth refresh tokens often more dangerous than leaked short-lived access tokens?",
      options: [
        "Refresh tokens contain the user's plaintext bank PIN",
        "Refresh tokens bypass all server-side TLS certificates",
        "Refresh tokens can silently mint new access tokens long after the original session ended",
        "Access tokens cannot be used to call protected APIs",
      ],
      correctIndex: 2,
      explanation:
        "Access tokens typically expire in minutes, but refresh tokens can remain valid for days or months—allowing an attacker who steals one to keep generating fresh access tokens until the grant is revoked.",
    },
  ],
  faqs: [
    {
      question: "Is an OAuth access token always a JWT?",
      answer:
        "No. OAuth 2.0 does not mandate a token format. Access tokens can be self-contained signed JWTs or opaque random strings validated via a token introspection endpoint.",
    },
    {
      question: "Why should apps avoid the Implicit Flow (response_type=token)?",
      answer:
        "Implicit Flow returned access tokens directly in the browser URL fragment, exposing them in browser history, logs, and scripts. Modern apps should always use Authorization Code + PKCE.",
    },
  ],
  references: [
    {
      title: "RFC 9700 — Best Current Practice for OAuth 2.0 Security",
      subtitle: "IETF guidance on PKCE, redirect_uri matching, and token protection",
      href: "https://datatracker.ietf.org/doc/rfc9700/",
    },
    {
      title: "RFC 7636 — Proof Key for Code Exchange (PKCE)",
      subtitle: "Official specification for code_challenge and code_verifier",
      href: "https://datatracker.ietf.org/doc/html/rfc7636",
    },
  ],
  relatedLinks: [
    {
      title: "Salesloft Drift OAuth Refresh Theft",
      subtitle: "Real-world breach showing the blast radius of stolen OAuth tokens",
      href: "/cases/salesloft-drift-oauth-refresh-theft",
      badge: "Case Study",
    },
    {
      title: "Salesforce Gainsight OAuth Abuse",
      subtitle: "How compromised third-party OAuth integrations put tenants at risk",
      href: "/cases/salesforce-gainsight-oauth-abuse",
      badge: "Case Study",
    },
    {
      title: "How AI Agents & MCP Access Tools",
      subtitle: "See how OAuth scopes and gates constrain AI agent tool calls",
      href: "/security-uncovered/how-ai-agents-work",
      badge: "Uncovered",
    },
    {
      title: "OWASP API Security Top 10",
      subtitle: "Broken object and authorization risks in modern APIs",
      href: "/owasp/api",
      badge: "OWASP",
    },
  ],
};
