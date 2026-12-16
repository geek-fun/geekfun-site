---
title: "OpenSearch GUI Client for Desktop | DocKit"
description: "Use DocKit to connect to OpenSearch, browse indexes and run Query DSL requests from a desktop editor on macOS, Windows or Linux."
sidebar: false
head:
  - - meta
    - name: keywords
      content: opensearch gui client, opensearch desktop client, opensearch dashboards alternative, aws opensearch client, opensearch query builder, opensearch cluster management, open source opensearch client, opensearch mac client, opensearch windows client
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/opensearch-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "alternateName": "OpenSearch GUI Client",
        "description": "Open-source desktop OpenSearch GUI client with AI query generation, Monaco editor, cluster management, and local-first persistence. OpenSearch Dashboards alternative for Mac, Windows, and Linux.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

# OpenSearch GUI Client

::: tip TL;DR
DocKit is an open-source OpenSearch GUI client for macOS, Windows and Linux. It supports JSON5, field autocomplete and local query files. AI assistance, cluster management and bulk transfers require [Ultimate](/pricing).
:::

Choose a connection in the [DocKit search editor](/docs/dockit/search-editor) to inspect fields and write Query DSL. The OpenSearch cluster must be reachable when you run a request.

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/download#dockit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">Download DocKit</a>
  <a href="https://github.com/geek-fun/dockit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">View on GitHub</a>
</div>

## Why a desktop client?

You can draft a request in a local file and run it when the cluster is reachable. If your team already uses a browser console, open [OpenSearch Dashboards Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/).

## Video demo

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin: 2rem 0;">
  <iframe
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    src="https://www.youtube.com/embed/Y1GpcTnVQTk"
    title="DocKit OpenSearch installation and features"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>

## Features

### Query editor

The editor is built on Monaco, the same engine in VS Code.

- Write queries using JSON5 to skip strict quoting rules and add comments
- Get index and field autocomplete from your live cluster mapping
- Syntax highlighting and validation for OpenSearch Query DSL
- Format queries or copy them as curl commands
- Execute with Cmd/Ctrl + Enter

### Data AI agent — Agentic Data Studio

Check the [connection permissions](/docs/dockit/ai-permissions) before sharing an OpenSearch index mapping with a model. In Ultimate, the AI assistant and Agentic Data Studio can use that mapping to draft Query DSL. The provider may receive your prompt, the mapping and data returned by tools.

### Cluster management

Browse your indices to check health, document counts, and storage stats. You can update mappings, settings, index templates, and aliases directly. It also includes tools to monitor node health, shard allocation, and running tasks.

### Import and export

Export the documents returned by a query from the result panel. For a whole index, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate. Check field types and record counts on a test index first.

### Query history

DocKit automatically saves every query you run to a local, searchable history. You don't have to save things manually. You can just search for an old query and load it back into the editor.

### Multi-cluster support

Save as many connection profiles as you need. You can jump between local, staging, and production clusters without losing your work. It supports Basic Auth, API Keys, and no-auth for local development.

## Comparison

If you run the same request on two test clusters, save a DocKit profile for each one. Check the active connection and index name before each run. You can still share charts and filters in Dashboards.

[Try the same request in DocKit and OpenSearch Dashboards](/products/dockit/dockit-vs-opensearch-dashboards)

## Usage scenarios

### AWS OpenSearch workflow

Check the [Amazon OpenSearch authentication requirements](/docs/dockit/connect-to-server#amazon-opensearch) before moving a query from a local container to a managed domain. Confirm the endpoint and index permissions on each saved connection.

### Log analysis

When you are debugging an incident, you need your queries ready to go. A typical log analysis query might look like this:

```javascript
GET /app-logs-*/_search
{
  query: {
    bool: {
      must: [
        {match: {level: 'ERROR'}},
        {range: {timestamp: {gte: 'now-1h'}}}
      ]
    }
  }
}
```

Save this as a reusable query file. If your team treats operational queries like code, you can keep them under version control.

### Environment management

If you manage separate clusters for dev, staging, and prod, switching between them needs to be fast. Saved profiles let you run the same query across different clusters in sequence without losing your editor state. This makes rollout validation much easier.

## Compatibility

DocKit uses the OpenSearch REST API. Check the endpoint and supported authentication method for managed deployments.

## Getting started

1. [Download DocKit](/download#dockit) for macOS, Windows or Linux.
2. Click New Connection and select OpenSearch.
3. Put in your host, port, and credentials.
4. Hit Connect to see your indices.
5. Open Dev Tools to start querying.

Check the connection guide for more details.

## FAQ

**Can I replace OpenSearch Dashboards with this?**
For query development and index management, yes. You still need Dashboards for visualizations and security settings.

**Does it work with AWS OpenSearch?**
If the domain is reachable and accepts HTTP Basic authentication, sign in with an account from its internal user database. DocKit 2.1.0 can't sign OpenSearch requests with AWS SigV4.

**Does it work with Elasticsearch?**
Yes. DocKit supports Elasticsearch, OpenSearch, and DynamoDB in the same app.

**Where are my credentials?**
DocKit stores credentials locally and uses them to authenticate to the server. Remove sensitive values before sharing a query or support request.

---

[DocKit feature overview](/products/dockit/) · [DocKit vs OpenSearch Dashboards](/products/dockit/dockit-vs-opensearch-dashboards) · [Elasticsearch AI assistant](/products/dockit/elasticsearch-gui-client)
