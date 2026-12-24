---
title: How to Install DynamoDB Local with Docker, Docker Compose or Java
description: Run DynamoDB Local with Docker or Java. Create a table, query orders in DocKit, update a record with PartiQL and verify that Docker Compose keeps your data.
date: 2026-04-23
tags: ["DynamoDB", "Tutorial"]
cover:
  src: /blog/covers/setup-dynamodb-local.webp
  thumbnail: /blog/covers/setup-dynamodb-local-thumb.webp
  preview: /blog/dynamodb-local/partiql-en.webp
  alt: "DocKit shows four DynamoDB Local orders in the PartiQL editor. AI Assistant flags SO-10478 in Tacoma for a call."
head:
  - - meta
    - name: keywords
      content: DynamoDB Local, Docker, Docker Compose, AWS CLI, Java, DocKit, PartiQL
  - - link
    - rel: canonical
      href: https://www.geekfun.club/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/blog/setup-dynamodb-local
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "How to Install DynamoDB Local with Docker, Docker Compose or Java",
        "description": "Run DynamoDB Local with Docker or Java. Create a table, query orders in DocKit, update a record with PartiQL and verify that Docker Compose keeps your data.",
        "image": "https://www.geekfun.club/blog/covers/setup-dynamodb-local.webp",
        "author": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "url": "https://www.geekfun.club"
        },
        "publisher": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.geekfun.club/geekfun.png"
          }
        },
        "datePublished": "2026-04-23",
        "dateModified": "2026-12-23",
        "inLanguage": "en",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.geekfun.club/blog/setup-dynamodb-local"
        },
        "keywords": ["DynamoDB Local", "Docker", "Docker Compose", "AWS CLI", "Java", "DocKit", "PartiQL"],
        "articleSection": "Database Development"
      }
---

<script setup>
import BlogScreenshot from '../.vitepress/theme/components/blog/BlogScreenshot.vue'
</script>

# How to Install DynamoDB Local with Docker, Docker Compose or Java

