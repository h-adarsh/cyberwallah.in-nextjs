import type { Metadata } from "next";
import {
  ArrowUpRight,
  Briefcase,
  Clock,
  Code2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  ShieldAlert,
  Video,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const DIRECT_EMAIL = "adarsh@cyberwallah.in";
const YOUTUBE_URL = "https://www.youtube.com/@cyberwallah";
const GITHUB_URL = "https://github.com/h-adarsh";
const LINKEDIN_URL = "https://www.linkedin.com/in/h-adarsh";
const PORTFOLIO_URL = "https://h-adarsh.vercel.app/";

export const metadata: Metadata = {
  title: { absolute: "Contact | Cyberwallah.in" },
  description:
    "Get in touch with Cyberwallah.in for student questions, technical or OWASP security corrections, YouTube workshops, and educational collaborations.",
  alternates: {
    canonical: "https://cyberwallah.in/contact",
  },
};

const INQUIRY_CATEGORIES = [
  {
    icon: Video,
    accent: "text-[#ff3d8b]",
    title: "YouTube & Collaborations",
    description:
      "Partnerships, college workshops, guest sessions, and educational cybersecurity video series.",
  },
  {
    icon: ShieldAlert,
    accent: "text-[#22d3ee]",
    title: "Technical & Security Corrections",
    description:
      "Flag an outdated OWASP item, compliance standard update, or technical glossary detail.",
  },
  {
    icon: MessageCircle,
    accent: "text-[#59d499]",
    title: "General & Connect",
    description:
      "Direct questions from cybersecurity learners, developers, hiring teams, and recruiters.",
  },
];

const SOCIAL_LINKS = [
  { label: "YouTube", href: YOUTUBE_URL, icon: Video },
  { label: "GitHub", href: GITHUB_URL, icon: Code2 },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: Briefcase },
  { label: "Portfolio", href: PORTFOLIO_URL, icon: Globe },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Page Header */}
      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67e8f9]">
          CONTACT
        </span>

        <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          Get in touch with Cyberwallah.
        </h1>

        <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
          Have a cybersecurity question, spotted a technical detail we should update, or
          want to collaborate on workshops and open learning resources? Reach out directly.
        </p>
      </header>

      {/* Two-Column Split Layout */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Direct Channels & Official Links */}
        <div className="space-y-5 lg:col-span-5">
          {/* Direct Email Card */}
          <section
            aria-label="Direct email contact"
            className="rounded-2xl border border-[#2a2c30] bg-[#121212] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2a2c30] bg-[#1E1E1E]">
                <Mail className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9c9c9d]">
                  Direct Email
                </p>
                <p className="font-mono text-sm font-medium text-white sm:text-base">
                  {DIRECT_EMAIL}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <CopyEmailButton email={DIRECT_EMAIL} />
              <a
                href={`mailto:${DIRECT_EMAIL}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2f3031] bg-[#1E1E1E] px-3 text-xs font-medium text-[#e4e4e7] transition hover:border-[#22d3ee]/50 hover:text-white"
              >
                <span>Open Mail App</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 3 Inquiry Category Cards */}
          <section aria-label="Inquiry categories" className="space-y-3">
            {INQUIRY_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  key={category.title}
                  className="rounded-xl border border-[#26272b] bg-[#121212] p-4 transition hover:border-[#34363c]"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2a2c30] bg-[#1E1E1E]">
                      <Icon className={`h-4 w-4 ${category.accent}`} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm font-medium text-white">{category.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#9c9c9d]">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Social Links Bar */}
          <section
            aria-label="Official links"
            className="rounded-xl border border-[#26272b] bg-[#121212] p-4"
          >
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9c9c9d]">
              Connect Elsewhere
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-between gap-2 rounded-lg border border-[#2a2c30] bg-[#1E1E1E] px-3 text-xs font-medium text-[#e4e4e7] transition hover:border-[#22d3ee]/50 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-[#9c9c9d]" aria-hidden="true" />
                      <span>{social.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6a6b6c]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Location & Response Hours Badge */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#26272b] bg-[#121212] px-4 py-3 text-xs text-[#d4d4d8]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#59d499]" aria-hidden="true" />
            <span>Kolkata, India</span>
            <span aria-hidden="true" className="text-[#52525b]">·</span>
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]" aria-hidden="true" />
            <span>Typical response within 24–48 hours</span>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
