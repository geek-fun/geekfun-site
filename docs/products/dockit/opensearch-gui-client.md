---
title: "OpenSearch GUI Client | DocKit"
description: "Inspect OpenSearch indexes and run Query DSL without installing Dashboards. DocKit is an open-source desktop client for macOS, Windows and Linux."
layout: dockit-client
database: OpenSearch
preview: "DocKit’s shared index manager shows index health and aliases. This workspace requires Ultimate."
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
        "description": "Inspect OpenSearch indexes and run Query DSL without installing Dashboards. DocKit is an open-source desktop client for macOS, Windows and Linux.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Why use DocKit for OpenSearch? {#features}

Save a request on your Mac, Windows PC or Linux workstation and run it against two clusters in turn. The editor keeps the request in a local `.search` file. Check the current connection and index before each run. You can edit the file offline, but running it requires access to the cluster.

### Find errors from the last hour {#log-analysis}

This example searches `app-logs-*` for errors. Replace the index pattern, log level and timestamp field with names from your mapping. Use autocomplete in the [search editor](/docs/dockit/search-editor) to check field names.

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

Press **⌘ + Enter** on macOS or **Ctrl + Enter** on Windows and Linux. Review the matching documents beside the request. The editor accepts JSON5 comments and can format the request or copy it as cURL.

### Check an index and its aliases

To inspect a mapping in Community, run `GET /orders/_mapping` with the name of an index you can read. In [Ultimate](/pricing), open [Manage](/docs/dockit/manage-elasticsearch-cluster) to compare document counts, review aliases and inspect node health and shard allocation.

### Reuse requests and export results

Reopen a request from [Query History](/docs/dockit/query-history) or keep a sanitized query file under version control. The result toolbar exports returned documents. For a whole index, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate.

### Use an index mapping with AI

The AI assistant and Agentic Data Studio in Ultimate can draft Query DSL. Review [connection permissions](/docs/dockit/ai-permissions) before sharing a mapping. The provider may receive your prompt, the mapping and data returned by tools.

## DocKit vs OpenSearch Dashboards {#comparison}

| Task | DocKit | OpenSearch Dashboards |
| --- | --- | --- |
| Test a request | Connect from a desktop editor. | Open [Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/) in a browser. |
| Repeat an investigation | Switch between saved connections and run the same file. | Reopen a saved search or use the console. |
| Share results | Share a reviewed request file or export the returned documents. | Share a dashboard with charts and filters. |

[Run the same request in both tools](/products/dockit/dockit-vs-opensearch-dashboards)

## Connect to OpenSearch {#getting-started}

1. [Download DocKit](/download#dockit), open **New Connection** and choose **OpenSearch**.
2. Enter the cluster endpoint and port. Use the authentication method configured on the server. For Amazon OpenSearch Service, check the domain requirements below.
3. Test and save the connection. Choose an index and open the search editor. Start with a read-only request to check your permissions.

### Amazon OpenSearch Service {#aws-opensearch-workflow}

Use the domain’s HTTPS endpoint. If access requires signed IAM requests, DocKit 2.1.0 cannot connect directly. Do not enter AWS access keys in the API key field. Check the [authentication guide](/docs/dockit/connect-to-server#amazon-opensearch) before changing any settings.

[Watch the DocKit search editor walkthrough](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## FAQ

### Can I replace OpenSearch Dashboards with DocKit?

You can query indexes directly from DocKit. Keep Dashboards for shared visualizations and security settings.

### Does DocKit work with Amazon OpenSearch Service?

If the domain is reachable and accepts HTTP Basic authentication, sign in with an account from its internal user database. DocKit 2.1.0 can't sign OpenSearch requests with AWS SigV4.

### Which versions does DocKit support?

DocKit supports OpenSearch 1.x through 3.x over the REST API. You can also save separate Elasticsearch connections.

### Where are my credentials stored?

DocKit stores credentials locally and uses them to authenticate to the server. Remove sensitive values before sharing a query or support request.

### What can I use for free?

Community includes the search editor, saved connections, query history and result export. Cluster management, bulk transfers, AI tools and the MCP Bridge require Ultimate.
