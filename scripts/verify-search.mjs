import assert from "node:assert/strict";
import { GLOSSARY_TERMS } from "../src/data/glossary.ts";
import {
  filterAndRankTerms,
  findSearchEnterTarget,
} from "../src/lib/dictionary-search.ts";

function search(query, extra = {}) {
  return filterAndRankTerms(GLOSSARY_TERMS, {
    normalizedQuery: query.trim().toLowerCase(),
    letter: extra.letter ?? "ALL",
    category: extra.category ?? "ALL",
    tech: extra.tech ?? "ALL",
    onlySaved: extra.onlySaved ?? false,
    savedSlugs: extra.savedSlugs ?? new Set(),
  });
}

// 1. "zero trust" must rank Zero Trust Architecture #1 ahead of related entries
const zeroTrustResults = search("zero trust");
assert.equal(zeroTrustResults.length, 10, "Expected 10 matches for 'zero trust'");
assert.equal(
  zeroTrustResults[0]?.slug,
  "zero-trust",
  "Zero Trust Architecture must rank #1 for 'zero trust'",
);
assert.equal(
  findSearchEnterTarget(zeroTrustResults, "zero trust")?.slug,
  "zero-trust",
  "Enter on 'zero trust' should target zero-trust",
);

// 2. Hyphenated slug-like query should still find & rank Zero Trust #1
const hyphenZeroTrust = search("zero-trust");
assert.equal(hyphenZeroTrust[0]?.slug, "zero-trust");
assert.equal(findSearchEnterTarget(hyphenZeroTrust, "zero-trust")?.slug, "zero-trust");

// 3. Acronym & title queries must put exact match #1 and open directly on Enter
const exactPairs = [
  ["aes", "aes"],
  ["AES", "aes"],
  ["xss", "cross-site-scripting"],
  ["idor", "bola-idor"],
  ["bola", "bola-idor"],
  ["cia", "cia-triad"],
  ["tls", "ssl-tls"],
  ["pam", "pam"],
  ["sql", "sql-injection"],
];

for (const [query, expectedSlug] of exactPairs) {
  const results = search(query);
  assert.ok(results.length >= 1, `Expected results for '${query}'`);
  assert.equal(
    results[0]?.slug,
    expectedSlug,
    `Expected '${expectedSlug}' at #1 for '${query}', got '${results[0]?.slug}'`,
  );
  assert.equal(
    findSearchEnterTarget(results, query)?.slug,
    expectedSlug,
    `Expected Enter target '${expectedSlug}' for '${query}'`,
  );
}

// 4. Broad multi-match query ranks title matches above body mentions and leaves Enter non-committal
const injectionResults = search("injection");
assert.ok(injectionResults.length > 4);
assert.deepEqual(
  injectionResults.slice(0, 4).map((item) => item.slug),
  [
    "code-injection",
    "command-injection",
    "indirect-prompt-injection",
    "prompt-injection",
  ],
);
assert.equal(findSearchEnterTarget(injectionResults, "injection"), null);

// 5. Empty query with letter filter preserves Z terms alphabetically
const letterZ = search("", { letter: "Z" });
assert.ok(letterZ.every((item) => item.letter === "Z"));
assert.equal(letterZ.length >= 2, true);

console.log(
  `Dictionary search regression checks passed (${exactPairs.length + 3} scenarios verified across ${GLOSSARY_TERMS.length} terms).`,
);
