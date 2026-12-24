---
title: "DocKit vs Dynobase: DynamoDB Queries, AI and Pricing"
description: "Comparing DynamoDB GUIs? See DocKit results and Dynobase web queries on 2,400 orders, plus AWS SSO, AI permissions, pricing and a stale Elasticsearch record."
sidebar: false
pageClass: dockit-comparison
reviewed: '2026-12-22'
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dockit-vs-dynobase
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "Comparing DynamoDB GUIs? See DocKit results and Dynobase web queries on 2,400 orders, plus AWS SSO, AI permissions, pricing and a stale Elasticsearch record.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

<script setup>
import ComparisonShots from '../../.vitepress/theme/components/product/ComparisonShots.vue'
</script>

# DocKit vs Dynobase

When a customer sees the wrong order status, DocKit lets you open the DynamoDB record and its Elasticsearch or OpenSearch copy in adjacent tabs. With Ultimate, your coding agent can check both connections. The same subscription includes [SqlKit](/products/sqlkit/).

For teams that work exclusively in DynamoDB, Dynobase is a good choice for single-table modeling, inspecting Streams and repeating the same lookup for dozens of customers. Save the query as a favorite and it can prompt you for a customer ID each time.

<div class="comparison-actions">
  <a class="gf-btn gf-btn-primary" href="/download#dockit">Download DocKit</a>
  <a class="gf-btn gf-btn-secondary" href="https://console.geekfun.club/subscribe?intent=trial">Try Ultimate</a>
</div>

We’re the developers of DocKit. We tested DocKit 2.1.0 on macOS with 2,400 synthetic orders and 7,200 events.

