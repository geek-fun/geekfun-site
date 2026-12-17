---
title: "Should you switch from DBeaver to SqlKit?"
description: "Compare SqlKit and DBeaver Community on macOS. Trace a $9,718.72 error in a sample SQLite report and see how Data Studio and MCP fit into the investigation."
date: 2026-12-17
summary: "Two reports counted the same 5,717 paid orders. One showed $9,718.72 more in sales. We opened the same SQLite file in SqlKit and DBeaver and started with a single order paid in two installments."
tags: ["SqlKit", "DBeaver", "SQLite", "MCP"]
cover:
  src: /blog/covers/dbeaver-alternative.webp
  thumbnail: /blog/covers/dbeaver-alternative-thumb.webp
  width: 1200
  height: 675
  alt: "An arrow key points from an ivory DBeaver Community keycap to a blue SqlKit keycap."
---

# Should you switch from DBeaver to SqlKit?

If you open DBeaver several times a day to check an order or test a join, give [SqlKit Community](/download#sqlkit) a try. On our M5 Mac, SqlKit took 0.35 seconds to show its first window, compared with 2.76 seconds for DBeaver Community. With both apps idle and disconnected, SqlKit used about a third as much memory.

DBeaver requires a paid subscription for its official MongoDB and DynamoDB drivers. Lite costs $113 a year. We built [DocKit](/download#dockit) specifically for NoSQL. **DocKit Community is free forever and lets you query both databases.** If you want the AI assistant and MCP, [one Ultimate subscription covers SqlKit and DocKit](#plans) for $99 a year.

At GEEKFUN, we put our own SqlKit 1.1.0 and DBeaver Community 26.3.0 to work on the same problem. A camera shop's sample sales report was off by **$9,718.72**. You can run every SQL query here and export the corrected report in either free edition.

## Desktop experience {#what-changes-when-you-switch}

The sales manager wants to know why the November dashboard shows $698,831.73 when finance closed the month at $689,113.01. Both teams counted exactly 5,717 paid orders.

We'd keep the dashboard SQL open in one tab and pull up a single order in another. DBeaver's [SQL editor](https://dbeaver.com/docs/dbeaver/SQL-Editor/) lets you keep several scripts open too. What we like about SqlKit is how little moves when you switch tabs. The compact toolbar and the table list stay put while the query and its results fade in together.

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="Watch five saved queries in SqlKit (9 seconds)">
    <a href="/blog/sqlite/query-tabs.mp4">Watch five saved queries in SqlKit (9 seconds)</a>
  </video>
  <figcaption>We switched between five tabs in SqlKit 1.1.0 over nine seconds. The results were already loaded, so the clip doesn't measure query speed.</figcaption>
</figure>

### Download size, launch time and memory

<div class="report-table">

| macOS | SqlKit | DBeaver CE |
| --- | ---: | ---: |
| DMG download | **48.8 MB** | 120 MB |
| First window | 0.35 s | 2.76 s |
| Idle memory | 164.1 MiB | 490.3 MiB |

</div>

The [SqlKit 1.1.0 universal DMG](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) works on both Intel and Apple silicon Macs. It's about **59% smaller** than the [DBeaver Community 26.3.0 DMG for Apple silicon](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0). The download sizes above come from GitHub. We calculated the difference using the exact byte counts.

<details>
<summary>How we measured launch time and idle memory</summary>

We ran the test on December 17, 2026, on an Apple M5 Mac with 32 GiB of memory and macOS 27.2.1. We set up each app in advance and saved one SQLite connection. Both apps opened disconnected, with no queries running.

We discarded one warm-up launch per app, then ran five rounds, alternating which app went first. The launch times and memory figures are each app's medians across those five runs. You can download the measurements for <a href="/examples/macos-launch.csv" download>all ten launches</a>.

We timed each launch from the request to macOS until the first normal window at least 800 × 450 points in size appeared. We checked roughly every 20 ms. Twelve seconds after the window appeared, we added up the physical memory footprints of all processes in the app's macOS resource coalition, including its WebKit helpers.

A window can appear while the app is still loading. We didn't measure when it first accepted keystrokes, how long it took to display a large result set or how much memory it used under load.

</details>

## The $9,718.72 SQL error {#run-the-same-query-in-both-clients}

Our sample shop sells 12 products across 12 locations, counting the web store. We included orders from October 25 to December 3, 2026, so you can see what happens when a refund settles after month-end. The seven tables contain 1,800 customers, 8,093 orders, 20,156 line items, 9,855 payment attempts (including failures) and 1,834 refunds.

> You only need <a href="/examples/sales.sqlite" download>sales.sqlite</a> and <a href="/examples/broken-join.sql" download>the dashboard query</a> to reproduce the error. All records are synthetic. For a local check, unpack the <a href="/examples/november-close.zip" download>full case (ZIP)</a> and run `python3 check-close.py` in that folder.

1. In **SqlKit**, choose **Connections → Add New Connection → SQLite → File → Open** and select the sample database. Test and save the connection, then open **New Query**. SqlKit includes the [SQLite adapter](/docs/sqlkit/sqlite-gui-client#sqlite).
2. In **DBeaver**, create a [SQLite connection](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/) to the same file and open an SQL editor. In a fresh workspace, DBeaver asked us to download the Xerial JDBC driver. Connect once while you're still online.
3. Run the dashboard query in both editors. The order count uses distinct IDs while the sum includes every row the join produces.

<<< @/public/examples/broken-join.sql

### One order doubles, another goes negative

Open the <a href="/examples/order-10001.sql" download>details for order 10001</a>. The customer bought a camera strap and a sling bag and paid in two installments of $60 each. The shop refunded $15 and then $5, leaving $100 in sales.

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit lists the two items, two captures of 6,000 cents each and refunds of 1,500 and 500 cents on order 10001." />
  </a>
  <figcaption>Both $60 payments belong in the total. If you deduplicate by amount, you lose one of them.</figcaption>
</figure>

Each payment matches both refunds, giving us four rows for a single order. The query adds up $240 in payments and $40 in refunds, double the actual $120 and $20. It counts the order ID just once, so the dashboard shows **one order worth $200**.

Dividing by two looks tempting until you check <a href="/examples/return-cases.sql" download>the refunds for order 11412</a>. The customer paid $4.25 twice and got a single $8.50 refund. The join pairs that refund with each payment, so the dashboard subtracts it twice. An order that should net zero shows up as **−$8.50**.

### Ask Data Studio for a counterexample

SqlKit's assistant sidebar can read the query in your editor and the current schema. To follow the error from one order to every store, we'd use [Agentic Data Studio](/docs/sqlkit/agentic-datastudio). Attach the sample SQLite connection with [read access](/docs/sqlkit/ai-permissions) and paste the dashboard SQL. We'd ask both questions in the same conversation.

> The order count matches, but the money doesn't. Show me every payment and refund pair the join produces for 10001. Keep the November cutoff where it is.
>
> What would `SUM(DISTINCT cents)` do to those two payments? Find an order where the dashboard shows too little. Then group the errors by payment and refund counts and see if they explain the difference across all 12 locations.

<figure class="report-figure">
  <a href="/blog/sqlite/sales-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-en.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="Scripted SqlKit Data Studio conversation about two payment errors and a table of differences across 259 orders." />
  </a>
  <figcaption>We scripted this exchange in SqlKit from the query results. We didn't call a live model. The second question checks whether the explanation holds for an undercount too.</figcaption>
</figure>

You can check the answer with <a href="/examples/reconcile-orders.sql" download>the reconciliation query</a>. Only three groups show a difference. Positive numbers mean the dashboard reported too much revenue.

<div class="report-table">

| Charges | Refunds | Orders | Error (USD) |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

The dashboard undercounts the 103 orders in the middle row, offsetting some of the extra sales in the other two rows. Together the 259 orders account for the full **$9,718.72**. We never had to change the November cutoff.

Data Studio requires Ultimate. You bring your own model, which you can run locally with Ollama or LM Studio. If you use a cloud provider, it may receive your prompts, schema details and query results. When comparing answers with [DBeaver AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/), check that each one explains all three groups.

### Fix the report and check the totals

Finance counts every order placed in November with at least one successful payment, even if the customer later gets a full refund. Refunds settled before December 1 go against the original order date. So a November refund for an October order stays off this report.

In the <a href="/examples/sqlite-sales.sql" download>corrected query</a>, we total the payments for each order and do the same for refunds. By the time we join the results, each side has at most one row per order. The `LEFT JOIN` keeps orders with no refund.

<<< @/public/examples/sqlite-sales.sql

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-report.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit with seven tables in the sidebar, the November sales query and the first 100 of 360 results." />
  </a>
  <figcaption>Each row in SqlKit covers one store on one day. The first row shows 16 paid orders and $2,232.44 in net sales for “Store, East” on November 1.</figcaption>
</figure>

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver Community running the corrected November report with the first store totals and a fetch size of 200." />
  </a>
  <figcaption>DBeaver shows the same 16 orders and 223,244 cents in the first row. It loads 200 rows at a time with these settings.</figcaption>
</figure>

Customers paid for 5,717 of the 6,128 orders they placed in November. Across the 360 rows, the shop took in $747,252.09 and issued $58,139.08 in settled refunds. That leaves **$689,113.01**, exactly what finance reported.

## Regression tests via MCP

We'd keep orders 10001 and 11412 as regression cases. The first catches a double count on both sides of the join. The second catches a refund subtracted twice. Ultimate includes the [SqlKit MCP Bridge](/docs/sqlkit/mcp-bridge), so you can let Codex query the sample database while it writes tests in your project.

1. In SqlKit, set AI access to **Read-only** for the sample and **No access** for unrelated connections. Check each connection for overrides.
2. Open **Settings → MCP Bridge** and check that the bridge is running. Register it in Codex with the command below. SqlKit 1.1.0 needs version 0.1.15 or later of the MCP package.
3. Run `codex mcp list`, then start a new session and ask Codex to list the connections it can see. If anything outside the test shows up, stop and check the permissions.

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-en.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-en.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit MCP Bridge settings with the Codex command, Read-only selected and no active client sessions." />
  </a>
  <figcaption>We set up this example in SqlKit without starting a live MCP session. Once you connect, check the session list. The bridge can be running with no client attached.</figcaption>
</figure>

Database credentials stay in SqlKit. The model can still receive query results. Once you've checked that Codex can see only the sample database, try these two prompts in sequence.

> Reproduce the discrepancy with read-only queries. Write a test that fails against the current report, then propose a fix. Use integer cents and keep orders that have no refund.
>
> Check that order 10001 nets 10,000 cents and 11412 nets zero. Two errors could cancel each other out in the monthly total. Compare the corrected report with the finance figures for each store on each day.

The <a href="/examples/check-close.py" download>Python check</a> in the sample verifies both orders and compares every field in all 360 rows. It catches a single store's bad total for one day even if the month still adds up to 68,911,301 cents.

The paid desktop editions of DBeaver 26.3 also have a [local MCP server](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/). Set the connection to read-only before giving an agent access.

## Verify the CSV {#check-the-comma-before-you-migrate}

All six fields in the <a href="/examples/sqlkit-november.csv" download>SqlKit export</a> matched the <a href="/examples/dbeaver-november.csv" download>DBeaver export</a> across 360 rows.

Then we selected **Use fetched rows** in DBeaver. The <a href="/examples/dbeaver-fetched.csv" download>shorter file</a> ended at the Central store on November 17. All 200 rows were correct, so a spot check at the top would have missed the problem. The last 160 rows were missing.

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

The <a href="/examples/sqlite-product-mix.sql" download>product mix query</a> tells us retail customers ordered 1,250 batteries. How many did they keep? A refund in this database points to an order. It doesn't tell us which item came back.

## What does it cost to switch? {#plans}

If the warehouse keeps itemized returns in MongoDB, we'd take the order number from SqlKit and look it up in [DocKit](/download#dockit). Both Community editions are free. DocKit lets you browse MongoDB documents and write PartiQL queries for DynamoDB without a subscription.

DBeaver Community doesn't include the official [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) or [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) drivers. Its least expensive desktop subscription with both drivers is Lite at $113 a year.

**One GEEKFUN Data Studio Ultimate subscription covers SqlKit and DocKit.** If you're already using Ultimate in SqlKit, sign in to DocKit with the same account. You get the AI assistant and MCP Bridge in both apps at no extra charge. You bring your own model.

<div class="report-table">

| Individual subscriptions (USD) | Monthly | Yearly |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | Annual only | $510 |

</div>

At the list prices on December 17, 2026, a year of Ultimate for both apps costs **$14 less** than a year of [DBeaver Lite](https://dbeaver.com/edition/).

Before you move your saved queries, [download SqlKit Community](/download#sqlkit) and rerun last month's report. Compare the full export with the one you sent to finance and try the [JDBC drivers](https://dbeaver.com/docs/dbeaver/Driver-Manager/) your team uses. In SqlKit, [SSH, interactive diagrams and bulk transfers](/docs/sqlkit/capabilities#requirements) require Ultimate.

The [free 7-day Ultimate trial](/pricing#trial) gives you time to try MCP without a credit card. Ask Codex to write a regression test for orders 10001 and 11412 and see whether it catches both errors. If you decide to keep using it, you can [choose a monthly or annual subscription](/pricing#pricing).
