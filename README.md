# Mulan Industries machinery directory

A local, English-language industrial sourcing catalog built with Astro, TypeScript and Tailwind. Three machinery groups and two buyer guides are available immediately. Local demo mode adds 80 pending-verification equipment records. The separate sample saw stays hidden. The quote form validates fictional inquiries entirely in the browser.

## Run locally

Use Node 24 LTS (tested with 24.13), npm 11 and Python 3.11+. From the repository root:

```sh
npm ci
npm run dev
```

Open the localhost address printed by Astro. A first installation requires the packages in your npm cache or access to the npm registry. With a primed cache, use `npm ci --offline`. After installation, browsing and static builds use local dependencies and assets.

```sh
npm run check
npm run test
npm run validate:content
npm run build
npm run audit:seo
npm run build:demo
npm run audit:demo
```

Content validation and artifact audits require PyYAML. The public build writes `dist/`. The local demo writes `dist-demo/` and omits the sitemap. To browse that exact output, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and visit localhost on port 8000. This simple preview server serves the custom error page directly at `/404.html`.

## Repository map

```text
src/
  content/{products,categories,solutions,blog}/   Markdown CMS
  content.config.ts                              Collection schemas
  data/                                          Site and navigation YAML
  pages/                                         Static routes and shared detail templates
  components/                                    Page layout, graphics and catalog cards
  lib/                                           Catalog, editorial and RFQ logic
  styles/                                        Tailwind entry and design tokens
public/                                          Local images, favicon and robots policy
scripts/                                         Import and generated-site audit
tests/                                           Publication lifecycle and RFQ checks
docs/                                            Operating guides and future checklist
```

Start with [content editing](docs/CONTENT_GUIDE.md), [offline QA](docs/OFFLINE_QA.md) and [operations](docs/OPERATIONS.md). See [SEO](docs/SEO_GUIDE.md), [decisions](docs/DECISIONS.md) and the [future implementation checklist](docs/FUTURE_GITHUB_CLOUDFLARE.md) for release planning.

# Window_Industrial_Trade
