# GEEKFUN Official Website

[![GEEKFUN open-source developer tools featuring SqlKit, DocKit, and Data Studio Agent](docs/public/og/geekfun-home-en-developer-tools.png)](https://www.geekfun.club/)

[![generate page site](https://github.com/geek-fun/geekfun-site/actions/workflows/page-site.yml/badge.svg)](https://github.com/geek-fun/geekfun-site/actions/workflows/page-site.yml)

**[GEEKFUN](https://www.geekfun.club)** is a sustainable open-source community, building tools for developers who ship. Built in public, engineered for the long term.

This repository is the official website — a VitePress-powered marketing, documentation, and content site for the community and its open-source products.

## Products

| Product | Description |
|---------|-------------|
| **[DocKit](https://www.geekfun.club/products/dockit/)** | AI-native NoSQL GUI — write queries in natural language, manage MongoDB, Elasticsearch, OpenSearch, DynamoDB, and EasySearch. Agentic Data Studio for natural language database interaction. |
| **[SqlKit](https://www.geekfun.club/products/sqlkit/)** | Open-source AI-powered SQL client for 68 databases — PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake, BigQuery, and more. Agentic Data Studio for natural language SQL. |
| **[ServerlessInsight](https://serverlessinsight.com/)** | Vendor-neutral serverless infrastructure platform for Alibaba Cloud, Tencent Cloud, and Volcengine |
| **[serverless-adapter](https://github.com/geek-fun/serverless-adapter)** | Serverless adapter for Express and Koa with automatic provider detection |
| **[jest-search](https://github.com/geek-fun/jest-search)** | Jest preset for search integration testing — boots local Elasticsearch, OpenSearch, and ZincSearch |
| **[AnyTerm](https://github.com/geek-fun/AnyTerm)** | SSH, SFTP, remote desktops and AI agent access on macOS, Windows and Linux |

## Local development

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Start the VitePress dev server:
   ```bash
   npm run docs:dev
   ```
3. Open the local site in your browser and verify changes.

## Build for production

Generate the static site output with:

```bash
npm run docs:build
```

Preview the built site locally with:

```bash
npm run docs:preview
```

## Project structure

- `docs/` — all site content, including English and Chinese pages
- `docs/.vitepress/` — VitePress configuration, theme customizations, and shared components
- `docs/public/` — static assets, redirects, headers, and robots configuration
- `.github/workflows/` — CI and deployment workflow definitions

## Publishing a blog post

Place the English post in `docs/blog/` and its Chinese counterpart in `docs/zh/blog/` under the same slug. Keep a single Markdown H1. The index, archive, and article header read the post’s frontmatter.

- Set `title`, `description`, a publication `date` in `YYYY-MM-DD` format, and a list of localized `tags`.
- Add a 1200 × 675 cover and a 320 × 180 thumbnail under `docs/public/blog/covers/`. Set `cover.src`, `cover.thumbnail`, and a localized `cover.alt` on the post. Asset URLs start with `/blog/covers/`.
- Use `cardTitle` or `summary` when the post needs a shorter preview. Set `featured: true` on the story to feature in each language. The latest post is featured by default.

## Deployment

GitHub Actions builds the VitePress site and publishes the generated `dist/` output to Cloudflare Pages.

See [legacy URL redirects](CLOUDFLARE_CONFIG.md) for the previous product addresses and their destinations.

### AnyTerm releases

Publish the stable AnyTerm release before building the site. The build reads the latest release from GitHub and verifies its version and six desktop installers, falling back to `ANYTERM_VERSION` in `docs/.vitepress/theme/version.ts` if the GitHub API is unreachable or rate-limited. The product page and download center share the verified links. Bump `ANYTERM_VERSION` and rebuild after publishing a new release.

The AnyTerm product pages and guides cover all six site languages. Screenshots and silent demos use the app’s English and Simplified Chinese interfaces with example hosts and simulated sessions. The two demo files share four 5.4-second chapters. Keep the chapter timing and mobile crops in sync when replacing them. Keep them free of real account, network and credential data.

The AnyTerm page, product menu and social image descriptions share the localized headlines in `docs/.vitepress/anyterm-slogans.json`. Each pair joins without a separator, so keep spaces at line breaks where the language requires them. To refresh the six 1200 × 630 previews, build the site, run `npm run docs:preview` and run `node scripts/anyterm-social.mjs` in a second terminal with Playwright Chromium installed. Pass the local preview URL as the first argument if the port differs from 4173. Check the CJK fonts and line breaks, then rebuild to include the new images.

## Measuring installer clicks

The download page sends `installer_click` when someone clicks an installer link or activates it with the keyboard. Selecting a different package doesn't trigger the event. A click tells you someone intended to download the app. You'll need separate evidence to confirm that the transfer finished or the app was installed.

Each event includes `product`, `os`, `package_format`, `release_version`, `site_language` and `source_path`. For visitors who came from another page on this site, the source is the previous path without its query string or fragment. Direct visits and external referrals use fixed labels.

In GA4, filter by the production hostname and count only `installer_click`. Adding the automatic `click` or `file_download` events can double-count a single action.

## Contributing

When updating the site, prefer small focused changes and always run `npm run docs:build` before opening a PR.

## License

Apache-2.0
