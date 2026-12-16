---
title: "DynamoDB GUI Client | DocKit"
description: "Query AWS tables or DynamoDB Local with PartiQL and a visual query builder. DocKit Community runs on macOS, Windows and Linux."
layout: dockit-client
database: DynamoDB
preview: "The PartiQL editor shows each item’s attributes below the statement. The AI assistant on the right requires Ultimate."
head:
  - - meta
    - name: keywords
      content: dynamodb gui client, dynamodb desktop client, dynamodb gui, dynobase alternative, nosql workbench alternative, dynamodb partiql editor, dynamodb query builder, open source dynamodb client, dynamodb mac client, dynamodb windows client
  - - link
    - rel: canonical
      href: https://www.geekfun.club/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dynamodb-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "alternateName": ["DynamoDB GUI Client", "Dynobase alternative"],
        "description": "Query AWS tables or DynamoDB Local with PartiQL and a visual query builder. DocKit Community runs on macOS, Windows and Linux.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Why use DocKit for DynamoDB? {#features}

Reproduce a query against DynamoDB Local before you try it on AWS. Keep a separate connection for each environment and check the table, region and key names before running the same statement again.

### Look up an item by key

In the [visual query builder](/docs/dockit/dynamodb-query-editor), choose a table or index and enter a partition key. Add a sort key condition to narrow the results. If you leave the partition key blank, the builder warns you about a scan. An attribute filter applies after the read.

![Setting a partition key and inspecting matching items in the DynamoDB query builder](/dockit-dynamodb-query-ui.webp)

### Reuse a PartiQL statement

For a table called `Orders` with a string partition key called `OrderId`, run this read-only example. Replace the names and value with ones from your table.

```sql
SELECT * FROM "Orders" WHERE "OrderId" = 'ORD#10001';
```

Press **⌘ + Enter** on macOS or **Ctrl + Enter** on Windows and Linux. The editor suggests table and attribute names. Reopen previous statements and visual queries from [Query History](/docs/dockit/query-history).

### Export rows or move a table

Use the result toolbar for the rows you just read. For a table transfer, the [Import & Export wizard](/docs/dockit/import-export) in Ultimate supports JSON and CSV. Check type mappings for numbers, lists and maps before importing.

![DynamoDB source and destination fields in the import wizard](/dockit-dynamodb-import-export.webp)

### Inspect capacity and permissions

In [Ultimate](/pricing), open **Manage** to check indexes, capacity and CloudWatch metrics. If you ask Agentic Data Studio to draft a query, review its [connection permissions](/docs/dockit/ai-permissions). The model provider may receive the table schema and results returned by tools.

## DocKit vs Dynobase {#comparison}

