import type { Metadata } from "next";
import { ArrowDown, Workflow } from "lucide-react";
import { HeroFlowPreview } from "@/components/HeroFlowPreview";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { SecurityUncoveredHub } from "@/components/SecurityUncoveredHub";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { UNCOVERED_GUIDES } from "@/data/security-uncovered";
import { EYEBROW_PILL, PAGE_CONTAINER } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "Security Uncovered — How Security Works Behind the Scenes",
  description:
    "Interactive step-by-step architecture walkthroughs explaining how UPI payments, Web Application Firewalls (WAF), and AI Agents with MCP work securely behind the scenes.",
  alternates: {
    canonical: "https://cyberwallah.in/security-uncovered",
  },
  openGraph: {
    title: "Security Uncovered — How Security Works Behind the Scenes",
    description:
      "See how real-world security works behind the scenes with interactive step-by-step flow players and knowledge checks.",
    url: "https://cyberwallah.in/security-uncovered",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Uncovered — How Security Works Behind the Scenes",
    images: ["/og-image.png"],
  },
};

export default function SecurityUncoveredPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Security Uncovered", url: "https://cyberwallah.in/security-uncovered" },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: "Security Uncovered — How Security Works Behind the Scenes",
    description:
      "Interactive visual walkthroughs covering UPI payments, Web Application Firewalls (WAF), and AI Agents with MCP.",
    url: "https://cyberwallah.in/security-uncovered",
    educationalLevel: "Beginner",
    learningResourceType: "Interactive Architecture Hub",
  });

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <div className="mb-8 sm:mb-10">
        <BreadcrumbBar items={[{ label: "Home", href: "/" }, { label: "Security Uncovered" }]} />

        <header className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className={`mb-3 max-w-full whitespace-nowrap ${EYEBROW_PILL.cyan}`}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
              <span>HOW SECURITY WORKS BEHIND THE SCENES</span>
            </span>

            <h1 className="font-sans text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
              Security Uncovered
            </h1>

            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
              Ever wondered what actually happens when you scan a{" "}
              <strong className="font-medium text-white">UPI QR code</strong>, hit a website behind a{" "}
              <strong className="font-medium text-white">WAF</strong>, or let an{" "}
              <strong className="font-medium text-white">AI agent</strong> call external tools via{" "}
              <strong className="font-medium text-white">MCP</strong>? Step through each hop interactively.
            </p>

            <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>*]:w-full sm:[&>*]:w-auto">
              <PrimaryCtaLink
                href="/security-uncovered/how-upi-works"
                leadingIcon={<Workflow className="h-4 w-4" aria-hidden="true" />}
              >
                Explore UPI Flow
              </PrimaryCtaLink>
              <SecondaryCtaLink
                href="#featured-walkthrough-heading"
                leadingIcon={<ArrowDown className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
              >
                Browse {UNCOVERED_GUIDES.length} Interactive Guides
              </SecondaryCtaLink>
            </div>
          </div>

          {/* Interactive Mini Flow Preview in Hero Right Frame */}
          <div className="lg:col-span-5">
            <HeroFlowPreview />
          </div>
        </header>
      </div>

      <SecurityUncoveredHub />
    </div>
  );
}
