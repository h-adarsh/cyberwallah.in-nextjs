import { GLOSSARY_TERMS } from "../src/data/glossary.ts";
import { OWASP_API_2023_RISKS } from "../src/data/owasp-api-2023.ts";
import { OWASP_LLM_2025_RISKS } from "../src/data/owasp-llm-2025.ts";
import { OWASP_MOBILE_2024_RISKS } from "../src/data/owasp-mobile-2024.ts";
import { OWASP_WEB_2025_RISKS } from "../src/data/owasp-web-2025.ts";
import { OWASP_CICD_RISKS } from "../src/data/owasp-cicd.ts";
import { OWASP_DOCKER_CONTROLS } from "../src/data/owasp-docker.ts";
import { SECURITY_STANDARDS } from "../src/data/standards.ts";

const BASE_URL = "http://127.0.0.1:3100";

async function checkRoute(path, expectedStatus, mustContain = []) {
  const res = await fetch(`${BASE_URL}${path}`);
  const rawText = await res.text();
  const text = rawText.replaceAll("&amp;", "&");
  if (res.status !== expectedStatus) {
    throw new Error(`Expected ${expectedStatus} for ${path}, got ${res.status}`);
  }
  for (const snippet of mustContain) {
    if (!text.includes(snippet)) {
      throw new Error(`Response for ${path} missing expected snippet: ${snippet}`);
    }
  }
}

