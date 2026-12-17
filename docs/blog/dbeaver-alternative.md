---
title: "Should you switch from DBeaver to SqlKit?"
description: "Compare SqlKit and DBeaver for PostgreSQL, MySQL and SQL Server. See Mac startup and memory tests, driver support, AI tools, MCP and subscription prices."
date: 2026-12-17
summary: "For everyday queries and reports in PostgreSQL or MySQL, SqlKit is a lighter alternative to DBeaver. On our Mac, SqlKit opened its first window in 0.35 seconds and used about a third as much memory as DBeaver at idle."
tags: ["SqlKit", "DBeaver", "SQL", "MCP"]
cover:
  src: /blog/covers/dbeaver-alternative.webp
  thumbnail: /blog/covers/dbeaver-alternative-thumb.webp
  width: 1200
  height: 675
  alt: "An arrow key points from an ivory DBeaver Community keycap to a blue SqlKit keycap."
---

# Should you switch from DBeaver to SqlKit?

Say you have an order open in PostgreSQL and need to check a payment in MySQL. In SqlKit you can switch to the billing connection, check the charge, then go back to the exact row you left open.

We build SqlKit at GEEKFUN. [SqlKit Community](/download#sqlkit) is a free, open-source alternative to DBeaver for macOS, Windows and Linux. Both drivers come with the app, along with drivers for SQL Server and ClickHouse.

DBeaver requires a paid subscription for its official MongoDB and DynamoDB drivers. We built [DocKit](/download#dockit) specifically for NoSQL. **DocKit Community is free forever and lets you query both databases.** For AI and MCP, [one Ultimate subscription covers SqlKit and DocKit](#plans) for $99 a year.

## SqlKit vs DBeaver at a glance

We tested SqlKit 1.1.0 and DBeaver Community 26.3.0 on the same M5 Mac. Where a feature costs extra, we list the least expensive desktop edition that includes it.

<div class="report-table">

| Feature | SqlKit | DBeaver |
| --- | --- | --- |
| DMG download | **48.8 MB** | 120 MB |
| First window | 0.35 s | 2.76 s |
| Idle memory | 164.1 MiB | 490.3 MiB |
| PostgreSQL | Native | JDBC |
| MySQL | Native | JDBC |
| SQL Server | Native | JDBC |
| CSV export | Free | Free |
| SSH tunnel | Ultimate | Free |
| Basic AI chat | Ultimate | Free |
| Local MCP | Ultimate | Lite |
| MongoDB, DynamoDB | Free via DocKit | Lite |

</div>

## Database support and JDBC drivers {#database-support}

All [68 connection profiles](/docs/sqlkit/supported-databases) are available in SqlKit Community. The built-in Rust drivers for [PostgreSQL](/docs/sqlkit/postgresql-gui-client), [MySQL](/docs/sqlkit/mysql-gui-client), [SQL Server](/docs/sqlkit/sql-server-gui-client), ClickHouse, SQLite and SQLCipher work without Java.

<figure class="report-figure">
  <a href="/blog/introducing-sqlkit/sqlkit-adapter-architecture.png" target="_blank" rel="noopener">
    <img src="/blog/introducing-sqlkit/sqlkit-adapter-architecture.png" width="2400" height="1360" loading="lazy" decoding="async" alt="SqlKit uses built-in Rust drivers, compatible database protocols, HTTP SQL and a JDBC bridge." />
  </a>
  <figcaption>Oracle and Snowflake use the JDBC bridge. SqlKit can download the Java runtime and driver when you first need them.</figcaption>
</figure>

DBeaver has an advantage if a vendor sent you a JAR with its own JDBC driver. You can load that file in [Driver Manager](https://dbeaver.com/docs/dbeaver/Driver-Manager/). In [SqlKit's JDBC settings](/docs/sqlkit/supported-databases#jdbc-manager) you can install and update drivers from the catalog, but you can't add a local JAR.

Does your team connect through a bastion host? DBeaver Community includes [SSH tunnels](https://dbeaver.com/docs/dbeaver/SSH-Configuration/). In SqlKit, [SSH, interactive ER diagrams and bulk transfers](/docs/sqlkit/capabilities#requirements) require Ultimate.

## How much lighter is SqlKit on a Mac?

The [SqlKit 1.1.0 universal DMG](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) covers Intel and Apple silicon Macs in one download. It's about **59% smaller** than the [DBeaver Community 26.3.0 DMG for Apple silicon](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0). The table uses GitHub's download sizes. We used the exact byte counts for the percentage.

For a quick lookup, we care about how long we wait for a window to appear. The median was **0.35 seconds for SqlKit and 2.76 seconds for DBeaver**. When we leave the client open all day, memory matters more. With no database connected, SqlKit used 164.1 MiB and DBeaver used 490.3 MiB. We didn't time server queries.

<details>
<summary>How we measured launch time and idle memory</summary>

We ran the test on December 17, 2026, on an Apple M5 Mac with 32 GiB of memory and macOS 27.2.1. We set up each app in advance and saved one SQLite connection. Both apps opened disconnected, with no queries running.

We discarded one warm-up launch per app, then ran five rounds, alternating which app went first. The launch times and memory figures are each app's medians across those five runs. You can download the measurements for <a href="/examples/macos-launch.csv" download>all ten launches</a>.

We timed each launch from the request to macOS until the first normal window at least 800 × 450 points in size appeared. We checked roughly every 20 ms. Twelve seconds after the window appeared, we added up the physical memory footprints of all processes in the app's macOS resource coalition, including its WebKit helpers.

A window can appear while the app is still loading. We didn't measure when it first accepted keystrokes, how long it took to display a large result set or how much memory it used under load.

</details>

## Switching between queries {#what-changes-when-you-switch}

DBeaver keeps saved scripts in the project's Scripts folder. When someone asks for last quarter's report, you can find it in Project Explorer and open it next to this quarter's in the [SQL editor](https://dbeaver.com/docs/dbeaver/SQL-Editor/).

In SqlKit, each connection has its own workspace tab. The toolbar shows the database you're about to query. Switch back to a connection and your filters and scroll position are still there. What we like about switching queries within a connection is how little moves. The toolbar and table list stay put while the SQL and its results fade in together.

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="Watch five saved queries in SqlKit (9 seconds)">
    <a href="/blog/sqlite/query-tabs.mp4">Watch five saved queries in SqlKit (9 seconds)</a>
  </video>
  <figcaption>Five tabs in nine seconds in SqlKit 1.1.0. We loaded the results before recording so you can see the transitions.</figcaption>
</figure>

## Writing SQL and checking results {#sql-editor}

### Reading a PostgreSQL plan

Both free editions can show PostgreSQL and MySQL query plans. Say you want the 20 largest completed orders. Can PostgreSQL stop after reading 20 rows?

In SqlKit, press **F6** to open the [plan tree](/docs/sqlkit/query-editor#explain-plans) below the query. Follow the branches down from Limit. Before PostgreSQL can pick those 20 orders, it has to total the line items for each order and sort the totals.

<figure class="report-figure">
  <a href="/sqlkit-explain-tree.png" target="_blank" rel="noopener">
    <img src="/sqlkit-explain-tree.png" width="3842" height="2306" loading="lazy" decoding="async" alt="SqlKit shows a PostgreSQL execution plan with a Limit above a Sort, an aggregate and scans of monthly order partitions." />
  </a>
  <figcaption>The scans at the bottom show which monthly order partitions PostgreSQL plans to read.</figcaption>
</figure>

If you meant to query March alone, seeing January and February here is a reason to check your date filter. The costs are estimates. To measure elapsed time, `EXPLAIN ANALYZE` actually runs the statement.

For MySQL, SqlKit requests `EXPLAIN FORMAT=JSON`. SQL Server is where the free editions differ. SqlKit Community can show an estimated plan with `SET SHOWPLAN_TEXT ON`. [DBeaver requires a paid edition for SQL Server plans](https://dbeaver.com/docs/dbeaver/Query-Execution-Plan/).

### The same report in both editors {#run-the-same-query-in-both-clients}

You can try both editors without setting up a server. We put a camera shop's sample orders in one SQLite file and ran the same November report in both clients. Each row covers one store on one day.

> All records are synthetic. To follow along, download <a href="/examples/sales.sqlite" download>sales.sqlite</a> and the <a href="/examples/sqlite-sales.sql" download>report query</a>. For the original error, sample exports and checks, unpack the <a href="/examples/november-close.zip" download>full case (ZIP)</a> and run `python3 check-close.py` in that folder.

SqlKit includes the [SQLite adapter](/docs/sqlkit/sqlite-gui-client#sqlite). Choose **Connections → Add New Connection → SQLite → File → Open**, select the file, test and save the connection, then open **New Query**. When we created a [SQLite connection in DBeaver](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/) in a fresh workspace, it asked to download the Xerial JDBC driver. Connect once while you're online.

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-report.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit with seven tables in the sidebar, the November sales query and the first 100 of 360 results." />
  </a>
  <figcaption>SqlKit shows the first 100 of 360 rows. On November 1, “Store, East” had 16 paid orders and $2,232.44 in net sales.</figcaption>
</figure>

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver Community running the corrected November report with the first store totals and a fetch size of 200." />
  </a>
  <figcaption>DBeaver shows the same 16 orders and 223,244 cents in the first row. Our fetch size was 200.</figcaption>
</figure>

### Exporting results to CSV {#check-the-comma-before-you-migrate}

The <a href="/examples/sqlkit-november.csv" download>SqlKit export</a> and the <a href="/examples/dbeaver-november.csv" download>DBeaver export</a> matched across all six fields in every one of the 360 rows. In SqlKit a single click exported all four pages. In DBeaver you can either rerun the query or export just the rows you've fetched.

We tried **Use fetched rows** in DBeaver while the grid held 200 rows. The <a href="/examples/dbeaver-fetched.csv" download>file stopped on November 17</a> at the Central store. Every row we got was correct. A spot check of the first few lines would have missed the other 160.

<details>
<summary>Reproduce the export and check the files</summary>

In SqlKit, click **Export CSV** in the [results toolbar](/docs/sqlkit/query-editor#browse-and-export-data). Our grid displayed 100 rows at a time and the export included all four pages. Check for a row limit in your SQL or client settings before relying on the count.

In [DBeaver's export wizard](https://dbeaver.com/docs/dbeaver/Data-export/), choose **Export data → CSV → Query the database**. This runs the query again. Our sample stays the same between runs, but a live database may have picked up new transactions.

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver extraction settings with Use fetched rows selected and both selection checkboxes cleared." />
  </a>
  <figcaption>For the shorter file, select Use fetched rows while the grid still holds just the first 200 rows.</figcaption>
</figure>

Keep the header row and use commas and UTF-8. When you read the file back, the comma in the first store's name should stay inside a single field. Check the accent in `Café Market` too.

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

Run `python3 check-close.py` in the extracted folder to check both full exports and the 200-row sample. It works offline without an AI subscription.

</details>

## DBeaver AI Chat and SqlKit Data Studio {#ai-assistance}

[DBeaver Community includes AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/) for questions about your database and supports Ollama. Some actions, including fixing SQL errors in the editor, require a paid edition. In SqlKit Ultimate, the assistant sidebar picks up the current connection, schema and SQL from the editor.

To check the payment for that order, attach both the PostgreSQL and MySQL connections to one [Agentic Data Studio](/docs/sqlkit/agentic-datastudio) conversation and set [permissions](/docs/sqlkit/ai-permissions) for each. Ask the assistant to find the order in PostgreSQL, then use its payment reference to check the charges in MySQL. You can inspect the SQL it runs against each database.

SqlKit uses your own model, including local models served by Ollama or LM Studio. In either client, a cloud provider may charge for requests and receive your prompts, schema details and query results.

### Can the assistant find a counterexample?

In the sample database, the <a href="/examples/broken-join.sql" download>original dashboard query</a> and the report agree on 5,717 paid orders. They disagree by **$9,718.72**. Give the assistant read-only access to the sample, paste the dashboard SQL and start with <a href="/examples/order-10001.sql" download>order 10001</a>.

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit lists the two items, two captures of 6,000 cents each and refunds of 1,500 and 500 cents on order 10001." />
  </a>
  <figcaption>The customer paid $60 twice for a camera strap and a sling bag. After refunds of $15 and $5, the shop kept $100. The dashboard says $200.</figcaption>
</figure>

> The order count matches, but the money doesn't. Show me every payment and refund pair the join produces for 10001. Keep the November cutoff where it is.
>
> What would `SUM(DISTINCT cents)` do to those two payments? Find an order where the dashboard shows too little. Then group the errors by payment and refund counts and see if they explain the difference across all 12 locations.

<figure class="report-figure">
  <a href="/blog/sqlite/sales-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-en.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="Scripted SqlKit Data Studio conversation about two payment errors and a table of differences across 259 orders." />
  </a>
  <figcaption>We scripted this Data Studio conversation from the SQL results. We didn't call a live model.</figcaption>
</figure>

A useful answer has to explain <a href="/examples/return-cases.sql" download>order 11412</a> too. The shop charged $4.25 twice and refunded $8.50 once. The dashboard shows **−$8.50** on an order that should net zero. Halving every total would still leave this one wrong.

<details>
<summary>Check the assistant's answer against both queries and all 259 affected orders</summary>

Our seven tables cover 12 products and 12 locations including the web store. They contain 1,800 customers, 8,093 orders, 20,156 line items, 9,855 payment attempts including failures, and 1,834 refunds. Orders span October 25 to December 3, 2026, so you can check how the report treats refunds across month-end.

Run the original SQL in either client. The dashboard counts each order ID once but adds every payment and refund pair. Each of the two payments on order 10001 matches both refunds. The query counts $240 in payments and $40 in refunds. Deduplicating by amount would throw away one legitimate $60 payment. On order 11412, the one refund gets subtracted twice.

<<< @/public/examples/broken-join.sql

The <a href="/examples/reconcile-orders.sql" download>reconciliation query</a> groups the differences by charge and refund counts. A positive number means the dashboard overstated revenue.

<div class="report-table">

| Charges | Refunds | Orders | Error (USD) |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

The 103 undercounts offset part of the overstatement in the other two groups. Together the 259 orders explain why the dashboard shows $698,831.73 and finance reports $689,113.01.

Finance counts November orders with at least one successful charge, even if later refunded in full. Refunds settled before December 1 go against the original order date, so a November refund on an October sale stays off the report.

The corrected query totals payments and refunds separately before joining them. Each side now contributes at most one row per order. The `LEFT JOIN` keeps orders without a refund.

<<< @/public/examples/sqlite-sales.sql

Of 6,128 November orders, customers paid for 5,717. Subtracting $58,139.08 in settled refunds from $747,252.09 in payments gives $689,113.01, matching finance without changing the cutoff.

</details>

## Connecting Codex over MCP {#mcp}

Once the report lives in your codebase, you can ask Codex to write a regression test against a saved connection. [SqlKit MCP Bridge](/docs/sqlkit/mcp-bridge) comes with Ultimate. DBeaver 26.3 has a [local MCP server](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/) in Lite, Enterprise and Ultimate. In DBeaver set the connection to read-only before exposing it to the agent.

In SqlKit we can give the agent read access to the sample and hide the other connections. Database credentials stay in SqlKit, though the model can still receive query results.

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-en.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit MCP Bridge settings with the Codex command, Read-only selected and no active client sessions." />
  </a>
  <figcaption>The bridge is running, with no client attached. We set up the example without starting a live MCP session.</figcaption>
</figure>

<details>
<summary>Connect Codex to the sample and test both orders</summary>

1. In SqlKit, set AI access to **Read-only** for the sample and **No access** for unrelated connections. Check each connection for overrides.
2. Open **Settings → MCP Bridge** and check that the bridge is running. Register it in Codex with the command below. SqlKit 1.1.0 needs version 0.1.15 or later of the MCP package.
3. Run `codex mcp list`, then start a new session and ask Codex to list the connections it can see. If anything outside the test shows up, stop and check the permissions.

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

Once you've checked the session list and the connections Codex can see, try these prompts in sequence.

> Reproduce the discrepancy with read-only queries. Write a test that fails against the current report, then propose a fix. Use integer cents and keep orders that have no refund.
>
> Check that order 10001 nets 10,000 cents and 11412 nets zero. Two errors could cancel each other out in the monthly total. Compare the corrected report with the finance figures for each store on each day.

The <a href="/examples/check-close.py" download>Python check</a> verifies both orders and compares every field across all 360 rows. It catches a single store's bad total for one day even if the month still adds up to 68,911,301 cents.

</details>

## Free editions and subscription prices {#plans}

Both our Community editions are free. Use SqlKit for SQL and [DocKit Community](/download#dockit) to browse MongoDB documents or query DynamoDB with PartiQL.

The <a href="/examples/sqlite-product-mix.sql" download>product mix query</a> tells us retail customers ordered 1,250 batteries. How many did they keep? The sample records refunds against whole orders. If your warehouse stores itemized returns in MongoDB, take the order number to DocKit to check what came back.

DBeaver lets you keep SQL and NoSQL connections in one app. Its official [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) and [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) drivers start with Lite at $113 a year.

**One GEEKFUN Data Studio Ultimate subscription covers SqlKit and DocKit.** Sign in to both with the same account to use the AI assistant and MCP Bridge at no extra charge. You supply the model.

<div class="report-table">

| Individual subscriptions (USD) | Monthly | Yearly |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | Annual only | $510 |

</div>

At the December 17, 2026 list prices, Ultimate for both apps costs **$14 less per year** than [DBeaver Lite](https://dbeaver.com/edition/).

## What to try before switching {#switching}

For everyday PostgreSQL or MySQL work, [download SqlKit Community](/download#sqlkit) and open a query you run every week. Pick a closed reporting period, run it in both clients and compare the full exports. Try switching between the report and a second connection while the results are open.

DBeaver Community is a better fit if you need a custom JDBC driver or want SSH tunneling for free.

You can try Data Studio and MCP with the [free 7-day Ultimate trial](/pricing#trial) without a credit card. See whether your model catches both order errors before you [choose a monthly or annual subscription](/pricing#pricing).
