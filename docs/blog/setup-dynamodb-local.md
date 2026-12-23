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

For a quick test, run DynamoDB Local in memory with Docker. To keep your tables between runs, use [Docker Compose](#compose). If you don’t use Docker, [run the JAR with Java](#java). All three setups use port `8000`, so run one at a time.

If DynamoDB Local is already running, [connect DocKit](#dockit) to your local endpoint. If you’ve loaded the sample orders, [query them by partition key](#lookup) or [check the delivery list with PartiQL](#partiql).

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

DocKit can connect to an empty database as soon as DynamoDB Local starts, even if you haven’t set up the AWS CLI.

1. In [DocKit](/download#dockit), open **Connect**. Click **+** in the lower right and select **DynamoDB**.
2. Choose **Local**, name the connection and enter `http://127.0.0.1:8000` in **Endpoint URL**.
3. Leave **Table Filter** set to **All tables** and click **Test connection**. When the test succeeds, click **Confirm** and open the saved connection.

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/connection-en.webp"
    :width="2448"
    :height="1520"
    alt="The New connection dialog over DocKit’s saved connections. The test at http://127.0.0.1:8000 found the Users table."
  />
  <figcaption>This instance already has a Users table. On a fresh instance, a successful test can show an empty table list.</figcaption>
</figure>

<div id="creating-your-first-local-table"></div>

### Create the Users table in DocKit Ultimate {#dockit-create-table}

The example stores each customer’s latest order in `Users`. If you’re using DocKit Community, [create the table with the AWS CLI](#verify).

1. Open **Manage**, select your local connection and click **Create New Table**.
2. Enter `Users` for **Table Name** and `userId` for **Partition Key**. Keep the type **String** and leave **Sort Key** blank.
3. Leave capacity at **On-Demand** and skip secondary indexes. On the **Review** screen, check that the partition key reads `userId (S)` before you click **Create Table**.

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/table-en.webp"
    :width="2448"
    :height="1520"
    alt="DocKit Manage shows the new Users table as ACTIVE, with zero items and On-Demand billing."
  />
  <figcaption>With the status at ACTIVE and the item count at zero, the table is ready for its first order.</figcaption>
</figure>

## Check the local endpoint with the AWS CLI {#verify}

Use [AWS CLI v2](https://aws.amazon.com/cli/) to list the tables and write a sample order. The CLI needs credentials and a region to sign requests, but the temporary values below work locally without an AWS account.

Keep `--endpoint-url` on every AWS CLI command so requests go to your local server.

```bash
export AWS_ACCESS_KEY_ID=dummy AWS_SECRET_ACCESS_KEY=dummy
export AWS_REGION=us-east-1 AWS_PAGER=""
export DDB_LOCAL=http://127.0.0.1:8000

aws dynamodb list-tables --endpoint-url "$DDB_LOCAL" --output json
```

An empty database returns `{"TableNames": []}`. If you see the `Users` table you just created in DocKit, [skip ahead to writing the order](#test-item).

If your own data is in a table named `Users`, run the example on a separate local instance.

If the CLI can’t connect right after startup, wait a few seconds and try again. A browser may return HTTP 400 for the same URL even when DynamoDB Local is ready.

Use the same terminal for the rest of the AWS commands. Close it when you’re done to clear the temporary credentials.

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

Once the table is ready, the CLI prints the list. Check that `TableNames` includes `Users`.

## Write a customer record and read it back {#test-item}

Maya Chen wants to know when order `SO-10482` will arrive. Save the order number and delivery details in her customer record. If `demo-1` already exists, the write condition prevents DynamoDB from overwriting it.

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

The CLI prints nothing when the write succeeds. Read the item back by partition key to check the name, order number and city.

```bash
aws dynamodb get-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --key '{"userId":{"S":"demo-1"}}' --consistent-read \
  --query 'Item.[name.S, lastOrder.S, delivery.M.city.S]' --output text
```

```text
Maya Chen    SO-10482    Seattle
```

This confirms the read and write. To check that the order survives a restart with Compose, [recreate the container](#recreate) before looking up Maya’s delivery window in DocKit.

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

Deliveries scheduled for 09:00 to 12:00 in Seattle, Tacoma and Redmond are running late. The dispatcher’s call list has four customer IDs. Does it cover everyone on the morning route?

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/partiql-en.webp"
    :width="2448"
    :height="1520"
    alt="Three PartiQL statements and four morning orders on the left. On the right, DocKit’s AI Assistant marks Eli Martin’s SO-10478 as the only order without a call."
  />
  <figcaption>The query on the left found four morning orders. On the right, AI Assistant checks those orders against the three customers dispatch has called.</figcaption>
</figure>

The first query needs only Maya’s record. For the next two, <a href="/examples/dynamodb-local-users.json" download="dynamodb-local-users.json">download the remaining 11 sample records</a> and save `dynamodb-local-users.json` in your current directory. Run the import once.

```bash
aws dynamodb transact-write-items --endpoint-url "$DDB_LOCAL" \
  --transact-items file://dynamodb-local-users.json
```

If any key from `demo-2` through `demo-12` already exists, DynamoDB cancels the entire transaction without changing any records.

Paste the three queries into **PartiQL Editor**. Click the triangle beside each `SELECT` to run it separately. The first looks up Maya’s order. The next two let you compare the call list with the morning route.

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

The second query returns only three of the four IDs on the call list. To see why, put `demo-4` in place of `demo-1` in the first query. That order goes to Bellevue between noon and 3 pm.

The third query finds four morning orders across the three cities. Eli Martin’s order **SO-10478** in Tacoma is missing from the call list.

The second query checks four partition keys. The third returns just four orders but scans all 12 records because neither city nor delivery time is a key on this table. Try it only on the sample data. In the [visual query builder](/docs/dockit/dynamodb-query-editor), leaving the partition key blank triggers a scan warning.

In DocKit Ultimate, paste the four rows from the last query into [AI Assistant](/docs/dockit/agentic-datastudio#sidebar-assistant) on the right and ask, “We’ve called demo-1, demo-6 and demo-9. Who still needs a call?”

### Record the call without changing a newer order {#update-order}

Eli’s customer ID stays the same when he places a new order. After you call him, check both `userId` and `lastOrder` in the update so you only mark `SO-10478` as notified.

Run the `UPDATE` and the `SELECT` separately in DocKit’s PartiQL editor.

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

The result should show `Eli Martin` with `SO-10478` in both order fields. If the order has changed or the customer already has a `notifiedOrder` field, DynamoDB rejects the update with `ConditionalCheckFailedException`. Run the `SELECT` to see which condition failed.

To repeat the exercise, remove just the field you added. The customer record stays in place.

```sql
UPDATE "Users"
REMOVE "notifiedOrder"
WHERE "userId" = 'demo-3'
  AND "notifiedOrder" = 'SO-10478';
```

<div id="best-practices"></div>

### Test the query locally and on AWS {#aws-checks}

For a repeatable integration test, start with a fresh in-memory instance and load the same 12 records. Check the order IDs, not just the count. A list of four orders can still leave out Eli’s delivery.

On a table with a sort key, include both key values in the `WHERE` clause of an update. In this example, `userId` alone identifies the record.

DynamoDB Local can’t verify AWS role permissions. [Connect DocKit to an AWS test account](/products/dockit/dynamodb-gui-client#features), choose the role you want to check and run a read by partition key on a test table.

### Stop the in-memory Docker container {#stop}

Stop the [in-memory container](#docker) only when you’re finished with the data. Docker removes the container when it stops, and **you lose all its records**.

```bash
docker stop dynamodb-local
```

## Persist DynamoDB Local data with Docker Compose {#compose}

Free up port `8000` before starting Compose. This setup creates a separate database on disk. It won’t copy any records from the in-memory container.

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

Create the data folder in the same directory before starting Compose. The database process needs permission to write to it.

```bash
mkdir -p data
docker compose up -d
```

Connect [with DocKit](#dockit) or [with the AWS CLI](#verify), create `Users` and [write the sample order](#test-item). Look for `data/shared-local-instance.db` in the directory containing your Compose file.

### Read the order after recreating the container {#recreate}

Run both commands from the same directory so the new container uses the original data folder.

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

If you get `Maya Chen`, `SO-10482` and `Seattle` back, the order survived. You can [open the record in DocKit](#dockit) or stop Compose with the command below. The database file stays on disk.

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

Look for `dynamodb_local_latest.tar.gz: OK`. The download path says `v2.x`, but the archive we tested contained DynamoDB Local 3.3.2.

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

Check that the CLI and DocKit point to the same endpoint and that the table filter includes your table. If you changed ports, reopen the saved connection to check the list. In our tests with DocKit 2.1.0, the filter preview sometimes showed tables from the previous port.

Without `-sharedDb`, DynamoDB Local [chooses a database file by access key ID and region](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html). We created `Users` with the key ID `dummy` in `us-east-1`. Changing just the key ID or just the region gave us an empty table list at the same endpoint.

| Local database file | Tables |
| --- | --- |
| `dummy_us-east-1.db` | `Users` |
| `another_us-east-1.db` | None |
| `dummy_us-west-2.db` | None |

When we switched back to `dummy` and `us-east-1`, we could read the order again. DocKit 2.1.0 uses that pair in Local mode.

To reopen an older table, use the original key ID, region and data directory. Adding `-sharedDb` later opens a separate file. It doesn’t merge the existing databases.

### What if port 8000 is taken?

In Docker or Compose, change the port mapping to `127.0.0.1:8001:8000`. Point both `DDB_LOCAL` and DocKit’s **Endpoint URL** to `http://127.0.0.1:8001`. The container still listens on port `8000`.

### Why is the container running but the first request fails?

If SQLite reports that it can’t open the database file, check who can write to the directory mounted at `/home/dynamodblocal/data`. On our Mac, the container user lacked write access. We fixed it by creating the directory on the host first and [mounting it with Compose](#compose).

### Why did the second write fail?

In this example, `ConditionalCheckFailedException` means `demo-1` already exists. [Read the original record](#test-item) to see what’s there.

If the CLI reports missing credentials or a missing region, repeat the [CLI setup](#verify) in your current terminal.

*Tested on December 22, 2026, on macOS with Docker 29.8.2, Compose 5.6.0, AWS CLI 2.34.0, Java 21 and DocKit 2.1.0.*
