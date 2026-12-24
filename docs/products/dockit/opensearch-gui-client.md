---
title: "OpenSearch GUI Client | DocKit"
description: "DocKit is an OpenSearch desktop client for macOS, Windows and Linux. Run Query DSL and inspect indexes without installing OpenSearch Dashboards."
layout: dockit-client
database: OpenSearch
preview: "DocKit’s shared index manager shows index health and aliases. This workspace requires Ultimate."
head:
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
        "description": "DocKit is an OpenSearch desktop client for macOS, Windows and Linux. Run Query DSL and inspect indexes without installing OpenSearch Dashboards.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Search OpenSearch logs from your desktop {#features}

To compare logs across clusters, save the request in a local `.search` file. Run it on your development cluster, then switch to staging and run the same file again. You can edit the file offline, but you need a connection to run the search.

### Find errors from the last hour {#log-analysis}

Choose the cluster in the [search editor](/docs/dockit/search-editor). This query assumes that `level` is a `keyword` field and `timestamp` is a date. Use autocomplete to check the field names against your mapping.

```http
GET /app-logs-*/_search
{
  "size": 20,
  "sort": [{ "timestamp": "desc" }],
  "query": {
    "bool": {
      "filter": [
        { "term": { "level": "ERROR" } },
        { "range": {
          "timestamp": { "gte": "now-1h", "lte": "now" }
        } }
      ]
    }
  }
}
```

Press **⌘ + Enter** on Mac or **Ctrl + Enter** on Windows and Linux. The newest errors appear first.

Each run recalculates `now`. To compare the same incident across clusters, use fixed UTC timestamps for both ends of the time range. The editor supports JSON5 comments, so you can save notes alongside the query.

[![DocKit lists ten errors from the last hour in the OpenSearch index app-logs-001.](/dockit/opensearch-logs.webp)](/dockit/opensearch-logs.webp)

### Check an index and its aliases

To inspect a mapping in Community, run `GET /orders/_mapping` with the name of an index you can read. In [Ultimate](/pricing), open [Manage](/docs/dockit/manage-elasticsearch-cluster) to compare document counts, review aliases and inspect node health and shard allocation.

### Reuse requests and export results

Reopen a request from [Query History](/docs/dockit/query-history), or remove sensitive values and check the file into version control. Use the results toolbar to export the documents your query returned. To export the entire index, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate.

### Use an index mapping with AI

If the two clusters use different log formats, ask [Agentic Data Studio](/docs/dockit/agentic-datastudio) in Ultimate to adapt the query.

> Check the mapping for `app-logs-*`. Which fields store the timestamp and severity? Rewrite the last-hour query for this cluster and keep the newest errors first.

Review [connection permissions](/docs/dockit/ai-permissions) before sharing a mapping. The provider may receive your prompt, the mapping and data returned by tools.

## DocKit vs OpenSearch Dashboards {#comparison}

| Task | DocKit | OpenSearch Dashboards |
| --- | --- | --- |
| Test a request | Connect from a desktop editor. | Open [Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/) in a browser. |
| Repeat an investigation | Switch between saved connections and run the same file. | Reopen a saved search or use the console. |
| Share results | Share a reviewed request file or export the returned documents. | Share a dashboard with charts and filters. |

[Run the same request in both tools](/products/dockit/dockit-vs-opensearch-dashboards)

## Connect to OpenSearch {#getting-started}

1. [Download DocKit](/download#dockit). On Mac, the universal DMG supports Apple Silicon and Intel. Use EXE or MSI on Windows x64, or DEB, RPM or AppImage on Linux x86-64.
2. Choose **New Connection → OpenSearch**. Enter your cluster endpoint and port, then choose the authentication method your server accepts. For Amazon OpenSearch Service, check the signing requirements below.
3. Test and save the connection. In the search editor, replace `orders` in `GET /orders/_mapping` with an index whose mapping you can read. Run the request and check the field types in the response.

### Amazon OpenSearch Service {#aws-opensearch-workflow}

Use the domain’s HTTPS endpoint. If access requires signed IAM requests, DocKit 2.1.0 cannot connect directly. Do not enter AWS access keys in the API key field. Check the [authentication guide](/docs/dockit/connect-to-server#amazon-opensearch) before changing any settings.

[Watch the DocKit search editor walkthrough](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## FAQ

### Can I replace OpenSearch Dashboards with DocKit?

For direct queries and index inspection, yes. Connect DocKit to the cluster and run `GET /_cat/indices?v` to list the indexes your account can see. You need permission to read cluster and index metadata. Keep OpenSearch Dashboards for shared visualizations and security settings.

### Does DocKit work with Amazon OpenSearch Service?

If the domain is reachable and accepts HTTP Basic authentication, sign in with an account from its internal user database. DocKit 2.1.0 can't sign OpenSearch requests with AWS SigV4.

### Which versions does DocKit support?

DocKit supports OpenSearch 1.x through 3.x over the REST API. You can also save separate Elasticsearch connections.

### Where are my credentials stored?

DocKit stores credentials locally and uses them to authenticate to the server. Remove sensitive values before sharing a query or support request.

### What should I check when an OpenSearch index turns yellow?

Yellow means the primary shards are assigned but at least one replica is unassigned. Check shard allocation and node health in Ultimate’s Manage view. You can also run `GET /_cat/shards?v` in the Community editor and look for `UNASSIGNED`. Both methods require the appropriate cluster permissions.
