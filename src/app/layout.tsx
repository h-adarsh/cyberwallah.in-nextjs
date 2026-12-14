import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#040506",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cyberwallah.in"),
  icons: {
    icon: [
      { url: "/icon.svg?v=3", type: "image/svg+xml", sizes: "any" },
      { url: "/icon-48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png?v=3", sizes: "96x96", type: "image/png" },
      { url: "/icon-144.png?v=3", sizes: "144x144", type: "image/png" },
      { url: "/favicon.ico?v=3", sizes: "48x48" },
    ],
    shortcut: ["/icon.svg?v=3"],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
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
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyberwallah (cyberwallah.in) — Cybersecurity & Networking in Plain English",
    description:
      "Searchable A–Z cybersecurity & OWASP Top 10 learning hub built for students, exam prep, and aspiring security engineers.",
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
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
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
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
