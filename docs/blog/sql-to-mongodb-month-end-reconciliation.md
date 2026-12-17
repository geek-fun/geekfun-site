---
title: "From SQL to MongoDB: Investigating a Month-End Reconciliation"
cardTitle: "Five refunds, two returns, one late scan"
description: "Reconcile SQL refunds with MongoDB warehouse events. Use the sample data to spot duplicate deliveries and rebuild what a dashboard knew at month-end."
summary: "Finance settled five refunds. The warehouse counted two returns. The November dashboard showed one. All three numbers were right, and support still had a parcel to trace."
tags: ["SQLite", "MongoDB", "SqlKit", "DocKit"]
cover:
  src: /blog/month-end/cover-en.webp
  thumbnail: /blog/month-end/thumb-en.webp
  alt: "A warehouse scan at 23:54 UTC on November 30 reached MongoDB at 00:08 on December 1, fourteen minutes later."
---

# From SQL to MongoDB: Investigating a Month-End Reconciliation

On December 1, a support lead at a camera shop has four order numbers and a question. How many customers need a reminder to send their gear back?

If you subtract the one receipt on the dashboard from the five refunds in the ledger, you might send four reminders. **We wouldn't send any.** Two refunds covered price adjustments. Two parcels had arrived. For the last one, we'd call the carrier.

Here's how to get from the four order numbers to that decision. The case uses synthetic data for November 2026. All times are UTC.

<a href="/examples/month-end/month-end.zip" download>Download the case files (ZIP)</a>. The archive includes a seven-table SQLite database with 8,093 orders, 2,394 warehouse messages, three queries and a Python check. To see the answer offline, unzip the files and run `python3 reconcile.py` in that folder. To investigate it yourself, start with the ledger.

## What did finance refund?

Open `sales.sqlite` in [SqlKit](/docs/sqlkit/sqlite-gui-client) or another SQLite client. Run `return-cases.sql`. It selects settled refunds for the four orders on the ticket before the December 1 cutoff.

<<< @/public/examples/month-end/return-cases.sql

<figure>
  <a href="/blog/month-end/orders-en.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/orders-en.webp" alt="SqlKit shows five settled refunds for four orders. Order 10001 appears twice with the same captured total of 12,000 cents." width="3324" height="1890" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>Each row represents one refund. The five refund amounts add up to $281.39.</small></figcaption>
</figure>

Order **10001** has two $60 payments. The shop returned $15 on November 3 and another $5 on November 7. We add up the payments before joining to refunds. Even then, the $120 order total appears on both rows. Sum `refund_cents` for this report. Summing `gross` here would count that customer's payments twice.

The five refund IDs are **1, 2, 340, 1232 and 1251**. Keep the order ID alongside each one. It will let you check that a warehouse event belongs to the right sale. The ledger alone can't tell you which customers were expected to return something.

## Which refunds need returns?

Import `warehouse-events.jsonl` once into an empty local test collection using `mongoimport`. This is the only step that writes to MongoDB.

```bash
mongoimport --db ops --collection warehouse_events --file warehouse-events.jsonl
```

Open `ops` in the [DocKit MongoDB editor](/docs/dockit/mongodb-workspace) or `mongosh`. Run `history.js` with read access. Start with all event types. Filtering for receipts now would hide the reason two refunds required no return.

<<< @/public/examples/month-end/history.js

<figure>
  <a href="/blog/month-end/history-en.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/history-en.webp" alt="DocKit shows eleven deliveries with refund IDs, order IDs, event types, attempt numbers and two timestamps." width="3164" height="1864" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>Read the type column first. Then compare the two rows marked R340-received.</small></figcaption>
</figure>

Refunds **1 and 2** on order 10001 have `price_adjustment` events. The customer kept the strap and the bag. That leaves three refunds tied to physical returns.

For refund **340**, the warehouse sent `R340-received` at 15:10 on November 7 and retried at 15:12. Each delivery has a different MongoDB `_id`. Both carry the same `event_id` and scan time. Counting documents would put a second parcel on the receiving dock.

## Which month gets the scan?

In this feed, `occurred_at` records when the warehouse scanned a parcel. `recorded_at` records when the reporting system learned about it. Both fields use fixed-width UTC strings in the sample. The cutoff is midnight at the start of December 1.

Run `receipts.js`. It selects scans before the cutoff and groups deliveries by the source event ID. Keeping the earliest `recorded_at` tells us when each scan first became visible.

<<< @/public/examples/month-end/receipts.js

<figure>
  <a href="/blog/month-end/mongo-en.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/mongo-en.webp" alt="The MongoDB aggregation shows two deliveries for refund 340 and one for refund 1232. The second scan crosses midnight." width="2608" height="1784" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>One row per scan. The first_seen column tells us whether the dashboard could have counted it at close.</small></figcaption>
</figure>

Refund **1232** explains the discrepancy. A warehouse worker scanned the parcel at **23:54 on November 30**. The message reached the reporting system at **00:08 on December 1**. Those fourteen minutes change the answer to two different questions.

- **What could the dashboard show at close?** Count the rows where `first_seen` is earlier than `2026-12-01T00:00:00Z`. Only refund 340 qualifies.
- **How many parcels actually arrived by close?** Count both rows. The scan for 1232 belongs to November even though the message arrived in December.

You can reproduce the original count by adding `recorded_at: { $lt: "2026-12-01T00:00:00Z" }` to the initial `$match` alongside `occurred_at`. Remove that condition for the updated count. Keep both reports labelled so that a rerun on December 1 doesn't silently replace the original snapshot.

This example has one receipt event per parcel. If a warehouse scans the same parcel twice with different event IDs, deduplicating deliveries won't resolve it. You'd also need a parcel identifier and a rule for which scans count as acceptance.

## Who should support contact?

The two receipt rows leave out **refund 1251**. Go back to the full history. Its last event is `in_transit` on November 28, for order **15430**. We have a reason to ask the carrier for a trace. We don't have evidence that the customer kept the item or that the carrier lost it.

If you use [DocKit Data Studio](/docs/dockit/agentic-datastudio), give the assistant read access to the sample and ask it to distinguish missing evidence from an action the team can take.

> **Support** — For refunds 1, 2, 340, 1232 and 1251, tell me which ones required a return. Show the evidence for each. Don't change stock.
>
> **Follow-up** — Reconstruct what we knew at midnight UTC. What changed when we ran the report again? Which order should I give the carrier?

<figure>
  <a href="/blog/month-end/receipts-en.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/receipts-en.webp" alt="A scripted DocKit Data Studio exchange separates price adjustments, a retry, a late record and a parcel still in transit." width="2544" height="1748" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>Example conversation based on the query results. The assistant’s proposed action is to check order 15430 with the carrier.</small></figcaption>
</figure>

We ran the queries against SQLite and MongoDB 8.0 and loaded the results into the SqlKit 1.1.0 and DocKit 2.1.0 interfaces for the screenshots. We wrote the dialogue to illustrate the follow-up. The SQL, MongoDB queries and Python check work without an AI model or subscription.

## The month-end report

Keep the amounts and the parcels in separate columns. The five settled credits total **$281.39**. The late warehouse message changes the receipt count. The refund amount stays the same.

The offline check prints one line per refund. It verifies the order ID against the ledger and counts unique receipt events twice, once with the information available at close and once with the later deliveries included. Here are the first four columns.

```text
refund  order  at_close  restated
     1  10001         0         0
     2  10001         0         0
   340  11412         1         1
  1232  15351         0         1
  1251  15430         0         0
```

The three rows with two zeroes look identical until you check the event type. Support can close the two price adjustments and send order 15430 to the carrier for a trace.
