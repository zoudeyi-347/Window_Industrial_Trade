# Mulan Industries B2B Export Website — Offline Web Coding PRD

**Version:** 1.0  
**Phase:** Phase 1 — Offline development only  
**Date:** 2026-12-23  
**Primary language:** English (website), Chinese (engineering documentation allowed)  
**Implementation:** Codex + Astro + TypeScript + Tailwind CSS + Markdown Content Collections

## 1. Project purpose and business context

Build a professional English-first B2B corporate/product website for a China-based window, door and glass processing machinery sourcing/export business (working brand: **Mulan Industries**). The site is designed to attract overseas factory buyers, machinery distributors, importers and project procurement teams and convert visits into qualified RFQ (Request for Quotation) leads.

**Truthfulness rule:** The business may be a trader, sourcing service or supplier network; do not claim factory ownership, certifications, warranties, years of experience, shipment statistics, customer testimonials, pricing, manufacturing capacity or specific equipment parameters unless supplied and verified. Use clearly labeled placeholders or omit claims.

**Scope boundary:** This phase runs fully on a local machine. No GitHub remote operations, Cloudflare account access, live DNS, production email, D1 database, real analytics accounts, or production deployment. Prepare documentation and interfaces for later phases, but do not execute them.

## 2. Product principles

1. **Content-driven:** One product = one Markdown file in `src/content/products/`. Structured metadata in YAML frontmatter; detailed copy in Markdown body.
2. **Template-driven:** All product pages reuse one `ProductLayout.astro`; category and article pages similarly reuse templates. No per-product hand-coded pages.
3. **Static-first:** Astro generates production-ready static HTML. No mandatory backend or database for catalog browsing.
4. **SEO-first:** Each published page has valid metadata, canonical URL, headings, internal links and sitemap support.
5. **Offline-first:** All critical browsing, catalog filtering and RFQ demo functionality work locally without network APIs.
6. **No fabricated facts:** All sample product content is illustrative, labeled unverified and excluded from public publication until approved.
7. **Maintainability:** Clear types, schemas, tests, docs and small reusable components; avoid unnecessary dependencies.
8. **Accessibility & responsive design:** Keyboard navigation, visible focus, form labels, semantic HTML, accessible contrast, responsive product tables.

## 3. Scope matrix

| Capability | Phase 1 Offline | Phase 2 GitHub | Phase 3 Cloudflare/Production |
|---|---|---|---|
| Astro + Tailwind website | Implement | Maintain | Deploy |
| Markdown product CMS | Implement | Commit/version | Publish |
| Categories and product pages | Implement | Version | Publish |
| Solutions/blog/about/contact | Implement | Version | Publish |
| Product search/filter | Local client-side or static index | Maintain | Publish |
| SEO meta/schema/sitemap | Implement and test | CI checks | Real domain, GSC |
| RFQ form | UI, validation, local demo mode | CI tests | Secure Worker API, Turnstile, D1, email |
| Product image pipeline | Local assets + optimization | Version/LFS decision | CDN/cache |
| Analytics | Typed event interface + no-op/local debug | Config review | GA4/GSC and consent |
| CI/CD | Document only | Implement | Connect deployment |
| GitHub remote/push | **Do not do** | Implement | Maintain |
| Cloudflare Worker/D1 | Interface/spec only | Optional code | Implement & provision |
| Custom domain/HTTPS | Document only | N/A | Configure |

## 4. Target customers and conversion

- **Buyers:** window/door manufacturers, glass processing factories, distributors, equipment importers, technical purchasing managers.
- **Main conversion:** RFQ with product context.
- **Secondary conversions:** email click, WhatsApp click (only if real contact supplied), catalog PDF download (only if real file supplied).
- **Primary markets:** not preselected; do not assume target countries or shipping promises. Architecture should support localization later.

## 5. Site map and routes

Required pages:

- `/` — homepage: hero, 3 major machinery groups, featured products, value propositions (only verified), application links, RFQ CTA.
- `/products/` — product directory: category navigation, search, filtering, cards, empty state.
- `/products/[category]/` — category landing page: description, products, FAQs and internal links.
- `/products/[category]/[slug]/` — product detail: gallery, verified specs, applications, optional configurations, body content, related products, RFQ CTA, breadcrumb.
- `/solutions/` — solutions listing and at least one example solution template; do not fabricate case studies.
- `/blog/` — article listing and Markdown article template; include editorial placeholders, not invented performance claims.
- `/about/` — business positioning and contact, with neutral truthful copy.
- `/contact/` — contact methods with placeholders until confirmed.
- `/request-quote/` — RFQ page, optionally prefilled from product link.
- `/privacy-policy/` — clearly marked draft requiring legal review.
- `/404` — helpful not-found page.