| Task | DocKit | Dynobase |
| --- | --- | --- |
| Find an item | Use the visual builder or write PartiQL. | Explore a table and filter items in the grid. |
| Plan a data model | Inspect the keys and indexes of an existing table. | Design a single-table model in the [modeling workspace](https://dynobase.dev/). |
| Export data | Export query results or use Ultimate for bulk transfers. | Export selected items or schedule local exports. |
| Follow an order across services | Open DynamoDB and a search cluster in the same client. | Work in a dedicated DynamoDB client. |

For visual modeling before you create a table, consider AWS NoSQL Workbench. The [five-client comparison](/blog/best-dynamodb-gui-client-2026) also covers DynamoDB Admin and Dynomate.

[Compare DocKit and Dynobase in detail](/products/dockit/dockit-vs-dynobase)

## Connect to DynamoDB {#getting-started}

1. [Download DocKit](/download#dockit), open **New Connection** and select **DynamoDB**.
2. For [DynamoDB Local](/blog/setup-dynamodb-local), use your local endpoint, typically `http://localhost:8000`, with a region and nonempty placeholder credentials. For AWS, use the table’s region and the [authentication method](/docs/dockit/connect-to-server#connect-to-dynamodb) your account requires.
3. Test and save the connection. Select a table and run a partition key lookup before editing any items.

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-dynamodb-connection-demo.webp" src="/dockit-dynamodb-connection-demo.mp4" aria-label="Connect DocKit to DynamoDB"></video>

[Watch the DynamoDB walkthrough on YouTube](https://www.youtube.com/watch?v=UE1hDLXvxuo)

<details>
<summary>PartiQL examples, pagination and inline editing</summary>

## PartiQL query patterns

Use the visual builder for a single lookup. Save a PartiQL statement if you plan to repeat the query with different dates or keys.

### Basic table queries with PartiQL

These examples use an `Orders` table with `OrderId` as the partition key and `CreatedAt` as the sort key. Both store strings.

**Find orders by partition key**

```sql
SELECT *
FROM "Orders"
WHERE "OrderId" = 'ORD#10001';
```

**Limit the results to May 2026 with the sort key**

```sql
SELECT "OrderId", "CreatedAt", "Status", "Total"
FROM "Orders"
WHERE "OrderId" = 'ORD#10001'
  AND "CreatedAt" BETWEEN '2026-05-01T00:00:00Z' AND '2026-05-31T23:59:59Z';
```

**Scan a small test table for pending orders**

```sql
SELECT *
FROM "Orders"
WHERE "Status" = 'PENDING'
  AND "Total" >= 500;
```

This query omits the partition key. DynamoDB scans the table and filters the results, so even a short list of matches can require many reads.

### GSI queries

To look up orders by customer, specify the global secondary index (GSI) after the table name. This example assumes the index uses `CustomerId` and `CreatedAt` as its keys and projects `Status` and `Total`.

```sql
SELECT "OrderId", "CustomerId", "CreatedAt", "Status", "Total"
FROM "Orders"."CustomerId-CreatedAt-index"
WHERE "CustomerId" = 'CUST#42'
  AND "CreatedAt" >= '2026-05-01T00:00:00Z';
```

### Insert, update and delete a test item {#batch-operations}

Use an empty test table and run each statement separately. The [update](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.update.html) changes two attributes of the item you just inserted. The last statement deletes that item.

```sql
INSERT INTO "Orders" VALUE {
  'OrderId': 'ORD#10002',
  'CreatedAt': '2026-05-15T09:30:00Z',
  'CustomerId': 'CUST#42',
  'Status': 'PENDING',
  'Total': 149.99
};

UPDATE "Orders"
SET "Status" = 'PAID'
SET "Total" = 159.99
WHERE "OrderId" = 'ORD#10002'
  AND "CreatedAt" = '2026-05-15T09:30:00Z';

DELETE FROM "Orders"
WHERE "OrderId" = 'ORD#10002'
  AND "CreatedAt" = '2026-05-15T09:30:00Z';
```

## Pagination

Use the arrows to move through the results. Choose 10, 25, 50, 100, 200 or 300 items per page.

## Inline item editing {#inline-item-crud}

In the results grid, edit an attribute in place or add an item with the attribute editor. Choose the type of each new attribute, such as a string, number, Boolean, list or map. Check both key values before confirming a deletion.

</details>

<details>
<summary>Table management and secondary indexes</summary>

## Table management

Open [Manage in Ultimate](/docs/dockit/dynamodb-manage-metrics) and check the AWS account and region. Your account needs permission for each operation.

### Viewing tables

Check the item count, storage size, status, billing mode, partition key, sort key and index count for each table.

### Creating tables

1. Enter a table name and a partition key. Add a sort key if you need one. Keys can be strings, numbers or binary values.
2. Choose on-demand capacity or provision read and write capacity units.
3. Define secondary indexes and choose which changes DynamoDB Streams should record, if enabled.
4. Review the keys, capacity and stream settings before creating the table.

### Modifying tables

- Change the billing mode or table class and set scaling limits for provisioned capacity.
- Manage global secondary indexes, choose the time-to-live attribute and configure streams.
- Review encryption, point-in-time recovery and deletion protection. Add tags to identify the owner or environment.

### Monitoring

Use the last 24 hours of CloudWatch metrics to compare read and write capacity usage with throttling events.

### Advanced operations

**Truncate table** removes all items and keeps the table and its settings. **Delete table** removes the table too. Check the region, table name and available backups before either operation.

## GSIs and LSIs

Define local secondary indexes (LSIs) when you create the table. You can add or remove GSIs later. Open an index to check its status, keys, projection, item count, storage and provisioned throughput where applicable.

</details>

## FAQ

### Can I use DynamoDB Local without an AWS account?

Yes. Start a local instance and point DocKit to its endpoint. Use placeholder credentials for that instance. Keep the region and endpoint consistent across clients.

### What is included in Community?

The open-source Community edition includes the visual query builder, PartiQL editor and query history. AWS profiles, SSO, Assume Role, table management, bulk transfers and AI tools require Ultimate.

### Where are AWS credentials stored?

DocKit stores connection settings locally and uses the configured credentials to authenticate requests. Keep credentials out of shared queries and AI prompts.

### Can I manage tables and indexes?

Yes. With Ultimate and the required AWS permissions you can create tables, inspect indexes, adjust capacity and review CloudWatch metrics.
