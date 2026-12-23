# Offline QA

Run the README commands in order. Check syncs Astro types and runs TypeScript over the TS sources. Build compiles Astro templates. Content validation performs a separate build under .validation so reference checks and generated routes run together. The SEO audit consumes the most recent dist.

The publication test copies sources into a temporary directory, links the installed packages and creates a synthetic DEMO image and product there. It rebuilds through edits and status changes, checks public routes, listing/search markup, RFQ link and sitemap, and expects invalid schemas and duplicate identities to fail. RFQ tests exercise the pure local transport.

For manual browser regression testing, visit home, directory, a category, both editorial sections, contact and RFQ at 320, 375, 768 and 1440 pixels. Check overflow, text zoom, image loading, menu disclosure and visible focus. Tab from the skip link into the main content. Verify that form labels focus their controls. Submit invalid inputs and then fictional valid inputs. Confirm the local-only message, no request in the network panel and no persistent lead data. With JavaScript disabled, browsing works and the demo form is disabled.

After withdrawing a product, rebuild and check its former URL, category, search, RFQ selector and sitemap. Use a fresh dist when comparing releases.

## Phase 1 verification record

The baseline build generated 14 HTML pages. The audit verified all 14 and 11 sitemap entries. Chrome rendered the compiled pages with their local CSS at all four widths (56 checks) without horizontal overflow. The local RFQ confirmation appeared after submitting fictional valid fields, and Tab reached the visible skip link. CSV and XLSX imports completed in dry-run mode under Python 3.12.

The development server reached content sync but this workspace denied binding to 127.0.0.1:4321 with EPERM. Browser smoke checks used the compiled markup and styles in Chrome. Dev-server HTTP and hot reload still require a workstation that permits a loopback listener.

## Original catalog integration

The catalog contains 81 Markdown files. The demo includes 16 PVC/UPVC, 19 aluminum and 45 glass entries across 15 subcategories. The separate ML-PVC-001 example stays hidden. The public artifact has 14 HTML pages and 11 sitemap entries. The demo has 94 pages and no sitemap.

The artifact audits checked internal links and metadata, every visible detail route, homepage priority order, category membership, related product order and RFQ selector options. The public output contains none of the 80 draft IDs. Neither artifact exposes the internal supplier reference. Unknown catalog modes and a non-loopback demo site origin were rejected.

Chrome exercised the compiled home, directory, glass grinder detail and RFQ pages at 375, 768 and 1440 px. All twelve viewport checks passed without horizontal overflow, and the four pages produced no console errors. A glass edging deep link selected ten products, the 45° query narrowed it to one, an unmatched query showed the empty state and reset restored 80. Tab focused the visible skip link. The RFQ selected MLN-GLS-EDG-009 from the URL and confirmed local validation only.

This sandbox denied local socket creation. Browser checks opened temporary file copies with local stylesheet and icon paths resolved to the compiled assets. Dev-server HTTP and hot reload could not be exercised here.

Supplier review remains open for approved photographs, technical specifications, the exact designation of MLN-PVC-MIL-001 and the classification of MLN-GLS-GRD-005.