Optional if time: `/faq/`, `/downloads/` (only real downloadable files), `/search/`.

**URL conventions:** lowercase kebab-case; trailing slash consistently configured; immutable `productId`; avoid changing published slugs without a future redirects map. Generate only `status: published` content pages. Draft/review/archived content must not appear in public listings, sitemap or search index.

## 6. Visual design system

- Positioning: credible, modern industrial B2B; clean and technical, not flashy.
- Suggested palette: navy `#14263D`, blue `#2563EB`, white `#FFFFFF`, neutral `#F3F6FA`, amber accent `#F59E0B` (sparingly).
- Define tokens for colors, type scale, spacing, radius, shadows and max-width; no arbitrary style drift.
- Use system font or locally bundled permissively licensed font; do not depend on Google Fonts network access.
- Desktop/mobile: 320px minimum viewport; mobile nav; responsive gallery and tables; no horizontal overflow.
- Avoid hero carousels, heavy animation, unnecessary hydration and remote third-party UI dependencies.
- Image behavior: preserve aspect ratio, responsive sizes, lazy load below-fold images, useful alt text. Do not use random internet images or pretend stock photos are real factories.
- Components: Header, Footer, MobileNav, Breadcrumbs, ProductCard, ProductGrid, ProductGallery, SpecificationTable, CategoryCard, CTASection, FAQAccordion, RFQForm, SEOHead, StructuredData, EmptyState.

## 7. Content architecture and Markdown contract

### 7.1 Directory structure

```text
src/
  content/
    products/             # one .md per product
    categories/           # one .md per category
    solutions/            # one .md per solution
    blog/                 # one .md per article
  content.config.ts       # Astro Content Collections + Zod
  data/
    site.yaml
    navigation.yaml
    featured.yaml         # optional merchandising overrides
  components/
  layouts/
  pages/
  lib/
  styles/
public/
  images/products/<product-id>/
  images/brand/
  documents/
scripts/
tests/
docs/
```

### 7.2 Product frontmatter schema

Required:
- `productId`: immutable unique string, e.g. `ML-PVC-001`
- `slug`: unique lower-kebab-case string
- `categoryId`: must reference an existing category
- `name`: English product name
- `status`: `draft | review | published | archived`
- `summary`: short factual description
- `images`: array of `{src, alt, isPrimary}`; published products must have a real licensed primary image
- `specifications`: array of `{key, label, value, unit?, verified}`; no invented values
- `seo`: `{title?, description?, noindex?}`
- `updatedAt`: ISO date

Optional:
- `model`, `applications`, `customizationOptions`, `documents`, `relatedProductIds`, `featured`, `featuredWeight`, `verifiedAt`, `reviewedBy`, `sourceReference` (internal non-sensitive identifier only).

Rules:
- Product Markdown body contains overview, features, applications, FAQ, and verified service notes.
- No private supplier purchase prices, margins, personal contact details or confidential contracts in public content.
- Published product validation is stricter than draft validation.
- Dates are metadata, not proof of review; keep separate `verifiedAt`.
- All product specs must have explicit units where applicable; missing values display as 'Contact us for specifications' or are omitted.
- Validate all image paths and product/category references at build time.
- Allow controlled custom ordering and featured selection, but default recommendation must be deterministic, relevant and stable per build.

### 7.3 Example draft product

Create `src/content/products/pvc-double-head-cutting-saw.md`:

```md
---
productId: "ML-PVC-001"
slug: "pvc-double-head-cutting-saw"
categoryId: "pvc-window-machinery"
name: "PVC Double Head Cutting Saw"
status: "draft"
summary: "Equipment category example for PVC profile cutting; technical details pending verification."
model: null
images: []
specifications: []
applications:
  - "PVC window profile processing"
featured: false
featuredWeight: 0
seo:
  title: "PVC Double Head Cutting Saw | Mulan Industries"
  description: "Learn about PVC profile cutting machinery and request verified specifications."
  noindex: true
updatedAt: "2026-12-23"
verifiedAt: null
---

## Product Overview

Draft content awaiting supplier confirmation.

## Applications

PVC window profile processing (confirm machine-specific suitability before publication).
```

This is a **draft**. Do not publish it by silently inventing images/specifications. For offline UI demonstrations, use clearly labeled **demo fixtures** or placeholder cards, not indexed fake products. Provide a `DEMO_MODE` flag if needed; document that production builds must disable it.

