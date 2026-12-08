import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Lightweight standalone validator importing TypeScript data via Node 24 native type-stripping
import { ALPHABET, GLOSSARY_TERMS, TECH_TAGS } from "../src/data/glossary.ts";
import { DIAGRAMS } from "../src/data/diagrams.ts";
import { OWASP_TRACKS } from "../src/data/owasp.ts";
import { OWASP_API_2023_RISKS } from "../src/data/owasp-api-2023.ts";
import { OWASP_LLM_2025_RISKS } from "../src/data/owasp-llm-2025.ts";
import { OWASP_MOBILE_2024_RISKS } from "../src/data/owasp-mobile-2024.ts";
import { OWASP_WEB_2025_RISKS } from "../src/data/owasp-web-2025.ts";
import { OWASP_CICD_RISKS } from "../src/data/owasp-cicd.ts";
import { OWASP_DOCKER_CONTROLS } from "../src/data/owasp-docker.ts";
import { SECURITY_STANDARDS } from "../src/data/standards.ts";
import { CYBER_CASES } from "../src/data/cases.ts";

const errors = [];
const slugs = new Set();
const letterCoverage = new Map();

for (const letter of ALPHABET) {
  letterCoverage.set(letter, 0);
}

for (const item of GLOSSARY_TERMS) {
  if (slugs.has(item.slug)) {
    errors.push(`Duplicate slug: ${item.slug}`);
  }
  slugs.add(item.slug);

  letterCoverage.set(item.letter, (letterCoverage.get(item.letter) ?? 0) + 1);

  if (!item.plainEnglish || item.plainEnglish.length < 20) {
    errors.push(`Missing/short plainEnglish on ${item.slug}`);
  }
  if (!item.technicalDefinition || item.technicalDefinition.length < 20) {
    errors.push(`Missing/short technicalDefinition on ${item.slug}`);
  }
  if (!item.realWorldExample || item.realWorldExample.length < 20) {
    errors.push(`Missing/short realWorldExample on ${item.slug}`);
  }
  if (!item.realWorldUseCase || item.realWorldUseCase.length < 20) {
    errors.push(`Missing/short realWorldUseCase on ${item.slug}`);
  }
  if (!item.examTip || item.examTip.length < 15) {
    errors.push(`Missing/short examTip on ${item.slug}`);
  }
  if (item.term[0]?.toUpperCase() !== item.letter) {
    errors.push(`Term "${item.term}" does not start with its letter "${item.letter}"`);
  }
  if (item.diagramId && !(item.diagramId in DIAGRAMS)) {
    errors.push(`Invalid diagramId "${item.diagramId}" on ${item.slug}`);
  }
}

for (const item of GLOSSARY_TERMS) {
  for (const rel of item.relatedSlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedSlug "${rel}" in ${item.slug}`);
    }
  }
}

for (const [letter, count] of letterCoverage.entries()) {
  if (count === 0) {
    errors.push(`Missing coverage for letter ${letter}`);
  }
}

for (const tech of TECH_TAGS) {
  const count = GLOSSARY_TERMS.filter((t) => t.techTags?.includes(tech)).length;
  if (count === 0) {
    errors.push(`Missing coverage for tech tag ${tech}`);
  }
}

for (const track of OWASP_TRACKS) {
  if (track.items.length !== 10) {
    errors.push(`OWASP track "${track.id}" has ${track.items.length} items instead of 10`);
  }
  for (const item of track.items) {
    if (!slugs.has(item.termSlug)) {
      errors.push(`OWASP item "${track.id} #${item.number}" maps to unknown slug "${item.termSlug}"`);
    }
  }
}

if (OWASP_WEB_2025_RISKS.length !== 10) {
  errors.push(`OWASP_WEB_2025_RISKS has ${OWASP_WEB_2025_RISKS.length} risks instead of 10`);
}
const webCodes = new Set();
for (const risk of OWASP_WEB_2025_RISKS) {
  if (webCodes.has(risk.code)) {
    errors.push(`Duplicate OWASP Web 2025 code: ${risk.code}`);
  }
  webCodes.add(risk.code);
  for (const rel of risk.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP Web 2025 ${risk.code}`);
    }
  }
}

