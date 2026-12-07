export interface OwaspCicdRisk {
  rank: number;
  code: string;
  slug: string;
  title: string;
  severity: "Critical" | "High" | "Medium";
  oneLine: string;
  mainFix: string;
  definition: string;
  description: string;
  attackVectors: string[];
  impact: string[];
  recommendations: string[];
  realWorldIncidents: string[];
  relatedGlossarySlugs: string[];
}

export const OWASP_CICD_OVERVIEW = {
  edition: "OWASP Top 10 CI/CD Security Risks",
  whySeparate:
    "CI/CD pipelines are the highway from a developer's laptop straight into production. Attackers target source control (SCM), build runners, package registries, and deployment pipelines because compromising one pipeline step can expose production secrets, poison artifacts, or ship backdoors to thousands of downstream users.",
  developerNextSteps: [
    {
      area: "Flow & Branch Controls",
      detail:
        "Enforce branch protection, required code reviews, and signed commits so no single account can push unreviewed code to production.",
    },
    {
      area: "Pipeline Isolation (PBAC)",
      detail:
        "Run untrusted or PR builds on ephemeral, isolated runners with zero access to production secrets or internal networks.",
    },
    {
      area: "Dependency & Artifact Trust",
      detail:
        "Lock package versions, proxy external registries, and sign + verify build artifacts (e.g., Sigstore) before deployment.",
    },
    {
      area: "Credential & Log Hygiene",
      detail:
        "Replace static tokens with short-lived OIDC/temporary credentials, mask logs, and ship CI/CD audit logs to a central SIEM.",
    },
  ],
};

