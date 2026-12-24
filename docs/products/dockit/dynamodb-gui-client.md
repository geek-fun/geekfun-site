---
title: "DynamoDB GUI Client | DocKit"
description: "Query AWS tables and DynamoDB Local with PartiQL or the visual query builder in DocKit for macOS, Windows and Linux. Ultimate adds AWS SSO and named profiles."
layout: dockit-client
database: DynamoDB
preview: "The PartiQL editor shows each item’s attributes below the statement. The AI assistant on the right requires Ultimate."
head:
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
        "description": "Query AWS tables and DynamoDB Local with PartiQL or the visual query builder in DocKit for macOS, Windows and Linux. Ultimate adds AWS SSO and named profiles.",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## Query DynamoDB Local and AWS tables {#features}

For a quick lookup, enter the partition key in the visual builder. If you’ll run the query again, save it in the PartiQL editor. Both work with DynamoDB Local and AWS tables.

### Test a query with DynamoDB Local

[Start DynamoDB Local](/blog/setup-dynamodb-local), then choose **New Connection → DynamoDB → Local**. Enter the endpoint, typically `http://127.0.0.1:8000`. DocKit supplies placeholder credentials. You can connect before creating any tables, without an AWS account.

Once you’ve [added the sample customer](/blog/setup-dynamodb-local#test-item) to `Users`, run this statement in the PartiQL editor.

```sql
SELECT "name", "lastOrder", "delivery".city
FROM "Users"
WHERE "userId" = 'demo-1'
```

The query returns one row for Maya Chen’s Seattle order, `SO-10482`. If the table opens but the query returns nothing, check `userId`. If the table appears only in the CLI, check the [local database settings](#local-tables).

In the [delivery example](/blog/setup-dynamodb-local#partiql), four customers have morning orders and the dispatcher has called three of them. The AI assistant in Ultimate compares the four rows from PartiQL with the call list to find the customer who still needs a call.

[![DocKit shows four DynamoDB orders beside the AI assistant’s call list. Eli Martin is the remaining customer.](/blog/dynamodb-local/partiql-en.webp)](/blog/dynamodb-local/partiql-en.webp)

### Connect to DynamoDB with AWS SSO

When staging and production both have an `Orders` table, save a connection for each account. In DocKit Ultimate, choose **SSO**, sign in through AWS IAM Identity Center and select the account, role and region. Give a read-only connection a name like `prod-readonly · us-east-1`. The AWS role determines what you can do.

Choose **Profile** to reuse a named AWS CLI profile. For cross-account access, [connect with Assume Role](/docs/dockit/connect-to-server#connect-to-dynamodb) and specify the source profile and target role ARN.

### Look up an item by key

Choose a table or index in the [visual query builder](/docs/dockit/dynamodb-query-editor) and enter the partition key value. A sort key condition narrows the read. DynamoDB applies attribute filters after reading the items. Leave the partition key blank and the builder warns you about a scan.

[![Setting a partition key and inspecting matching items in the DynamoDB query builder](/dockit-dynamodb-query-ui.webp)](/dockit-dynamodb-query-ui.webp)

### Reuse a PartiQL statement

If `OrderId` is the string partition key of `Orders`, this statement reads just that partition. Filtering by a non-key attribute like `Status` alone would [scan the table](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.select.html).

```sql
SELECT * FROM "Orders" WHERE "OrderId" = 'ORD#10001';
```

Press **⌘ + Enter** on macOS or **Ctrl + Enter** on Windows and Linux. The editor suggests table and attribute names. Reopen previous statements and visual queries from [Query History](/docs/dockit/query-history).

### Export rows or move a table

Use the results toolbar to export the rows your query returned. To move a whole table, use the [Import & Export wizard](/docs/dockit/import-export) in Ultimate with JSON or CSV. Before importing, check how the wizard maps numbers, lists and maps.

[![DynamoDB source and destination fields in the import wizard](/dockit-dynamodb-import-export.webp)](/dockit-dynamodb-import-export.webp)

### Inspect capacity and permissions

In [Ultimate](/pricing), open [Manage](/docs/dockit/dynamodb-manage-metrics) to check secondary indexes, capacity and CloudWatch metrics. If you often look up orders by customer, check whether an index uses `CustomerId` as its partition key.

In [Agentic Data Studio](/docs/dockit/agentic-datastudio), ask “Which index on Orders lets me look up a customer without scanning the table? Show me the partition key and sort key.” Review the [connection permissions](/docs/dockit/ai-permissions) first. The model provider may receive table metadata and results returned by tools.

## DocKit vs Dynobase {#comparison}

| Task | DocKit | Dynobase |
| --- | --- | --- |
| Find an item | Use the visual builder or write PartiQL. | Explore a table and filter items in the grid. |
| Plan a data model | Inspect the keys and indexes of an existing table. | Design a single-table model in the [modeling workspace](https://dynobase.dev/). |
| Export data | Export query results or use Ultimate for bulk transfers. | Export selected items or schedule local exports. |
| Follow an order across services | Open DynamoDB and a search cluster in the same client. | Work in a dedicated DynamoDB client. |

[Compare DocKit and Dynobase on pricing, AWS sign-in and AI tools](/products/dockit/dockit-vs-dynobase)

### When should I use NoSQL Workbench?

Use [AWS NoSQL Workbench](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/workbench.html) to model partition keys and secondary indexes before you create a table. Once the table exists, use DocKit to look up an order in DynamoDB and switch to OpenSearch to check whether the indexed status matches.

[Compare five DynamoDB clients on the same table](/blog/best-dynamodb-gui-client-2026)

## Connect to a local instance or AWS {#getting-started}

[Download DocKit](/download#dockit). Choose the universal DMG for Mac, EXE or MSI for Windows x64, or DEB, RPM or AppImage for Linux x86-64. Open **New Connection** and choose **DynamoDB**.

- For local development, choose **Local** and enter the DynamoDB Local endpoint. Test and save the connection, then open a table and look up a known partition key.
- On AWS, choose the region that hosts the table. Community supports access keys. [AWS profiles, SSO and Assume Role](/docs/dockit/connect-to-server#connect-to-dynamodb) require Ultimate.

### Why can the CLI see a local table that DocKit can’t? {#local-tables}

First check that DocKit and the CLI use the same endpoint. Without [`-sharedDb`](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html), DynamoDB Local selects a database file by access key ID and region. DocKit 2.1.0 uses `dummy` and `us-east-1` in Local mode. For a fresh test, start the instance with `-sharedDb` before creating a table so both clients use the same file. Existing tables stay in their original files.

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

Yes. Choose Local in DocKit and enter the endpoint of a running DynamoDB Local instance. Open the PartiQL editor and query a local table. DocKit Community supports both PartiQL and the visual builder.

### Can I use my team’s AWS profiles and MFA?

Yes. Ultimate reads `~/.aws/config` and `~/.aws/credentials` and supports SSO profiles and roles that require MFA. For connections using access keys or DynamoDB Local, Community includes the visual query builder and PartiQL editor.

### Where are AWS credentials stored?

DocKit stores connection settings locally and uses the configured credentials to authenticate requests. Keep credentials out of shared queries and AI prompts.

### Can I manage tables and indexes?

Yes. With Ultimate and the required AWS permissions you can create tables, inspect indexes, adjust capacity and review CloudWatch metrics.
