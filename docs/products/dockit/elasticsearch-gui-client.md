---
title: "Elasticsearch GUI Client | DocKit"
description: "Write Elasticsearch Query DSL, inspect JSON responses and save requests as local files. DocKit is an open-source desktop client for macOS, Windows and Linux."
layout: dockit-client
database: Elasticsearch
preview: "An Elasticsearch request and its JSON response in DocKit. The AI assistant on the right requires Ultimate."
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
        "description": "Write Elasticsearch Query DSL, inspect JSON responses and save requests as local files. DocKit is an open-source desktop client for macOS, Windows and Linux.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Why use DocKit for Elasticsearch? {#features}

When a search returns fewer hits than expected, keep the request and the JSON response side by side. Change one filter, run it again and compare the results. Save the working request as a `.search` file alongside the application that uses it.

### Write a query against your index mapping

The [Monaco search editor](/docs/dockit/search-editor) suggests index and field names from the connected cluster. Use JSON5 comments to explain a filter. Format the request or copy it as cURL from the gutter menu. Check for sensitive values before sharing.

To check a sample, replace `orders` with an index you can read. Put the cursor inside the request and press **⌘ + Enter** on macOS or **Ctrl + Enter** on Windows and Linux.

```http
GET /orders/_search
{
  "size": 5,
  "query": { "match_all": {} }
}
```

Check `hits.hits` for the returned documents. Use the result toolbar to export those rows. For a whole index, use [Import & Export](/docs/dockit/import-export) in Ultimate.

### Inspect a cluster

If a request fails after a rollout, check the index name, aliases and field mappings. In [Ultimate](/pricing), the [Manage workspace](/docs/dockit/manage-elasticsearch-cluster) shows index health, document counts, storage, nodes and shard allocation.

![DocKit cluster overview with node health and index statistics](/dockit-es-manage.webp)

### Repeat a request on a second cluster

Save separate connections for development and staging. Check the active connection and index name each time you switch. [Query History](/docs/dockit/query-history) keeps earlier requests on your computer, grouped by connection.

![A saved Elasticsearch aggregation in DocKit query history](/dockit-query-history.webp)

### Draft Query DSL with AI

The AI assistant and Agentic Data Studio in Ultimate can use mappings to suggest a query. Check the [connection permissions](/docs/dockit/ai-permissions) first. Your model provider may receive the prompt, mappings and results returned by tools.

## DocKit vs Kibana {#comparison}

| Task | DocKit | Kibana |
| --- | --- | --- |
| Test a request | Run Query DSL in a desktop editor connected to your cluster. | Open [Console in Dev Tools](https://www.elastic.co/docs/explore-analyze/query-filter/tools/console) in a browser. |
| Reuse a query | Save a local `.search` file for review with your code. | Return to a request in Console history. |
| Investigate an index | Inspect mappings and run a filtered search. | Explore matching documents in Discover. |
| Share a metric | Export the rows returned by a query. | Build a dashboard for the team. |

[Try the same request in DocKit and Kibana](/products/dockit/dockit-vs-kibana)

## Connect to Elasticsearch {#getting-started}

1. [Download DocKit](/download#dockit), open **New Connection** and select **Elasticsearch**.
2. Enter the server URL and port. Choose the [authentication method](/docs/dockit/connect-to-server#connect-to-elasticsearch) your cluster accepts, such as Basic or an Elasticsearch API key.
3. Test and save the connection. Select an index, run the sample above and check a returned document against its mapping.

[Watch the DocKit search editor walkthrough](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## FAQ

### Do I need Kibana to query Elasticsearch?

No. DocKit sends requests directly to the Elasticsearch REST API. Keep Kibana for shared visualizations and dashboards.

### Which versions does DocKit support?

DocKit supports Elasticsearch 1.x through 9.x. Use the request syntax and endpoints available on your cluster version.

### What can I do for free?

Community includes the query editor, local files, history and result export. Cluster management, bulk transfers, AI tools and the MCP Bridge require Ultimate.

### Can I use OpenSearch too?

Yes. Save a separate OpenSearch connection and check the endpoint and authentication method for that cluster.
