export interface OwaspDockerControl {
  rank: number;
  code: string;
  slug: string;
  title: string;
  severity: "Critical" | "High" | "Medium";
  oneLine: string;
  mainFix: string;
  threatScenarios: string[];
  howToPrevent: string[];
  howToAuditCommands: string[];
  references: string[];
  relatedGlossarySlugs: string[];
}

export const OWASP_DOCKER_OVERVIEW = {
  edition: "OWASP Docker Top 10",
  whySeparate:
    "Containers change how applications share the host OS kernel, network bridges, and compute resources—meaning Docker does not automatically fix app vulnerabilities like SQLi, and adds container-escape, flat-network, secret-leak, and DoS risks. These 10 controls secure containerized environments from host to image.",
  developerNextSteps: [
    {
      area: "Least Privilege & User Mapping",
      detail:
        "Never run container processes as root or use `--privileged`; define a non-root `USER` in every Dockerfile and drop unused Linux capabilities.",
    },
    {
      area: "Minimal & Immutable Images",
      detail:
        "Prefer minimal or distroless base images, patch host/daemon/images regularly, verify image integrity, and run containers with `--read-only` filesystems.",
    },
    {
      area: "Network & Context Isolation",
      detail:
        "Segment container networks, never expose orchestrator APIs (kubelet/etcd/dashboards) to the internet, and separate prod/dev or multi-tenant hosts.",
    },
    {
      area: "Resource Caps, Secrets & Logs",
      detail:
        "Enforce CPU/memory limits to stop noisy-neighbor DoS, inject secrets securely at runtime rather than in images, and forward tamper-proof logs remotely.",
    },
  ],
};