export const OWASP_CICD_RISKS: OwaspCicdRisk[] = [
  {
    rank: 1,
    code: "CICD-SEC-1",
    slug: "cicd-sec-1",
    title: "Insufficient Flow Control Mechanisms",
    severity: "Critical",
    oneLine:
      "An attacker with SCM, CI, or artifact repository permissions pushes malicious code or artifacts straight to production without secondary review or approval.",
    mainFix:
      "Enforce strict branch protection rules, require independent pull-request approvals, lock down auto-merge rules, and block direct artifact uploads from bypassing CI.",
    definition:
      "Insufficient flow control mechanisms refer to the ability of an attacker who has obtained permissions in a CI/CD system (SCM, CI, or artifact repository) to single-handedly push malicious code or artifacts down the pipeline due to missing review or approval gates.",
    description:
      "CI/CD flows are built for speed, moving code from an engineer's machine to production in minutes. Without strict segregation of duties and enforcement gates, a single compromised developer account or bot can bypass peer review and ship unverified changes directly into production.",
    attackVectors: [
      "Pushing unreviewed commits directly to a production branch that auto-deploys.",
      "Abusing exclusions in branch protection rules (e.g., admin bypasses or exempted bot accounts).",
      "Manipulating auto-merge rules in CI to self-approve and merge malicious pull requests.",
      "Uploading a poisoned package or container image directly to an artifact registry picked up by CD.",
    ],
    impact: [
      "Unreviewed malicious code deployed directly to production systems.",
      "Backdoored utility libraries or container images distributed to customers.",
      "Production infrastructure or serverless functions altered without audit trail approval.",
    ],
    recommendations: [
      "Enforce branch protection on all production and release branches with zero user/admin exclusions.",
      "Audit and restrict auto-merge rules; never import untrusted third-party code inside auto-merge checks.",
      "Require secondary manual approval before triggering production build or deploy pipelines.",
      "Accept artifacts into deploy pipelines only when built and signed by a pre-approved CI service account.",
      "Monitor and remediate configuration drift between production workloads and their CI/CD origin.",
    ],
    realWorldIncidents: [
      "PHP Git Repository Backdoor — Attackers pushed unreviewed malicious commits directly to PHP's main branch.",
      "Homebrew Auto-Merge Bypass — Research by RyotaK showed an auto-merge workflow could be bypassed to merge malicious code.",
      "GitHub Actions Review Bypass — Research by Omer Gil demonstrated abusing Actions workflows to bypass required PR reviews.",
    ],
    relatedGlossarySlugs: ["access-control", "broken-access-control", "devsecops"],
  },
  {
    rank: 2,
    code: "CICD-SEC-2",
    slug: "cicd-sec-2",
    title: "Inadequate Identity and Access Management",
    severity: "Critical",
    oneLine:
      "Overly permissive, stale, local, shared, or self-registered human and bot identities across SCM, CI, and registries let attackers pivot into production.",
    mainFix:
      "Federate CI/CD identities through a central IdP (SSO + MFA), enforce least privilege per repo/pipeline, disable self-registration, and deprovision stale accounts.",
    definition:
      "Inadequate Identity and Access Management (IAM) risks stem from failing to govern the vast number of human and programmatic identities spanning source control, CI runners, package registries, and deployment targets.",
    description:
      "Engineering ecosystems accumulate SSH keys, personal access tokens (PATs), OAuth apps, marketplace plugins, and local build-server accounts. Each system often uses its own authorization model, leading to stale offboarded accounts, shared service logins, and default admin roles.",
    attackVectors: [
      "Stale accounts of former employees or decommissioned bots retaining active SCM/CI tokens.",
      "Self-managed CI/SCM servers allowing open self-registration with non-empty default permissions.",
      "Shared accounts used across teams or services, breaking least privilege and auditability.",
      "Personal email accounts or external collaborators granted unmonitored repository access.",
    ],
    impact: [
      "Compromise of a single low-tier account grants broad permissions across repositories and build pipelines.",
      "Unauthorized source code exfiltration or malicious commits attributed to shared/stale accounts.",
      "Lateral movement from source control straight into production cloud environments.",
    ],
    recommendations: [
      "Continuously inventory all human and programmatic identities and remove unused permissions.",
      "Enforce centralized IdP federation (SSO + MFA) instead of local CI/SCM user accounts.",
      "Disable open self-registration and ensure base permissions for new accounts default to none.",
      "Assign dedicated, time-bound least-privilege accounts for external collaborators and automated jobs.",
      "Automatically expire and deprovision inactive human and service identities.",
    ],
    realWorldIncidents: [
      "Stack Overflow TeamCity Compromise (2019) — Newly registered accounts received administrative privileges.",
      "Mercedes-Benz GitLab Leak — Internet-facing self-managed GitLab server permitted open self-registration.",
      "New York State GitLab Exposure — Exposed self-managed GitLab allowed anyone to register and read secrets.",
      "Gentoo GitHub Compromise (2018) — Compromised maintainer password led to malicious code pushed to repos.",
    ],
    relatedGlossarySlugs: ["iam", "least-privilege", "rbac"],
  },
  {
    rank: 3,
    code: "CICD-SEC-3",
    slug: "cicd-sec-3",
    title: "Dependency Chain Abuse",
    severity: "Critical",
    oneLine:
      "Attackers exploit how developer laptops and build nodes resolve external packages (dependency confusion, hijacking, typosquatting) to execute malicious install scripts.",
    mainFix:
      "Route all package pulls through a vetted internal proxy, scope private packages strictly to your organization, lock versions with checksum verification, and isolate install scripts.",
    definition:
      "Dependency chain abuse risks allow attackers to exploit flaws in how workstations and build pipelines fetch external code dependencies, causing malicious packages to be downloaded and executed during installation.",
    description:
      "Modern builds pull hundreds of transitive packages from npm, PyPI, RubyGems, Maven, and internal registries like JFrog Artifactory. Because package managers often execute pre/post-install scripts automatically upon download, fetching the wrong package immediately compromises the build host.",
    attackVectors: [
      "Dependency Confusion — Publishing a higher-version public package matching an internal private package name.",
      "Dependency Hijacking — Compromising a popular public maintainer's account to push a malicious release.",
      "Typosquatting & Brandjacking — Registering lookalike package names to catch developer typos.",
    ],
    impact: [
      "Immediate remote code execution on developer workstations and CI build runners via install scripts.",
      "Exfiltration of CI environment secrets, cloud keys, and source code.",
      "Malicious backdoors silently bundled into production software releases.",
    ],
    recommendations: [
      "Proxy all third-party package downloads through a controlled internal artifact proxy; block direct internet fetches.",
      "Register private packages under an organization scope and pin scope resolution strictly to internal registries.",
      "Commit lockfiles (e.g., package-lock.json) and enforce checksum and cryptographic signature verification.",
      "Commit explicit package-manager config files (such as .npmrc) inside repositories to override unsafe client defaults.",
      "Run package installation scripts in an isolated step without access to build or deployment secrets.",
    ],
    realWorldIncidents: [
      "Alex Birsan Dependency Confusion — Demonstrated code execution inside Apple, Microsoft, PayPal, and Tesla build pipelines.",
      "ua-parser-js, coa, and rc NPM Hijacks — Compromised maintainer accounts shipped cryptominers and credential stealers to millions of builds.",
    ],
    relatedGlossarySlugs: ["supply-chain-attack", "sast-dast-sca", "devsecops"],
  },
  {
    rank: 4,
    code: "CICD-SEC-4",
    slug: "cicd-sec-4",
    title: "Poisoned Pipeline Execution (PPE)",
    severity: "Critical",
    oneLine:
      "An attacker with SCM access (or via an open PR) modifies pipeline config, Makefiles, tests, or linter configs so the CI runner executes attacker-controlled commands.",
    mainFix:
      "Run unreviewed PR/fork builds on isolated secretless runners, require manual approval before triggering CI on external PRs, and store sensitive pipeline definitions in protected branches.",
    definition:
      "Poisoned Pipeline Execution (PPE) occurs when an attacker without direct access to the build server injects malicious commands into CI configuration files or build-referenced scripts/tests so the CI runner executes them with pipeline privileges.",
    description:
      "CI systems routinely execute commands defined inside repository files—such as `.github/workflows/*.yml`, `Jenkinsfile`, `Makefile`, test suites, or linter plugins. Whenever a pipeline runs unreviewed push or pull-request code, attackers can weaponize the build process itself.",
    attackVectors: [
      "Direct PPE (D-PPE) — Modifying the pipeline config file directly in an unprotected branch or PR.",
      "Indirect PPE (I-PPE) — Modifying a Makefile, test file, or build script invoked by a protected pipeline definition.",
      "Public PPE (3PE) — Submitting a malicious PR from a public fork to trigger CI on an open-source repo.",
    ],
    impact: [
      "Exfiltration of cloud credentials, signing keys, and registry tokens loaded into the CI job environment.",
      "Lateral movement from the build runner into internal cloud metadata or private infrastructure.",
      "Deployment of tampered artifacts straight to production using the pipeline's identity.",
    ],
    recommendations: [
      "Execute unreviewed or fork-based PR pipelines on isolated, ephemeral runners with zero secrets attached.",
      "Require maintainer approval before running CI workflows on external pull requests.",
      "Enforce branch protection and mandatory code review on all files referenced by build and deploy stages.",
      "Scope secrets strictly to protected deployment branches and minimal pipeline steps.",
    ],
    realWorldIncidents: [
      "GitHub Actions Cryptomining via PRs — Attackers opened pull requests with poisoned workflows to mine crypto on CI runners.",
      "AWS CodeBuild I-PPE (xssfox) — Modifying a build-referenced script in a PR leaked deployment credentials.",
      "Teleport Drone CI 3PE — Unreviewed fork PRs allowed privileged container execution and secret theft.",
    ],
    relatedGlossarySlugs: ["devsecops", "shift-left-right-security", "least-privilege"],
  },
  {
    rank: 5,
    code: "CICD-SEC-5",
    slug: "cicd-sec-5",
    title: "Insufficient PBAC (Pipeline-Based Access Controls)",
    severity: "High",
    oneLine:
      "Build runners and pipeline stages share broad host permissions, secrets, and unrestricted network access, letting compromised jobs move laterally.",
    mainFix:
      "Use ephemeral single-job runners, isolate sensitive pipelines from untrusted workloads, scope secrets per job step, and enforce strict network egress controls.",
    definition:
      "Insufficient Pipeline-Based Access Controls (PBAC) risks arise when CI/CD execution nodes and individual pipeline stages are granted broader access to secrets, host resources, and networks than strictly required.",
    description:
      "Pipeline nodes read source code, fetch cloud metadata/vault secrets, and push production artifacts. If pipelines of different trust levels share persistent runners or unrestricted VPC/internet egress, any malicious script inside one build can pivot across projects.",
    attackVectors: [
      "Running untrusted test builds on the same persistent runner node used by production deployments.",
      "Exfiltrating cloud IAM credentials from the runner's instance metadata service (e.g., AWS IMDS).",
      "Moving laterally from a compromised build node into internal databases, artifact stores, or controller nodes.",
    ],
    impact: [
      "Cross-project secret theft and lateral compromise across unrelated pipelines.",
      "Persistent backdoors left behind on reused build runners.",
      "Unauthorized access to internal corporate networks or production cloud accounts.",
    ],
    recommendations: [
      "Never share runner nodes between pipelines with different confidentiality or trust levels.",
      "Use ephemeral runners that revert to a clean, pristine state after every single job.",
      "Enforce least-privilege OS user permissions and isolate package install scripts from secret-bearing stages.",
      "Apply network segmentation and strict ingress/egress allowlists on all build nodes.",
      "Scope vault/CI secrets strictly to the exact pipeline and step that requires them.",
    ],
    realWorldIncidents: [
      "Codecov Bash Uploader Breach — Exfiltrated environment variables and tokens across thousands of CI builds.",
      "Teleport CI Privileged Runner Escape — Compromised build job escalated to root on the shared execution node.",
    ],
    relatedGlossarySlugs: ["least-privilege", "network-segmentation", "zero-trust"],
  },
  {
    rank: 6,
    code: "CICD-SEC-6",
    slug: "cicd-sec-6",
    title: "Insufficient Credential Hygiene",
    severity: "High",
    oneLine:
      "Static secrets committed to Git history, printed in CI console logs, baked into container image layers, or left unrotated for years expose the entire delivery chain.",
    mainFix:
      "Use short-lived OIDC/temporary credentials, enable pre-commit and repo secret scanning, mask CI logs, and never bake build secrets into container layers.",
    definition:
      "Insufficient credential hygiene refers to weak secret lifecycle practices across CI/CD—including hardcoded secrets in repos, overly broad static tokens, secrets baked into artifacts, and unmasked credentials in build logs.",
    description:
      "CI/CD connects dozens of tools via API tokens, deploy keys, and cloud credentials. Even if a secret is deleted in a later commit, it remains in Git history; secrets passed during Docker builds can persist in image layers; and debug logs frequently leak environment variables in plaintext.",
    attackVectors: [
      "Scanning Git commit history or public forks for accidentally committed API keys and tokens.",
      "Reading build console logs to harvest unmasked environment variables or deploy tokens.",
      "Inspecting container image layers or Helm charts for build-time credentials.",
      "Reusing long-lived, unrotated static deploy keys shared across multiple environments.",
    ],
    impact: [
      "Silent unauthorized access to cloud accounts, artifact registries, and source repositories.",
      "Massive customer data exposure when leaked tokens reach production databases.",
      "Inability to revoke or trace compromised shared keys cleanly during incident response.",
    ],
    recommendations: [
      "Replace static long-lived secrets with short-lived dynamic/OIDC credentials wherever supported.",
      "Deploy IDE pre-commit hooks and automated repository secret scanning across current and historical commits.",
      "Scope credentials to a single pipeline/context and restrict usage by IP or workload identity.",
      "Enable log masking in CI and audit artifacts/container layers (via BuildKit --mount=type=secret) so secrets never persist.",
    ],
    realWorldIncidents: [
      "Uber GitHub Token Breach — Permissive AWS credentials in a private repo led to massive driver/rider data theft.",
      "Samsung Public GitLab Leak — Overly permissive tokens exposed in public repositories.",
      "Homebrew Jenkins Env Leak — Exposed environment variables yielded a GitHub token with write access.",
    ],
    relatedGlossarySlugs: ["encryption", "iam", "access-control"],
  },
  {
    rank: 7,
    code: "CICD-SEC-7",
    slug: "cicd-sec-7",
    title: "Insecure System Configuration",
    severity: "High",
    oneLine:
      "Unpatched self-hosted Jenkins/GitLab servers, default credentials, exposed admin ports, or debug access on build nodes give attackers trivial entry.",
    mainFix:
      "Patch self-hosted SCM/CI tools promptly, lock down network exposure, disable default credentials, and restrict debug shell access on build runners.",
    definition:
      "Insecure system configuration risks stem from weak hardening, missing security patches, or unsafe default settings on SCM, CI, artifact registry, and deployment platforms.",
    description:
      "Both self-hosted tools (Jenkins, GitLab, Artifactory, Bitbucket) and SaaS CI platforms expose configuration knobs for authentication, network access, logging, and runner debugging. Outdated software or permissive defaults provide easy initial footholds.",
    attackVectors: [
      "Exploiting known CVEs on unpatched internet-facing CI or Git servers.",
      "Logging into self-hosted artifact or SCM tools using unchanged default credentials.",
      "Abusing engineer debug permissions on execution nodes to dump in-memory secrets.",
    ],
    impact: [
      "Full compromise of the build server and underlying host operating system.",
      "Injection of persistent backdoors into compiled binaries during builds.",
      "Lateral movement across connected enterprise infrastructure.",
    ],
    recommendations: [
      "Maintain an inventory of all CI/CD systems with named owners and patch critical CVEs rapidly.",
      "Restrict network access to self-hosted CI/SCM consoles via VPN/zero-trust allowlists.",
      "Continuously audit SaaS and self-hosted security settings against vendor hardening baselines.",
      "Remove interactive debug shell access for engineers on secret-bearing execution nodes.",
    ],
    realWorldIncidents: [
      "SolarWinds Orion Build Compromise — Attackers compromised the build environment to inject SUNBURST malware into signed updates for 18,000 customers.",
      "Webmin Build Server Hack — Unpatched build server allowed attackers to backdoor distributed code for over 15 months.",
      "Nissan Bitbucket Leak — Self-managed Bitbucket left exposed online with default credentials.",
    ],
    relatedGlossarySlugs: ["security-misconfiguration", "patch-management", "firewall"],
  },
  {
    rank: 8,
    code: "CICD-SEC-8",
    slug: "cicd-sec-8",
    title: "Ungoverned Usage of 3rd Party Services",
    severity: "High",
    oneLine:
      "Connecting unvetted GitHub Apps, OAuth integrations, CI marketplace Actions/Orbs, or webhooks with broad org permissions extends your attack surface to every vendor.",
    mainFix:
      "Require security vetting before approving 3rd-party apps/actions, pin marketplace actions by full commit SHA, scope permissions minimally, and audit/deprovision unused integrations.",
    definition:
      "Ungoverned usage of third-party services occurs when external OAuth apps, GitHub/GitLab apps, webhooks, or CI marketplace plugins are connected to CI/CD systems without approval, least-privilege scoping, or lifecycle governance.",
    description:
      "Connecting a new SaaS linter, code-coverage bot, or CI marketplace action takes seconds and often defaults to broad read/write permissions across every repository in an organization. If that third-party vendor is breached, attackers inherit its access to your codebase and pipelines.",
    attackVectors: [
      "Compromising a third-party SaaS vendor's OAuth tokens or GitHub App private key.",
      "Mutating an unpinned CI marketplace action tag (e.g., `@v2`) to run malicious code in downstream builds.",
      "Leaving deprecated third-party apps or webhooks connected with active write tokens.",
    ],
    impact: [
      "Organization-wide source code theft across all connected repositories.",
      "Adversaries pushing malicious code via compromised third-party write permissions to trigger builds.",
      "Loss of RBAC visibility and accountability across external integrations.",
    ],
    recommendations: [
      "Require formal security approval before granting any third-party app or webhook access to SCM/CI.",
      "Pin third-party CI plugins/Actions to immutable full-length commit SHAs rather than mutable version tags.",
      "Scope each integration strictly to specific repositories and minimum required permissions.",
      "Periodically audit active OAuth apps, tokens, and plugins and revoke unused integrations.",
    ],
    realWorldIncidents: [
      "DeepSource GitHub App Incident — Compromised engineer account threatened client codebases linked via the GitHub App.",
      "Waydev OAuth Token Breach — Attackers stole customer GitHub and GitLab OAuth tokens from the vendor database.",
      "Codecov Breach — Compromised third-party CI coverage script harvested build secrets across enterprises.",
    ],
    relatedGlossarySlugs: ["supply-chain-attack", "rbac", "zero-trust"],
  },
  {
    rank: 9,
    code: "CICD-SEC-9",
    slug: "cicd-sec-9",
    title: "Improper Artifact Integrity Validation",
    severity: "High",
    oneLine:
      "Missing commit signing, artifact attestation, checksum verification, or drift checks let tampered scripts, images, or binaries deploy unnoticed.",
    mainFix:
      "Sign commits and artifacts (e.g., Sigstore/Cosign), verify hashes of fetched scripts, enforce provenance attestation before deployment, and detect production drift.",
    definition:
      "Improper artifact integrity validation risks allow an adversary to tamper with code, dependencies, or build outputs mid-pipeline so malicious artifacts flow into production disguised as legitimate releases.",
    description:
      "Between developer commit and production deployment, artifacts pass through build nodes, registries, IaC tools, and third-party setup scripts. Without cryptographic signing and verification at every handoff, consumers cannot tell whether an artifact was altered after leaving trusted source control.",
    attackVectors: [
      "Replacing a legitimate binary, container image, or install script in a storage bucket or registry.",
      "Spoofing unsigned Git commits under a trusted maintainer's email address.",
      "Deploying unverified resources directly to cloud environments bypassing signed IaC pipelines.",
    ],
    impact: [
      "Tampered builds or trojanized installers silently shipped to end users.",
      "Persistent backdoors surviving server rebuilds if unverified local backups are restored.",
      "Undetected unauthorized changes running in production cloud infrastructure.",
    ],
    recommendations: [
      "Enforce cryptographic commit signing in SCM and block unsigned commits from protected branches.",
      "Sign build artifacts and container images (e.g., using Sigstore / Cosign) and verify signatures before deployment.",
      "Verify SHA-256 checksums against official published hashes before executing any downloaded third-party script.",
      "Implement automated configuration drift detection between deployed infrastructure and signed IaC templates.",
    ],
    realWorldIncidents: [
      "SolarWinds Build Tampering — Orion binaries were altered during the build process without modifying source control.",
      "Codecov GCP Script Modification — Customer detected the breach by comparing the downloaded script's hash against GitHub.",
    ],
    relatedGlossarySlugs: ["supply-chain-attack", "encryption", "devsecops"],
  },
  {
    rank: 10,
    code: "CICD-SEC-10",
    slug: "cicd-sec-10",
    title: "Insufficient Logging and Visibility",
    severity: "Medium",
    oneLine:
      "Missing audit and pipeline execution logs across SCM, CI, registries, and K8s make it impossible to detect or investigate software supply chain attacks.",
    mainFix:
      "Inventory all CI/CD components, enable both audit and applicative logs, forward everything to a central SIEM, and alert on anomalous pipeline or token behavior.",
    definition:
      "Insufficient logging and visibility risks prevent security teams from detecting ongoing malicious activity in CI/CD environments or reconstructing an attacker's TTPs after an incident.",
    description:
      "While production servers and endpoints typically stream logs to a SIEM, engineering tools (self-hosted runners, artifact registries, package proxies, and SCM audit trails) are frequently left with minimal or local-only logging disabled by default.",
    attackVectors: [
      "Abusing personal access tokens or marketplace apps without triggering centralized security alerts.",
      "Tampering with build steps or uploading malicious artifacts in systems with disabled audit logs.",
      "Pivoting across SCM, CI, and Kubernetes without correlated cross-system telemetry.",
    ],
    impact: [
      "Delayed breach detection allowing attackers months of dwell time in build pipelines.",
      "Inability to determine which builds, secrets, or customer releases were affected during forensics.",
    ],
    recommendations: [
      "Map every component in the software delivery chain (SCM, CI, registries, package managers, CD, orchestrators).",
      "Enable both administrative audit logs (user/token/permission changes) and applicative logs (pushes, builds, uploads).",
      "Stream all CI/CD logs to a centralized, tamper-resistant SIEM for cross-system correlation.",
      "Create anomaly alerts for unusual pipeline modifications, secret access, or off-hours artifact uploads.",
    ],
    realWorldIncidents: [
      "Multi-stage Supply Chain Breaches — Across SolarWinds, Codecov, and Webmin, centralized CI/CD telemetry was critical to scoping blast radius.",
    ],
    relatedGlossarySlugs: ["siem", "devsecops", "vapt"],
  },
];

export function getOwaspCicdRiskBySlug(slug: string): OwaspCicdRisk | undefined {
  return OWASP_CICD_RISKS.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase(),
  );
}
