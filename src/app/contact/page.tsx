import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SocialLinks } from "@/components/SocialLinks";

const DIRECT_EMAIL = "adarsh042021@outlook.com";

export const metadata: Metadata = {
  title: { absolute: "Contact | Cyberwallah.in" },
  description:
    "Get in touch with Cyberwallah.in for collaborations, sponsorships, technical corrections, or general inquiries.",
  alternates: {
    canonical: "https://cyberwallah.in/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-24 pb-16 sm:px-6">
      <header className="mb-7 text-center">
        <span className="inline-flex items-center rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67e8f9]">
          CONTACT
        </span>
        <h1 className="mt-3 text-3xl font-normal tracking-tight text-white sm:text-4xl">
          Get in touch with Cyberwallah.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9c9c9d] sm:text-base">
          Collaborations, sponsorships, or direct inquiries—replying within 24–48 hours.
        </p>
      </header>

      {/* Compact Direct Email & Social Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121212] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Mail className="h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
          <a
            href={`mailto:${DIRECT_EMAIL}`}
            className="truncate font-mono text-xs font-medium text-white transition hover:text-[#67e8f9] sm:text-sm"
          >
            {DIRECT_EMAIL}
          </a>
          <CopyEmailButton email={DIRECT_EMAIL} />
        </div>

        <SocialLinks />
      </div>

      <ContactForm />
    </div>
  );
}
