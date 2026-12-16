---
title: "Can SqlKit replace DBeaver for SQLite reports?"
description: "Is SqlKit a DBeaver alternative for SQLite? Download 8,093 sample orders and compare two desktop CSV exports, including a setting that cut 360 rows to 200."
date: 2026-12-17
summary: "Both clients exported all 360 rows of our November report. When we chose “Use fetched rows” in DBeaver, the CSV ended on November 17. The first 200 rows looked exactly right."
tags: ["SqlKit", "SQLite", "DBeaver"]
cover:
  screenshot: true
  src: /blog/sqlite/sqlkit-report.webp
  width: 2784
  height: 1824
  alt: "SqlKit shows seven SQLite tables, the November sales query and the first 100 of 360 results."
---

# Can SqlKit replace DBeaver for SQLite reports?

If you use DBeaver to open a local SQLite file, run a saved report and send the results as CSV, **SqlKit Community can handle that job**. We checked every field of both exports. If you need to choose between the rows already on screen and a fresh query, DBeaver gives you that choice in its export wizard.

We build SqlKit at GEEKFUN. On December 17, 2026, we ran this comparison on one Mac with SqlKit 1.1.0 and DBeaver Community 26.3.0. We used the free features of both apps, the same SQLite file and an unchanged dataset. We did not benchmark speed or memory use.

## What each client exported {#what-changes-when-you-switch}

<div class="report-table">

| Export action | Rows | Last day | Net cents |
| --- | ---: | --- | ---: |
| SqlKit · Export CSV | 360 | Nov 30 | 68,911,301 |
| DBeaver · Query the database | 360 | Nov 30 | 68,911,301 |
| DBeaver · Use fetched rows | 200 | Nov 17 | 36,098,008 |

</div>

The <a href="/examples/dbeaver-fetched.csv" download>200-row file</a> was a valid CSV. It had the right headers and the same first 200 rows as the full report. Its last record was for Central on November 17. A spot check at the top of the file would have missed **160 rows**.

In SqlKit, the footer in the <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">full-size screenshot</a> says `Showing 1–100 of 360 rows`. The results toolbar exported all four pages. That only establishes what happened with these 360 results. A SQL `LIMIT` or a client result cap can still reduce the data available to export.

<figure>
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver Community running the same SQLite report. The result grid shows the November 1 rows and a fetch size of 200." />
  </a>
  <figcaption>DBeaver fetched 200 rows initially. We left the grid at the top for both exports. Open the screenshot at full size to read the status bar.</figcaption>
</figure>

## Run the November report {#run-the-same-query-in-both-clients}

Download <a href="/examples/sales.sqlite" download>sales.sqlite (1.4 MiB)</a> and <a href="/examples/sqlite-sales.sql" download>the November report SQL</a>. The database contains synthetic records only. All the queries in this article are read-only.

The example is a camera shop with 12 sales locations, including its web store. The database has 1,800 customers, 12 products, 8,093 orders, 20,156 line items, 9,855 payment attempts and 1,834 refund records. It spans October 25 through December 3 by order date, so a missing date filter changes the answer.