if (OWASP_LLM_2025_RISKS.length !== 10) {
  errors.push(`OWASP_LLM_2025_RISKS has ${OWASP_LLM_2025_RISKS.length} risks instead of 10`);
}
const llmCodes = new Set();
for (const risk of OWASP_LLM_2025_RISKS) {
  if (llmCodes.has(risk.code)) {
    errors.push(`Duplicate OWASP LLM 2025 code: ${risk.code}`);
  }
  llmCodes.add(risk.code);
  for (const rel of risk.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP LLM 2025 ${risk.code}`);
    }
  }
}

if (OWASP_API_2023_RISKS.length !== 10) {
  errors.push(`OWASP_API_2023_RISKS has ${OWASP_API_2023_RISKS.length} risks instead of 10`);
}
const apiCodes = new Set();
for (const risk of OWASP_API_2023_RISKS) {
  if (apiCodes.has(risk.code)) {
    errors.push(`Duplicate OWASP API 2023 code: ${risk.code}`);
  }
  apiCodes.add(risk.code);
  for (const rel of risk.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP API 2023 ${risk.code}`);
    }
  }
}

if (OWASP_MOBILE_2024_RISKS.length !== 10) {
  errors.push(`OWASP_MOBILE_2024_RISKS has ${OWASP_MOBILE_2024_RISKS.length} risks instead of 10`);
}
const mobileCodes = new Set();
for (const risk of OWASP_MOBILE_2024_RISKS) {
  if (mobileCodes.has(risk.code)) {
    errors.push(`Duplicate OWASP Mobile 2024 code: ${risk.code}`);
  }
  mobileCodes.add(risk.code);
  for (const rel of risk.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP Mobile 2024 ${risk.code}`);
    }
  }
}

if (OWASP_CICD_RISKS.length !== 10) {
  errors.push(`OWASP_CICD_RISKS has ${OWASP_CICD_RISKS.length} risks instead of 10`);
}
const cicdCodes = new Set();
for (const risk of OWASP_CICD_RISKS) {
  if (cicdCodes.has(risk.code)) {
    errors.push(`Duplicate OWASP CI/CD code: ${risk.code}`);
  }
  cicdCodes.add(risk.code);
  for (const rel of risk.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP CI/CD ${risk.code}`);
    }
  }
}

if (OWASP_DOCKER_CONTROLS.length !== 10) {
  errors.push(`OWASP_DOCKER_CONTROLS has ${OWASP_DOCKER_CONTROLS.length} controls instead of 10`);
}
const dockerCodes = new Set();
for (const control of OWASP_DOCKER_CONTROLS) {
  if (dockerCodes.has(control.code)) {
    errors.push(`Duplicate OWASP Docker code: ${control.code}`);
  }
  dockerCodes.add(control.code);
  for (const rel of control.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on OWASP Docker ${control.code}`);
    }
  }
}

const standardSlugs = new Set();
for (const standard of SECURITY_STANDARDS) {
  if (standardSlugs.has(standard.slug)) {
    errors.push(`Duplicate security standard slug: ${standard.slug}`);
  }
  standardSlugs.add(standard.slug);
  if (standard.readinessChecklist.length < 4) {
    errors.push(`Security standard ${standard.slug} needs at least 4 checklist steps`);
  }
  for (const rel of standard.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on security standard ${standard.slug}`);
    }
  }
}

const caseSlugs = new Set();
for (const item of CYBER_CASES) {
  if (caseSlugs.has(item.slug)) {
    errors.push(`Duplicate cyber case slug: ${item.slug}`);
  }
  caseSlugs.add(item.slug);
  if (!standardSlugs.has(item.standardSlug)) {
    errors.push(`Broken standardSlug "${item.standardSlug}" on cyber case ${item.slug}`);
  }
  for (const rel of item.relatedGlossarySlugs) {
    if (!slugs.has(rel)) {
      errors.push(`Broken relatedGlossarySlug "${rel}" on cyber case ${item.slug}`);
    }
  }
}

const pkg = JSON.parse(readFileSync(resolve(process.cwd(), "package.json"), "utf8"));
const redirectsFile = readFileSync(resolve(process.cwd(), "public/_redirects"), "utf8");
if (!redirectsFile.includes("/glossary/* /dictionary/:splat 301")) {
  errors.push("Missing /glossary/* /dictionary/:splat 301 rule in public/_redirects");
}

if (errors.length > 0) {
  console.error("Glossary validation failed:");
  for (const err of errors) console.error(" -", err);
  process.exit(1);
}

console.log(
  `Glossary verification passed: ${GLOSSARY_TERMS.length} terms across all ${ALPHABET.length} letters (A–Z), ${Object.keys(DIAGRAMS).length} diagrams, Next.js ${pkg.dependencies.next}, React ${pkg.dependencies.react}.`,
);