### 7.4 Categories and articles

- Categories: `categoryId`, `slug`, `name`, `summary`, `status`, `seo`, `order`.
- Blog: `title`, `slug`, `summary`, `status`, `publishedAt?`, `updatedAt`, `author?`, `seo`, `tags`, `coverImage?`.
- Site YAML: working brand, legal business name (optional), contact fields (nullable), locale, social links, public site URL configuration.
- Do not publish empty contact channels or placeholder telephone numbers.

### 7.5 Import/export

Provide `scripts/import_catalog.py` (Python 3.11+) that accepts a user-supplied CSV/XLSX, maps column names, normalizes IDs/slugs, flags duplicates, writes **draft** Markdown, and outputs a review report. Never overwrite human-edited content by default. `--dry-run` must be supported. XLSX dependency may use `openpyxl` with documented installation; input spreadsheet is not yet available, so use a small synthetic fixture.

## 8. Product page template and content UX

A product page should include:
1. Breadcrumb and category context.
2. H1 product name, optional verified model and concise factual summary.
3. Primary image and thumbnails; safe fallback when images unavailable in demo mode.
4. Above-the-fold `Request a Quote` CTA.
5. Verified technical specifications (responsive accessible table).
6. Applications and optional configurations.
7. Markdown body content and FAQs.
8. Related products: same category first, explicit related IDs override, deterministic selection.
9. Product-specific RFQ CTA prepopulating `productId` and product name.
10. Metadata, canonical, breadcrumb schema; Product schema only with truthful fields and no invented offers/reviews.

For product cards: image, name, category, short summary, `View Details`, `Request Quote` where appropriate. Do not display fictional prices.

## 9. SEO implementation

- Implement reusable `SEOHead.astro` accepting title, description, canonical, noindex, og image and page type.
- `site` configured from environment (`PUBLIC_SITE_URL`) with documented production override; local builds should not claim an actual live domain. Use `https://example.com` only as explicitly documented placeholder in examples, not as a claim of launch.
- Configure `@astrojs/sitemap` for production builds; only public published routes included.
- Consistent trailing slash, absolute canonical, Open Graph/Twitter cards, favicon, valid semantic headings, descriptive alt text.
- `robots.txt`: production policy documented; previews/demos excluded from indexing. Do not block robots while expecting them to read `noindex`.
- JSON-LD: `Organization` with only verified company facts; `BreadcrumbList`; `Product` with name, image, description, brand only when verified. No fabricated `Offer`, price, stock, rating, reviews, awards, certification.
- Category pages have distinct helpful copy; avoid duplicated thin content.
- Sitemap, link integrity, duplicate title/slug, orphan pages and broken images checked by scripts/tests.
- Language architecture ready for future `hreflang`; do not output nonexistent language variants.
- Set up SEO guide for later GSC/Bing Webmaster verification, structured data testing, real-domain sitemap submission, Core Web Vitals tracking.

## 10. RFQ: offline implementation and production interface

### Phase 1 (implement)

- Form fields: name, company, email, country, productId (optional), quantity (optional), message, consent checkbox.
- Validate client-side and via a **local demo handler** or pure shared validation module; clearly label demo mode.
- On submit, show an accurate message such as `Demo only: inquiry validated locally; it has not been sent.`
- Do not store sensitive leads in browser localStorage by default. Do not log personal details to console.
- Provide sample fixture data for tests; no real buyer information.
- Preserve product context when navigating from product page to `/request-quote/?productId=...`.
- Define typed `RFQPayload`, `RFQResult`, `LeadStatus` and an `RFQTransport` interface for future backend implementation.
- Never show fake 'Successfully sent' confirmations in offline mode.

### Phase 3 (document only)

- Worker endpoint `POST /api/rfq` with server-side validation, Turnstile token verification, abuse protection, idempotency, D1 persistence, email notification with retries, error monitoring and retention/privacy controls.
- Do not implement actual production email/database credentials or network calls now.

## 11. Local search, featured products and analytics

- Product search: static published-product index, simple name/category keyword search; no external search service.
- Featured products: explicit featured flag and weight; optional deterministic rotation. Never randomize canonical product content, URLs or primary catalog ordering per page load.
- Analytics: typed events `view_item`, `select_item`, `view_item_list`, `generate_lead`, `download_catalog`, `click_email`; Phase 1 uses no-op or development-only logging **without personal data**. Never emit `generate_lead` for demo submission as a real conversion.

