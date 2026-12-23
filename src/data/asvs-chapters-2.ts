import type { AsvsSection } from "@/data/asvs";

export const ASVS_SECTIONS_V6_V10: Record<string, AsvsSection[]> = {
  v6: [
    {
      code: "V6.1",
      title: "Authentication Documentation",
      summary: "Document rate limiting/anti-brute-force rules, blocked context words, and all alternate login paths.",
      requirements: [
        {
          id: "6.1.1",
          ref: "v5.0.0-6.1.1",
          level: 1,
          isDocumentation: true,
          summary:
            "Document brute-force and credential-stuffing defenses (throttling, adaptive challenges) and how they avoid griefing legitimate accounts with permanent lockouts.",
          howToVerify:
            "Review auth architecture docs to confirm rate limits, exponential backoff, and lockout-safe recovery procedures are specified.",
          tags: ["Documentation", "Brute Force"],
        },
        {
          id: "6.1.2",
          ref: "v5.0.0-6.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Maintain a documented blocklist of app- and company-specific terms (brand names, domain words, service names) disallowed inside passwords.",
          howToVerify:
            "Check password policy config/docs for context-specific banned dictionaries tied to V6.2.11.",
          tags: ["Documentation", "Passwords"],
        },
        {
          id: "6.1.3",
          ref: "v5.0.0-6.1.3",
          level: 2,
          isDocumentation: true,
          summary:
            "Document every authentication path (web login, mobile API, SSO, magic links, admin portal) with uniform strength guarantees.",
          howToVerify:
            "Compare documented auth diagrams against all active login endpoints in router/gateway code.",
          tags: ["Documentation", "Authentication"],
        },
      ],
    },
    {
      code: "V6.2",
      title: "Password Security",
      summary:
        "Adopt modern NIST-aligned rules: >= 8 chars (>= 15 recommended, >= 64 allowed), no composition rules, permit paste/managers, and block breached passwords.",
      requirements: [
        {
          id: "6.2.1",
          ref: "v5.0.0-6.2.1",
          level: 1,
          summary:
            "Require user passwords of at least 8 characters, strongly encouraging passphrases of 15 or more characters.",
          howToVerify:
            "Attempt registering with a 7-character password and verify server rejection.",
          tags: ["Passwords", "Policy"],
        },
        {
          id: "6.2.2",
          ref: "v5.0.0-6.2.2",
          level: 1,
          summary:
            "Allow authenticated users to freely update their own password anytime via account settings.",
          howToVerify:
            "Walk through self-service account settings to confirm password change functionality exists.",
          tags: ["Passwords", "UX"],
        },
        {
          id: "6.2.3",
          ref: "v5.0.0-6.2.3",
          level: 1,
          summary:
            "Verify both the current password and the new password before applying a self-service password change.",
          howToVerify:
            "Submit a password-change request omitting or falsifying the current password and verify failure.",
          tags: ["Passwords", "Session Hijacking"],
        },
        {
          id: "6.2.4",
          ref: "v5.0.0-6.2.4",
          level: 1,
          summary:
            "Reject common weak passwords during signup and password change by checking against at least the top 3,000 breached/common passwords matching length rules.",
          howToVerify:
            "Attempt setting `password123` or `12345678` during signup and password reset and confirm rejection.",
          tags: ["Passwords", "Breached List"],
        },
        {
          id: "6.2.5",
          ref: "v5.0.0-6.2.5",
          level: 1,
          summary:
            "Allow all printable characters and spaces without forcing arbitrary uppercase, digit, or symbol composition rules.",
          howToVerify:
            "Register a 20-character lowercase multi-word passphrase with spaces and verify acceptance.",
          tags: ["Passwords", "Passphrases"],
        },
        {
          id: "6.2.6",
          ref: "v5.0.0-6.2.6",
          level: 1,
          summary:
            "Mask password fields using `type=\"password\"`, optionally offering an explicit show/hide toggle or temporary last-character reveal.",
          howToVerify:
            "Inspect login, signup, and password-change DOM inputs for `type=\"password\"`.",
          tags: ["Passwords", "UI"],
        },
        {
          id: "6.2.7",
          ref: "v5.0.0-6.2.7",
          level: 1,
          summary:
            "Allow clipboard paste, browser autofill, and external password managers in all password inputs without `onpaste=\"return false\"` blocks.",
          howToVerify:
            "Inspect password `<input>` elements for disabled paste events or hostile `autocomplete` overrides.",
          tags: ["Passwords", "Managers"],
        },
        {
          id: "6.2.8",
          ref: "v5.0.0-6.2.8",
          level: 1,
          summary:
            "Hash and compare the user's exact submitted password string without silent trimming, truncation, or case folding.",
          howToVerify:
            "Register with leading/trailing spaces and test if removing a space properly fails login.",
          tags: ["Passwords", "Integrity"],
        },
        {
          id: "6.2.9",
          ref: "v5.0.0-6.2.9",
          level: 2,
          summary:
            "Accept passwords of at least 64 characters without truncating input before hashing.",
          howToVerify:
            "Test a 64-character password and verify changing the 64th character fails authentication.",
          tags: ["Passwords", "Length"],
        },
        {
          id: "6.2.10",
          ref: "v5.0.0-6.2.10",
          level: 2,
          summary:
            "Eliminate arbitrary time-based password expiration—only force rotation when compromise is suspected or user-initiated.",
          howToVerify:
            "Verify account settings and auth logic lack 60/90-day forced password expiry timers.",
          tags: ["Passwords", "NIST"],
        },
        {
          id: "6.2.11",
          ref: "v5.0.0-6.2.11",
          level: 2,
          summary:
            "Enforce the documented app-specific word blocklist (V6.1.2) during password creation and updates.",
          howToVerify:
            "Try setting a password embedding the product or organization name and confirm rejection.",
          tags: ["Passwords", "Policy"],
        },
        {
          id: "6.2.12",
          ref: "v5.0.0-6.2.12",
          level: 2,
          summary:
            "Check newly submitted passwords against full known breached password corpora (e.g., k-anonymity HIBP ranges).",
          howToVerify:
            "Test a known leaked password not in the small top-3000 set and verify rejection via breach corpus lookup.",
          tags: ["Passwords", "Breached List"],
        },
      ],
    },
    {
      code: "V6.3",
      title: "General Authentication Security",
      summary:
        "Enforce brute-force protections, kill default accounts, require MFA (phishing-resistant at L3), eliminate email-only auth, and block user enumeration.",
      requirements: [
        {
          id: "6.3.1",
          ref: "v5.0.0-6.3.1",
          level: 1,
          summary:
            "Implement documented anti-brute-force and credential-stuffing controls across all login endpoints without causing trivial account DoS.",
          howToVerify:
            "Replay 50 failed logins across single accounts and credential-stuffing sprays to verify rate limiting.",
          tags: ["Brute Force", "Rate Limiting"],
        },
        {
          id: "6.3.2",
          ref: "v5.0.0-6.3.2",
          level: 1,
          summary:
            "Remove or disable all vendor/framework default accounts (`admin`, `root`, `sa`, test accounts) before shipping.",
          howToVerify:
            "Inspect database seed migrations and config files for hardcoded default credentials.",
          tags: ["Default Creds"],
        },
        {
          id: "6.3.3",
          ref: "v5.0.0-6.3.3",
          level: 2,
          summary:
            "Require MFA (or multi-factor combinations) for access—at L3, one factor must be phishing-resistant hardware verification with user-intent tap (e.g., FIDO2/WebAuthn).",
          howToVerify:
            "Verify account flows enforce MFA challenges and check WebAuthn/FIDO2 flags (`userVerification`, attestation/resident key policy) at L3.",
          tags: ["MFA", "WebAuthn"],
        },
        {
          id: "6.3.4",
          ref: "v5.0.0-6.3.4",
          level: 2,
          summary:
            "Apply uniform security checks across every documented authentication path, leaving zero legacy or debug login backdoors.",
          howToVerify:
            "Enumerate mobile, GraphQL, legacy `/v1/login`, and SSO routes to confirm none bypass MFA or throttling.",
          tags: ["Auth Pathways"],
        },
        {
          id: "6.3.5",
          ref: "v5.0.0-6.3.5",
          level: 3,
          summary:
            "Alert users on suspicious authentication events such as new devices/geolocations, partial MFA attempts, or sudden logins after dormancy.",
          howToVerify:
            "Sign in from an unrecognized IP/client and verify an out-of-band security alert is triggered.",
          tags: ["Alerting", "Authentication"],
        },
        {
          id: "6.3.6",
          ref: "v5.0.0-6.3.6",
          level: 3,
          summary:
            "Do not use email links or email OTPs as an authentication factor (neither single-factor nor MFA) in high-assurance L3 systems.",
          howToVerify:
            "Confirm L3 login flows reject email magic links/OTPs as an authentication factor.",
          tags: ["Email Auth", "L3"],
        },
        {
          id: "6.3.7",
          ref: "v5.0.0-6.3.7",
          level: 3,
          summary:
            "Notify users via trusted contact channels whenever authentication credentials, email addresses, or usernames change.",
          howToVerify:
            "Update an account's email or password and check that notification emails/alerts fire to the prior contact address.",
          tags: ["Account Takeover", "Alerting"],
        },
        {
          id: "6.3.8",
          ref: "v5.0.0-6.3.8",
          level: 3,
          summary:
            "Prevent user enumeration across login, registration, and password recovery via uniform error text, status codes, and constant response timings.",
          howToVerify:
            "Compare response payloads, HTTP statuses, and median latencies between registered and unregistered emails.",
          tags: ["Enumeration", "Timing"],
        },
      ],
    },
    {
      code: "V6.4",
      title: "Authentication Factor Lifecycle and Recovery",
      summary: "Expire initial secrets quickly, eliminate security questions, and guard MFA against recovery/admin bypasses.",
      requirements: [
        {
          id: "6.4.1",
          ref: "v5.0.0-6.4.1",
          level: 1,
          summary:
            "Generate initial activation codes or temporary passwords with CSPRNG randomness, short expiry windows, and mandatory forced replacement.",
          howToVerify:
            "Inspect onboarding tokens for CSPRNG generation, single use, and short TTLs.",
          tags: ["Onboarding", "Recovery"],
        },
        {
          id: "6.4.2",
          ref: "v5.0.0-6.4.2",
          level: 1,
          summary:
            "Remove insecure knowledge-based authentication (\"mother's maiden name\" secret questions) and static password hints.",
          howToVerify:
            "Inspect account setup and reset UIs for secret-question prompts or hint storage.",
          tags: ["Recovery", "KBA"],
        },
        {
          id: "6.4.3",
          ref: "v5.0.0-6.4.3",
          level: 2,
          summary:
            "Ensure password-reset workflows do not automatically log the user in bypassing enabled MFA factors.",
          howToVerify:
            "Complete a full password-reset flow on an MFA-protected account and confirm login still demands the second factor.",
          tags: ["Recovery", "MFA Bypass"],
        },
        {
          id: "6.4.4",
          ref: "v5.0.0-6.4.4",
          level: 2,
          summary:
            "Verify lost-MFA recovery requests with identity proofing equal in rigor to original factor enrollment.",
          howToVerify:
            "Review support and automated MFA-reset playbooks against initial KYC/identity-proofing rules.",
          tags: ["MFA", "Recovery"],
        },
        {
          id: "6.4.5",
          ref: "v5.0.0-6.4.5",
          level: 3,
          summary:
            "Send timely automated renewal notices before expiring credentials or certificates lapse so users can rotate smoothly.",
          howToVerify:
            "Check reminder scheduler logic for expiring client certs, API keys, or hardware-token policies.",
          tags: ["Lifecycle", "Certificates"],
        },
        {
          id: "6.4.6",
          ref: "v5.0.0-6.4.6",
          level: 3,
          summary:
            "Allow helpdesk admins to trigger user reset links without ever viewing or setting the user's actual password.",
          howToVerify:
            "Audit admin user-management endpoints to ensure admins can only trigger recovery tokens, not assign plaintext passwords.",
          tags: ["Admin", "Recovery"],
        },
      ],
    },
    {
      code: "V6.5",
      title: "General Multi-factor authentication requirements",
      summary:
        "Enforce single-use MFA codes, salted hashing for low-entropy backup codes, >= 20-bit codes, tight TTLs, trusted time, and revocation.",
      requirements: [
        {
          id: "6.5.1",
          ref: "v5.0.0-6.5.1",
          level: 2,
          summary:
            "Make lookup secrets, OOB OTPs, and TOTP verification codes strictly single-use so replaying an already-accepted code fails.",
          howToVerify:
            "Submit the exact same TOTP or backup code twice within its validity window and confirm the second attempt fails.",
          tags: ["MFA", "Replay"],
        },
        {
          id: "6.5.2",
          ref: "v5.0.0-6.5.2",
          level: 2,
          summary:
            "Hash backup/lookup codes with < 112 bits of entropy using an approved salted password KDF (>= 32-bit salt); standard crypto hashes suffice at >= 112 bits.",
          howToVerify:
            "Inspect MFA backup-code DB tables and code generation functions to check hashing and entropy lengths.",
          tags: ["MFA", "Hashing"],
        },
        {
          id: "6.5.3",
          ref: "v5.0.0-6.5.3",
          level: 2,
          summary:
            "Generate all TOTP seeds, OTPs, and recovery lookup secrets using an approved CSPRNG.",
          howToVerify:
            "Review OTP/TOTP generation code for `crypto.randomBytes`/`secrets` rather than `Math.random()`.",
          tags: ["CSPRNG", "MFA"],
        },
        {
          id: "6.5.4",
          ref: "v5.0.0-6.5.4",
          level: 2,
          summary:
            "Ensure lookup secrets and OOB codes carry at least 20 bits of entropy (e.g., >= 6 random digits or >= 4 random alphanumeric chars).",
          howToVerify:
            "Check OTP/backup-code length and character-set calculations (`log2(charset^len) >= 20`).",
          tags: ["Entropy", "MFA"],
        },
        {
          id: "6.5.5",
          ref: "v5.0.0-6.5.5",
          level: 2,
          summary:
            "Enforce short MFA lifetimes: maximum 10 minutes for out-of-band codes/prompts and 30 seconds per TOTP step.",
          howToVerify:
            "Verify OOB OTP expiry timestamps (`<= 600s`) and minimal TOTP drift tolerance around 30-second steps.",
          tags: ["TOTP", "Expiry"],
        },
        {
          id: "6.5.6",
          ref: "v5.0.0-6.5.6",
          level: 3,
          summary:
            "Provide immediate self-service or administrative revocation for lost or stolen MFA devices and passkeys.",
          howToVerify:
            "Revoke an active FIDO key or authenticator device in settings and verify subsequent login challenges reject it.",
          tags: ["MFA", "Revocation"],
        },
        {
          id: "6.5.7",
          ref: "v5.0.0-6.5.7",
          level: 3,
          summary:
            "Pair biometric authenticators strictly with an additional factor (possession or knowledge)—never treat biometrics alone as sufficient.",
          howToVerify:
            "Verify FaceID/TouchID or biometric prompts serve as local unlock for a hardware key/token or second factor.",
          tags: ["Biometrics", "MFA"],
        },
        {
          id: "6.5.8",
          ref: "v5.0.0-6.5.8",
          level: 3,
          summary:
            "Verify TOTP codes solely against trusted, NTP-synchronized backend server clocks—never accept client-supplied timestamps.",
          howToVerify:
            "Check TOTP verification wrappers and server NTP sync to verify zero client clock trust.",
          tags: ["TOTP", "NTP"],
        },
      ],
    },
    {
      code: "V6.6",
      title: "Out-of-Band authentication mechanisms",
      summary: "Treat SMS/PSTN OTP carefully (disallowed at L3), bind OOB challenges to sessions, and throttle push bombing.",
      requirements: [
        {
          id: "6.6.1",
          ref: "v5.0.0-6.6.1",
          level: 2,
          summary:
            "Offer SMS/voice OTP only to pre-verified numbers alongside stronger MFA choices + SIM-swap warnings at L2, and disallow PSTN/SMS completely at L3.",
          howToVerify:
            "Check MFA enrollment options for unverified phone rejections, TOTP/FIDO alternatives, and L3 SMS removal.",
          tags: ["SMS OTP", "SIM Swap"],
        },
        {
          id: "6.6.2",
          ref: "v5.0.0-6.6.2",
          level: 2,
          summary:
            "Bind every out-of-band code or prompt strictly to the specific login transaction ID that issued it so cross-session swaps fail.",
          howToVerify:
            "Attempt redeeming an OTP generated during session A inside parallel login attempt B.",
          tags: ["OOB", "Session Binding"],
        },
        {
          id: "6.6.3",
          ref: "v5.0.0-6.6.3",
          level: 2,
          summary:
            "Apply strict rate limits and cooldowns to code-based OOB verification (and prefer >= 64 bits of entropy when feasible).",
          howToVerify:
            "Burst-submit incorrect 6-digit OOB codes to confirm rapid throttling and code invalidation.",
          tags: ["OOB", "Rate Limiting"],
        },
        {
          id: "6.6.4",
          ref: "v5.0.0-6.6.4",
          level: 3,
          summary:
            "Rate-limit push-based MFA prompts and consider number matching to block MFA fatigue (push bombing) attacks.",
          howToVerify:
            "Trigger repeated login push prompts and verify throttling plus number-challenge UX.",
          tags: ["Push Bombing", "MFA"],
        },
      ],
    },
    {
      code: "V6.7",
      title: "Cryptographic authentication mechanism",
      summary: "Protect verification certificates from tampering and enforce >= 64-bit unique challenge nonces.",
      requirements: [
        {
          id: "6.7.1",
          ref: "v5.0.0-6.7.1",
          level: 3,
          summary:
            "Store verification public keys and root/CA certificates for cryptographic authenticators in integrity-protected server storage.",
          howToVerify:
            "Audit database/vault ACLs controlling registered WebAuthn public keys and mTLS trust stores.",
          tags: ["WebAuthn", "PKI"],
        },
        {
          id: "6.7.2",
          ref: "v5.0.0-6.7.2",
          level: 3,
          summary:
            "Generate cryptographic challenge nonces of at least 64 bits that remain unique per request over the device lifetime.",
          howToVerify:
            "Inspect WebAuthn/FIDO challenge generation size (`>= 8–16 bytes` CSPRNG) and single-use consumption.",
          tags: ["Nonce", "WebAuthn"],
        },
      ],
    },
    {
      code: "V6.8",
      title: "Authentication with an Identity Provider",
      summary:
        "Namespace multi-IdP identities, enforce valid assertion signatures, prevent SAML replay, and check IdP auth-strength claims (`acr`/`amr`).",
      requirements: [
        {
          id: "6.8.1",
          ref: "v5.0.0-6.8.1",
          level: 2,
          summary:
            "Namespace federated user accounts using both IdP issuer ID and user subject (`iss` + `sub`) so one IdP cannot spoof another.",
          howToVerify:
            "Audit SSO user mapping logic to verify `(issuer, subject)` composite uniqueness rather than email alone.",
          tags: ["SSO", "Identity"],
        },
        {
          id: "6.8.2",
          ref: "v5.0.0-6.8.2",
          level: 2,
          summary:
            "Verify digital signatures on all JWT/SAML authentication assertions and strictly reject unsigned or invalidly signed payloads.",
          howToVerify:
            "Tamper with SAML Response XML or pass an unsigned assertion to the ACS/callback URL and confirm rejection.",
          tags: ["SAML", "JWT"],
        },
        {
          id: "6.8.3",
          ref: "v5.0.0-6.8.3",
          level: 2,
          summary:
            "Track processed SAML assertion IDs throughout their validity window to prevent replay attacks.",
          howToVerify:
            "Replay a captured valid SAML `Response` twice to the SP endpoint and verify the second attempt fails.",
          tags: ["SAML", "Replay"],
        },
        {
          id: "6.8.4",
          ref: "v5.0.0-6.8.4",
          level: 2,
          summary:
            "Validate IdP-returned strength/recency claims (`acr`, `amr`, `auth_time`) for privileged flows, falling back conservatively to minimum-strength assumptions when omitted.",
          howToVerify:
            "Inspect OIDC/SAML step-up rules when an IdP assertion omits `amr: ['mfa']` or carries stale `auth_time`.",
          tags: ["OIDC", "Assurance"],
        },
      ],
    },
  ],
  v7: [
    {
      code: "V7.1",
      title: "Session Management Documentation",
      summary: "Document idle/absolute session timeouts, concurrent session policies, and federated SSO lifetime coordination.",
      requirements: [
        {
          id: "7.1.1",
          ref: "v5.0.0-7.1.1",
          level: 2,
          isDocumentation: true,
          summary:
            "Document idle inactivity and absolute maximum session lifetimes per user role, justifying any deviation from NIST SP 800-63B re-auth rules.",
          howToVerify:
            "Compare security specs against configured Redis/JWT session TTL settings.",
          tags: ["Documentation", "Timeouts"],
        },
        {
          id: "7.1.2",
          ref: "v5.0.0-7.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Define the maximum permitted parallel active sessions per user and what happens when that ceiling is reached.",
          howToVerify:
            "Verify policy docs specify whether oldest sessions expire or new logins are blocked at concurrency caps.",
          tags: ["Documentation", "Sessions"],
        },
        {
          id: "7.1.3",
          ref: "v5.0.0-7.1.3",
          level: 2,
          isDocumentation: true,
          summary:
            "Document every relying party and identity provider handling federated sessions alongside coordinated logout and re-auth contracts.",
          howToVerify:
            "Inspect SSO topology docs covering SP and IdP session durations plus back-channel/front-channel logout behavior.",
          tags: ["Documentation", "SSO"],
        },
      ],
    },
    {
      code: "V7.2",
      title: "Fundamental Session Management Security",
      summary: "Verify sessions strictly server-side, avoid static API keys as sessions, enforce >= 128-bit CSPRNG IDs, and rotate on login.",
      requirements: [
        {
          id: "7.2.1",
          ref: "v5.0.0-7.2.1",
          level: 1,
          summary:
            "Perform all session token verification inside trusted backend code rather than client-side checks.",
          howToVerify:
            "Verify protected pages and APIs return HTTP 401 from backend middleware when cookies/tokens are tampered.",
          tags: ["Sessions", "Backend"],
        },
        {
          id: "7.2.2",
          ref: "v5.0.0-7.2.2",
          level: 1,
          summary:
            "Use dynamically generated reference or signed self-contained session tokens—never static secret keys for user sessions.",
          howToVerify:
            "Inspect login flows to confirm fresh per-session tokens rather than reusable user API keys.",
          tags: ["Sessions", "Tokens"],
        },
        {
          id: "7.2.3",
          ref: "v5.0.0-7.2.3",
          level: 1,
          summary:
            "Generate stateful reference session IDs using an approved CSPRNG with at least 128 bits of entropy.",
          howToVerify:
            "Check session middleware configuration for >= 16–32 random bytes per session identifier.",
          tags: ["CSPRNG", "Entropy"],
        },
        {
          id: "7.2.4",
          ref: "v5.0.0-7.2.4",
          level: 1,
          summary:
            "Issue a brand-new session identifier upon login or re-authentication and invalidate the old ID to prevent Session Fixation.",
          howToVerify:
            "Capture pre-login cookie/session ID, complete login, and confirm the identifier changes and old ID becomes useless.",
          tags: ["Session Fixation"],
        },
      ],
    },
    {
      code: "V7.3",
      title: "Session Timeout",
      summary: "Enforce both rolling inactivity expiration and non-extendable absolute session caps.",
      requirements: [
        {
          id: "7.3.1",
          ref: "v5.0.0-7.3.1",
          level: 2,
          summary:
            "Enforce documented idle inactivity timeouts so unattended sessions expire and require re-authentication.",
          howToVerify:
            "Wait past the documented idle threshold with an existing token and verify API calls force fresh sign-in.",
          tags: ["Sessions", "Timeout"],
        },
        {
          id: "7.3.2",
          ref: "v5.0.0-7.3.2",
          level: 2,
          summary:
            "Enforce documented absolute maximum session lifetimes regardless of continuous activity.",
          howToVerify:
            "Keep polling an endpoint up to the absolute max TTL and verify forced expiration occurs.",
          tags: ["Sessions", "Timeout"],
        },
      ],
    },
    {
      code: "V7.4",
      title: "Session Termination",
      summary:
        "Invalidate sessions truly on logout/expiry, terminate disabled user sessions immediately, support credential-change kickouts, and offer admin/user logout controls.",
      requirements: [
        {
          id: "7.4.1",
          ref: "v5.0.0-7.4.1",
          level: 1,
          summary:
            "Make logout and session expiration truly revoke token validity server-side (revocation list, `tokens_valid_after`, or key rotation for stateless tokens).",
          howToVerify:
            "Copy the session cookie/Bearer token, hit Logout, then replay the captured credential and verify HTTP 401.",
          tags: ["Logout", "Revocation"],
        },
        {
          id: "7.4.2",
          ref: "v5.0.0-7.4.2",
          level: 1,
          summary:
            "Terminate every active session immediately when an account is locked, suspended, or deleted.",
          howToVerify:
            "Disable a test user while another browser holds an active token and confirm immediate access denial.",
          tags: ["Offboarding", "Sessions"],
        },
        {
          id: "7.4.3",
          ref: "v5.0.0-7.4.3",
          level: 2,
          summary:
            "Offer users a way to terminate all other active sessions right after resetting passwords or changing MFA settings.",
          howToVerify:
            "Change password or MFA factor in one session and verify prompt/option to sign out all other devices.",
          tags: ["Sessions", "Account Security"],
        },
        {
          id: "7.4.4",
          ref: "v5.0.0-7.4.4",
          level: 2,
          summary:
            "Expose an obvious, easy-to-reach logout control across every authenticated application view.",
          howToVerify:
            "Inspect authenticated pages and mobile/desktop menus for consistent accessible Sign Out actions.",
          tags: ["Logout", "UX"],
        },
        {
          id: "7.4.5",
          ref: "v5.0.0-7.4.5",
          level: 2,
          summary:
            "Enable administrators to revoke active sessions for a single user or globally across all users during incidents.",
          howToVerify:
            "Verify admin tooling can kill specific user sessions and trigger global session invalidation.",
          tags: ["Incident Response", "Admin"],
        },
      ],
    },
    {
      code: "V7.5",
      title: "Defenses Against Session Abuse",
      summary: "Require step-up re-authentication for recovery attribute edits, active-session review, and high-risk actions.",
      requirements: [
        {
          id: "7.5.1",
          ref: "v5.0.0-7.5.1",
          level: 2,
          summary:
            "Require full re-authentication before modifying email addresses, phone numbers, MFA enrollment, or recovery methods.",
          howToVerify:
            "Attempt updating account email or MFA via an older active session without re-entering credentials/MFA.",
          tags: ["Step-Up Auth", "Account Security"],
        },
        {
          id: "7.5.2",
          ref: "v5.0.0-7.5.2",
          level: 2,
          summary:
            "Let users view active sessions and terminate individual or all sessions after authenticating again with at least one factor.",
          howToVerify:
            "Open the Active Sessions screen and confirm revocation demands fresh factor verification.",
          tags: ["Sessions", "Self-Service"],
        },
        {
          id: "7.5.3",
          ref: "v5.0.0-7.5.3",
          level: 3,
          summary:
            "Require fresh step-up authentication before high-risk transactions such as large payouts, role grants, or SSH key additions.",
          howToVerify:
            "Attempt executing a sensitive operation inside a valid session without completing the step-up prompt.",
          tags: ["Step-Up Auth", "L3"],
        },
      ],
    },
    {
      code: "V7.6",
      title: "Federated Re-authentication",
      summary: "Synchronize RP/IdP session policies and stop silent zero-consent session creation.",
      requirements: [
        {
          id: "7.6.1",
          ref: "v5.0.0-7.6.1",
          level: 2,
          summary:
            "Coordinate session durations and logout rules between Relying Parties and Identity Providers so stale IdP logins force re-auth.",
          howToVerify:
            "Test SSO `max_age` / `ForceAuthn` handling after the IdP window exceeds documented thresholds.",
          tags: ["SSO", "Federated"],
        },
        {
          id: "7.6.2",
          ref: "v5.0.0-7.6.2",
          level: 2,
          summary:
            "Create new federated sessions only following explicit user action or consent—preventing silent cross-site login CSRF.",
          howToVerify:
            "Verify automatic SSO callbacks prompt or check transaction state before silently opening a new local session.",
          tags: ["SSO", "Consent"],
        },
      ],
    },
  ],
  v8: [
    {
      code: "V8.1",
      title: "Authorization Documentation",
      summary: "Document function, object, field-level, and contextual/adaptive authorization rules explicitly.",
      requirements: [
        {
          id: "8.1.1",
          ref: "v5.0.0-8.1.1",
          level: 1,
          isDocumentation: true,
          summary:
            "Document clear access control rules covering both endpoint/function permissions and record-level ownership rules.",
          howToVerify:
            "Inspect an access-control matrix mapping every role and permission across APIs and entities.",
          tags: ["Documentation", "RBAC"],
        },
        {
          id: "8.1.2",
          ref: "v5.0.0-8.1.2",
          level: 2,
          isDocumentation: true,
          summary:
            "Document field-level read/write rules—including object-state conditions like locking edits after invoice approval.",
          howToVerify:
            "Verify schema/policy docs explicitly mark read-only, admin-only, and state-dependent fields.",
          tags: ["Documentation", "BOPLA"],
        },
        {
          id: "8.1.3",
          ref: "v5.0.0-8.1.3",
          level: 3,
          isDocumentation: true,
          summary:
            "Document all environmental and contextual attributes (time, IP range, geolocation, device posture) inspected during access checks.",
          howToVerify:
            "Review policy engine specs for explicitly listed contextual signal inputs.",
          tags: ["Documentation", "ABAC"],
        },
        {
          id: "8.1.4",
          ref: "v5.0.0-8.1.4",
          level: 3,
          isDocumentation: true,
          summary:
            "Define how risk thresholds combine contextual signals with RBAC/ABAC to trigger Allow, Step-Up, or Deny decisions.",
          howToVerify:
            "Inspect adaptive policy decision tables for deterministic actions per risk score or attribute failure.",
          tags: ["Documentation", "Adaptive AuthZ"],
        },
      ],
    },
    {
      code: "V8.2",
      title: "General Authorization Design",
      summary: "Stop Broken Function Level Auth, IDOR/BOLA, BOPLA/mass property leaks, and context-policy blind spots.",
      requirements: [
        {
          id: "8.2.1",
          ref: "v5.0.0-8.2.1",
          level: 1,
          summary:
            "Verify caller permissions before allowing access to any protected endpoint or administrative action (prevent BFLA).",
          howToVerify:
            "Call privileged/admin routes using a regular authenticated user token and verify HTTP 403.",
          tags: ["BFLA", "RBAC"],
        },
        {
          id: "8.2.2",
          ref: "v5.0.0-8.2.2",
          level: 1,
          summary:
            "Verify caller ownership or explicit permission on every targeted database record ID to prevent IDOR and BOLA.",
          howToVerify:
            "Swap `/orders/1001` or `/users/abc` IDs across two regular accounts and verify strict denial.",
          tags: ["IDOR", "BOLA"],
        },
        {
          id: "8.2.3",
          ref: "v5.0.0-8.2.3",
          level: 2,
          summary:
            "Enforce per-field read/write permissions so users cannot modify protected fields like `role` or read restricted properties (BOPLA).",
          howToVerify:
            "Send extra privileged JSON fields in `PATCH`/`POST` bodies and inspect returned DTOs for unauthorized property leaks.",
          tags: ["BOPLA", "Mass Assignment"],
        },
        {
          id: "8.2.4",
          ref: "v5.0.0-8.2.4",
          level: 3,
          summary:
            "Evaluate documented contextual/device/network attributes both at session creation and continuously throughout active sessions.",
          howToVerify:
            "Change simulated client IP or device posture mid-session and confirm immediate policy re-evaluation.",
          tags: ["ABAC", "Continuous AuthZ"],
        },
      ],
    },
    {
      code: "V8.3",
      title: "Operation Level Authorization",
      summary:
        "Enforce authorization strictly server-side, reconcile stale token claims swiftly, and authorize using originating user identity—not service tokens.",
      requirements: [
        {
          id: "8.3.1",
          ref: "v5.0.0-8.3.1",
          level: 1,
          summary:
            "Enforce every authorization check inside trusted backend services rather than relying on hidden UI buttons or client flags.",
          howToVerify:
            "Invoke hidden admin APIs directly via HTTP client without opening the restricted frontend page.",
          tags: ["Server-Side", "Access Control"],
        },
        {
          id: "8.3.2",
          ref: "v5.0.0-8.3.2",
          level: 3,
          summary:
            "Propagate permission revocations immediately; where cached token claims introduce lag, detect, alert, and roll back unauthorized actions.",
          howToVerify:
            "Revoke a user's admin role while an access token remains valid and verify instant rejection or audit/revert controls.",
          tags: ["Revocation", "Distributed Systems"],
        },
        {
          id: "8.3.3",
          ref: "v5.0.0-8.3.3",
          level: 3,
          summary:
            "Base downstream microservice object-access checks on the originating user's identity/permissions—never overly broad service-to-service accounts.",
          howToVerify:
            "Inspect downstream microservice calls to ensure user claims (`sub`, scopes) are propagated instead of trusting shared admin M2M creds.",
          tags: ["Confused Deputy", "Microservices"],
        },
      ],
    },
    {
      code: "V8.4",
      title: "Other Authorization Considerations",
      summary: "Isolate multi-tenant boundaries completely and apply Zero-Trust defense-in-depth to admin portals.",
      requirements: [
        {
          id: "8.4.1",
          ref: "v5.0.0-8.4.1",
          level: 2,
          summary:
            "Isolate multi-tenant queries, caches, files, and jobs cleanly so Tenant A can never read or mutate Tenant B resources.",
          howToVerify:
            "Verify every SQL query, cache key, and S3 prefix scopes by server-derived `tenantId` rather than client headers.",
          tags: ["Multi-Tenant", "Isolation"],
        },
        {
          id: "8.4.2",
          ref: "v5.0.0-8.4.2",
          level: 3,
          summary:
            "Protect administrative panels with layered controls (continuous auth, device health, risk checks)—never rely solely on VPN/IP allowlists.",
          howToVerify:
            "Verify admin routes demand strong identity, MFA, and device checks even when accessed from inside corporate VPNs.",
          tags: ["Zero Trust", "Admin"],
        },
      ],
    },
  ],
  v9: [
    {
      code: "V9.1",
      title: "Token source and integrity",
      summary: "Verify signatures strictly, allowlist algorithms (banning `none` and alg confusion), and pin trusted key sources (`jku`/`x5u`).",
      requirements: [
        {
          id: "9.1.1",
          ref: "v5.0.0-9.1.1",
          level: 1,
          summary:
            "Verify the digital signature or MAC on every self-contained token (JWT/PASETO/CWT) before reading or trusting any claims.",
          howToVerify:
            "Modify a single character in a JWT payload keeping signature intact and confirm HTTP 401 rejection.",
          tags: ["JWT", "Signatures"],
        },
        {
          id: "9.1.2",
          ref: "v5.0.0-9.1.2",
          level: 1,
          summary:
            "Enforce an explicit server-side signature algorithm allowlist excluding `alg: none` and avoiding mixed symmetric/asymmetric key-confusion traps.",
          howToVerify:
            "Test forged JWTs with `\"alg\": \"none\"` and RS256-to-HS256 public-key HMAC swaps.",
          tags: ["JWT", "Alg Confusion"],
        },
        {
          id: "9.1.3",
          ref: "v5.0.0-9.1.3",
          level: 1,
          summary:
            "Resolve token verification keys strictly from pre-configured trusted issuers—reject untrusted inline `jwk`, `jku`, or `x5u` URLs.",
          howToVerify:
            "Submit a JWT whose `jku`/`x5u` points to an attacker server or embeds a self-signed `jwk` header and confirm failure.",
          tags: ["JWT", "JWKS"],
        },
      ],
    },
    {
      code: "V9.2",
      title: "Token content",
      summary: "Check `exp`/`nbf`, enforce strict token `typ` separation, validate `aud`, and isolate multi-audience keys.",
      requirements: [
        {
          id: "9.2.1",
          ref: "v5.0.0-9.2.1",
          level: 1,
          summary:
            "Check time-validity claims (`exp` and `nbf`) against trusted server time with minimal clock skew.",
          howToVerify:
            "Submit an expired token (`exp` in past) and a future `nbf` token and verify rejection.",
          tags: ["JWT", "Expiry"],
        },
        {
          id: "9.2.2",
          ref: "v5.0.0-9.2.2",
          level: 2,
          summary:
            "Validate explicit token type (`typ`, e.g., `at+jwt` vs. `id_token` vs. `logout+jwt`) so ID or logout tokens cannot impersonate access tokens.",
          howToVerify:
            "Pass a valid OIDC `id_token` or refresh token as a Bearer API credential and verify rejection.",
          tags: ["JWT", "Token Confusion"],
        },
        {
          id: "9.2.3",
          ref: "v5.0.0-9.2.3",
          level: 2,
          summary:
            "Require `aud` (audience) validation matching the receiving microservice identifier so tokens from other services are rejected.",
          howToVerify:
            "Replay a valid token minted for Service A against Service B and confirm HTTP 401/403.",
          tags: ["JWT", "Audience"],
        },
        {
          id: "9.2.4",
          ref: "v5.0.0-9.2.4",
          level: 2,
          summary:
            "When one issuer key serves multiple services, stamp distinct validated `aud` identifiers on tokens to stop cross-service token replay.",
          howToVerify:
            "Review token issuer configuration and dynamic client onboarding to confirm unique, validated audience bindings.",
          tags: ["JWT", "Multi-Service"],
        },
      ],
    },
  ],
  v10: [
    {
      code: "V10.1",
      title: "Generic OAuth and OIDC Security",
      summary: "Keep tokens off untrusted browser contexts (BFF pattern) and bind flow tokens (`state`, `nonce`, PKCE) to the browser session.",
      requirements: [
        {
          id: "10.1.1",
          ref: "v5.0.0-10.1.1",
          level: 2,
          summary:
            "Deliver OAuth access and refresh tokens strictly to components that need them (e.g., use a Backend-for-Frontend rather than browser JS).",
          howToVerify:
            "Inspect browser network/storage in SPA flows to verify sensitive refresh/access tokens stay on the BFF server.",
          tags: ["OAuth", "BFF"],
        },
        {
          id: "10.1.2",
          ref: "v5.0.0-10.1.2",
          level: 2,
          summary:
            "Generate unguessable transaction secrets (`PKCE code_verifier`, `state`, `nonce`) and bind them strictly to the user agent session.",
          howToVerify:
            "Attempt finishing an OAuth callback initiated in Browser A inside Browser B and confirm rejection.",
          tags: ["OAuth", "PKCE"],
        },
      ],
    },
    {
      code: "V10.2",
      title: "OAuth Client",
      summary: "Defend code flows against CSRF (`state`/PKCE), validate `iss` against IdP mix-up, and request minimal scopes.",
      requirements: [
        {
          id: "10.2.1",
          ref: "v5.0.0-10.2.1",
          level: 2,
          summary:
            "Protect OAuth code callbacks against CSRF by validating transaction `state` or PKCE verifier bound to the session.",
          howToVerify:
            "Replay an authorization callback code to another logged-in user without matching `state`/verifier.",
          tags: ["OAuth", "CSRF"],
        },
        {
          id: "10.2.2",
          ref: "v5.0.0-10.2.2",
          level: 2,
          summary:
            "When supporting multiple IdPs, verify returned `iss` parameters (RFC 9207) across authorization and token responses to stop mix-up attacks.",
          howToVerify:
            "Inspect multi-IdP clients to ensure callback handlers compare `iss` against the initiated provider.",
          tags: ["OAuth", "Mix-Up Attack"],
        },
        {
          id: "10.2.3",
          ref: "v5.0.0-10.2.3",
          level: 3,
          summary:
            "Request strictly minimal OAuth scopes and parameters required for the client's active task.",
          howToVerify:
            "Inspect `/authorize` URLs generated by client apps for unnecessary `admin` or `offline_access` scopes.",
          tags: ["OAuth", "Least Privilege"],
        },
      ],
    },
    {
      code: "V10.3",
      title: "OAuth Resource Server",
      summary: "Verify token audience, authorization claims (`scope`/`authorization_details`), immutable IDs (`iss`+`sub`), `acr`/`amr`, and DPoP/mTLS.",
      requirements: [
        {
          id: "10.3.1",
          ref: "v5.0.0-10.3.1",
          level: 2,
          summary:
            "Accept only access tokens explicitly targeted at this resource server (`aud` claim or introspection response).",
          howToVerify:
            "Replay a token scoped for another API resource server and confirm rejection.",
          tags: ["OAuth", "Audience"],
        },
        {
          id: "10.3.2",
          ref: "v5.0.0-10.3.2",
          level: 2,
          summary:
            "Enforce delegated API authorization using validated `scope`, `sub`, and RAR `authorization_details` token claims.",
          howToVerify:
            "Call a `write:billing` endpoint using a token carrying only `read:profile` scope and confirm HTTP 403.",
          tags: ["OAuth", "Scopes"],
        },
        {
          id: "10.3.3",
          ref: "v5.0.0-10.3.3",
          level: 2,
          summary:
            "Identify principals inside resource servers via non-reassignable `(iss, sub)` pairs rather than mutable emails or usernames.",
          howToVerify:
            "Audit resource server user-lookup code to confirm mapping keys use `(iss, sub)` rather than `email`.",
          tags: ["OAuth", "Identity"],
        },
        {
          id: "10.3.4",
          ref: "v5.0.0-10.3.4",
          level: 2,
          summary:
            "Check `acr`, `amr`, and `auth_time` on access tokens whenever an API endpoint demands strong or recent authentication.",
          howToVerify:
            "Call a sensitive API route using a single-factor/old-session access token and confirm step-up refusal.",
          tags: ["OAuth", "Assurance"],
        },
        {
          id: "10.3.5",
          ref: "v5.0.0-10.3.5",
          level: 3,
          summary:
            "Require sender-constrained access tokens (mTLS certificate-bound or DPoP proof-of-possession) to stop stolen Bearer token replay.",
          howToVerify:
            "Replay an intercepted L3 Bearer/DPoP access token from a client lacking the private proof key or client cert.",
          tags: ["DPoP", "mTLS"],
        },
      ],
    },
    {
      code: "V10.4",
      title: "OAuth Authorization Server",
      summary:
        "Enforce exact redirect URI matching, single-use short-lived codes, PKCE S256, drop Implicit/ROPC, rotate/bind tokens, and use PAR/strong client auth at L3.",
      requirements: [
        {
          id: "10.4.1",
          ref: "v5.0.0-10.4.1",
          level: 1,
          summary:
            "Validate authorization `redirect_uri` against client-registered URIs using exact string equality (no wildcards or substring matching).",
          howToVerify:
            "Probe `/authorize` with subdomain, extra path segments (`callback/../../evil`), or open-redirect `redirect_uri` variants.",
          tags: ["OAuth", "Redirect URI"],
        },
        {
          id: "10.4.2",
          ref: "v5.0.0-10.4.2",
          level: 1,
          summary:
            "Make authorization codes strictly single-use—and revoke all tokens already issued from that code if reuse is attempted.",
          howToVerify:
            "Submit an already-redeemed `code` twice to `/token` and confirm both failure and revocation of the initial tokens.",
          tags: ["OAuth", "Auth Code"],
        },
        {
          id: "10.4.3",
          ref: "v5.0.0-10.4.3",
          level: 1,
          summary:
            "Enforce short authorization code lifetimes: max 10 minutes at L1/L2 and max 1 minute at L3.",
          howToVerify:
            "Inspect AS config and attempt exchanging a code older than the TTL limit.",
          tags: ["OAuth", "Expiry"],
        },
        {
          id: "10.4.4",
          ref: "v5.0.0-10.4.4",
          level: 1,
          summary:
            "Permit only explicitly allowed OAuth grant types per client—permanently banning legacy Implicit (`token`) and ROPC (`password`) grants.",
          howToVerify:
            "Send `response_type=token` or `grant_type=password` requests and verify AS rejection.",
          tags: ["OAuth", "Grants"],
        },
        {
          id: "10.4.5",
          ref: "v5.0.0-10.4.5",
          level: 1,
          summary:
            "Protect public-client refresh tokens via DPoP/mTLS sender-constraining, or strict refresh-token rotation with automatic family revocation on replay (L1/L2).",
          howToVerify:
            "Replay an already-rotated refresh token and confirm all active refresh tokens for that grant get revoked.",
          tags: ["OAuth", "Refresh Token"],
        },
        {
          id: "10.4.6",
          ref: "v5.0.0-10.4.6",
          level: 2,
          summary:
            "Enforce PKCE (`code_challenge` + `code_verifier`) on Authorization Code flows while rejecting insecure `code_challenge_method=plain`.",
          howToVerify:
            "Send code-flow `/authorize` without `code_challenge` or with `method=plain` and confirm rejection.",
          tags: ["OAuth", "PKCE"],
        },
        {
          id: "10.4.7",
          ref: "v5.0.0-10.4.7",
          level: 2,
          summary:
            "If supporting open dynamic client registration, strictly validate client URIs/metadata, require consent, and warn users about unverified apps.",
          howToVerify:
            "Register a test dynamic client with `javascript:` logo/redirect URIs and inspect validation + consent UI warnings.",
          tags: ["OAuth", "DCR"],
        },
        {
          id: "10.4.8",
          ref: "v5.0.0-10.4.8",
          level: 2,
          summary:
            "Enforce an absolute hard expiration ceiling on refresh tokens even when sliding refresh renewal is active.",
          howToVerify:
            "Inspect AS session policy for non-extendable max refresh-token lifetime timestamps.",
          tags: ["OAuth", "Refresh Token"],
        },
        {
          id: "10.4.9",
          ref: "v5.0.0-10.4.9",
          level: 2,
          summary:
            "Allow authorized users to view and revoke active refresh tokens and reference access tokens from the AS portal.",
          howToVerify:
            "Revoke a connected app grant in user settings and confirm refresh/access requests stop working immediately.",
          tags: ["OAuth", "Revocation"],
        },
        {
          id: "10.4.10",
          ref: "v5.0.0-10.4.10",
          level: 2,
          summary:
            "Authenticate confidential clients on backchannel AS requests including `/token`, `/par`, and `/revoke`.",
          howToVerify:
            "Call `/token` or `/revoke` for a confidential `client_id` omitting client credentials/assertions.",
          tags: ["OAuth", "Confidential Client"],
        },
        {
          id: "10.4.11",
          ref: "v5.0.0-10.4.11",
          level: 2,
          summary:
            "Grant only pre-authorized client scopes configured on the authorization server, ignoring unapproved requested scopes.",
          howToVerify:
            "Request unapproved elevated scopes for a low-privilege client and verify AS denial or scope narrowing.",
          tags: ["OAuth", "Scopes"],
        },
        {
          id: "10.4.12",
          ref: "v5.0.0-10.4.12",
          level: 3,
          summary:
            "Restrict each client to its allowed `response_mode` (or enforce PAR/JAR so front-channel attackers cannot alter modes).",
          howToVerify:
            "Submit an unexpected `response_mode=fragment` override and verify rejection.",
          tags: ["OAuth", "PAR"],
        },
        {
          id: "10.4.13",
          ref: "v5.0.0-10.4.13",
          level: 3,
          summary:
            "Mandate Pushed Authorization Requests (PAR) for all L3 `code` grant flows so auth parameters stay off browser query strings.",
          howToVerify:
            "Attempt calling `/authorize` directly with raw parameters (bypassing `/par` `request_uri`) and confirm refusal.",
          tags: ["OAuth", "PAR", "L3"],
        },
        {
          id: "10.4.14",
          ref: "v5.0.0-10.4.14",
          level: 3,
          summary:
            "Issue exclusively sender-constrained (mTLS or DPoP proof-of-possession) access tokens for L3 deployments.",
          howToVerify:
            "Inspect issued access tokens at `/token` for `cnf` (`x5t#S256` or `jkt`) claims required by L3.",
          tags: ["OAuth", "DPoP", "mTLS"],
        },
        {
          id: "10.4.15",
          ref: "v5.0.0-10.4.15",
          level: 3,
          summary:
            "Protect server-client RAR `authorization_details` via PAR or signed JAR so users cannot tamper with request payloads in browser redirects.",
          howToVerify:
            "Verify `authorization_details` is accepted only inside authenticated PAR or signed JAR payloads.",
          tags: ["OAuth", "RAR", "JAR"],
        },
        {
          id: "10.4.16",
          ref: "v5.0.0-10.4.16",
          level: 3,
          summary:
            "Require confidential clients authenticated with asymmetric replay-resistant proofs (`private_key_jwt` or mTLS client certs) instead of shared static secrets.",
          howToVerify:
            "Check AS client policies to confirm shared `client_secret_basic/post` is blocked in favor of `private_key_jwt` or mTLS.",
          tags: ["OAuth", "mTLS", "L3"],
        },
      ],
    },
    {
      code: "V10.5",
      title: "OIDC Client",
      summary: "Check `nonce`, bind `(iss, sub)` identifiers, verify exact metadata `issuer`, check `aud`, and harden back-channel logout.",
      requirements: [
        {
          id: "10.5.1",
          ref: "v5.0.0-10.5.1",
          level: 2,
          summary:
            "Verify the `nonce` inside returned OIDC ID Tokens exactly matches the cryptographically bound session `nonce` sent at login start.",
          howToVerify:
            "Alter or strip `nonce` in a test ID Token callback and verify client validation fails.",
          tags: ["OIDC", "Replay"],
        },
        {
          id: "10.5.2",
          ref: "v5.0.0-10.5.2",
          level: 2,
          summary:
            "Map users reliably from non-reassignable OIDC `sub` claims (scoped per IdP issuer) rather than mutable display claims.",
          howToVerify:
            "Audit OIDC callback handlers to confirm account resolution keys off `sub` + `iss`.",
          tags: ["OIDC", "Identity"],
        },
        {
          id: "10.5.3",
          ref: "v5.0.0-10.5.3",
          level: 2,
          summary:
            "Reject OIDC discovery metadata (`/.well-known/openid-configuration`) if its `issuer` field fails an exact match against the expected issuer URL.",
          howToVerify:
            "Point a test client at tampered discovery JSON declaring a mismatched `issuer` string.",
          tags: ["OIDC", "Discovery"],
        },
        {
          id: "10.5.4",
          ref: "v5.0.0-10.5.4",
          level: 2,
          summary:
            "Confirm the ID Token `aud` claim matches the relying party's own `client_id`.",
          howToVerify:
            "Pass an ID Token issued for another `client_id` from the same IdP and verify rejection.",
          tags: ["OIDC", "Audience"],
        },
        {
          id: "10.5.5",
          ref: "v5.0.0-10.5.5",
          level: 2,
          summary:
            "Validate OIDC back-channel logout tokens strictly: require `typ: logout+jwt`, proper `events` structure, short expiry, and reject tokens carrying a `nonce`.",
          howToVerify:
            "Send an ordinary ID token (containing `nonce`) or invalid `typ` to the back-channel logout URL and confirm HTTP 400.",
          tags: ["OIDC", "Logout"],
        },
      ],
    },
    {
      code: "V10.6",
      title: "OpenID Provider",
      summary: "Restrict OIDC response types (preferring `code` and banning `token`) and defend RP-initiated logout against DoS.",
      requirements: [
        {
          id: "10.6.1",
          ref: "v5.0.0-10.6.1",
          level: 2,
          summary:
            "Allow only `code`, `ciba`, `id_token`, or `id_token code` flows (preferring `code`), strictly blocking Implicit `token` flows.",
          howToVerify:
            "Inspect OpenID Provider metadata (`response_types_supported`) and test `response_type=token` failure.",
          tags: ["OIDC", "Grants"],
        },
        {
          id: "10.6.2",
          ref: "v5.0.0-10.6.2",
          level: 2,
          summary:
            "Prevent forced logout DoS via RP-initiated logout by requiring `id_token_hint` verification or explicit user confirmation.",
          howToVerify:
            "Trigger `/logout` from a cross-origin GET link without `id_token_hint` and confirm user confirmation is requested.",
          tags: ["OIDC", "Logout CSRF"],
        },
      ],
    },
    {
      code: "V10.7",
      title: "Consent Management",
      summary: "Prompt explicit consent clearly per scope/lifetime and let users review or revoke grants anytime.",
      requirements: [
        {
          id: "10.7.1",
          ref: "v5.0.0-10.7.1",
          level: 2,
          summary:
            "Require explicit user consent per authorization request—always prompting if client identity cannot be cryptographically verified.",
          howToVerify:
            "Test authorizing an unverified/public client and confirm silent skip-consent is disabled.",
          tags: ["OAuth", "Consent"],
        },
        {
          id: "10.7.2",
          ref: "v5.0.0-10.7.2",
          level: 2,
          summary:
            "Display plain-language consent details identifying the client app, exact requested scopes/RAR permissions, and grant lifetime.",
          howToVerify:
            "Walk through an OAuth consent screen to verify transparent client name, scope descriptions, and duration.",
          tags: ["OAuth", "Consent"],
        },
        {
          id: "10.7.3",
          ref: "v5.0.0-10.7.3",
          level: 2,
          summary:
            "Provide an authorization-server dashboard allowing users to inspect, adjust, and revoke previously granted third-party consents.",
          howToVerify:
            "Revoke a third-party app authorization in the user portal and verify tokens stop refreshing.",
          tags: ["OAuth", "Revocation"],
        },
      ],
    },
  ],
};
