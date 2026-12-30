![Cyberwallah.in](public/logo-horizontal.png)

# Cyberwallah (`cyberwallah.in`)

Defensive cybersecurity learning hub built with Next.js (`output: "export"`) for **Cloudflare Pages**.

## Included Content
- **A–Z Cybersecurity & Networking Dictionary** (`249` terms across all `26` letters with filters, flashcards, exam traps, and dedicated `/glossary/[slug]` SEO pages)
- **OWASP Top 10 Guides:**
  - Web Applications (`2025` Edition — `A01`–`A10`)
  - API Security (`2023` Edition — `API1`–`API10`)
  - LLM & GenAI Applications (`2025` Edition — `LLM01`–`LLM10`)
  - Mobile Applications (`2024` Edition — `M1`–`M10`)
- **Visual Diagrams** (`16` core security & networking workflows) and **Learning Roadmap**
- **Student Feedback Form** powered client-side via Web3Forms

## Local Development & Verification

```bash
npm install
npm run dev
```

Build and preview the static Cloudflare Pages export (`out/`):

```bash
npm run build
npm run start
```

Verify glossary integrity & static HTTP routes:

```bash
npx tsc --noEmit
node --experimental-strip-types scripts/verify-glossary.mjs
npm run lint
node --experimental-strip-types scripts/e2e-http-check.mjs
```

## Cloudflare Pages Deployment Settings
- **Framework preset:** Next.js (Static HTML Export) — or `None`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- Security & cache edge headers are configured via [`public/_headers`](public/_headers).
