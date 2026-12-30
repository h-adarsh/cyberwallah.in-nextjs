import { existsSync } from "node:fs";
import path from "node:path";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { ImageLightbox } from "@/components/ImageLightbox";
import { getImageDimensions } from "@/data/image-dimensions";
import type { NetworkBeginnerSection } from "@/data/networks";

interface NetworkIllustrationProps {
  section: NetworkBeginnerSection;
  priority?: boolean;
  zoomable?: boolean;
  caption?: string;
  sizes: string;
  className?: string;
}

const SLUG_VISUALS: Record<
  string,
  {
    ribbonTitle: string;
    ribbonSubtitle: string;
    leftNode: { title: string; detail: string; accent: string };
    centerNode: { title: string; detail: string; accent: string };
    rightNode: { title: string; detail: string; accent: string };
    remember: string;
  }
> = {
  "public-vs-private-ip": {
    ribbonTitle: "PUBLIC VS. PRIVATE IP",
    ribbonSubtitle: "Your inside home numbers vs. your outside street address!",
    leftNode: { title: "PRIVATE HOME", detail: "192.168.1.2 / .3 / .4", accent: "#67e8f9" },
    centerNode: { title: "HOME ROUTER", detail: "Swaps Private ↔ Public", accent: "#fbbf24" },
    rightNode: { title: "PUBLIC IP", detail: "203.0.113.10 Highway", accent: "#a5b4fc" },
    remember: "Private IPs work inside your home; your Public IP is the one address the world sees!",
  },
  "wifi-security-wpa2-wpa3": {
    ribbonTitle: "WI-FI SECURITY LOCKS",
    ribbonSubtitle: "How passwords & locks keep neighbors out of your airwaves!",
    leftNode: { title: "OPEN WI-FI", detail: "No Lock · Public Cafe", accent: "#fb7185" },
    centerNode: { title: "WPA2 LOCK", detail: "Strong Everyday Key", accent: "#67e8f9" },
    rightNode: { title: "WPA3 SHIELD", detail: "Golden Modern Lock", accent: "#59d499" },
    remember: "Always pick WPA2 or WPA3 at home—and be extra careful on Open public Wi-Fi!",
  },
  "bandwidth-vs-latency": {
    ribbonTitle: "BANDWIDTH VS. LATENCY",
    ribbonSubtitle: "How wide the road is vs. how fast a car arrives!",
    leftNode: { title: "BANDWIDTH", detail: "4-Lane Wide Highway", accent: "#67e8f9" },
    centerNode: { title: "LATENCY", detail: "15ms Rocket Reply", accent: "#fbbf24" },
    rightNode: { title: "DDoS RISK", detail: "Fake Traffic Congestion", accent: "#fb7185" },
    remember: "Bandwidth is how much fits at once; Latency is how quickly a reply arrives!",
  },
  "cookies-and-sessions": {
    ribbonTitle: "COOKIES & SESSIONS",
    ribbonSubtitle: "How websites remember you without asking your password every click!",
    leftNode: { title: "1. LOG IN", detail: "Password Checked Once", accent: "#67e8f9" },
    centerNode: { title: "2. VIP COOKIE", detail: "Digital Wristband", accent: "#fbbf24" },
    rightNode: { title: "3. STAY SIGNED IN", detail: "Guard Waves You In", accent: "#59d499" },
    remember: "A cookie is your website wristband—protect it so no one steals your session!",
  },
  "encryption-basics": {
    ribbonTitle: "ENCRYPTION BASICS",
    ribbonSubtitle: "Symmetric (one key) vs. Asymmetric (two keys)!",
    leftNode: { title: "SYMMETRIC", detail: "One Shared Fast Key", accent: "#fbbf24" },
    centerNode: { title: "PUBLIC KEY", detail: "Blue Padlock Anyone Locks", accent: "#67e8f9" },
    rightNode: { title: "PRIVATE KEY", detail: "Secret Key Unlocks It", accent: "#fb7185" },
    remember: "Symmetric uses one shared key; Asymmetric uses a public lock and a secret private key!",
  },
  "what-happens-url": {
    ribbonTitle: "WHEN YOU TYPE A URL",
    ribbonSubtitle: "The complete journey of a website click in 5 quick steps!",
    leftNode: { title: "DNS + TCP", detail: "Find IP · Shake Hands", accent: "#67e8f9" },
    centerNode: { title: "HTTPS + FIREWALL", detail: "Padlock · Port 443 Gate", accent: "#fbbf24" },
    rightNode: { title: "PAGE LOADS", detail: "Server Replies Fast!", accent: "#59d499" },
    remember: "Every single click uses DNS, TCP, HTTPS, and Firewalls working together in a split second!",
  },
};

