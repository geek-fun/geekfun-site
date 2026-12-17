---
title: "Should you switch from DBeaver to SqlKit?"
description: "Compare SqlKit and DBeaver Community on macOS. Trace a $9,718.72 error in a sample SQLite report and see how Data Studio and MCP fit into the investigation."
date: 2026-12-17
summary: "Two reports counted the same 5,717 paid orders. One showed $9,718.72 more in sales. We opened the same SQLite file in SqlKit and DBeaver and started with a single order paid in two installments."
tags: ["SqlKit", "DBeaver", "SQLite", "MCP"]
cover:
  screenshot: true
  src: /blog/sqlite/sqlkit-report.webp
  width: 2784
  height: 1824
  alt: "SqlKit with seven tables in the sidebar, the November sales query and the first 100 of 360 results."
---

# Should you switch from DBeaver to SqlKit?

If you open DBeaver several times a day to check an order or test a join, **[try SqlKit Community for free](/download#sqlkit)**. On our M5 Mac, SqlKit's first window appeared in 0.35 seconds, compared with 2.76 seconds for DBeaver Community. Before connecting to a database, SqlKit used about a third as much memory at idle.

We make SqlKit at GEEKFUN. We used SqlKit 1.1.0 and DBeaver Community 26.3.0 to track down a $9,718.72 error in a sample sales report. Both free editions can run every SQL query here and export the corrected report. If you also query NoSQL databases, [see what each free edition covers](#plans).

## Desktop experience {#what-changes-when-you-switch}

A sales manager asks why the dashboard says **$698,831.73** when finance closed November at **$689,113.01**. Both teams count 5,717 paid orders. The first thing we'd do is leave the dashboard query intact and open a second tab to inspect one order.

In SqlKit, the left rail holds the table list. Click a query tab and the SQL and its results fade in together. The table list stays put as you go from the monthly total to a single payment. DBeaver's [SQL editor](https://dbeaver.com/docs/dbeaver/SQL-Editor/) also lets you keep multiple scripts open. We prefer SqlKit’s compact toolbar for this kind of back-and-forth.

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="Watch five saved queries in SqlKit (9 seconds)">
    <a href="/blog/sqlite/query-tabs.mp4">Watch five saved queries in SqlKit (9 seconds)</a>
  </video>
  <figcaption>A nine-second replay in the SqlKit 1.1.0 interface. All five tabs have preloaded results. Query execution time isn’t measured here.</figcaption>
</figure>

### Download size, launch time and memory

<div class="report-table">

| macOS | SqlKit | DBeaver CE |
| --- | ---: | ---: |
| DMG download | **48.8 MB** | 120 MB |
| First window | 0.35 s | 2.76 s |
| Idle memory | 164.1 MiB | 490.3 MiB |

</div>

For our M5 Mac, the [SqlKit 1.1.0 universal DMG](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) was about **59% smaller** than the [DBeaver Community 26.3.0 DMG for Apple silicon](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0). The same SqlKit download also runs on Intel Macs. The first row shows GitHub’s download sizes. We calculated the difference using the file sizes in bytes.

<details>
<summary>How we measured launch time and idle memory</summary>

On December 17, 2026, we used an Apple M5 Mac with 32 GiB of memory running macOS 27.2.1. Each app had a prepared workspace with one saved SQLite connection, no open connection and no running query. We skipped setup, discarded one warm-up per app and alternated the starting app across five pairs. The time and memory figures are the medians for each app across the <a href="/examples/macos-launch.csv" download>ten recorded launches</a>.

We timed the macOS launch request to the first visible normal window at least 800 × 450 points, polling roughly every 20 ms. Twelve seconds later we summed the physical memory footprints of the app and its helper processes in the same macOS resource coalition, including WebKit processes.

A visible window may still be loading. We didn't time the first keystroke or a large result grid, or measure memory under load.

</details>

## The $9,718.72 SQL error {#run-the-same-query-in-both-clients}

The camera shop sells 12 products at 12 locations including its web store. Seven tables hold 1,800 customers, 8,093 orders, 20,156 line items, 9,855 payment attempts and 1,834 refund records. Orders run from October 25 to December 3, 2026. Failed payments and refunds that settle late are in the file too.

> To follow along, download <a href="/examples/sales.sqlite" download>sales.sqlite</a> and <a href="/examples/broken-join.sql" download>the faulty dashboard query</a>. All data is synthetic. To check the results locally, unzip the <a href="/examples/november-close.zip" download>full case (ZIP)</a> and run `python3 check-close.py`.

1. In **SqlKit**, choose **Connections → Add New Connection → SQLite → File → Open**. Select the file, test and save the connection, then open **New Query**. The [SQLite adapter](/docs/sqlkit/sqlite-gui-client#sqlite) is built in.
2. In **DBeaver**, create a [SQLite connection](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/) to the same file and open an SQL editor. Our fresh workspace prompted us to download the Xerial JDBC driver. Do that before going offline.
3. Run the dashboard query in each. It counts distinct orders. Look at what it sums.

<<< @/public/examples/broken-join.sql

### One order doubles, another goes negative

Run <a href="/examples/order-10001.sql" download>the detail query for order 10001</a>. The customer bought a camera strap and a sling bag. They paid **$60 twice** and got two credits, $15 and $5. That leaves $100.

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit lists the two items, two captures of 6,000 cents each and refunds of 1,500 and 500 cents on order 10001." />
  </a>
  <figcaption>The two $60 payments are separate transactions. Deduplicating equal amounts would throw one away.</figcaption>
</figure>

The join pairs each payment with each refund. Four rows turn $120 paid and $20 refunded into $240 paid and $40 refunded. The dashboard reports **$200**. The distinct order count still says one.

Run the <a href="/examples/return-cases.sql" download>refund detail query</a> and look at order **11412**. Two $4.25 payments share one $8.50 refund. The join subtracts that refund twice. A fully refunded order comes out at **−$8.50**. Halving the total would still leave this order below zero.

### Ask Data Studio for a counterexample

The SqlKit assistant sidebar can see the current query and schema. For a longer investigation, open [Agentic Data Studio](/docs/sqlkit/agentic-datastudio), attach the sample SQLite connection with [read access](/docs/sqlkit/ai-permissions) and supply the dashboard SQL. We would keep the following questions in one conversation.

> **Developer** — Leave the November cutoff alone. Why can the order count match while the money is wrong? Show the payment and refund pairs for 10001.
>
> **Follow-up** — Would `SUM(DISTINCT cents)` fix it? Find an order where the error goes the other way. Group the difference by the number of payments and refunds, then reconcile all 12 locations.

<figure class="report-figure">
  <a href="/blog/sqlite/sales-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-en.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="Scripted SqlKit Data Studio conversation about two payment errors and a table of differences across 259 orders." />
  </a>
  <figcaption>We scripted this conversation in SqlKit using the query results. The follow-up asks for an order the dashboard undercounts. We didn't call a live model.</figcaption>
</figure>

Run <a href="/examples/reconcile-orders.sql" download>the reconciliation query</a>. Three groups have a nonzero difference. A positive amount means the dashboard overstated sales.

<div class="report-table">

| Charges | Refunds | Orders | Error (USD) |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

Together those **259 orders explain the full $9,718.72**. Changing the cutoff would have hidden the cause.

Data Studio requires Ultimate and your own model. Ollama and LM Studio work locally. A cloud provider can receive prompts, schema details and returned rows. If you're comparing results with [DBeaver AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/), check whether each answer accounts for all three groups.

### Fix the report and check the totals

Finance counts orders placed in November with at least one captured payment, even if later refunded in full. It applies refunds settled before December 1 to the original order day. A November refund for an October sale belongs outside this report.

The <a href="/examples/sqlite-sales.sql" download>corrected report</a> sums each side by order before joining. The `LEFT JOIN` keeps orders that never had a refund.

<<< @/public/examples/sqlite-sales.sql

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver Community running the corrected November report with the first store totals and a fetch size of 200." />
  </a>
  <figcaption>DBeaver shows the same November 1 totals as SqlKit at the top of the page. The report has one row per day and location.</figcaption>
</figure>

Of 6,128 November orders, 5,717 were paid. Subtract $58,139.08 in settled refunds from $747,252.09 in captures and you get **$689,113.01** across 360 rows.

## Regression tests via MCP

Once we know which query to fix, we can bring the evidence into the editor that holds the reporting code. The [SqlKit MCP Bridge](/docs/sqlkit/mcp-bridge) lets a coding client like Codex query the SQLite sample through a connection you authorize.

1. The same Ultimate plan includes the MCP Bridge. Set AI access to **Read-only** for the sample and **No access** for unrelated connections. Check per-connection overrides.
2. Open **Settings → MCP Bridge** and verify that the bridge is running. Use the command below to register the package in Codex. SqlKit 1.1.0 requires version 0.1.15 or later.
3. Run `codex mcp list`. In a new session, ask Codex which connections it can see. Stop if the list contains anything outside the test.

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-en.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit MCP Bridge settings with the Codex command, Read-only selected and no active client sessions." />
  </a>
  <figcaption>We staged these settings in SqlKit without starting a live MCP session. The bridge can be running with no client attached. Check the session list after connecting.</figcaption>
</figure>

Here's the task we'd give the coding agent. Database credentials stay in SqlKit. Query results can still reach the model.

> **Developer** — Reproduce the discrepancy with read-only queries. Write a failing test first, then propose a patch to the report. Use integer cents. Keep orders with no refund.
>
> **Review** — Order 10001 should net 10,000 cents and 11412 should net zero. What if two errors cancel each other out? Compare the corrected results with the finance report for each store and day.

The <a href="/examples/check-close.py" download>Python check</a> in the sample verifies those two orders and compares every field in all 360 daily store totals. It flags a mismatch at a single store even when the monthly total comes to exactly 68,911,301 cents.

DBeaver 26.3 also offers a [local MCP server](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/) in its paid desktop editions. Set the connection to read-only before sharing it with an agent.

## Verify the CSV {#check-the-comma-before-you-migrate}

We compared the <a href="/examples/sqlkit-november.csv" download>SqlKit export</a> with the <a href="/examples/dbeaver-november.csv" download>DBeaver export</a>. All six fields matched on **360 rows**. With **Use fetched rows** selected in DBeaver, we got a valid <a href="/examples/dbeaver-fetched.csv" download>200-row sample</a> ending at Central on November 17. Every one of those rows matched. A spot check at the top would have missed 160 rows.

<details>
<summary>Reproduce the export and check the files</summary>

Use **Export CSV** in the [SqlKit results toolbar](/docs/sqlkit/query-editor#browse-and-export-data). Our grid showed 100 rows per page and exported all four pages. A SQL limit or client cap can still affect the result.

In [DBeaver's export wizard](https://dbeaver.com/docs/dbeaver/Data-export/), choose **Export data → CSV → Query the database** to run the full query again. The sample file stays unchanged. On a live system a rerun can see newer transactions.

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver extraction settings with Use fetched rows selected and both selection checkboxes cleared." />
  </a>
  <figcaption>To reproduce the shorter file, leave the grid at its first 200 rows and select Use fetched rows.</figcaption>
</figure>

Keep the header, a comma delimiter and UTF-8. A CSV reader should keep the first store name in one field and preserve the accent in `Café Market`.

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

Run `python3 check-close.py` in the extracted folder to verify both complete exports and the 200-row sample offline. No AI subscription is required.

</details>

If the next question is which items shoppers kept, the <a href="/examples/sqlite-product-mix.sql" download>product mix query</a> can only tell you what they ordered. Retail customers ordered 1,250 batteries. Refunds reference orders, so you can't tell how many of those batteries came back.

## What does it cost to switch? {#plans}

Suppose the warehouse logs returns in MongoDB. Copy an order number from SqlKit into [DocKit](/download#dockit), our dedicated NoSQL client, and look up the items the warehouse received. **Both Community editions are free.** DocKit includes a MongoDB document browser and a PartiQL editor for DynamoDB.

DBeaver Community doesn't include the official [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) or [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) drivers. Its lowest-priced desktop subscription with both drivers is Lite at $113 a year.

**One GEEKFUN Data Studio Ultimate subscription covers SqlKit and DocKit.** If you already use Ultimate in SqlKit, sign in to DocKit with the same account to use the AI assistant and MCP Bridge there at no extra charge. You supply your own model.

<div class="report-table">

| Individual subscriptions (USD) | Monthly | Yearly |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | Annual only | $510 |

</div>

At the December 17, 2026 list prices, Ultimate for both GEEKFUN apps costs **$14 less per year** than [DBeaver Lite](https://dbeaver.com/edition/).

**[Download SqlKit Community](/download#sqlkit)** and rerun last month's report. Before moving your saved queries, compare the full export and check any [JDBC drivers](https://dbeaver.com/docs/dbeaver/Driver-Manager/) your team relies on. In SqlKit, [SSH, interactive diagrams and bulk transfers](/docs/sqlkit/capabilities#requirements) require Ultimate.

Want to turn orders 10001 and 11412 into a regression test with Codex? [Try Ultimate free for 7 days](/pricing#trial) without a credit card, or [choose a monthly or annual subscription](/pricing#pricing).
