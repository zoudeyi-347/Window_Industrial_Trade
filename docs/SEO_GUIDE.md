# Local SEO

The shared layout emits canonical URLs, Open Graph, a Twitter summary card, page descriptions and JSON-LD. Breadcrumbs follow the catalog hierarchy. Product JSON-LD uses the reviewed name, description and images. The site uses English only.

The default origin is http://localhost:4321. PUBLIC_SITE_URL overrides the origin at build time. Keep the same environment when auditing. All Phase 1 pages request noindex, follow. Robots permits crawling so that directive is readable. The sitemap is a local route inventory for inspection. It omits the demo RFQ, privacy draft and error page. Search reads the visible product cards in each artifact. The offline demo includes opted-in drafts, omits Product structured data on pending records and generates no sitemap. Use npm run audit:demo to audit dist-demo.

Run npm run build and npm run audit:seo after editing. The audit checks links, local assets, heading count, descriptions, title uniqueness, canonicals, structured-data syntax, crawl reachability and sitemap membership. Inspect metadata wording, image licensing and claim accuracy manually.
