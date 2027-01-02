import { ASVS_CHAPTERS, ASVS_VERSION } from "@/data/asvs";
import { ASVS_CRYPTO_TABLES } from "@/data/asvs-crypto";
import { CYBER_CASES } from "@/data/cases";
import { ALL_CURRICULUM_LESSONS } from "@/data/curriculum";
import { DIAGRAM_LIST } from "@/data/diagrams";
import { isRedirectedDictionarySlug } from "@/data/dictionary-redirects";
import { DPDPA_MODULES } from "@/data/dpdpa-basics";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { NETWORK_BEGINNER_SECTIONS } from "@/data/networks";
import { OWASP_API_2023_RISKS } from "@/data/owasp-api-2023";
import { OWASP_CICD_RISKS } from "@/data/owasp-cicd";
import { OWASP_DOCKER_CONTROLS } from "@/data/owasp-docker";
import { OWASP_LLM_2025_RISKS } from "@/data/owasp-llm-2025";
import { OWASP_MOBILE_2024_RISKS } from "@/data/owasp-mobile-2024";
import { OWASP_WEB_2025_RISKS } from "@/data/owasp-web-2025";
import { SECURITY_BEGINNER_SECTIONS } from "@/data/security-basics";
import { SECURITY_STANDARDS } from "@/data/standards";
import { UNCOVERED_GUIDES, getUncoveredCategoryName } from "@/data/security-uncovered";
import type { SearchIndexItem } from "@/lib/search-types";

export const dynamic = "force-static";