1. In **SqlKit**, open Connections → Add New Connection. Choose SQLite → File → Open, select `sales.sqlite` and test the connection. Save it, connect and open New Query. The [SQLite adapter](/docs/sqlkit/sqlite-gui-client#sqlite) is built in.
2. In **DBeaver**, create a [SQLite connection](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/), set Path to the same file and open an SQL editor for it. In our fresh workspace, DBeaver prompted us to download Xerial SQLite JDBC 3.55.0.0. If you plan to work offline, test the connection before disconnecting.
3. Paste the whole statement into each editor and run it. Leave the result grid unfiltered. Compare the first row with the sample below before exporting.

### Which payments belong in November?

The shop wants the value of orders **placed in November**, grouped by order day and location. Each successful payment was captured on the order date. Count each paid order once, including orders later refunded in full. Subtract refunds settled before December 1 from the original order day. A November refund on an October order falls outside this report.

<<< @/public/examples/sqlite-sales.sql

Of 6,128 November orders, 5,717 had at least one captured payment. Grouping them by 30 days and 12 locations gave 360 rows. The gross amount was 74,725,209 cents. Settled refunds accounted for 5,813,908 cents, leaving 68,911,301 cents.

## Check the export settings {#check-the-comma-before-you-migrate}

In **SqlKit**, click **Export CSV** in the [query results toolbar](/docs/sqlkit/query-editor#browse-and-export-data) and save the file. This is included in Community. The [bulk transfer workspace](/docs/sqlkit/import-export) requires Ultimate.

In **DBeaver**, right-click the grid and choose **Export data → CSV**. Under **Extraction settings**, choose **Query the database** to rerun the statement. Leave the CSV delimiter at a comma, include the header and keep UTF-8. Choose an output directory and click **Proceed**. See the [DBeaver export guide](https://dbeaver.com/docs/dbeaver/Data-export/) for other formats.

To reproduce the short file, run the report again and leave the first 200 rows loaded. Choose **Use fetched rows** and leave **Selected rows only** and **Selected columns only** unchecked. Save under a different name. This mode is useful for sending a sample. A fresh query can also pick up new transactions if the underlying database is still changing.

<figure>
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver Extraction settings with Use fetched rows selected. Selected rows only and Selected columns only are both off." />
  </a>
  <figcaption>This setting exported 200 rows. Choose Query the database on the left to run the statement again.</figcaption>
</figure>

### Compare the actual files

Download the <a href="/examples/sqlkit-november.csv" download>SqlKit CSV</a> and the <a href="/examples/dbeaver-november.csv" download>DBeaver CSV</a>. Here is the start of the SqlKit file.

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

DBeaver also quoted the headers and dates. Both files kept `Store, East` in one field and preserved the accent in `Café Market`. A byte comparison flags differences. A CSV reader found the same six fields in every row, in the same order.

Save both files in one folder and run this Python 3 check there. You can substitute your own exports by keeping the file names.

```python
import csv

def read_report(filename):
    with open(filename, encoding="utf-8-sig", newline="") as source:
        return list(csv.reader(source))

a = read_report("sqlkit-november.csv")
b = read_report("dbeaver-november.csv")
assert a == b, "The two exports differ"
assert len(a) == 361 and all(len(row) == 6 for row in a)
assert a[1][1] == "Store, East" and a[-1][:2] == ["2026-11-30", "Outlet"]
assert sum(int(row[5]) for row in a[1:]) == 68911301
print("360 rows, 6 fields per row, totals match")
```

## Double-counting order 10001

Both clients can produce identical files from a faulty query. Open a second query tab and run <a href="/examples/order-10001.sql" download>the order detail query</a>. It lists the items, payments and refunds separately. Only the payment and refund rows represent money moving.

<<< @/public/examples/order-10001.sql

<figure>
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit shows a camera strap and sling bag, two 6,000-cent captures and refunds of 1,500 and 500 cents for order 10001." />
  </a>
  <figcaption>Order 10001 cost 12,000 cents. The shop refunded 2,000 cents in two installments, so the order contributes 10,000 cents to the report.</figcaption>
</figure>

Joining the two payments directly to the two refunds on `order_id` produces four pairs. Summing those pairs gives 24,000 cents paid and 4,000 refunded. Using `SUM(DISTINCT cents)` introduces a different error. Both payments were for 6,000 cents, so it drops a real payment.

The monthly query sums each side by order first. The `LEFT JOIN` keeps paid orders with no refund. We also summed captures and refunds independently to check the monthly totals.

## What sold best in November?

Which products did business and retail customers order most often? Run <a href="/examples/sqlite-product-mix.sql" download>the product mix query</a>. It joins customers, orders, line items and products, then uses `EXISTS` to check for a captured payment. Split payments cannot multiply the quantities.

Business customers ordered 326 filters. Batteries led retail sales at 1,250 units. These are units ordered. Refunds in this database identify an order but do not say which item came back, so the data cannot tell you how many batteries customers kept.

## Would we switch?

For recurring SQLite reports with a fixed query and a standard CSV, we would use [SqlKit Community](/download#sqlkit). For a workflow that depends on a particular [JDBC driver](https://dbeaver.com/docs/dbeaver/Driver-Manager/) or the choice between an existing grid and a fresh query, we would keep DBeaver.

Before moving a larger workflow, check the [SqlKit edition limits](/docs/sqlkit/capabilities#requirements). SSH tunnels, interactive ER diagrams and bulk transfer require Ultimate. For a daily report, compare the last date and the net total on one closed month before replacing the existing export.
