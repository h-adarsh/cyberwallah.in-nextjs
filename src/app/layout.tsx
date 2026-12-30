import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { BackToTopButton } from "@/components/BackToTopButton";
import { CommandPalette } from "@/components/CommandPalette";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#060911",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cyberwallah.in"),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=4", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png?v=4", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=4", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico?v=4", sizes: "48x48" },
    ],
    shortcut: ["/favicon.ico?v=4"],
    apple: [{ url: "/apple-touch-icon.png?v=4", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Cyberwallah (cyberwallah.in) — Cybersecurity & Networking in Plain English",
    template: "%s | Cyberwallah",
  },
  description:
    "Your one-stop cybersecurity learning hub: A–Z glossary, OWASP Top 10 guides, plain-English explanations, real-world use cases, interactive diagrams, and flashcards.",
  keywords: [
    "cybersecurity dictionary",
    "networking glossary",
    "cyberwallah",
    "cybersecurity terms A to Z",
    "college cybersecurity notes",
    "OWASP LLM",
    "API security",
  ],
  openGraph: {
    title: "Cyberwallah (cyberwallah.in) — Cybersecurity & Networking in Plain English",
    description:
      "Searchable A–Z cybersecurity & OWASP Top 10 learning hub built for students, exam prep, and aspiring security engineers.",
    url: "https://cyberwallah.in",
    siteName: "Cyberwallah",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cyberwallah — Cybersecurity & Networking in Plain English",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyberwallah (cyberwallah.in) — Cybersecurity & Networking in Plain English",
    description:
      "Searchable A–Z cybersecurity & OWASP Top 10 learning hub built for students, exam prep, and aspiring security engineers.",
    images: ["/og-image.png"],
  },
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Cyberwallah",
  alternateName: ["Cyber Wallah", "Cyberwala", "Cyberwale", "cyberwallah.in"],
  url: "https://cyberwallah.in",
  sameAs: [
    "https://github.com/h-adarsh",
    "https://www.linkedin.com/in/h-adarsh",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full scroll-smooth antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#060911]" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="visually-hidden ray-btn-mist focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="relative flex-1 overflow-x-clip bg-[#060911]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(34,211,238,0.14),rgba(99,102,241,0.12)_48%,transparent_80%)]"
          />
          <div className="relative">{children}</div>
        </main>
        <SiteFooter />
        <BackToTopButton />
        <CommandPalette />
      </body>
    </html>
  );
}