Our Dynobase 3.0.9 desktop trial had expired, so we ran the parameters from [Dynobase’s web query builder](https://dynobase.dev/dynamodb-query-builder/) through the AWS CLI against the same DynamoDB Local instance. The Dynobase screenshots show the web builder. We relied on Dynobase’s documentation for desktop features.

## Price and features {#feature-comparison}

| What matters | DocKit | Dynobase |
| --- | --- | --- |
| One seat in USD | [Ultimate](/pricing) costs $99 a year or $9.90 monthly, including SqlKit. | [Solo](https://dynobase.dev/#pricing) costs $108 a year or $199 for a lifetime license. |
| Repeated lookups | Save PartiQL files and revisit visual queries in History. | Save [parameterized favorites](https://dynobase.dev/dynamodb-query-workspace/) and supply values at run time. |
| AWS access | Community supports local endpoints and access keys. Ultimate adds profiles, SSO and Assume Role. | [Find tables](https://dynobase.dev/dynamodb-table-search/) across included profiles and loaded regions. |
| Table design and operation | Inspect secondary indexes and manage existing tables in [Manage](/docs/dockit/dynamodb-manage-metrics) with Ultimate. | [Model a single table](https://dynobase.dev/), review item changes and inspect Streams. |
| AI tools | Ultimate includes multi-source conversations and per-connection MCP permissions. | Dynobase AI drafts code. Its MCP server starts in read-only mode. |

We checked prices on {{ $frontmatter.reviewed }}. Both apps run on macOS, Windows and Linux. On our Apple Silicon Mac, we measured the installed `.app` bundles with `du -sk`. DocKit (universal) took up **148.2 MiB** on disk and Dynobase (arm64) took up **550.9 MiB**.

## Visual queries and reusable PartiQL {#query-builder}

When support needs a list of orders on hold, the merchant ID is often the only thing that changes. In [Dynobase’s desktop workspace](https://dynobase.dev/dynamodb-query-workspace/), you can save a favorite that asks for that ID.

In the [DocKit editor](/docs/dockit/dynamodb-query-editor), we found the orders with **Query UI**, then used PartiQL to select just five columns so we could see the amount and update time side by side. You can save the statement in a `.partiql` file for the team to review.

```sql
SELECT "orderId", "status", "warehouse", "totalCents", "updatedAt"
FROM "FulfillmentOrders"
WHERE "merchantId" = 'shop-042'
  AND "status" = 'HOLD'
```

<ComparisonShots label="Merchant lookup in DocKit and the Dynobase web builder" :shots="[
  { name: 'DocKit UI', src: '/dockit/dynobase/dockit-query.webp', caption: 'DocKit Query UI uses merchantId as the partition key and status as a filter. Four orders match.' },
  { name: 'PartiQL', src: '/dockit/dynobase/dockit-holds.webp', caption: 'DocKit returns the same four orders with five columns selected in PartiQL.' },
  { name: 'Dynobase web', src: '/dockit/dynobase/dynobase-builder.webp', caption: 'The Dynobase web builder places merchantId in the key condition and status in the filter of an AWS CLI query.' }
]" />

DocKit and the AWS CLI returned the same four orders, totaling **$871.38**. The CLI reported 20 items evaluated because DynamoDB read all 20 orders for that merchant before it [applied the status filter](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html). On a large partition, the number of rows you see can be much smaller than the number you read.

## Finding the right secondary index {#secondary-index}

Dynobase’s visual builder can [select a matching index](https://dynobase.dev/dynamodb-query-workspace/). In DocKit Ultimate, we opened **Manage** to check the keys and projected attributes of `ByDispatch`. Its partition key was `dispatchQueue` and its sort key was `updatedAt`. The index projected every attribute, so we could include the order total in the query.

<ComparisonShots label="DocKit table and index details" :shots="[
  { name: 'Manage', src: '/dockit/dynobase/dockit-schema.webp', caption: 'DocKit shows 2,400 orders and an active ByDispatch index with ALL projection. DynamoDB Local has no CloudWatch metrics.' }
]" />

The Seattle warehouse needed a list of orders still on hold across all merchants. We limited the list to orders last updated between 16:00 and 17:00 UTC on November 27. We queried the `SEA#HOLD` partition using a PartiQL time range in DocKit. In the Dynobase web builder, we chose **Begins With** and entered `2026-11-27T16:`. Both conditions cover the same hour because the timestamps use UTC and whole seconds.

<ComparisonShots label="One hour of warehouse orders" :shots="[
  { name: 'DocKit', src: '/dockit/dynobase/dockit-index.webp', caption: 'DocKit runs PartiQL against ByDispatch and returns 11 orders for the Seattle queue.' },
  { name: 'Dynobase web', src: '/dockit/dynobase/dynobase-index.webp', caption: 'The Dynobase web builder generates a Query with an index name and a timestamp prefix on the sort key.' }
]" />

DocKit and the CLI both returned **11 orders totaling $1,352.75**. We checked each order ID, timestamp and amount. An order leaves this partition as soon as the hold ends, so you need its history to tell whether it was ever on hold.

## When DynamoDB and search disagree {#cross-database}

Dynobase’s [Streams viewer and item history](https://dynobase.dev/dynobase-vs-dynotable/) show what changed in DynamoDB. To check what customers see in search, you also need the indexed document. DocKit lets you open both in the same window.

Order `ORD-10829` went on hold at 16:24 and was packed at 17:24. We deliberately left the earlier version in Elasticsearch. In DocKit we opened the current order, checked the application’s `OrderEvents` table, then switched to the search tab and ran `GET /dispatch_search/_doc/ORD-10829`.

<ComparisonShots label="Order status in DynamoDB and Elasticsearch" :shots="[
  { name: 'DynamoDB', src: '/dockit/dynobase/dockit-current.webp', caption: 'The DynamoDB order is PACKED at 17:24:20 UTC. Its total is 7,831 cents.' },
  { name: 'Events', src: '/dockit/dynobase/dockit-timeline.webp', caption: 'OrderEvents records the hold at 16:24:20 and the packing event an hour later.' },
  { name: 'Elasticsearch', src: '/dockit/dynobase/dockit-replica.webp', caption: 'Elasticsearch still has the 16:24:20 HOLD copy for the same order and amount.' }
]" />

The amounts matched down to the cent, but the search timestamp matched the earlier hold. Before changing the order, we’d check whether the indexing job processed the packing event. The records alone don’t tell us why the update went missing.

## AI assistance and MCP access {#ai-and-mcp}

[Dynobase AI](https://dynobase.dev/dynobase-vs-dynotable/) turns a description into DynamoDB code. Its [local MCP server](https://dynobase.dev/dynamodb-mcp-server/) lets coding agents query tables through loaded AWS profiles. Writes require an explicit switch.

With DocKit Ultimate, [Agentic Data Studio](/docs/dockit/agentic-datastudio) can use both connections in a single conversation. Choose a hosted model or run one locally with Ollama or LM Studio. We selected **Read-only for this conversation** for both sources and drafted this request.

> Check order ORD-10829 for shop-042. Compare its latest DynamoDB event with the Elasticsearch document. Show the status and UTC timestamp from each source. Leave both records unchanged.

<ComparisonShots label="DocKit Data Studio access settings" :shots="[
  { name: 'DocKit', src: '/dockit/dynobase/dockit-ai.webp', caption: 'Data Studio shows the DynamoDB source with read access only. The example prompt is an unsent draft.' }
]" />

We ran the check separately with Codex through [DocKit’s MCP bridge](/docs/dockit/mcp-bridge). The PartiQL query returned `PACKED` and Elasticsearch returned `HOLD`. Data Studio’s read-only setting covers just that conversation, so check [AI permissions on each connection](/docs/dockit/ai-permissions) before using an external agent.

## Is it worth switching from Dynobase? {#migration-from-dynobase-to-dockit}

If you own Dynobase and rely on its modeling tools, keep it for that work. You can try the same tables in DocKit Community when you need to check a search index too. On individual annual plans, DocKit Ultimate costs **$9 less per person per year**. The subscription also covers [SqlKit](/products/sqlkit/) for PostgreSQL or MySQL.

If staging and production both have an `Orders` table, Dynobase can find it across AWS profiles. In DocKit Ultimate, [sign in with AWS SSO and select the account, role and region](/docs/dockit/connect-to-server#connect-to-dynamodb). A name like `prod-readonly · us-east-1` makes the production tab easier to spot. Your AWS role determines what you can do. Check a known partition and sort key before moving your saved PartiQL queries over.

::: details Reproduce the two queries on DynamoDB Local
[Download the synthetic orders and query files (ZIP)](/examples/dynamodb-dispatch.zip). The README covers Docker, Python and boto3. The seed script creates both tables and the index on a fresh loopback instance. We used DynamoDB Local 3.3.2 with `-sharedDb`. Local results don’t predict AWS latency or read costs.

Run `orders.partiql` one statement at a time. The two CLI input files are `shop.json` and `queue.json`. You can compare the last event with `search-copy.json` even without running Elasticsearch.
:::

## Frequently asked questions

### Can I use DocKit with DynamoDB Local without an AWS account?

Yes. Choose **New Connection → DynamoDB → Local** and enter the local endpoint. If your CLI sees tables that DocKit doesn’t, check [how DynamoDB Local chooses its database file](/products/dockit/dynamodb-gui-client#local-tables).

### Do I need Ultimate to run PartiQL or query a secondary index?

You can query a secondary index in Community with either the visual builder or PartiQL. You’ll need Ultimate to inspect or change index definitions in Manage, sign in with AWS profiles or SSO, or use the AI tools.

### Does switching clients move my DynamoDB data?

No. Your tables stay where they are. DocKit doesn’t import Dynobase favorites automatically. Save the queries you want to keep as local files and verify them against a known item.