function clip(text: string, maxLen = 110): string {
  const clean = text.replace(/`/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export function GET() {
  const items: SearchIndexItem[] = [];

  // 1. Basics Hubs + Visual Tracks (Networks, Security, DPDPA)
  items.push(
    {
      id: "hub-basics",
      title: "Visual Basics Hub (Networks, Security & DPDPA)",
      subtitle:
        "Beginner-friendly plain-English guides with isometric diagrams and memory tricks.",
      category: "Basics",
      href: "/basics",
      badge: "Hub",
      keywords: "beginner networking security dpdpa visual tracks",
    },
    {
      id: "hub-basics-networks",
      title: "Networking Basics for Beginners",
      subtitle:
        "3 visual modules covering packets, IP/MAC, DNS, NAT, VPNs, Wi-Fi locks & HTTPS.",
      category: "Basics",
      href: "/basics/networks",
      badge: "Track · 18",
      keywords: "network packets ip mac dns router vpn wifi",
    },
    {
      id: "hub-basics-security",
      title: "Cybersecurity Basics for Beginners",
      subtitle:
        "3 visual modules covering CIA Triad, hashing vs encryption, phishing, 2FA, Zero Trust & JWT.",
      category: "Basics",
      href: "/basics/security",
      badge: "Track · 18",
      keywords: "cia triad encryption phishing passwords 2fa zero trust",
    },
    {
      id: "hub-basics-dpdpa",
      title: "DPDPA Basics (India Privacy Law)",
      subtitle:
        "6 visual modules explaining India's DPDP Act 2023 & DPDP Rules 2025 in plain English.",
      category: "Basics",
      href: "/basics/dpdpa",
      badge: "Track · 6",
      keywords: "dpdp dpdpa india privacy fiduciary consent manager rule 6 rule 7",
    },
  );

  for (const s of NETWORK_BEGINNER_SECTIONS) {
    items.push({
      id: `net-${s.slug}`,
      title: s.title,
      subtitle: clip(s.cardSummary),
      category: "Basics",
      href: `/basics/networks/${s.slug}`,
      badge: `Networks ${s.number}`,
      keywords: [s.slug.replace(/-/g, " "), s.mnemonic?.title, s.mnemonic?.phrase]
        .filter(Boolean)
        .join(" "),
    });
  }

  for (const s of SECURITY_BEGINNER_SECTIONS) {
    items.push({
      id: `sec-${s.slug}`,
      title: s.title,
      subtitle: clip(s.cardSummary),
      category: "Basics",
      href: `/basics/security/${s.slug}`,
      badge: `Security ${s.number}`,
      keywords: [s.slug.replace(/-/g, " "), s.mnemonic?.title, s.mnemonic?.phrase]
        .filter(Boolean)
        .join(" "),
    });
  }

  for (const m of DPDPA_MODULES) {
    items.push({
      id: `dpdpa-${m.slug}`,
      title: m.title,
      subtitle: clip(m.cardSummary),
      category: "Basics",
      href: `/basics/dpdpa/${m.slug}`,
      badge: `DPDPA ${m.number}`,
      keywords: [
        "dpdp dpdpa india privacy",
        m.slug.replace(/-/g, " "),
        m.mnemonic?.phrase,
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  // 2. Lessons (Guided Deep-Dive Lessons & Labs)
  items.push({
    id: "hub-learn",
    title: "Lessons: Guided Deep-Dive Curriculum & Protocol Labs",
    subtitle:
      "Interactive networking, TLS, HTTP/2, DNS, BGP, and Wireshark labs.",
    category: "Lessons",
    href: "/learn",
    badge: "Hub",
    keywords: "learn lessons curriculum deep dive labs tcp wireshark encapsulation",
  });

  for (const lesson of ALL_CURRICULUM_LESSONS) {
    items.push({
      id: `learn-${lesson.slug}`,
      title: lesson.title,
      subtitle: clip(lesson.subtitle || lesson.hook),
      category: "Lessons",
      href: `/learn/${lesson.slug}`,
      badge: `Lesson ${lesson.number}`,
      keywords: [
        "learn lessons",
        lesson.slug.replace(/-/g, " "),
        lesson.labTitle,
        ...lesson.relatedGlossarySlugs,
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  // 3. Dictionary (A-Z Glossary, skipping 301-redirected stub slugs)
  items.push({
    id: "hub-dictionary",
    title: "A–Z Cybersecurity & Networking Dictionary",
    subtitle:
      "Plain-English security glossary with everyday analogies, flashcards & exam traps.",
    category: "Dictionary",
    href: "/dictionary",
    badge: "Hub",
    keywords: "glossary terms flashcards exam traps",
  });

  for (const term of GLOSSARY_TERMS) {
    if (isRedirectedDictionarySlug(term.slug)) continue;
    items.push({
      id: `dict-${term.slug}`,
      title: term.term,
      subtitle: clip(term.plainEnglish),
      category: "Dictionary",
      href: `/dictionary/${term.slug}`,
      badge: term.category,
      keywords: [
        term.slug.replace(/-/g, " "),
        term.acronym,
        term.owaspRef,
        ...(term.techTags ?? []),
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  // 4. OWASP Top 10 Tracks
  items.push(
    {
      id: "hub-owasp",
      title: "OWASP Top 10 Hub (Web, API, LLM, Mobile, CI/CD, Docker)",
      subtitle:
        "All six OWASP security Top 10 baselines with VAPT tests and code fixes.",
      category: "OWASP",
      href: "/owasp",
      badge: "Hub",
      keywords: "owasp top 10 web api llm mobile cicd docker",
    },
    {
      id: "hub-owasp-web",
      title: "OWASP Web Top 10:2025",
      subtitle: "8th edition web application risks (A01–A10) with CWE & CVE mapping.",
      category: "OWASP",
      href: "/owasp/web",
      badge: "Web 2025",
    },
    {
      id: "hub-owasp-api",
      title: "OWASP API Security Top 10:2023",
      subtitle: "API1–API10 risks including BOLA, broken auth, SSRF, and unsafe consumption.",
      category: "OWASP",
      href: "/owasp/api",
      badge: "API 2023",
    },
    {
      id: "hub-owasp-llm",
      title: "OWASP Top 10 for LLM & GenAI Apps (2025)",
      subtitle: "LLM01–LLM10 risks covering prompt injection, RAG leaks, and agent hijacking.",
      category: "OWASP",
      href: "/owasp/llm",
      badge: "LLM 2025",
    },
    {
      id: "hub-owasp-mobile",
      title: "OWASP Mobile Top 10 (2024)",
      subtitle: "M1–M10 Android & iOS security risks mapped to MASVS v2.0.",
      category: "OWASP",
      href: "/owasp/mobile",
      badge: "Mobile 2024",
    },
    {
      id: "hub-owasp-cicd",
      title: "OWASP CI/CD Security Top 10",
      subtitle: "CICD-SEC-1 to CICD-SEC-10 build pipeline, runner, and supply-chain risks.",
      category: "OWASP",
      href: "/owasp/cicd",
      badge: "CI/CD",
    },
    {
      id: "hub-owasp-docker",
      title: "OWASP Docker Security Top 10",
      subtitle: "D01–D10 container isolation, root mapping, secrets, and daemon hardening.",
      category: "OWASP",
      href: "/owasp/docker",
      badge: "Docker",
    },
  );

  for (const r of OWASP_WEB_2025_RISKS) {
    items.push({
      id: `owasp-web-${r.slug}`,
      title: `${r.code}: ${r.title}`,
      subtitle: clip(r.oneLine),
      category: "OWASP",
      href: `/owasp/web/${r.slug}`,
      badge: r.code,
      keywords: [r.code, "web 2025", ...r.notableCwes.slice(0, 3)].join(" "),
    });
  }

  for (const r of OWASP_API_2023_RISKS) {
    items.push({
      id: `owasp-api-${r.slug}`,
      title: `${r.code}: ${r.title}`,
      subtitle: clip(r.oneLine),
      category: "OWASP",
      href: `/owasp/api/${r.slug}`,
      badge: r.code,
      keywords: `${r.code} api security ${r.cwes.slice(0, 3).join(" ")}`,
    });
  }

  for (const r of OWASP_LLM_2025_RISKS) {
    items.push({
      id: `owasp-llm-${r.slug}`,
      title: `${r.code}: ${r.title}`,
      subtitle: clip(r.oneLine),
      category: "OWASP",
      href: `/owasp/llm/${r.slug}`,
      badge: r.code,
      keywords: `${r.code} llm genai ai`,
    });
  }

  for (const r of OWASP_MOBILE_2024_RISKS) {
    items.push({
      id: `owasp-mobile-${r.slug}`,
      title: `${r.code}: ${r.title}`,
      subtitle: clip(r.inOneLine),
      category: "OWASP",
      href: `/owasp/mobile/${r.slug}`,
      badge: r.code,
      keywords: `${r.code} mobile android ios masvs`,
    });
  }

  for (const r of OWASP_CICD_RISKS) {
    items.push({
      id: `owasp-cicd-${r.slug}`,
      title: `${r.code}: ${r.title}`,
      subtitle: clip(r.oneLine),
      category: "OWASP",
      href: `/owasp/cicd/${r.slug}`,
      badge: r.code,
      keywords: `${r.code} cicd pipeline github actions`,
    });
  }

  for (const c of OWASP_DOCKER_CONTROLS) {
    items.push({
      id: `owasp-docker-${c.slug}`,
      title: `${c.code}: ${c.title}`,
      subtitle: clip(c.oneLine),
      category: "OWASP",
      href: `/owasp/docker/${c.slug}`,
      badge: c.code,
      keywords: `${c.code} docker container`,
    });
  }

  // 5. OWASP ASVS v5.0.0 Hub, Chapters, 345 Controls & Appendix C Crypto
  items.push(
    {
      id: "hub-asvs",
      title: `OWASP ASVS v${ASVS_VERSION} Verification Standard Hub`,
      subtitle:
        "345 application security controls across V1–V17 with L1/L2/L3 filtering & tracker.",
      category: "ASVS",
      href: "/owasp/asvs",
      badge: "ASVS v5.0",
      keywords: "asvs v5.0.0 l1 l2 l3 checklist verification",
    },
    {
      id: "hub-asvs-crypto",
      title: "ASVS v5.0 Appendix C & D Cryptography Reference",
      subtitle:
        "Approved (A), Legacy (L), and Disallowed (D) ciphers, hashes, KDFs & post-quantum notes.",
      category: "ASVS",
      href: "/owasp/asvs/crypto",
      badge: "Appendix C/D",
      keywords: "crypto cryptography cipher hash kdf appendix c appendix d",
    },
  );

  for (const ch of ASVS_CHAPTERS) {
    items.push({
      id: `asvs-ch-${ch.slug}`,
      title: `${ch.code}: ${ch.title}`,
      subtitle: clip(ch.controlObjective),
      category: "ASVS",
      href: `/owasp/asvs/${ch.slug}`,
      badge: ch.code,
      keywords: `asvs ${ch.code} ${ch.group}`,
    });

    for (const sec of ch.sections) {
      for (const req of sec.requirements) {
        items.push({
          id: `asvs-req-${req.id}`,
          title: `${req.ref} — ${sec.title}`,
          subtitle: clip(req.summary),
          category: "ASVS",
          href: `/owasp/asvs/${ch.slug}#${req.ref}`,
          badge: `L${req.level} · ${req.id}`,
          keywords: [req.ref, req.id, ch.code, sec.code, ...(req.tags ?? [])].join(
            " ",
          ),
        });
      }
    }
  }

  for (const table of ASVS_CRYPTO_TABLES) {
    for (const row of table.rows) {
      const slugId = row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      items.push({
        id: `asvs-crypto-${table.id}-${slugId}`,
        title: `${row.name} (${table.title})`,
        subtitle: clip(`${row.reference} — ${row.notes}`),
        category: "ASVS",
        href: `/owasp/asvs/crypto#${table.id}`,
        badge:
          row.status === "A"
            ? "Approved"
            : row.status === "L"
              ? "Legacy"
              : "Disallowed",
        keywords: `${row.name} ${row.reference} ${row.parameters} crypto asvs`,
      });
    }
  }

  // 6. Real-World Breach Cases
  items.push({
    id: "hub-cases",
    title: "Breach Lab & Real-World Cyber Case Studies",
    subtitle:
      "Visual breach storyboards, interactive kill-chain diagrams & artifact inspectors.",
    category: "Cases",
    href: "/cases",
    badge: "Hub",
    keywords: "breach cases incident postmortem storyboard",
  });

  for (const c of CYBER_CASES) {
    items.push({
      id: `case-${c.slug}`,
      title: c.title,
      subtitle: clip(c.hook),
      category: "Cases",
      href: `/cases/${c.slug}`,
      badge: `${c.date} · ${c.vector}`,
      keywords: [c.region, c.vector, c.impactMetric, c.slug.replace(/-/g, " ")].join(
        " ",
      ),
    });
  }

  // 7. Security Standards & Laws
  items.push({
    id: "hub-standards",
    title: "Security Standards, Frameworks & Privacy Laws",
    subtitle:
      "Compare ISO 27001, SOC 2, PCI DSS, NIST CSF, CIS Controls & DPDP Act 2023.",
    category: "Standards",
    href: "/standards",
    badge: "Hub",
    keywords: "standards compliance grc iso soc2 pci dpdp",
  });

  for (const st of SECURITY_STANDARDS) {
    items.push({
      id: `std-${st.slug}`,
      title: `${st.shortName} — ${st.name}`,
      subtitle: clip(st.tagline),
      category: "Standards",
      href: `/standards/${st.slug}`,
      badge: st.code,
      keywords: [
        st.code,
        st.shortName,
        st.slug.replace(/-/g, " "),
        ...st.regions,
        ...st.industries,
      ].join(" "),
    });
  }

  // 8. Visual Architecture Diagrams
  items.push({
    id: "hub-diagrams",
    title: "Interactive Protocol & Architecture Diagrams",
    subtitle:
      "Step-by-step interactive SVG diagrams for TLS, TCP, DNS, DMZ, SQLi, XSS & Zero Trust.",
    category: "Diagrams",
    href: "/diagrams",
    badge: "Hub",
    keywords: "diagrams svg interactive architecture",
  });

  for (const diag of DIAGRAM_LIST) {
    items.push({
      id: `diag-${diag.id}`,
      title: diag.title,
      subtitle: clip(diag.subtitle),
      category: "Diagrams",
      href: `/diagrams#${diag.id}`,
      badge: diag.category,
      keywords: `${diag.id.replace(/-/g, " ")} diagram ${diag.primaryTermSlug}`,
    });
  }

  // 9. Security Uncovered
  items.push({
    id: "hub-uncovered",
    title: "Security Uncovered — How Security Works Behind the Scenes",
    subtitle:
      "Interactive step-by-step walkthroughs for UPI, WAF, AI Agents/MCP, OAuth 2.0, Phishing, and SOC response.",
    category: "Uncovered",
    href: "/security-uncovered",
    badge: "Hub",
    keywords:
      "security uncovered how it works upi waf ai agent mcp oauth pkce phishing aitm soc siem triage flow",
  });

  for (const guide of UNCOVERED_GUIDES) {
    items.push({
      id: `uncovered-${guide.slug}`,
      title: guide.title,
      subtitle: clip(guide.directAnswer),
      category: "Uncovered",
      href: `/security-uncovered/${guide.slug}`,
      badge: getUncoveredCategoryName(guide.category),
      keywords: [
        guide.shortTitle,
        guide.difficulty,
        guide.slug.replace(/-/g, " "),
        ...guide.keywords,
      ].join(" "),
    });
  }

  // 10. Guided Roadmaps
  items.push({
    id: "hub-roadmaps",
    title: "Roadmaps Based on What You Know — Guided Learning Paths",
    subtitle:
      "4 structured learning playlists for Complete Beginners, Web Developers, IT & Networking, and AI & LLM Builders.",
    category: "Roadmaps",
    href: "/roadmaps",
    badge: "4 Tracks",
    keywords:
      "roadmap roadmaps learning path beginner web dev networking it ai llm career where to start guide playlist",
  });

  return Response.json(items);
}