For a quick test, run DynamoDB Local in memory with Docker. Use [Docker Compose](#compose) to keep your tables between runs, or [run the JAR with Java](#java) if you don’t have Docker. All three examples use port `8000`, so start only one at a time.

If DynamoDB Local is running, [connect DocKit](#dockit). With the sample orders in place, you can [look up a delivery by partition key](#lookup) or [use PartiQL to find a customer missing from the call list](#partiql).

<div id="quick-start-dynamodb-local-setup"></div>

## Run DynamoDB Local with Docker {#docker}

Start Docker, then open a new Bash or Zsh terminal and run [Amazon’s DynamoDB Local image](https://hub.docker.com/r/amazon/dynamodb-local).

```bash
docker run -d --rm --name dynamodb-local \
  -p 127.0.0.1:8000:8000 \
  amazon/dynamodb-local:latest \
  -jar DynamoDBLocal.jar -inMemory -sharedDb
```

DynamoDB Local listens at `http://127.0.0.1:8000`. The `-sharedDb` flag lets DocKit and the AWS CLI read and write to the same database. With `-inMemory`, **stopping the container erases all its tables and records**.

## Connect DocKit to DynamoDB Local {#dockit}

DocKit can connect as soon as DynamoDB Local starts, even if you haven’t created a table or set up the AWS CLI.

1. In [DocKit](/download#dockit), open **Connect**. Click **+** in the lower right and select **DynamoDB**.
2. Choose **Local**, name the connection and enter `http://127.0.0.1:8000` in **Endpoint URL**.
3. Leave **Table Filter** set to **All tables** and click **Test connection**. When the test succeeds, click **Confirm** and open the saved connection.

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/connection-en.webp"
    :width="2784"
    :height="1824"
    alt="The New connection dialog over DocKit’s saved connections. The test at http://127.0.0.1:8000 found the Users table."
  />
  <figcaption>This instance already has a Users table. On a fresh instance, a successful test can show an empty table list.</figcaption>
</figure>

<div id="creating-your-first-local-table"></div>

### Create the Users table in DocKit Ultimate {#dockit-create-table}

Each record in `Users` holds a customer’s latest order. If you use DocKit Community, [create the table with the AWS CLI](#verify).

1. Open **Manage**, select your local connection and click **Create New Table**.
2. Enter `Users` for **Table Name** and `userId` for **Partition Key**. Keep the type **String** and leave **Sort Key** blank.
3. Leave capacity at **On-Demand** and skip secondary indexes. On the **Review** screen, check that the partition key reads `userId (S)` before you click **Create Table**.

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/table-en.webp"
    :width="2784"
    :height="1824"
    alt="DocKit Manage shows the new Users table as ACTIVE, with zero items and On-Demand billing."
  />
  <figcaption>With the status at ACTIVE and the item count at zero, the table is ready for its first order.</figcaption>
</figure>

## Check the local endpoint with the AWS CLI {#verify}

Use [AWS CLI v2](https://aws.amazon.com/cli/) to list the tables and write a sample order. The CLI needs credentials and a region to sign requests. The temporary values below work locally without an AWS account.

Keep `--endpoint-url` on every AWS CLI command so requests go to your local server.

```bash
export AWS_ACCESS_KEY_ID=dummy AWS_SECRET_ACCESS_KEY=dummy
export AWS_REGION=us-east-1 AWS_PAGER=""
export DDB_LOCAL=http://127.0.0.1:8000

aws dynamodb list-tables --endpoint-url "$DDB_LOCAL" --output json
```

An empty database returns `{"TableNames": []}`. If the list includes the `Users` table you just created in DocKit, [skip to the first write](#test-item).

If `Users` contains your own data, run the example on a separate local instance.

Give the server a few seconds if the CLI can’t connect on the first try. Opening the same URL in a browser can return HTTP 400 even when DynamoDB Local is ready.

Run the remaining AWS commands in this terminal. Close it when you’re done to clear the temporary credentials.

### Create Users with the AWS CLI {#create-your-first-local-table}

Run these commands only if `Users` is missing from the list. They create a table with `userId` as its string partition key.

```bash
aws dynamodb create-table --endpoint-url "$DDB_LOCAL" \
  --table-name Users \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --query 'TableDescription.TableStatus' --output text

aws dynamodb wait table-exists --table-name Users --endpoint-url "$DDB_LOCAL"
aws dynamodb list-tables --endpoint-url "$DDB_LOCAL" --output json
```

Once the table is ready, the CLI lists the tables again. Check that `TableNames` includes `Users`.

## Write a customer record and read it back {#test-item}

Maya Chen wants to know when order `SO-10482` will arrive. Save the order number, city and delivery window in her customer record. The condition on this write protects any existing record with the key `demo-1`.

```bash
aws dynamodb put-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --condition-expression 'attribute_not_exists(userId)' \
  --item '{
    "userId":    {"S":"demo-1"},
    "name":      {"S":"Maya Chen"},
    "tier":      {"S":"Gold"},
    "orders":    {"N":"12"},
    "lastOrder": {"S":"SO-10482"},
    "delivery":  {"M":{"city":{"S":"Seattle"},"slot":{"S":"09:00-12:00"}}}
  }'
```

A successful write produces no output. Read the record back by partition key and check the name, order number and city.

```bash
aws dynamodb get-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --key '{"userId":{"S":"demo-1"}}' --consistent-read \
  --query 'Item.[name.S, lastOrder.S, delivery.M.city.S]' --output text
```

```text
Maya Chen    SO-10482    Seattle
```

With Compose, you can [recreate the container](#recreate) now to see whether the order persists. Then open DocKit to check Maya’s delivery window.

<div id="querying-dynamodb-local-with-dockit"></div>

## Query DynamoDB Local by partition key in DocKit {#lookup}

Open the [local connection](#dockit) under **Connect** and select **Users**. In **Query UI**, set **Select Index** to **Table - Users**.

Enter `demo-1` without quotes in the `userId` field. Click **Run** and open **JSON view**.

<figure class="report-figure">
  <div class="blog-frame">
    <video controls muted loop playsinline preload="none" width="1836" height="1140" style="width: 100%; height: auto" poster="/blog/dynamodb-local/lookup-en.webp" src="/blog/dynamodb-local/lookup-en.mp4" aria-label="Query demo-1 by partition key and inspect the delivery map in DocKit">
      <a href="/blog/dynamodb-local/lookup-en.mp4">Play the query demo</a>
    </video>
  </div>
  <figcaption>For order SO-10482, delivery.slot shows 09:00 to 12:00. <a href="/blog/dynamodb-local/lookup-en.gif" target="_blank" rel="noopener">View as GIF</a></figcaption>
</figure>

<div id="partiql-editor"></div>

### Use PartiQL to find out who still needs a call {#partiql}

Four deliveries on the 09:00 to 12:00 route through Seattle, Tacoma and Redmond are running late, including Maya’s. The dispatcher’s call list has four customer IDs. Compare them with the delivery records to see who’s missing.

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/partiql-en.webp"
    :width="2784"
    :height="1824"
    alt="Three PartiQL statements and four morning orders on the left. On the right, DocKit’s AI Assistant marks Eli Martin’s SO-10478 as the only order without a call."
  />
  <figcaption>The query on the left found four morning orders. On the right, AI Assistant checks those orders against the three customers dispatch has called.</figcaption>
</figure>

You can run the first query with Maya’s record alone. For the other two, <a href="/examples/dynamodb-local-users.json" download="dynamodb-local-users.json">download the remaining 11 sample records</a> and save `dynamodb-local-users.json` in your current directory. Run the import once.

```bash
aws dynamodb transact-write-items --endpoint-url "$DDB_LOCAL" \
  --transact-items file://dynamodb-local-users.json
```

If any key from `demo-2` through `demo-12` already exists, DynamoDB cancels the entire transaction and leaves the table unchanged.

Paste the queries into **PartiQL Editor** and click the triangle beside each `SELECT` to run it separately. The first looks up Maya’s order. The second checks the IDs on the call list, and the third finds every morning delivery on the route.

```sql
SELECT "name", "lastOrder",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "userId" = 'demo-1';

SELECT "userId", "name", "lastOrder",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "userId" IN ['demo-1', 'demo-4', 'demo-6', 'demo-9']
  AND "delivery".slot = '09:00-12:00';

SELECT "lastOrder", "name", "userId", "tier",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "delivery".city IN ['Seattle', 'Tacoma', 'Redmond']
  AND "delivery".slot = '09:00-12:00';
```

The second query returns three orders for the four IDs on the call list. To check the fourth customer, replace `demo-1` with `demo-4` in the first query. That order goes to Bellevue between noon and 3 pm.

The third query returns four morning deliveries. Compare those customer IDs with the second result. The dispatcher still needs to call Eli Martin in Tacoma about order **SO-10478**.

The lookup by ID reads the items for four partition keys. The route query scans all 12 records to find four matches because neither city nor delivery time is a key. Run the route query only on the sample table. The [visual query builder](/docs/dockit/dynamodb-query-editor) warns you about a scan if you leave the partition key blank.

In DocKit Ultimate, paste the four rows from the last query into [AI Assistant](/docs/dockit/agentic-datastudio#sidebar-assistant) on the right and ask, “We’ve called demo-1, demo-6 and demo-9. Who still needs a call?”

### Record the call without changing a newer order {#update-order}

If Eli places another order while you’re on the phone, his customer ID stays the same. Check both `userId` and `lastOrder` in the update so you mark only `SO-10478` as notified.

After the call, run the `UPDATE` in DocKit’s PartiQL editor, then run the `SELECT` separately to check what changed.

```sql
UPDATE "Users"
SET "notifiedOrder" = 'SO-10478'
WHERE "userId" = 'demo-3'
  AND "lastOrder" = 'SO-10478'
  AND attribute_not_exists(
    "notifiedOrder"
  );
```

```sql
SELECT "name", "lastOrder",
       "notifiedOrder"
FROM "Users"
WHERE "userId" = 'demo-3';
```

For `Eli Martin`, both order fields should now read `SO-10478`.

DynamoDB rejects the update if the latest order has changed or the record already has a `notifiedOrder` field. If you get `ConditionalCheckFailedException`, run the `SELECT` to see which condition failed.

To repeat the test, remove just the field you added. Eli’s customer record stays intact.

```sql
UPDATE "Users"
REMOVE "notifiedOrder"
WHERE "userId" = 'demo-3'
  AND "notifiedOrder" = 'SO-10478';
```

<div id="best-practices"></div>

### Test the query locally and on AWS {#aws-checks}

Start each integration test with the same 12 records in a fresh in-memory instance. Check the order IDs as well as the count. The call list and the morning route both have four entries, but only the route includes Eli.

For a table with a sort key, include both key values in the `WHERE` clause of an update. On this table, `userId` alone identifies the record.

DynamoDB Local can’t tell you whether an AWS role has read access. [Connect DocKit to an AWS test account](/products/dockit/dynamodb-gui-client#features), select the role and try reading a record by partition key from a test table.

### Stop the in-memory Docker container {#stop}

Wait until you’re done with the sample data. When you stop the [in-memory container](#docker), Docker removes it and **you lose all its records**.

```bash
docker stop dynamodb-local
```

## Persist DynamoDB Local data with Docker Compose {#compose}

Free up port `8000` before starting Compose. The configuration below creates a separate database on disk. Records from the in-memory container won’t carry over.

In a new directory, save the following configuration as `compose.yaml`.

```yaml
services:
  dynamodb:
    image: amazon/dynamodb-local:latest
    command: "-jar DynamoDBLocal.jar -sharedDb -dbPath ./data"
    working_dir: /home/dynamodblocal
    ports:
      - "127.0.0.1:8000:8000"
    volumes:
      - ./data:/home/dynamodblocal/data
```

Create the data folder alongside the Compose file. The database process inside the container needs write access to that folder.

```bash
mkdir -p data
docker compose up -d
```

Connect [with DocKit](#dockit) or [with the AWS CLI](#verify), create `Users` and [write the sample order](#test-item). Look for `data/shared-local-instance.db` in the directory containing your Compose file.

### Read the order after recreating the container {#recreate}

Run both commands from the same directory so the new container can reuse the original data folder.

```bash
docker compose down
docker compose up -d
```

Once [`list-tables`](#verify) shows `Users`, read the order without writing it again.

```bash
aws dynamodb get-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --key '{"userId":{"S":"demo-1"}}' --consistent-read \
  --query 'Item.[name.S, lastOrder.S, delivery.M.city.S]' --output text
```

If the result still shows `Maya Chen`, `SO-10482` and `Seattle`, the new container is reading the saved order. You can [open the record in DocKit](#dockit) or stop Compose. The database file stays on disk.

```bash
docker compose down
```

## Run DynamoDB Local with Java (no Docker) {#java}

Run `java -version` to check that you have Java 17 or later. If macOS can’t find the runtime, check `JAVA_HOME` in the same terminal.

From an empty directory, download the archive and checksum from [AWS](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html). These commands unpack the archive only if the SHA-256 checksum matches.

```bash
base=https://d1ni2b6xgvw0s0.cloudfront.net/v2.x
file=dynamodb_local_latest.tar.gz
curl -fsSLO "$base/$file" &&
  curl -fsSLO "$base/$file.sha256" &&
  shasum -a 256 -c "$file.sha256" &&
  tar -xzf "$file"
```

Look for `dynamodb_local_latest.tar.gz: OK`. We found DynamoDB Local 3.3.2 in the archive even though the download path says `v2.x`.

Start the server in the directory where you unpacked the archive.

```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar -sharedDb -port 8000
```

Keep this terminal open while you [connect with DocKit](#dockit) or [use the AWS CLI](#verify) in a second terminal.

When you’re done, press **Ctrl+C** in the first terminal. Next time, start the JAR from the same directory to reopen the database.

<div id="debugging-local-queries"></div>

## Troubleshooting DynamoDB Local {#troubleshooting}

### Why does the CLI see a table that DocKit can’t find?

Check that the CLI and DocKit use the same endpoint and that the table filter includes your table. In DocKit 2.1.0, we sometimes saw tables from the previous port in the filter preview. After changing ports, reopen the saved connection to see the current list.

Without `-sharedDb`, DynamoDB Local [chooses a database file by access key ID and region](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html). We created `Users` with the key ID `dummy` in `us-east-1` and kept the endpoint the same. Changing either the key ID or the region gave us an empty table list.

| Local database file | Tables |
| --- | --- |
| `dummy_us-east-1.db` | `Users` |
| `another_us-east-1.db` | None |
| `dummy_us-west-2.db` | None |

When we switched back to `dummy` and `us-east-1`, we could read the order again. DocKit 2.1.0 uses that pair in Local mode.

To reopen an older table, use the original key ID, region and data directory. Adding `-sharedDb` later opens a separate file without merging the existing databases.

### What if port 8000 is taken?

In Docker or Compose, change the port mapping to `127.0.0.1:8001:8000`. Point both `DDB_LOCAL` and DocKit’s **Endpoint URL** to `http://127.0.0.1:8001`. The container still listens on port `8000`.

### Why is the container running but the first request fails?

If SQLite can’t open the database file, check whether the container user can write to the directory mounted at `/home/dynamodblocal/data`. On our Mac, we fixed the permissions problem by creating the directory on the host first and [mounting it with Compose](#compose).

### Why did the second write fail?

If you run the first write twice, DynamoDB returns `ConditionalCheckFailedException` because `demo-1` already exists. [Read the saved record](#test-item) to check the order.

If the CLI reports missing credentials or a missing region, repeat the [CLI setup](#verify) in your current terminal.

*Tested on December 22, 2026, on macOS with Docker 29.8.2, Compose 5.6.0, AWS CLI 2.34.0, Java 21 and DocKit 2.1.0.*
