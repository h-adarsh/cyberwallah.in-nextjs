export interface OwaspMobileMasvsGroup {
  code: string;
  title: string;
  summary: string;
}

export interface OwaspMobileRisk {
  rank: number;
  code: string;
  slug: string;
  title: string;
  masvsCategory: string;
  inOneLine: string;
  mainFix: string;
  plainEnglish: string;
  realWorldScenario: string;
  realWorldUseCase: string;
  howToCheck: string[];
  howToMitigate: string[];
  tools: string[];
  relatedGlossarySlugs: string[];
}

export const OWASP_MOBILE_OVERVIEW = {
  edition: "OWASP Mobile Top 10 (2024 Edition) + OWASP MASVS v2.0",
  intro:
    "Mobile apps run directly on the user's phone—meaning anyone can download your APK (Android) or IPA (iOS), reverse engineer it on their laptop, intercept traffic, or inspect local files. The OWASP Mobile Top 10 (2024) ranks the 10 most dangerous mobile app security risks, paired cleanly with OWASP MASVS (Mobile Application Security Verification Standard) and MASTG (Mobile Testing Guide).",
  masProjects: [
    {
      name: "OWASP Mobile Top 10 (2024)",
      detail:
        "Awareness ranking of the 10 most critical vulnerabilities in Android and iOS apps—an ideal starting scorecard for security robustness.",
    },
    {
      name: "OWASP MASVS (Verification Standard)",
      detail:
        "High-level security blueprint defining exactly which mobile controls (Storage, Crypto, Auth, Network, Resilience) your app must protect.",
    },
    {
      name: "OWASP MASTG (Testing Guide & Checklist)",
      detail:
        "Hands-on Android and iOS penetration testing manual explaining step-by-step how testers reverse engineer apps and verify each MASVS control.",
    },
  ],
  masvsGroups: [
    {
      code: "MASVS-STORAGE",
      title: "Secure Local Storage",
      summary: "Protects sensitive user data, tokens, and caches stored on the device.",
    },
    {
      code: "MASVS-CRYPTO",
      title: "Strong Mobile Cryptography",
      summary: "Uses modern encryption (AES/RSA) aligned with NIST standards and safe Keystore/Keychain keys.",
    },
    {
      code: "MASVS-AUTH",
      title: "Auth & Session Integrity",
      summary: "Separates local biometric checks from real backend server authentication.",
    },
    {
      code: "MASVS-NETWORK",
      title: "Pinned Network Channels",
      summary: "Enforces HTTPS and Certificate Pinning between mobile apps and backend APIs.",
    },
    {
      code: "MASVS-PLATFORM",
      title: "OS & Inter-App Safety",
      summary: "Locks down Android Intents, deep links, WebViews, and permissions.",
    },
    {
      code: "MASVS-CODE",
      title: "Safe Code & Dependencies",
      summary: "Validates inputs/outputs, patches vulnerable SDKs, and keeps release builds clean.",
    },
    {
      code: "MASVS-RESILIENCE",
      title: "Anti-Tamper & Anti-Reverse",
      summary: "Combines obfuscation with runtime integrity/RASP checks against Frida, root, and jailbreak.",
    },
  ] as OwaspMobileMasvsGroup[],
};

