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
| **[AnyTerm](https://github.com/geek-fun/AnyTerm)** | Lightweight SSH client and terminal for Mac, Windows, and Linux |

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

See [legacy URL checks](CLOUDFLARE_CONFIG.md) for the public redirect test.

## Measuring installer clicks

The download page sends `installer_click` when someone clicks an installer link or activates it with the keyboard. Selecting a different package doesn't trigger the event. A click tells you someone intended to download the app. You'll need separate evidence to confirm that the transfer finished or the app was installed.

Each event includes `product`, `os`, `package_format`, `release_version`, `site_language` and `source_path`. For visitors who came from another page on this site, the source is the previous path without its query string or fragment. Direct visits and external referrals use fixed labels.

Run `npm run docs:build` and `npm run test:downloads` before publishing. The browser checks intercept analytics traffic and verify each installer against the published release. After publishing, verify a single event in GA4 DebugView, then mark `installer_click` as a key event and register the parameters needed as event-scoped dimensions. Exclude the automatic outbound and file download events when counting installer clicks.

For each article, count organic search sessions that started there and included a click on the relevant installer. Divide that count by all organic search sessions that started on the article. Compare periods of equal length with tracking active throughout. If you change the article and its tracking together, use the first period as a new baseline.

## Contributing

When updating the site, prefer small focused changes and always run `npm run docs:build` before opening a PR.

## License

Apache-2.0
