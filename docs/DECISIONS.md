# Phase 1 decisions

The complete offline toolchain available here uses Astro 7.4.14, Tailwind 4's Vite plugin, glob loaders and astro/zod. The type check uses Astro sync plus TypeScript. Astro templates are compiled by the static build. Generic page shells and collection routes keep the component count small.

The catalog starts with three editorial category guides and no approved products. The home graphic is an original schematic of a profile cross-section. Only isolated test fixtures exercise a published product. The approved catalog integration adds an explicit local demo mode for opted-in drafts. Public builds select only supplier-verified published records. The original sample draft remains independent.

The local origin is used for canonical and sitemap inspection. Every page is marked noindex during this phase. Images are prepared before ingestion and served locally. Image rights and commercial accuracy require human review. The RFQ transport is synchronous and in-memory. A real integration will require asynchronous delivery semantics.

The local design uses a forest-green and lime palette for the machinery directory. Navigation uses native details on small screens. Search filters static product cards, keeping the directory usable without client rendering.

## GitHub Pages 托管

按本次需求准备使用现有 GitHub 仓库的 GitHub Actions 发布静态站点。用户已明确批准启用 Pages 并推送发布工作流，作为原 PRD 离线阶段的托管例外。部署构建使用 `PUBLIC_SITE_URL` 的仓库子路径，保留现有 noindex 和浏览器本地 RFQ 校验。
