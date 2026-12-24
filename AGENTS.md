# AGENTS.md — Codex engineering instructions

## Mission
Build and maintain the **offline-first Astro B2B industrial machinery website** described in `WEB_CODING_PRD.md`. This repository is for Mulan Industries' China-to-global B2B machinery export experiment.

## Current phase boundary — STRICT
- **Phase 1 only:** local website, Markdown CMS, static build, SEO scaffolding, RFQ demo, tests and documentation.
- **DO NOT** create GitHub remote repositories, push commits, configure Cloudflare, use production secrets, buy domains, deploy, call production APIs, or claim a live inquiry was sent.
- **Approved GitHub Pages exception:** The user authorized using the existing public repository `zoudeyi-347/Window_Industrial_Trade` to publish the static site. This permits pushing the Pages changes to `main`, enabling Pages with GitHub Actions, and verifying the deployment. Other Phase 1 restrictions still apply.
- Other future GitHub/Cloudflare work belongs in `docs/FUTURE_GITHUB_CLOUDFLARE.md` only.

## Non-negotiable rules
1. Astro + TypeScript + Tailwind; static-first; minimize JavaScript shipped to clients.
2. One product = one `.md` file in `src/content/products/`, with YAML frontmatter and Markdown body.
3. Use Astro Content Collections and Zod schemas; published content validation stricter than drafts.
4. One shared product template. Never create hand-coded product-specific pages.
5. No fabricated specifications, prices, certifications, testimonials, factory ownership, case studies, shipping promises or contact details.
6. Do not expose private supplier costs, margins or personal data in public files.
7. Never make demo RFQ submission appear delivered; no real leads in logs or localStorage.
8. Reuse consistent design tokens; accessible, mobile-first, semantic HTML.
9. Every published page needs unique SEO metadata, canonical, sensible heading structure and internal links.
10. No unnecessary frameworks, database or third-party APIs for offline browsing.
11. Prefer stable slugs, immutable product IDs, deterministic featured items.
12. Do not overwrite human-maintained content in import scripts without explicit opt-in.

## Working style
- Read PRD and existing files before editing.
- Start by reporting a short implementation plan and assumptions; then implement in milestones.
- Use focused modules, clear naming, type-safe functions and tests.
- After each milestone run applicable `npm run check`, `npm run test`, `npm run build`, `npm run validate:content`.
- Fix failures rather than hiding errors. Report exact unrun checks and why.
- Ask only for information that is truly blocking. Use neutral placeholders otherwise.
- Document any deliberate deviation from PRD in `docs/DECISIONS.md`.

## Data management
- Products: `src/content/products/*.md`.
- Categories: `src/content/categories/*.md`.
- Blog/solutions: Markdown collections.
- Site config: `src/data/*.yaml`.
- Images: `public/images/products/<product-id>/` with appropriate alt text.
- Draft/review/archived products excluded from public routes, sitemap and search.

## Definition of done
- `npm ci`, `npm run dev`, `npm run check`, `npm run test`, `npm run build`, `npm run validate:content` work as documented.
- Product addition/edit requires no page template code changes.
- Offline RFQ clearly reports local validation only.
- No missing-image broken UI, false company claims, exposed secrets or unreviewed sample product publication.
- Complete README and operating documentation.