export function NetworkIllustration({
  section,
  priority = false,
  zoomable = false,
  caption,
  sizes,
  className = "object-cover",
}: NetworkIllustrationProps) {
  const diskPath = path.join(
    process.cwd(),
    "public",
    section.image.replace(/^\//, ""),
  );
  const fileExists = existsSync(diskPath);

  if (fileExists) {
    const { width, height } = getImageDimensions(section.image);
    const loading = priority ? "eager" : "lazy";
    const fetchPriority = priority ? "high" : undefined;

    if (zoomable) {
      return (
        <ImageLightbox
          src={section.image}
          alt={section.imageAlt}
          width={width}
          height={height}
          caption={caption ?? `${section.number} — ${section.title}`}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          sizes={sizes}
          imageClassName={`h-auto w-full ${className}`}
          buttonAriaLabel={`Zoom diagram: ${section.title}`}
        />
      );
    }

    return (
      <CyberwallahImage
        src={section.image}
        alt={section.imageAlt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes={sizes}
        fallbackIcon="network"
        wrapperClassName="w-full"
        className={`h-auto w-full ${className}`}
      />
    );
  }

  const visual = SLUG_VISUALS[section.slug];

  return (
    <div
      role="img"
      aria-label={section.imageAlt}
      className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_50%_20%,#26235c_0%,#131634_55%,#0b0d1f_100%)] p-3 sm:p-4"
    >
      {/* Top Cream Ribbon */}
      <div className="mx-auto w-fit max-w-full rounded-xl border border-[#7CA8C4] bg-[#FAF3E0] px-3 py-1 text-center shadow-md sm:px-4 sm:py-1.5">
        <p className="font-sans text-[11px] font-extrabold tracking-wide text-[#0f3d5e] sm:text-xs">
          {visual?.ribbonTitle ?? section.title.toUpperCase()}
        </p>
        <p className="hidden text-[10px] font-medium text-slate-700 sm:block">
          {visual?.ribbonSubtitle ?? section.cardSummary}
        </p>
      </div>

      {/* Three-Step Visual Nodes */}
      <div className="my-auto grid grid-cols-3 gap-2 px-1 py-2 sm:gap-3 sm:px-3">
        {[visual?.leftNode, visual?.centerNode, visual?.rightNode].map(
          (node, idx) =>
            node && (
              <div
                key={node.title}
                className="flex flex-col items-center justify-center rounded-xl border border-white/15 bg-[#121735]/90 p-2 text-center shadow-inner sm:p-3"
              >
                <span
                  className="mb-1 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: node.accent }}
                />
                <p
                  className="font-sans text-[10px] font-bold tracking-wide sm:text-xs"
                  style={{ color: node.accent }}
                >
                  {idx + 1}. {node.title}
                </p>
                <p className="mt-0.5 text-[9px] leading-snug text-slate-200 sm:text-[11px]">
                  {node.detail}
                </p>
              </div>
            ),
        )}
      </div>

      {/* Bottom REMEMBER Pill */}
      <div className="mx-auto w-full max-w-[94%] rounded-full border border-[#7CA8C4] bg-[#FAF3E0] px-3 py-1 text-center">
        <p className="truncate font-sans text-[9px] font-semibold text-slate-900 sm:text-[11px]">
          <span className="font-extrabold text-[#c2410c]">REMEMBER:</span>{" "}
          {visual?.remember ?? section.securityTakeaway}
        </p>
      </div>
    </div>
  );
}

