import type { Metadata } from "next";
import { ArrowLeft, KeyRound } from "lucide-react";
import { AsvsAttribution } from "@/components/AsvsAttribution";
import { AsvsCryptoExplorer } from "@/components/AsvsCryptoExplorer";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { ASVS_VERSION } from "@/data/asvs";
import { EYEBROW_PILL, PAGE_CONTAINER } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: `ASVS v${ASVS_VERSION} Appendix C Crypto Cheat Table & Appendix D`,
  description:
    "Quick reference for OWASP ASVS v5.0.0 Appendix C Approved, Legacy, and Disallowed ciphers, AES modes, Argon2id/scrypt/bcrypt/PBKDF2 parameters, ECDH/FFDH groups, and NIST FIPS-203/204/205 post-quantum notes.",
  alternates: {
    canonical: "https://cyberwallah.in/owasp/asvs/crypto",
  },
  openGraph: {
    title: `ASVS v${ASVS_VERSION} Appendix C Crypto Cheat Table`,
    description:
      "Searchable Approved vs. Legacy vs. Disallowed cryptographic standards and parameters under OWASP ASVS v5.0.0.",
    url: "https://cyberwallah.in/owasp/asvs/crypto",
    images: [{ url: "/og/heroes/owasp-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `ASVS v${ASVS_VERSION} Appendix C Crypto Cheat Table`,
    images: ["/og/heroes/owasp-hero.jpg"],
  },
};

export default function AsvsCryptoPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    { name: `ASVS v${ASVS_VERSION}`, url: "https://cyberwallah.in/owasp/asvs" },
    {
      name: "Crypto Standards (Appendix C)",
      url: "https://cyberwallah.in/owasp/asvs/crypto",
    },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `OWASP ASVS v${ASVS_VERSION} Appendix C Crypto Cheat Table`,
    description:
      "Normative cryptographic guidance categorizing CSPRNGs, ciphers, AES modes, AEAD, hashes, password KDFs, key exchange, MACs, and digital signatures as Approved, Legacy, or Disallowed.",
    url: "https://cyberwallah.in/owasp/asvs/crypto",
    imageUrl: "https://cyberwallah.in/og/heroes/owasp-hero.jpg",
    educationalLevel: "Intermediate",
    learningResourceType: "Cryptographic Reference Table",
  });

  return (
    <div className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <header className="space-y-4">
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: `ASVS v${ASVS_VERSION}`, href: "/owasp/asvs" },
            { label: "Crypto Standards (Appendix C)" },
          ]}
        />

        <span className={EYEBROW_PILL.amber}>
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          Appendix C &amp; D Reference · V11 Cryptography Companion
        </span>

        <h1 className="font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Appendix C Crypto Cheat Table
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Check instantly whether a cipher, hash, KDF work factor, key-exchange curve,
          or signature algorithm is <strong className="text-emerald-300">Approved (A)</strong>,{" "}
          <strong className="text-amber-300">Legacy (L)</strong>, or{" "}
          <strong className="text-rose-300">Disallowed (D)</strong> under ASVS v{ASVS_VERSION}.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <PrimaryCtaLink href="/owasp/asvs/v11">
            Open V11 Cryptography Checklist
          </PrimaryCtaLink>
          <SecondaryCtaLink
            href="/owasp/asvs"
            leadingIcon={<ArrowLeft className="h-4 w-4 text-slate-400" aria-hidden="true" />}
          >
            Back to ASVS v{ASVS_VERSION}
          </SecondaryCtaLink>
        </div>
      </header>

      <AsvsCryptoExplorer />

      <AsvsAttribution />
    </div>
  );
}
