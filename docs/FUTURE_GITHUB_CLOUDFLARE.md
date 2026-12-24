# Future implementation checklist

These steps require a separately authorized production phase.

## Repository and release workflow

- Confirm repository owner, visibility and approved remote URL. Review source, media rights and history for private data before the initial push.
- Protect the release branch. Require review for publication, stable ID or slug changes and sensitive configuration.
- Configure CI with pinned Node, npm ci, type check, tests, content validation, build and SEO audit. Keep preview environments noindex and separate from production data.
- Tag releases and retain the previous static asset bundle and Worker version.

## Hosting and search

- Use Workers Static Assets for the static dist and a Worker route for POST /api/rfq. Return the custom error document with HTTP 404 for unknown paths.
- Confirm the legal entity, approved contacts, canonical domain, privacy terms and approved products. Configure production PUBLIC_SITE_URL. Verify domain ownership, DNS, HTTPS, host redirects, trailing slash redirects and slug migration rules.
- Set immutable caching for fingerprinted assets and revalidation for HTML, sitemap and robots. Keep previews excluded from indexing. Enable indexing only for approved pages and honor record-level noindex in the production sitemap.
- Validate structured data, mobile accessibility, performance and canonical links on staging. Verify GSC and Bing ownership, submit the real-domain sitemap and monitor crawl errors and Core Web Vitals.

## Inquiry processing

- Replace the local transport with an asynchronous adapter. Define versioned request, response and error contracts. Verify product IDs, email, consent, size limits and required fields on the server.
- Configure separate staging and production secrets. Validate Turnstile tokens server-side and apply rate limits, origin checks and an idempotency key.
- Design D1 migrations for inquiries, consent timestamps, unique submission keys and notification attempts. Commit the inquiry and pending notification atomically. Return an accepted receipt only after persistence.
- Dispatch email through an approved provider with bounded retries, deduplication and a failed-delivery queue. Monitor failure counts without logging inquiry bodies or tokens.
- Set retention, access control, deletion and backup procedures. Test restore, duplicate submission, challenge failure, mail outage and recovery in staging.
- Obtain privacy and analytics approval before enabling measurement. Count a lead only after server acceptance. Test the complete flow with designated test recipients before releasing.
- Rehearse rollback to the previous static and Worker versions with compatible database migrations. Assign an incident owner, alerts and a procedure to suspend submissions during outages.

## GitHub Pages 静态托管

获准开启远端发布后，将现有仓库的 Pages 发布来源设为 GitHub Actions。对 `main` 的 PR 运行校验，推送到 `main` 或手动运行工作流会在校验通过后发布 `dist/`。页面保留 noindex，RFQ 仅执行浏览器本地校验。部署任务使用 GitHub Actions 内置权限，工作流无需配置 PAT。