export const OWASP_MOBILE_2024_RISKS: OwaspMobileRisk[] = [
  {
    rank: 1,
    code: "M1",
    slug: "m1",
    title: "Improper Credential Usage",
    masvsCategory: "MASVS-AUTH (Authentication)",
    inOneLine:
      "Hardcoding private API keys, Firebase secrets, or admin passwords inside the Android APK / iOS IPA or passing secrets insecurely.",
    mainFix:
      "Never store secret keys inside mobile app code; fetch short-lived tokens dynamically at runtime after real user auth.",
    plainEnglish:
      "Think of shipping a private API key inside your mobile app like taping your house spare key onto your front door. Anyone can download your app from the Play Store or App Store, unzip the APK/IPA with free tools in 60 seconds, copy your hardcoded secret key, and use it in their own Python script against your backend.",
    realWorldScenario:
      "A food-delivery startup embeds a paid Google Maps / Payment Gateway secret key right inside Android `strings.xml`. An attacker decompiles the APK with `apktool`/`MobSF`, steals the key, and runs automated API calls—racking up massive bills and accessing private backend endpoints.",
    realWorldUseCase:
      "Critical for UPI/banking apps, SaaS mobile clients, and any app calling third-party paid APIs: store third-party secrets on your backend proxy or deliver short-lived dynamic secrets only to verified app instances.",
    howToCheck: [
      "Decompile the `.apk` / `.ipa` with tools like `MobSF`, `apktool`, or `jadx` and scan source strings and config files for hardcoded API keys or passwords.",
      "Proxy network traffic to inspect if credentials travel over unencrypted channels or without Certificate Pinning.",
      "Verify whether app tokens are short-lived and bound to authenticated user sessions.",
    ],
    howToMitigate: [
      "Never hardcode API keys, database URLs, or credentials inside mobile source code or bundle assets.",
      "Encrypt secrets at rest & in transit via HTTPS paired with Certificate Pinning.",
      "Use dynamic secrets management and key rotation so leaked third-party keys can be revoked immediately without forcing a new App Store release.",
    ],
    tools: ["MobSF", "apktool", "jadx", "Dynamic Secrets Management"],
    relatedGlossarySlugs: ["android-apk-reverse-engineering", "api-security", "certificate-pinning", "jwt"],
  },
  {
    rank: 2,
    code: "M2",
    slug: "m2",
    title: "Inadequate Supply Chain Security",
    masvsCategory: "MASVS-CODE (Code)",
    inOneLine:
      "Shipping third-party ad SDKs, unvetted Gradle/CocoaPods libraries, or tampered CI build artifacts with hidden bugs or spyware.",
    mainFix:
      "Use only trusted vetted SDKs, track CVEs continuously (Dependabot/SCA), and sign & attest app binaries before release.",
    plainEnglish:
      "Modern mobile apps rarely contain only your own code—they bundle dozens of analytics, crash-reporting, payment, and ad SDKs. If just one third-party SDK is compromised or unpatched, it inherits every Android/iOS permission your app has (contacts, location, camera, cookies).",
    realWorldScenario:
      "A popular fitness app integrates a free third-party ad/analytics SDK that secretly updates its code to harvest clipboard contents and device identifiers—leaking user privacy and failing Play Store security reviews.",
    realWorldUseCase:
      "Essential in enterprise CI/CD mobile pipelines (`Fastlane`, `GitHub Actions`), banking SDK reviews, and dependency CVE tracking.",
    howToCheck: [
      "Audit `build.gradle` / `Podfile.lock` dependencies using SCA scanners like Dependabot, Snyk, or OWASP Dependency-Check.",
      "Scan third-party SDK binaries and network calls inside MobSF for hidden tracking endpoints or exposed keys.",
      "Test app signing and runtime integrity attestation workflows.",
    ],
    howToMitigate: [
      "Include only well-maintained, reviewed third-party libraries and avoid low-usage mystery SDKs.",
      "Maintain an ongoing process to track and patch dependency CVEs rapidly.",
      "Digitally sign release builds securely and verify runtime app attestation so tampered builds are blocked by your backend.",
    ],
    tools: ["GitHub Dependabot", "MobSF", "Play App Signing", "App Attestation"],
    relatedGlossarySlugs: ["supply-chain-attack", "sast-dast-sca", "vulnerability-cve", "masvs-owasp-mobile"],
  },
  {
    rank: 3,
    code: "M3",
    slug: "m3",
    title: "Insecure Authentication / Authorization",
    masvsCategory: "MASVS-AUTH (Authentication & Authorization)",
    inOneLine:
      "Trusting client-side checks (like offline `isPremium = true` or simple fingerprint booleans) instead of real server verification.",
    mainFix:
      "Enforce ALL authentication and role/subscription checks server-side, paired with crypto-backed biometrics and app attestation.",
    plainEnglish:
      "Remember the golden rule: you do NOT control the user's phone! If your app checks a fingerprint scan or subscription tier purely inside local phone code (`if (biometricOk) openVault()`), an attacker using Frida or a tampered APK can flip `false` to `true` in two lines of JavaScript and walk straight in—even offline.",
    realWorldScenario:
      "A streaming app verifies paid-subscriber status locally on the phone, or a fintech app forgets to check session tokens on an API endpoint (`POST /api/transfer`). Testers strip the auth header and hit the backend anonymously, OR hook `BiometricPrompt` with Frida to unlock the vault.",
    realWorldUseCase:
      "Protects banking logins, UPI transactions, paid in-app content, and biometric unlock flows using Android Keystore / iOS Secure Enclave `CryptoObject` plus backend RBAC.",
    howToCheck: [
      "Test offline mode: manipulate local flags/binaries with Frida to bypass local lockscreens or unlock paid features.",
      "Strip session/JWT tokens from `POST`/`GET` requests in Burp Suite to see if backend endpoints execute anonymously.",
      "Verify biometric prompts are cryptographically bound to hardware Keystore/Keychain keys rather than boolean callbacks.",
    ],
    howToMitigate: [
      "Always enforce authentication and authorization checks strictly on the backend server—never trust client-side state alone.",
      "Bind mobile biometrics cleanly to hardware Keystore / Secure Enclave cryptographic keys.",
      "Pair API auth with runtime integrity/app attestation and RASP to detect modified apps.",
    ],
    tools: ["Frida", "Burp Suite", "Android Keystore", "iOS Secure Enclave"],
    relatedGlossarySlugs: ["biometric-auth-bypass", "authentication-vs-authorization", "bfla", "bola-idor"],
  },
  {
    rank: 4,
    code: "M4",
    slug: "m4",
    title: "Insufficient Input / Output Validation",
    masvsCategory: "MASVS-CODE (Code)",
    inOneLine:
      "Accepting untrusted deep links (`myapp://`), Android Intents, WebView URLs, or form fields without validation—leading to SQLi, XSS, or hijacking.",
    mainFix:
      "Validate exact expected formats/domains on both mobile app and backend API, parameterize SQLite queries, and verify genuine app traffic.",
    plainEnglish:
      "Mobile apps don't just take keyboard input—they receive hidden data from clickable links in browsers (`myapp://pay?to=...`), other installed apps via Android Intents, QR codes, and WebViews. If your app blindly trusts those inputs, a malicious webpage or rogue app on the phone can steal tokens or execute SQLi/XSS.",
    realWorldScenario:
      "A shopping app registers a custom deep link `shopapp://open?url=...` and loads the `url` straight inside an embedded WebView with JavaScript enabled. An attacker texts the user a link opening `https://evil.com`, hijacking OAuth tokens via WebView bridge.",
    realWorldUseCase:
      "Critical for OAuth redirect callbacks, UPI payment intent links, QR code scanners, and local SQLite content providers.",
    howToCheck: [
      "Inspect exported Activities, Services, and Deep Links in `AndroidManifest.xml` / `Info.plist` and fuzz URI parameters with `adb`.",
      "Test WebViews for unsafe `setJavaScriptEnabled(true)` bridges (`addJavascriptInterface`) or open file URL loading.",
      "Send malformed payloads through mobile forms/APIs to check parameterized query enforcement.",
    ],
    howToMitigate: [
      "Strictly validate and allowlist expected values/formats on both mobile inputs and backend APIs.",
      "Use verified HTTPS App Links / Universal Links instead of easily hijacked custom schemes, and avoid unnecessary exported components.",
      "Use parameterized SQL queries locally/remotely and verify requests come from genuine unmodified apps.",
    ],
    tools: ["adb", "Burp Suite", "OWASP MASTG", "MobSF"],
    relatedGlossarySlugs: ["deep-link-hijacking", "sql-injection", "cross-site-scripting", "api-security"],
  },
  {
    rank: 5,
    code: "M5",
    slug: "m5",
    title: "Insecure Communication",
    masvsCategory: "MASVS-NETWORK (Network)",
    inOneLine:
      "Allowing plain HTTP cleartext traffic, accepting fake proxy certificates, or skipping Certificate Pinning on mobile-to-API calls.",
    mainFix:
      "Enforce HTTPS (TLS 1.2/1.3) everywhere and add Certificate Pinning backed by RASP anti-Frida defenses & dynamic pin rotation.",
    plainEnglish:
      "When a phone connects to café/airport Wi-Fi, attackers can run Man-in-the-Middle (MitM) proxies. Worse, on their own rooted test phone, an attacker can install a fake root certificate into the phone's trust store or use Frida to watch every API call. Certificate Pinning makes your app refuse ANY server certificate except your real pinned one!",
    realWorldScenario:
      "A travel app leaves `usesCleartextTraffic=\"true\"` on Android, or enforces HTTPS without Certificate Pinning. An attacker intercepts traffic via rogue Wi-Fi/proxy or unpins SSL with Frida, capturing session cookies and banking calls.",
    realWorldUseCase:
      "Mandatory for banking, healthcare, UPI wallets, and login endpoints per MASVS-NETWORK (which explicitly stresses Certificate Pinning + anti-hooking).",
    howToCheck: [
      "Proxy mobile app traffic through Burp Suite or mitmproxy with a user-installed CA certificate to test if pinning stops interception.",
      "Inspect Android `network_security_config.xml` and `Info.plist` App Transport Security (`NSAllowsArbitraryLoads`) for cleartext/self-signed red flags.",
      "Test Frida SSL-unpinning scripts against the app.",
    ],
    howToMitigate: [
      "Disable all cleartext HTTP traffic (`usesCleartextTraffic=\"false\"`, enforce iOS ATS) and use TLS 1.2/1.3 with strong ciphers.",
      "Implement SPKI Certificate Pinning inside the mobile app.",
      "Combine pinning with RASP anti-Frida defenses AND dynamic over-the-air pin rotation so rotating backend certificates never breaks older apps.",
    ],
    tools: ["Burp Suite", "mitmproxy", "Frida", "RASP"],
    relatedGlossarySlugs: ["certificate-pinning", "ssl-tls", "mitm", "http-https"],
  },
  {
    rank: 6,
    code: "M6",
    slug: "m6",
    title: "Inadequate Privacy Controls",
    masvsCategory: "MASVS-PRIVACY (Privacy)",
    inOneLine:
      "Collecting excessive personal info (PII), requesting unnecessary camera/contacts permissions, or leaking data into clipboards & logs.",
    mainFix:
      "Collect only the bare minimum PII needed, lock down permissions, and scan builds for clipboard/log/URL leaks.",
    plainEnglish:
      "Data you never collect or store on a phone can never be hacked. New for the 2024 Mobile Top 10, M6 focuses on stopping apps from hoovering up users' contacts, exact GPS location, device IDs, or leaking sensitive PII into system logs, URLs, or shared clipboards where other apps can sniff it.",
    realWorldScenario:
      "A flashlight or calculator app requests contacts and background GPS permissions and passes the user's phone number inside query URLs and analytics SDK logs—violating GDPR, India's DPDP Act, and App Store privacy rules.",
    realWorldUseCase:
      "Required for GDPR, CCPA, India's DPDP Act compliance, and passing Google Play Data Safety / Apple App Privacy audits.",
    howToCheck: [
      "Audit `AndroidManifest.xml` / `Info.plist` for unnecessary high-risk permissions (Contacts, SMS, Camera, Background Location).",
      "Monitor system logs (`adb logcat`), URL query strings, screenshots/task-switcher thumbnails, and shared clipboard leaks.",
      "Verify data collection matches stated privacy policy & regulatory rules (DPDP / GDPR).",
    ],
    howToMitigate: [
      "Apply strict data minimization—never store or collect PII unless strictly required.",
      "Encrypt and authorize any PII that must be kept locally or transmitted.",
      "Use SAST/DAST privacy checks to catch PII leaking into logs, URL parameters, or clipboards.",
    ],
    tools: ["adb logcat", "MobSF", "OWASP MASVS-PRIVACY"],
    relatedGlossarySlugs: ["pii", "dpdp-act", "gdpr", "data-loss-prevention"],
  },
  {
    rank: 7,
    code: "M7",
    slug: "m7",
    title: "Insufficient Binary Protections",
    masvsCategory: "MASVS-RESILIENCE (Resilience)",
    inOneLine:
      "Shipping un-obfuscated, debuggable APK/IPA binaries with zero root/Frida or tamper protection—making reverse engineering & app cloning easy.",
    mainFix:
      "Enable code obfuscation (R8/ProGuard), strip debug flags, and add runtime integrity checks (RASP / Play Integrity / App Attest).",
    plainEnglish:
      "Because anyone can grab your app file off a phone or store, attackers open your app inside tools like `jadx` or `Ghidra` to read your business logic, cheat in games, remove paywalls, or repackage a trojanized clone of your app. Binary hardening slows reverse engineering down, while runtime checks detect tampering live.",
    realWorldScenario:
      "A fintech or gaming app ships with `android:debuggable=\"true\"` and zero obfuscation. Hackers inspect plain method names like `verifyLicense()` in `jadx`, patch two bytecode lines with `apktool`, re-sign the APK, and distribute a modded version.",
    realWorldUseCase:
      "Protects intellectual property, anti-cheat rules, DRM/paywalls, and banking apps against modified APKs and Frida memory hooks.",
    howToCheck: [
      "Inspect the `.apk` / `.ipa` with `MobSF`, `apktool`, `jadx`, and `Ghidra` to see if classes/methods are readable cleartext.",
      "Check `android:debuggable=\"false\"` in release builds.",
      "Run the app inside emulators, rooted/jailbroken devices, or under Frida to see if tampering is detected.",
    ],
    howToMitigate: [
      "Enable ProGuard / R8 (Android) or Swift/Objective-C symbol obfuscation and disable debug mode in release builds.",
      "Remember obfuscation only slows attackers—pair it with runtime integrity / RASP protection, root/jailbreak detection, and Play Integrity / App Attest.",
      "Rotate any exposed API secrets cleanly on the backend.",
    ],
    tools: ["MobSF", "apktool", "jadx", "Ghidra", "R8 / ProGuard", "Play Integrity / App Attest"],
    relatedGlossarySlugs: ["android-apk-reverse-engineering", "jailbreaking-and-rooting", "code-injection", "masvs-owasp-mobile"],
  },
  {
    rank: 8,
    code: "M8",
    slug: "m8",
    title: "Security Misconfiguration",
    masvsCategory: "MASVS-CODE & MASVS-PLATFORM",
    inOneLine:
      "Leaving `android:allowBackup=\"true\"`, exported activities/content providers, debug logs, or world-readable file permissions active in production.",
    mainFix:
      "Apply least privilege to permissions & exported components, set `allowBackup=\"false\"`, and review release manifest/build configs.",
    plainEnglish:
      "Even if your cryptography and login code are solid, one tiny checkbox in `AndroidManifest.xml`—like leaving `allowBackup=\"true\"` or forgetting `android:exported=\"false\"` on an internal screen—can let an attacker backup private data over USB or launch internal admin screens directly.",
    realWorldScenario:
      "An app leaves `allowBackup=\"true\"` and sets a local file mode to world-readable (`MODE_WORLD_READABLE`). Any other malicious app installed on the device or anyone plugging in USB `adb backup` extracts session files silently.",
    realWorldUseCase:
      "Checked automatically in every mobile CI/CD security gate before submitting to Google Play or Apple App Store.",
    howToCheck: [
      "Audit `AndroidManifest.xml` / `Info.plist` for `allowBackup`, debug flags, custom URL schemes, and unnecessary `exported=\"true\"` components.",
      "Check file creation permissions (`chmod`, `MODE_PRIVATE`) inside the app sandbox.",
      "Inspect `adb logcat` / iOS Console during testing for leftover verbose debug output.",
    ],
    howToMitigate: [
      "Set `android:allowBackup=\"false\"` (or configure strict cloud-backup exclusions), remove debug flags/logs, and change any default credentials.",
      "Follow least privilege: request minimal OS permissions and set `exported=\"false\"` on internal components.",
      "Never store app files with world-readable or world-writable permissions.",
    ],
    tools: ["MobSF", "adb", "drozer", "Xcode / Gradle Lint"],
    relatedGlossarySlugs: ["security-misconfiguration", "least-privilege", "deep-link-hijacking", "attack-surface"],
  },
  {
    rank: 9,
    code: "M9",
    slug: "m9",
    title: "Insecure Data Storage",
    masvsCategory: "MASVS-STORAGE (Storage)",
    inOneLine:
      "Saving JWTs, passwords, or PII in plain `SharedPreferences`, SQLite databases, logs, or external SD cards instead of encrypted Keystore/Keychain.",
    mainFix:
      "Store secrets exclusively in iOS Keychain or Android Keystore (`EncryptedSharedPreferences`) and scrub sensitive caches & logs.",
    plainEnglish:
      "When an app saves tokens or user details into regular app files, SQLite databases, or HTTP caches, any thief with a lost phone, ADB backup, malware, or jailbroken/rooted device can browse `/data/data/<package>` and read passwords and sessions in plain English.",
    realWorldScenario:
      "After a user logs into a banking app, the developer saves the JWT token inside plain `SharedPreferences.xml` and writes the user's card last-4/balance into an unencrypted SQLite file + keyboard autocomplete cache.",
    realWorldUseCase:
      "Core check in every mobile VAPT audit: inspect the device's local sandbox right after signing in and performing sensitive transactions.",
    howToCheck: [
      "On a test device/emulator, inspect `/data/data/<package>/shared_prefs`, `databases/`, cache folders, and external SD card storage right after login.",
      "Check if `adb logcat` prints session tokens, OTPs, or passwords.",
      "Verify keyboard caching (`textNoSuggestions`) and background screenshot blur (`FLAG_SECURE`) on sensitive screens.",
    ],
    howToMitigate: [
      "Store tokens, keys, and secrets exclusively inside iOS Keychain or Android Keystore (`EncryptedSharedPreferences`).",
      "Disable keyboard caches & background app-switcher screenshots on password/card screens, and strip sensitive logs.",
      "Use runtime RASP protections to defend active memory against rooted/jailbroken tampering.",
    ],
    tools: ["adb", "Objection", "Frida", "SQLite Browser", "MobSF"],
    relatedGlossarySlugs: ["insecure-mobile-storage", "masvs-owasp-mobile", "encryption", "pii"],
  },
  {
    rank: 10,
    code: "M10",
    slug: "m10",
    title: "Insufficient Cryptography",
    masvsCategory: "MASVS-CRYPTO (Crypto)",
    inOneLine:
      "Using broken ciphers (`RC4`, `DES`, `AES-ECB`), homegrown encryption, weak hashes (`MD5`/`SHA-1`), or hardcoded keys inside the mobile app.",
    mainFix:
      "Use vetted modern crypto (`AES-256-GCM`, `ChaCha20`, `RSA-2048+`) via OS Keystore/Keychain hardware APIs—never roll your own crypto.",
    plainEnglish:
      "Encrypting sensitive mobile data is useless if you use a broken cipher (like AES-ECB or MD5), write your own custom XOR scramble, or put the AES key right next to the encrypted file! Attackers find the key in the APK and decrypt everything cleanly.",
    realWorldScenario:
      "An offline document-vault mobile app encrypts PDFs using `AES/ECB/PKCS5Padding` with a static byte-array key hardcoded in Java—letting attackers spot the key with `jadx` in seconds and decrypt every user's vault.",
    realWorldUseCase:
      "Aligned with NIST `SP 800-175B` / `SP 800-57p1` inside `MASVS-CRYPTO`: encrypt offline data with authenticated ciphers and hardware-backed random keys.",
    howToCheck: [
      "Decompile app code and grep for weak algorithms (`MD5`, `SHA1`, `DES`, `RC4`, `AES/ECB`, `Random()`) or static `IvParameterSpec` byte arrays.",
      "Verify custom homegrown encryption routines aren't used instead of `javax.crypto` / Apple `CryptoKit`.",
      "Confirm encryption keys live in Android Keystore / iOS Keychain rather than plaintext files.",
    ],
    howToMitigate: [
      "Always use standard audited libraries (`CryptoKit`, `Jetpack Security` / `AES-256-GCM`, `ChaCha20-Poly1305`, `RSA-2048+`).",
      "Never roll your own custom cryptography or reuse static IVs/salts.",
      "Generate and store cryptographic keys inside hardware Keystore / Secure Enclave, or fetch short-lived keys securely at runtime over pinned TLS.",
    ],
    tools: ["jadx", "MobSF", "CryptoKit", "Android Keystore"],
    relatedGlossarySlugs: ["block-vs-stream-cipher", "cryptographic-failures", "encryption", "chacha20"],
  },
];

export function getOwaspMobileRiskBySlug(slug: string): OwaspMobileRisk | undefined {
  return OWASP_MOBILE_2024_RISKS.find(
    (risk) => risk.slug.toLowerCase() === slug.toLowerCase(),
  );
}
