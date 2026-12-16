---
title: "Elasticsearch GUI Client for Desktop | DocKit"
description: "Connect DocKit to Elasticsearch, write Query DSL in a desktop editor, review results and inspect indexes on macOS, Windows or Linux."
sidebar: false
head:
  - - meta
    - name: keywords
      content: elasticsearch gui client, elasticsearch desktop client, kibana alternative, elasticsearch dev tools, elasticsearch query builder, elasticsearch cluster management, open source elasticsearch client, elasticsearch mac client, elasticsearch windows client
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/elasticsearch-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "alternateName": "Elasticsearch GUI Client",
        "description": "Open-source desktop Elasticsearch GUI client with AI query generation, Monaco editor, cluster management, and local-first persistence. Free alternative to Kibana for Mac, Windows, and Linux.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

# Elasticsearch GUI Client

::: tip TL;DR
DocKit is an open-source Elasticsearch GUI client for macOS, Windows and Linux. It supports JSON5, field autocomplete and local query files. AI assistance, cluster management and bulk transfers require [Ultimate](/pricing).
:::

Choose a connection in the [DocKit search editor](/docs/dockit/search-editor) to inspect fields and write Query DSL. The Elasticsearch cluster must be reachable when you run a request.

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/download#dockit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">Download DocKit</a>
  <a href="https://github.com/geek-fun/dockit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">View on GitHub</a>
</div>

## Desktop client vs Kibana

You can draft a request in a local file and run it when the cluster is reachable. If your team already uses a browser console, open [Kibana Dev Tools](https://www.elastic.co/docs/explore-analyze/query-filter/tools/console).

## Product demo

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin: 2rem 0;">
  <iframe
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    src="https://www.youtube.com/embed/Y1GpcTnVQTk"
    title="DocKit Elasticsearch installation and features"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>

## Key features

### Monaco based editor

The query editor uses the same engine as VS Code.

- JSON5 support lets you use comments and trailing commas.
- Syntax highlighting for Elasticsearch Query DSL.
- Autocomplete for fields and indices using live cluster mappings.
- Automatic formatting and one click copy as curl commands.
- Use Cmd/Ctrl + Enter to run queries.

### Data AI agent — Agentic Data Studio

With Ultimate, you can ask the AI assistant or Agentic Data Studio to write Query DSL using the field mappings in your Elasticsearch index. Check the [connection permissions](/docs/dockit/ai-permissions) first. The model provider may receive those mappings along with your prompt and any data the tools return.

![DocKit AI query generation](/dockit-ai-assistant.png)

### Cluster management

View index statistics like document counts, shard health, and storage size. You can manage mappings, settings, aliases, and templates from the UI. The app also monitors node health, shard allocation, and active tasks.

![DocKit Elasticsearch cluster management](/dockit-es-manage.png)

### Import and export

Export the documents returned by a query from the result panel. For a whole index, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate. Check field types and record counts on a test index first.

### Query history

DocKit saves your query history automatically. You can search, copy, or re-run previous queries. This history is connection scoped and stored locally.

![DocKit query history](/dockit-query-history.webp)

### Multi-cluster support

Save multiple connection profiles to switch between dev, staging, and production clusters. It supports Basic Auth, API Keys, and client certificates.

<div style="display: flex; gap: 32px; align-items: center; justify-content: center; margin: 24px 0;">
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-elasticsearch.svg" alt="Elasticsearch" style="width: 32px; height: 32px;" />
    <span>Elasticsearch</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-opensearch.png" alt="OpenSearch" style="width: 32px; height: 32px;" />
    <span>OpenSearch</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-dynamodb.svg" alt="DynamoDB" style="width: 32px; height: 32px;" />
    <span>DynamoDB</span>
  </div>
</div>

## Comparison

To review a request alongside your application code, save it in a `.search` file and remove sensitive values before committing it. If the whole team needs to monitor a metric, put it on a Kibana dashboard.

[Try the same request in DocKit and Kibana](/products/dockit/dockit-vs-kibana)

## Version compatibility

DocKit uses the standard Elasticsearch REST API and works with versions 1.x through 9.x. This includes both Apache 2.0 and Elastic License distributions.

## Quick start

1. [Download DocKit](/download#dockit) for macOS, Windows, or Linux.
2. Create a new Elasticsearch connection.
3. Enter your host, port, and credentials.
4. Connect to see indices in the sidebar.
5. Use Dev Tools to write queries.

See the [connection guide](/docs/dockit/connect-to-server) for more details.

## FAQ

**Is DocKit a Kibana replacement?**
It replaces Kibana for query development and index management. It does not include visualizations or dashboards.

**Does it support Elasticsearch 9.x?**
Yes.

**Where is data stored?**
Credentials and history are stored on your local filesystem.

**Is OpenSearch supported?**
Yes. DocKit supports OpenSearch and DynamoDB. See the [OpenSearch page](/products/dockit/opensearch-gui-client).

---

→ **[DocKit full feature overview](/products/dockit/)** · [Elasticsearch AI assistant guide](/docs/dockit/agentic-datastudio) · [Elasticsearch query workflows guide](/docs/dockit/search-editor)