## 12. Testing and acceptance

Required scripts (adapt to chosen packages):

```bash
npm run dev
npm run check
npm run build
npm run test
npm run validate:content
npm run audit:seo
```

Required tests:
- Valid and invalid Markdown frontmatter; missing category, duplicate productId/slug.
- Draft/review/archived excluded from published pages, lists, search index and sitemap.
- Product/category route generation and internal links.
- SEO title, canonical, robots and structured data correctness.
- Responsive layout smoke tests at 375px, 768px and 1440px.
- RFQ form required fields, invalid email, consent, prefilled product context, offline-only success messaging.
- No console errors on core pages; keyboard navigation and focus visibility.
- Build does not require Cloudflare, GitHub or third-party runtime API keys.
- Missing/invalid image behavior is safe; published content validation fails when required real images are missing.

Acceptance criteria:
1. Fresh clone/copy installs via `npm ci` and starts with `npm run dev`.
2. `npm run build` produces static `dist/` without secrets or external service configuration.
3. Add one valid published `.md` product (with real local image) → automatically appears in listing, category and detail page after rebuild.
4. Edit product `.md` → rebuilt page reflects change, no template edits.
5. Change `status` from published to draft → disappears from public output and sitemap.
6. Homepage, products, categories, details, about, contact, RFQ, blog, solutions, privacy and 404 are functional and responsive.
7. No invented company or product claims; all demo content clearly labeled.
8. Documentation explains content updates, local QA, future deployment and rollback concept.

## 13. Proposed implementation order

**Milestone A — Foundation:** initialize Astro, Tailwind, TypeScript, design tokens, layout, nav, 404, README.  
**Milestone B — Content engine:** Astro collections/Zod, category/product Markdown, validation, demo fixtures, image conventions, importer.  
**Milestone C — Templates/pages:** home, catalog, category, product, solutions, blog, about, contact, privacy.  
**Milestone D — Conversion/SEO:** RFQ offline demo, product context, SEOHead, schema, sitemap, internal links.  
**Milestone E — Quality:** tests, accessibility, responsive QA, local performance, docs, final report.

At each milestone, run relevant checks and fix errors before moving on. Do not fabricate successful test results.

## 14. Deliverables

- Complete runnable Astro source code with lockfile.
- `src/content/products/` with clearly marked **draft** sample products and separate safe demo fixtures if needed.
- Reusable layouts/components and responsive pages.
- Content validation and Excel/CSV-to-Markdown import script.
- SEO utilities and audit scripts.
- RFQ offline demonstration with typed future API boundary.
- Tests and sample test fixtures.
- `README.md`, `AGENTS.md`, `docs/CONTENT_GUIDE.md`, `docs/SEO_GUIDE.md`, `docs/OFFLINE_QA.md`, `docs/FUTURE_GITHUB_CLOUDFLARE.md`, `docs/OPERATIONS.md`.
- `docs/DECISIONS.md` for architecture decisions and assumptions.
- Final implementation summary: files created, commands executed, test outcomes, unresolved issues, exact next steps.

## 15. Future phases — document, do not execute

### Phase 2 — GitHub version control

- Initialize/attach remote repository only after user provides approval and repository URL.
- Branch protection and pull requests; CI checks; content update PR workflow; release tagging; secrets handling.
- GitHub Actions to validate Markdown, run tests and build. Add preview build policy.

### Phase 3 — Cloudflare production

- Choose Workers Static Assets (or Pages if justified) and define one canonical deployment method.
- Configure real domain, DNS, HTTPS, redirects, cache headers and environment variables.
- Implement secure Worker RFQ API + Turnstile + D1 + email provider; backup/retention policy.
- Connect analytics and Search Console, verify robots/sitemap/canonical, test form end-to-end.
- Set production monitoring, rollback and incident response.

### Phase 4 — Growth and content operations

- Real product data ingestion, review/approval process, supplier verification, photo rights.
- SEO content calendar, internationalization based on market demand, conversion attribution and CRM.
- Regular link/content/SEO audits, RFQ funnel and lead quality review.

## 16. Open questions (do not block offline scaffold)

- Verified legal company name and brand use authorization.
- Logo, brand assets and real business contact details.
- Actual product Excel/catalog, equipment specs, photos and license rights.
- Whether business is trading company, sourcing agent or manufacturer.
- Target countries/languages and approved sales claims.
- Real privacy policy jurisdiction, data retention and CRM requirements.

Use neutral placeholders and documented assumptions until these are provided.
