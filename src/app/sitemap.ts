import type { MetadataRoute } from "next";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { isRedirectedDictionarySlug } from "@/data/dictionary-redirects";
import { OWASP_API_2023_RISKS } from "@/data/owasp-api-2023";
import { OWASP_LLM_2025_RISKS } from "@/data/owasp-llm-2025";
import { OWASP_MOBILE_2024_RISKS } from "@/data/owasp-mobile-2024";
import { OWASP_WEB_2025_RISKS } from "@/data/owasp-web-2025";
import { OWASP_CICD_RISKS } from "@/data/owasp-cicd";
import { OWASP_DOCKER_CONTROLS } from "@/data/owasp-docker";
import { ASVS_CHAPTERS } from "@/data/asvs";
import { SECURITY_STANDARDS } from "@/data/standards";
import { CYBER_CASES } from "@/data/cases";
import { ALL_CURRICULUM_LESSONS } from "@/data/curriculum";
import { DPDPA_MODULES } from "@/data/dpdpa-basics";
import { NETWORK_BEGINNER_SECTIONS } from "@/data/networks";
import { SECURITY_BEGINNER_SECTIONS } from "@/data/security-basics";
import { UNCOVERED_GUIDES } from "@/data/security-uncovered";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cyberwallah.in";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/dictionary`, changeFrequency: "weekly", priority: 0.98 },
    { url: `${baseUrl}/owasp`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/asvs`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/asvs/crypto`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/owasp/web`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/api`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/llm`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/mobile`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/cicd`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/owasp/docker`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/standards`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/diagrams`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/cases`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/learn`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/basics`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/basics/networks`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/basics/security`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/basics/dpdpa`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/security-uncovered`, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/roadmaps`, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/feedback`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/license`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/login`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const owaspWebRoutes: MetadataRoute.Sitemap = OWASP_WEB_2025_RISKS.map((risk) => ({
    url: `${baseUrl}/owasp/web/${risk.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspApiRoutes: MetadataRoute.Sitemap = OWASP_API_2023_RISKS.map((risk) => ({
    url: `${baseUrl}/owasp/api/${risk.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspLlmRoutes: MetadataRoute.Sitemap = OWASP_LLM_2025_RISKS.map((risk) => ({
    url: `${baseUrl}/owasp/llm/${risk.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspMobileRoutes: MetadataRoute.Sitemap = OWASP_MOBILE_2024_RISKS.map((risk) => ({
    url: `${baseUrl}/owasp/mobile/${risk.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspCicdRoutes: MetadataRoute.Sitemap = OWASP_CICD_RISKS.map((risk) => ({
    url: `${baseUrl}/owasp/cicd/${risk.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspDockerRoutes: MetadataRoute.Sitemap = OWASP_DOCKER_CONTROLS.map((control) => ({
    url: `${baseUrl}/owasp/docker/${control.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const owaspAsvsRoutes: MetadataRoute.Sitemap = ASVS_CHAPTERS.map((chapter) => ({
    url: `${baseUrl}/owasp/asvs/${chapter.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const termRoutes: MetadataRoute.Sitemap = GLOSSARY_TERMS.filter(
    (item) => !isRedirectedDictionarySlug(item.slug),
  ).map((item) => ({
    url: `${baseUrl}/dictionary/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const standardRoutes: MetadataRoute.Sitemap = SECURITY_STANDARDS.map((standard) => ({
    url: `${baseUrl}/standards/${standard.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const caseRoutes: MetadataRoute.Sitemap = CYBER_CASES.map((item) => ({
    url: `${baseUrl}/cases/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const learnRoutes: MetadataRoute.Sitemap = ALL_CURRICULUM_LESSONS.map((lesson) => ({
    url: `${baseUrl}/learn/${lesson.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const networkRoutes: MetadataRoute.Sitemap = NETWORK_BEGINNER_SECTIONS.map((section) => ({
    url: `${baseUrl}/basics/networks/${section.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const securityBasicsRoutes: MetadataRoute.Sitemap = SECURITY_BEGINNER_SECTIONS.map((section) => ({
    url: `${baseUrl}/basics/security/${section.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const dpdpaBasicsRoutes: MetadataRoute.Sitemap = DPDPA_MODULES.map((mod) => ({
    url: `${baseUrl}/basics/dpdpa/${mod.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const uncoveredRoutes: MetadataRoute.Sitemap = UNCOVERED_GUIDES.map((guide) => ({
    url: `${baseUrl}/security-uncovered/${guide.slug}`,
    changeFrequency: "monthly",
    priority: 0.88,
  }));

  return [
    ...staticRoutes,
    ...owaspWebRoutes,
    ...owaspApiRoutes,
    ...owaspLlmRoutes,
    ...owaspMobileRoutes,
    ...owaspCicdRoutes,
    ...owaspDockerRoutes,
    ...owaspAsvsRoutes,
    ...standardRoutes,
    ...caseRoutes,
    ...learnRoutes,
    ...networkRoutes,
    ...securityBasicsRoutes,
    ...dpdpaBasicsRoutes,
    ...uncoveredRoutes,
    ...termRoutes,
  ];
}