async function main() {
  await checkRoute("/", 200, [
    "Cyberwallah",
    "Your One-Stop Cybersecurity Learning Hub",
    "About Cyberwallah",
    "How to use Cyberwallah",
  ]);
  await checkRoute("/dictionary", 200, [
    "Cybersecurity & Networking Dictionary",
    "A–Z",
    "dictionary-search",
  ]);
  await checkRoute("/owasp", 200, ["OWASP Top 10", "Web Application Top 10 (2025)", "How Companies Run VAPT"]);
  await checkRoute("/owasp/web", 200, [
    "OWASP Top 10:2025 for Web Applications",
    "The 2025 Web Top 10 at a Glance",
  ]);
  for (const risk of OWASP_WEB_2025_RISKS) {
    await checkRoute(`/owasp/web/${risk.slug}`, 200, [
      risk.code,
      risk.title,
      "Common Attacks",
      ...risk.subTopics.map((sub) => sub.title),
    ]);
  }
  await checkRoute("/owasp/api", 200, [
    "OWASP API Security Top 10",
    "The 10 Most Critical API Security Risks",
  ]);
  for (const risk of OWASP_API_2023_RISKS) {
    await checkRoute(`/owasp/api/${risk.slug}`, 200, [
      risk.code,
      risk.title,
      "Is the API Vulnerable?",
    ]);
  }
  await checkRoute("/owasp/llm", 200, [
    "Background in 2 Minutes",
    "OWASP Top 10 for LLM Applications at a Glance",
  ]);
  for (const risk of OWASP_LLM_2025_RISKS) {
    await checkRoute(`/owasp/llm/${risk.slug}`, 200, [
      risk.code,
      risk.title,
      risk.commonRisksTitle,
    ]);
  }
  await checkRoute("/owasp/mobile", 200, [
    "OWASP Mobile Top 10 (2024 Edition)",
    "The 10 Most Critical Mobile App Risks",
  ]);
  for (const risk of OWASP_MOBILE_2024_RISKS) {
    await checkRoute(`/owasp/mobile/${risk.slug}`, 200, [
      risk.code,
      risk.title,
      "In Plain English",
    ]);
  }
  await checkRoute("/owasp/cicd", 200, [
    "OWASP Top 10 CI/CD Security Risks",
    "CICD-SEC-1",
    "Poisoned Pipeline Execution",
  ]);
  for (const risk of OWASP_CICD_RISKS) {
    await checkRoute(`/owasp/cicd/${risk.slug}`, 200, [risk.code, risk.title]);
  }
  await checkRoute("/owasp/docker", 200, [
    "OWASP Docker Top 10",
    "Secure User Mapping",
    "D01",
  ]);
  for (const control of OWASP_DOCKER_CONTROLS) {
    await checkRoute(`/owasp/docker/${control.slug}`, 200, [
      control.code,
      control.title,
    ]);
  }
  await checkRoute("/standards", 200, [
    "Information Security Standards",
    "Compare Two Security Standards",
    "ISO/IEC 27001",
    "ISO 14000 / ISO 14001",
    "DPDP Act 2023",
    "OWASP ASVS v5.0",
  ]);
  for (const standard of SECURITY_STANDARDS) {
    await checkRoute(`/standards/${standard.slug}`, 200, [
      standard.shortName,
      "Overview & Purpose",
      "Interactive Readiness Checklist",
    ]);
  }
  await checkRoute("/cases", 200, [
    "Real-World Breach Lab",
    "LiteLLM PyPI",
    "CSIS Significant Cyber Incidents",
  ]);
  await checkRoute("/cases/litellm-pypi-supply-chain", 200, [
    "1. The Setup",
    "2. How the Attack Unfolded",
    "3. Technical Root Cause",
    "4. How Defenders Stop It",
  ]);
  await checkRoute("/cases/indian-ai-agents-unauthorized-access", 200, [
    "Indian Enterprises AI Agent Unauthorized Data Access",
    "Excessive Agency in Enterprise AI Agents",
  ]);
  await checkRoute("/diagrams", 200, ["Visual Cybersecurity", "CIA Triad", "TCP 3-Way Handshake"]);
  await checkRoute("/basics", 200, ["Networking Basics", "Security Basics", "DPDPA Basics"]);
  await checkRoute("/feedback", 200, [
    "Share Your Feedback for cyberwallah.in",
    "feedback-name",
    "feedback-age",
    "feedback-location",
    "feedback-message",
  ]);
  await checkRoute("/contact", 200, [
    "Get in touch with Cyberwallah.",
    "adarsh042021@outlook.com",
    "contact-name",
    "contact-email",
    "contact-message",
  ]);
  await checkRoute("/login", 200, [
    "Share Your Feedback for cyberwallah.in",
    "page-name",
    "page-age",
    "page-location",
    "page-message",
  ]);
  await checkRoute("/robots.txt", 200, ["https://cyberwallah.in/sitemap.xml"]);
  await checkRoute("/sitemap.xml", 200, ["https://cyberwallah.in/dictionary/cia-triad"]);

  for (const item of GLOSSARY_TERMS) {
    await checkRoute(`/dictionary/${item.slug}`, 200, [
      item.term,
      "In Plain English",
      "Real-World Example",
      "Where & How It Is Used",
    ]);
  }

  await checkRoute("/dictionary/session-hijacking", 200, ["Session & Cookie Hijacking"]);

  const redirectRes = await fetch(`${BASE_URL}/glossary/cia-triad`, { redirect: "manual" });
  if (
    redirectRes.status !== 301 ||
    redirectRes.headers.get("location") !== "/dictionary/cia-triad"
  ) {
    throw new Error(
      `Expected 301 redirect from /glossary/cia-triad -> /dictionary/cia-triad, got ${redirectRes.status} (${redirectRes.headers.get("location")})`,
    );
  }

  await checkRoute("/nonexistent-page-xyz", 404);

  const missingSlugRes = await fetch(`${BASE_URL}/dictionary/does-not-exist-xyz-123`);
  const missingSlugBody = await missingSlugRes.text();
  if (
    missingSlugRes.status !== 404 &&
    !missingSlugBody.includes("NEXT_HTTP_ERROR_FALLBACK;404")
  ) {
    throw new Error(
      `Expected 404 or Next.js 404 fallback for /dictionary/does-not-exist-xyz-123, got ${missingSlugRes.status}`,
    );
  }

  console.log(
    `HTTP E2E check passed: 6 core routes + ${GLOSSARY_TERMS.length} dictionary pages + /glossary 301 redirect + 404 handling verified against ${BASE_URL}.`,
  );
}

main().catch((err) => {
  console.error("E2E HTTP check failed:", err);
  process.exit(1);
});