export const OWASP_DOCKER_CONTROLS: OwaspDockerControl[] = [
  {
    rank: 1,
    code: "D01",
    slug: "d01",
    title: "Secure User Mapping",
    severity: "Critical",
    oneLine:
      "Running container processes as `root` or using `--privileged` gives attackers full control inside the container and a direct path to host escape.",
    mainFix:
      "Never pass `--privileged`, create a dedicated non-root user (`USER <appuser>`) in your Dockerfile, bind high unprivileged ports (>1024), or enable `--userns-remap`.",
    threatScenarios: [
      "A web app flaw gives the attacker shell access inside a container running as `root`, removing a critical defense-in-depth layer.",
      "Using `--privileged` exposes host `/dev` devices, `/sys`, and `/proc`, allowing a container breakout to load kernel modules and take over the entire host.",
      "Mapping a container UID to an existing privileged host service account (such as `systemd`) unintentionally grants host-side permissions.",
    ],
    howToPrevent: [
      "Never run containers with `--privileged` in staging or production.",
      "Create an unprivileged user (`RUN useradd` / `adduser`) and switch to it with `USER <username>` before `CMD`/`ENTRYPOINT`.",
      "Bind container services to ports above `1024` (e.g., `8080`) instead of privileged ports `80`/`443`.",
      "Alternatively configure Linux user namespace remapping (`--userns-remap` in `/etc/docker/daemon.json`) with unused UIDs in `/etc/subuid` and `/etc/subgid`.",
      "In orchestrated clusters (Kubernetes), enforce Pod Security Standards (`runAsNonRoot: true`).",
    ],
    howToAuditCommands: [
      "docker inspect $(docker ps -q) --format='{{.Name}} -> User={{.Config.User}} Privileged={{.HostConfig.Privileged}}'",
      "docker top <containerID>",
      "ps auxwf  # Inspect host process list to verify container processes do not run as host root",
    ],
    references: [
      "OWASP Security by Design Principles — Least Privilege",
      "Docker Docs: USER & EXPOSE instructions and User Namespace Remapping",
    ],
    relatedGlossarySlugs: ["least-privilege", "access-control", "broken-access-control"],
  },
  {
    rank: 2,
    code: "D02",
    slug: "d02",
    title: "Patch Management Strategy",
    severity: "Critical",
    oneLine:
      "Unpatched Linux kernels, Docker daemons, orchestrators (Kubernetes/etcd), or stale container base images expose hosts to container-escape exploits.",
    mainFix:
      "Maintain an automated patch SLA across all 4 domains (container images, Docker engine, orchestrator, and host OS), rebuild fresh images frequently, and plan EOL migrations.",
    threatScenarios: [
      "Kernel privilege-escalation bugs (such as Dirty COW) allow an attacker inside a container to exploit syscalls and become `root` on the host.",
      "Outdated orchestration components or vulnerable host services (like `sshd`) expose the entire cluster.",
      "Applying host or daemon patches without restarting services or redeploying container images leaves vulnerable code running in memory.",
    ],
    howToPrevent: [
      "Cover all four patch domains: Container Images, Container Runtime (Docker/containerd), Orchestration (Kubernetes/OpenShift), and Host OS.",
      "Define separate SLAs for regular automated patch cycles vs. emergency zero-day patches (applied within days).",
      "Never patch live running containers—rebuild fresh images from updated base images and redeploy cleanly.",
      "Track End-of-Life (EOL) dates for host OS, runtime, and orchestration versions and plan upgrades early.",
      "Use automated CVE scanning (e.g., Trivy/Grype/OpenVAS) to verify patching effectiveness rather than as a reactive crutch.",
    ],
    howToAuditCommands: [
      "uname -a && ls -lrt /boot/vmlinu*  # Confirm running kernel matches latest installed kernel",
      "lsof +L1  # Detect processes still holding deleted unpatched shared libraries in memory",
      "top  # Check TIME+ of dockerd, containerd, and kube* processes after patch windows",
    ],
    references: [
      "OWASP Top 10: Vulnerable and Outdated Components",
      "Dirty COW (CVE-2016-5195) Impact on Linux Containers",
    ],
    relatedGlossarySlugs: ["patch-management", "supply-chain-attack", "sast-dast-sca"],
  },
  {
    rank: 3,
    code: "D03",
    slug: "d03",
    title: "Network Segmentation and Firewalling",
    severity: "Critical",
    oneLine:
      "Flat container networks and internet-exposed orchestrator APIs (kubelet, etcd, dashboards) let a single breached app pivot to databases, host ports, or other tenants.",
    mainFix:
      "Segment DMZ, internal app tiers, and multi-tenant networks; never expose orchestrator management interfaces publicly; enforce allowlist ingress and egress policies.",
    threatScenarios: [
      "Orchestration management interfaces (`etcd`, Kubernetes Dashboard, `kubelet`) exposed to the internet or DMZ allow full cluster takeover.",
      "A flat container bridge lets a compromised frontend container scan and attack internal databases, Jenkins, NFS/Samba shares, or other tenants.",
      "Unrestricted container egress lets attackers download exploit tools or exfiltrate stolen data.",
    ],
    howToPrevent: [
      "Never expose orchestration backplanes or management APIs to the public internet or untrusted DMZ.",
      "Separate frontend DMZ, internal middleware/databases, and multi-tenant workloads onto isolated networks.",
      "Apply strict allowlist-based host firewalling and Kubernetes Ingress/Egress NetworkPolicies.",
      "Restrict outbound internet downloads from production containers to only required endpoints.",
    ],
    howToAuditCommands: [
      "for n in $(docker network ls --format='{{.ID}}'); do docker inspect $n; done",
      "nmap -sTV -p1-65535 $(docker inspect $(docker ps -q) --format '{{.NetworkSettings.IPAddress}}')",
      "ip a && ip route  # Verify host and bridge network interfaces",
    ],
    references: [
      "OWASP Docker Top 10 — D03 Network Segmentation & Firewalling",
      "RedLock Tesla Kubernetes Cryptojacking Incident (unprotected dashboard)",
    ],
    relatedGlossarySlugs: ["network-segmentation", "firewall", "zero-trust"],
  },
  {
    rank: 4,
    code: "D04",
    slug: "d04",
    title: "Secure Defaults and Hardening",
    severity: "High",
    oneLine:
      "Bloated base images, unnecessary host daemons, SUID binaries, and full Linux capabilities widen the container breakout attack surface.",
    mainFix:
      "Use minimal/distroless images, enforce `--security-opt no-new-privileges`, drop unnecessary capabilities (`--cap-drop=ALL` + minimal adds), and keep AppArmor/SELinux/seccomp active.",
    threatScenarios: [
      "Tools like `wget`, `curl`, `netcat`, or compilers inside container images help attackers phone home and download payloads after RCE.",
      "SUID/SGID binaries inside an image allow privilege escalation even when running as a non-root user.",
      "Leaving unneeded host RPC services, desktop tools, or open unauthenticated `kubelet` ports compromises the host.",
    ],
    howToPrevent: [
      "Use minimal container-focused host OS distributions and `distroless` application images with zero extra shells or network tools.",
      "Disable privilege escalation via `--security-opt no-new-privileges` (or drop `SETUID`/`SETGID`).",
      "Drop unneeded Linux capabilities (`--cap-drop=ALL`, adding back only what is required; never pass `--cap-add=all`).",
      "Keep default AppArmor/SELinux and seccomp syscall profiles enabled (never set `seccomp=unconfined` or `apparmor=unconfined`).",
      "Disable unnecessary host network services and bind required ones to `localhost` where possible.",
    ],
    howToAuditCommands: [
      "docker inspect <containerID> --format='CapDrop={{.HostConfig.CapDrop}} SecurityOpt={{.HostConfig.SecurityOpt}}'",
      "netstat -tulpn | grep -v ESTABLISHED  # Or: lsof -i -Pn | grep -v ESTABLISHED",
      "iptables -L -nv && iptables -t nat -L -nv",
    ],
    references: [
      "Google Distroless Container Images",
      "Docker Docs: Runtime Privilege, Linux Capabilities & Seccomp Profiles",
    ],
    relatedGlossarySlugs: ["security-misconfiguration", "least-privilege", "access-control"],
  },
  {
    rank: 5,
    code: "D05",
    slug: "d05",
    title: "Maintain Security Contexts",
    severity: "High",
    oneLine:
      "Mixing production workloads with dev/test containers or untrusted tenants on the same host lets a flaw in a low-trust app compromise production.",
    mainFix:
      "Isolate production containers on dedicated hosts, separate frontend/auth/DB/control-plane tiers, and use separate VMs when hardware must be shared across trust levels.",
    threatScenarios: [
      "A vulnerable test or playground container running on the same bare-metal host as production gives attackers a foothold to attack the host kernel or orchestration backplane.",
      "In multi-tenant Container-as-a-Service (CaaS) setups, one tenant's container breakout compromises confidentiality and availability for all other tenants.",
    ],
    howToPrevent: [
      "Run production containers on dedicated hosts with strict deployment access controls; never co-locate dev/test playgrounds.",
      "Separate high-value tiers (databases, auth services, control-plane nodes) from internet-facing frontend containers.",
      "Use Virtual Machines (KVM/libvirt, VMware, etc.) as a stronger kernel boundary whenever different security contexts or tenants must share physical hardware.",
    ],
    howToAuditCommands: [
      "docker ps -a --format 'table {{.Names}}\\t{{.Image}}\\t{{.Status}}'  # Verify no dev/test containers share prod hosts",
      "virsh list --all  # Or check qemu-system-x86_64 processes to confirm VM isolation boundaries",
    ],
    references: [
      "OWASP Docker Top 10 — D05 Maintain Security Contexts",
    ],
    relatedGlossarySlugs: ["network-segmentation", "zero-trust", "access-control"],
  },
  {
    rank: 6,
    code: "D06",
    slug: "d06",
    title: "Protect Secrets",
    severity: "Critical",
    oneLine:
      "Hardcoding passwords, API keys, or TLS private keys in Dockerfiles, image layers, or plaintext environment variables exposes them to anyone with image or host access.",
    mainFix:
      "Never bake secrets into Dockerfiles or `ENV`; use Docker/Swarm secrets, Kubernetes Secrets backed by KMS/Vault, or BuildKit `--mount=type=secret` at build time.",
    threatScenarios: [
      "Build-time secrets passed via `ARG` or `COPY` remain embedded in image history and layers even if deleted in a later `RUN` command.",
      "Plaintext `ENV` variables can be read via `docker inspect`, crash dumps, `/proc/<pid>/environ`, or leaked CI logs.",
    ],
    howToPrevent: [
      "Use Docker BuildKit `--mount=type=secret` during builds so credentials never touch image layers.",
      "Inject runtime secrets via mounted tmpfs secret files (`/run/secrets/...`) or external secret managers (HashiCorp Vault, AWS Secrets Manager) with RBAC.",
      "Restrict who can run `docker inspect` or `docker exec` on production hosts.",
      "Rotate secrets automatically and scan images/repos for leaked credentials before pushing to registries.",
    ],
    howToAuditCommands: [
      "docker history --no-trunc <image>  # Check for accidentally baked build arguments or secrets",
      "docker inspect <containerID> --format='{{json .Config.Env}}'  # Audit exposed plaintext environment variables",
    ],
    references: [
      "OWASP Docker Top 10 — D06 Protect Secrets",
      "OWASP Secrets Management Cheat Sheet",
    ],
    relatedGlossarySlugs: ["encryption", "iam", "rbac"],
  },
  {
    rank: 7,
    code: "D07",
    slug: "d07",
    title: "Resource Protection",
    severity: "High",
    oneLine:
      "Without CPU, memory, PID, or disk I/O caps, a buggy or compromised container can starve the host kernel and trigger the Linux OOM killer against healthy services.",
    mainFix:
      "Set hard container limits (`--memory`, `--memory-swap`, `--cpus`, `--pids-limit`) and avoid unbounded host filesystem mounts.",
    threatScenarios: [
      "A memory leak, fork bomb, or DoS attack inside one container exhausts host RAM, causing the Linux kernel OOM killer to terminate unrelated production containers.",
      "A container with a writable host bind mount fills up host disk space, crashing the Docker daemon and other workloads.",
    ],
    howToPrevent: [
      "Enforce hard memory (`--memory`, `--memory-swap`) and soft reservation (`--memory-reservation`) limits on every container.",
      "Cap CPU shares/quotas (`--cpus`) and process counts (`--pids-limit`) to block fork bombs and noisy neighbors.",
      "Avoid mounting host root/shared filesystems read-write where a container could exhaust disk space.",
      "In Kubernetes, enforce `ResourceQuota` and `LimitRange` per namespace.",
    ],
    howToAuditCommands: [
      "docker stats --no-stream  # Inspect live CPU, memory, and PID usage",
      "docker inspect $(docker ps -q) --format='{{.Name}} Mem={{.HostConfig.Memory}} CPUs={{.HostConfig.NanoCpus}} Pids={{.HostConfig.PidsLimit}}'",
      "ls /sys/fs/cgroup/memory/docker/  # Inspect cgroup memory enforcement on host",
    ],
    references: [
      "Docker Docs: Runtime Options with Memory, CPUs, and GPUs",
      "Linux Kernel Out-of-Memory (OOM) Management",
    ],
    relatedGlossarySlugs: ["cia-triad", "security-misconfiguration", "devsecops"],
  },
  {
    rank: 8,
    code: "D08",
    slug: "d08",
    title: "Container Image Integrity and Origin",
    severity: "High",
    oneLine:
      "Pulling untrusted base images, mutable `:latest` tags, or unsigned images from public registries risks deploying trojanized or tampered OS layers.",
    mainFix:
      "Pull only from trusted private/verified registries, pin images by immutable SHA-256 digest, and sign + verify images (Sigstore/Cosign or Docker Content Trust).",
    threatScenarios: [
      "An attacker compromises a public image tag (`:latest`) or typosquats a popular base image to embed cryptominers or backdoors.",
      "Without signature verification between CI and CD, a compromised registry or MITM hop swaps a clean image for a malicious payload.",
    ],
    howToPrevent: [
      "Build from official, verified, or minimal golden base images hosted in a vetted internal registry.",
      "Pin base and deployed images by immutable `@sha256:...` digests instead of mutable tags like `:latest`.",
      "Sign built images in CI (e.g., Sigstore Cosign) and enforce admission-controller signature verification before deployment.",
      "Generate and store an SBOM (Software Bill of Materials) and scan every image before promotion.",
    ],
    howToAuditCommands: [
      "docker images --digests  # Confirm images are pinned to immutable SHA-256 digests",
      "cosign verify <registry/image@sha256:...>  # Verify cryptographic image signature",
    ],
    references: [
      "OWASP Docker Top 10 — D08 Container Image Integrity and Origin",
      "Sigstore Cosign Container Signing",
    ],
    relatedGlossarySlugs: ["supply-chain-attack", "encryption", "devsecops"],
  },
  {
    rank: 9,
    code: "D09",
    slug: "d09",
    title: "Follow Immutable Paradigm",
    severity: "Medium",
    oneLine:
      "Allowing containers to write freely to their root filesystem lets attackers drop web shells, modify binaries, or persist after compromise.",
    mainFix:
      "Start containers with `--read-only`, mount explicit `tmpfs` only for temporary scratch paths, and redeploy fresh images instead of live-patching containers.",
    threatScenarios: [
      "After exploiting an application flaw, an attacker writes malicious scripts, tools, or modified binaries directly onto the container's writable root layer.",
      "Teams SSH/`docker exec` into running containers to hot-patch files, creating untraceable snowflake drift.",
    ],
    howToPrevent: [
      "Run containers with `--read-only` root filesystems (`readOnlyRootFilesystem: true` in Kubernetes).",
      "Mount narrowly scoped `tmpfs` volumes (`--tmpfs /tmp:rw,noexec,nosuid`) only where the app genuinely needs temporary scratch space.",
      "Keep stateful data outside containers in dedicated databases or scoped persistent volumes.",
      "Treat every container as disposable: update via new CI-built images rather than manual in-container edits.",
    ],
    howToAuditCommands: [
      "docker inspect $(docker ps -q) --format='{{.Name}} ReadOnlyRootfs={{.HostConfig.ReadonlyRootfs}}'",
      "docker diff <containerID>  # Inspect any unexpected filesystem writes inside a running container",
    ],
    references: [
      "OWASP Docker Top 10 — D09 Follow Immutable Paradigm",
    ],
    relatedGlossarySlugs: ["security-misconfiguration", "devsecops", "least-privilege"],
  },
  {
    rank: 10,
    code: "D10",
    slug: "d10",
    title: "Logging",
    severity: "Medium",
    oneLine:
      "Local-only container logs disappear when ephemeral containers terminate, blinding incident responders during container escapes or API attacks.",
    mainFix:
      "Log host, Docker daemon, orchestrator API, and container stdout/stderr events with synchronized timestamps to a centralized, tamper-proof remote SIEM.",
    threatScenarios: [
      "An attacker breaches and deletes an ephemeral container, wiping local container logs before forensics can begin.",
      "Missing Docker daemon or Kubernetes API audit logs hide unauthorized `docker exec`, privileged container launches, or secret reads.",
    ],
    howToPrevent: [
      "Ship logs from all 4 layers remotely: application stdout/stderr, container engine (`dockerd`), orchestrator API/audit logs, and host OS.",
      "Synchronize clocks across hosts via NTP so correlated events share accurate UTC timestamps.",
      "Configure remote, append-only/tamper-resistant SIEM storage so an attacker on a host cannot erase trails.",
      "Mask secrets/PII before writing logs and set log rotation limits so logs cannot fill host disks.",
    ],
    howToAuditCommands: [
      "docker info --format '{{.LoggingDriver}}'  # Check default daemon log driver",
      "docker inspect $(docker ps -q) --format='{{.Name}} LogDriver={{.HostConfig.LogConfig.Type}}'",
    ],
    references: [
      "OWASP Docker Top 10 — D10 Logging",
      "CIS Docker Benchmark — Logging & Auditing Controls",
    ],
    relatedGlossarySlugs: ["siem", "devsecops", "vapt"],
  },
];

export function getOwaspDockerControlBySlug(
  slug: string,
): OwaspDockerControl | undefined {
  return OWASP_DOCKER_CONTROLS.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase(),
  );
}
