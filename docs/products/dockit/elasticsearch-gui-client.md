---
title: "Elasticsearch GUI Client | DocKit"
description: "Run Elasticsearch queries without Kibana on Windows, macOS or Linux. DocKit autocompletes field names and shows the JSON response beside your Query DSL."
layout: dockit-client
database: Elasticsearch
preview: "An Elasticsearch request and its JSON response in DocKit. The AI assistant on the right requires Ultimate."
head:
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
        "description": "Run Elasticsearch queries without Kibana on Windows, macOS or Linux. DocKit autocompletes field names and shows the JSON response beside your Query DSL.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Debug an Elasticsearch query without Kibana {#features}

An order is visible in the database but missing from search after a deployment. Before changing the query, check where the application reads from. If it uses an alias named `orders`, run these requests separately in the [search editor](/docs/dockit/search-editor).

```http
GET /_alias/orders

GET /orders/_mapping
```

The top-level keys in the first response name the indexes behind the alias. If you expected `orders-v2` but see only `orders-v1`, check the deployment. The second response shows how each index stores the fields. Both requests require permission to read index metadata.

### Write a query against your index mapping

If `orderId` is a `keyword` field, use a `term` query to match the exact ID. Substitute a known order ID from your index. The editor suggests field names as you type. To share a request, copy it as cURL from the gutter menu and remove sensitive values.

```http
GET /orders/_search
{
  "_source": ["orderId", "state", "updatedAt"],
  "query": { "term": { "orderId": "ORD-10106" } }
}
```

Press **Ctrl + Enter** on Windows or Linux, or **⌘ + Enter** on Mac. In `hits.hits`, check `_index` on each hit and compare `_source.updatedAt` with the original order. An older timestamp can help you spot a stale copy. If the mapping uses a `keyword` subfield such as `orderId.keyword`, use that name in the query.

[![DocKit shows the alias and mapping requests alongside the Elasticsearch hit for ORD-10106 in orders-v2.](/dockit/elasticsearch-order.webp)](/dockit/elasticsearch-order.webp)

### Inspect a cluster

In [Ultimate](/pricing), the [Manage workspace](/docs/dockit/manage-elasticsearch-cluster) shows index health, document counts and storage side by side. Open the node and shard views to check allocation.

[![DocKit cluster overview with node health and index statistics](/dockit-es-manage.webp)](/dockit-es-manage.webp)

### Repeat a request on a second cluster

Save the request as a local `.search` file. Open it against development, then switch to staging to rerun it. Check the active connection and index name each time you switch. [Query History](/docs/dockit/query-history) keeps earlier requests on your computer, grouped by connection.

[![A saved Elasticsearch aggregation in DocKit query history](/dockit-query-history.webp)](/dockit-query-history.webp)

### Draft Query DSL with AI

In Ultimate, ask [Agentic Data Studio](/docs/dockit/agentic-datastudio) to check the mapping before drafting the request.

> Which field should I use for an exact order ID match in orders? Show the field type and write a query that returns only the order ID, state and update time.

Check [connection permissions](/docs/dockit/ai-permissions) first. Your model provider may receive the prompt, mappings and results returned by tools.

## DocKit vs Kibana {#comparison}

| Task | DocKit | Kibana |
| --- | --- | --- |
| Test a request | Run Query DSL in a desktop editor connected to your cluster. | Open [Console in Dev Tools](https://www.elastic.co/docs/explore-analyze/query-filter/tools/console) in a browser. |
| Reuse a query | Save a local `.search` file for review with your code. | Return to a request in Console history. |
| Investigate an index | Inspect mappings and run a filtered search. | Explore matching documents in Discover. |
| Share a metric | Export the rows returned by a query. | Build a dashboard for the team. |

[Try the same request in DocKit and Kibana](/products/dockit/dockit-vs-kibana)

## Connect to Elasticsearch {#getting-started}

1. [Download DocKit](/download#dockit). On Windows x64, choose the EXE or MSI installer. Open **New Connection** and select **Elasticsearch**.
2. Enter the server URL and port. Choose the [authentication method](/docs/dockit/connect-to-server#connect-to-elasticsearch) your cluster accepts, such as Basic or an Elasticsearch API key.
3. Test and save the connection. Select an index, run the sample above and check a returned document against its mapping.

[Watch the DocKit search editor walkthrough](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## FAQ

### Do I need Kibana to query Elasticsearch?

No. DocKit sends requests directly to the Elasticsearch REST API. Keep Kibana for shared visualizations and dashboards.

### Which versions does DocKit support?

DocKit supports Elasticsearch 1.x through 9.x. Use the request syntax and endpoints available on your cluster version.

### How can I check whether an alias points to the new index?

Run `GET /_alias/orders` with your alias name. If the response lists both the old and new indexes, check `_index` on the actual search hits to see which one returned each order.

### Can I export Elasticsearch results to a file?

Yes. Use the results toolbar to export the documents your query returned. To export an entire index, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate.

### Can I use OpenSearch too?

Yes. Save a separate OpenSearch connection and check the endpoint and authentication method for that cluster.
