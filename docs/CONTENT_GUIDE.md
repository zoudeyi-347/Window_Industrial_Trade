# Editing the catalog

Copy the sample saw Markdown file to a new file under `src/content/products/`. Give it a new immutable productId, stable lower-kebab slug and existing categoryId. Work in draft. Review records can be shared with editors in source. Published records appear in the directory, category, product selector and search after rebuilding. Archived records leave those surfaces.

Use a factual name and summary. Place overview, features, suitability, FAQs and reviewed service notes in the Markdown body. Use H2 and H3 under the generated H1. Keep internal notes, personal details, costs and supplier records outside the repository. Record photo rights and sourcing evidence privately.

Before publication:

1. Confirm the category is published and review the equipment-specific copy.
2. Resize and compress licensed photos before placing them in `public/images/products/<productId>/`. Prefer WebP or AVIF. All files under public are copied to the build, including unused assets. Keep unapproved images outside public.
3. Add images with local src, descriptive alt and exactly one isPrimary set to true. Add verifiedAt and updatedAt as quoted ISO dates.
4. Provide seo.title and seo.description. Set seo.noindex according to editorial intent. Phase 1 applies a sitewide preview noindex.
5. Enter only confirmed specifications with key, label, value, applicable unit and verified flag. Only verified rows render. Link relatedProductIds to existing products. Featured products sort by descending featuredWeight with stable ID ordering for ties.
6. Change status to published, rebuild, audit and inspect the page. Editing its Markdown body updates the shared template output on rebuild.

Category frontmatter uses categoryId, slug, name, summary, order, status, seo and updatedAt. Solution and blog entries use title, slug, summary, status, seo and updatedAt. Published category and article bodies render as Markdown.

## Importing a spreadsheet

Requires Python 3.11+ and PyYAML. XLSX also requires openpyxl. Install optional dependencies with `python3 -m pip install PyYAML openpyxl` in a local virtual environment. XLSX reads the first active worksheet. Use the field headings in tests/fixtures/catalog.csv or pass repeatable mappings such as `--map 'name=Equipment Name'`.

```sh
python3 scripts/import_catalog.py tests/fixtures/catalog.csv --dry-run
```

Review the per-row report before running on your own file without --dry-run. The importer creates drafts with exclusive file creation. Duplicate IDs/slugs, unknown categories and incomplete rows are skipped and produce a nonzero exit. Other valid rows can still be written. Inspect the report before retrying.

During a build, the media endpoint decodes published photos with Sharp, applies orientation and writes local WebP variants capped at 480 and 1280 pixels. Cards and galleries reference the generated variants. Invalid image bytes cause the build to fail. Original files remain available under their stable image paths.

## Offline catalog workflow

Edit Markdown → save → Astro rebuild → preview the product page. With `npm run dev` open the localhost link and go to `/products/<category-slug>/<product-slug>/`. For a static preview run `npm run build:demo` and serve `dist-demo/` locally.

The 80 original entries retain their immutable productId, originalEnglishName and stable slug. Use name for display edits. Select a subcategoryId from src/data/subcategories.yaml that belongs to the product's categoryId. Keep the separate ML-PVC-001 example outside the demo. The original-batch fixture checks source identity, classification and the ten initial merchandising priorities. Review intentional taxonomy or priority changes alongside that fixture.

Use draft, pending_supplier_verification and demoVisibility: true to opt into the local catalog. Keep images and specifications empty until evidence is available. The supplierReference and reviewNote fields are internal. Before publication set verificationStatus to supplier_verified, record verifiedAt and satisfy the photo, SEO and editorial requirements above. An archived or review record is excluded in either mode.
