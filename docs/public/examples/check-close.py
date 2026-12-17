"""Check the November sample offline with Python 3, without a MongoDB server."""
import csv
import json
import sqlite3
from collections import Counter
from contextlib import closing
from pathlib import Path

root = Path(__file__).resolve().parent


def check(actual, expected, label):
    if actual != expected:
        raise SystemExit(f"{label} mismatch: expected {expected}, got {actual}")


def sql(name):
    return db.execute((root / name).read_text(encoding="utf-8")).fetchall()


def csv_rows(name):
    with (root / name).open(encoding="utf-8-sig", newline="") as source:
        return list(csv.reader(source))


with closing(sqlite3.connect((root / "sales.sqlite").as_uri() + "?mode=ro", uri=True)) as db:
    db.row_factory = sqlite3.Row
    bad, = sql("broken-join.sql")
    check(tuple(bad), (5717, 69883173), "original dashboard")
    groups = sql("reconcile-orders.sql")
    check(sum(g["orders"] for g in groups if g["error_cents"]), 259, "affected orders")
    check(sum(g["error_cents"] for g in groups), 971872, "overstatement in cents")
    rows = sql("sqlite-sales.sql")
    check(len(rows), 360, "day and store groups")
    for field, expected in (("paid_orders", 5717), ("gross_cents", 74725209),
                            ("refund_cents", 5813908), ("net_cents", 68911301)):
        check(sum(r[field] for r in rows), expected, field)
    cases = {r["refund_id"]: r["order_id"] for r in sql("return-cases.sql")}
    check(cases, {1: 10001, 2: 10001, 340: 11412, 1232: 15351, 1251: 15430}, "refunds")
print("5,717 paid orders. Corrected 259 orders from a total of $698,831.73 to $689,113.01.")

report = [rows[0].keys()] + [list(map(str, row)) for row in rows]
for name, count in (("sqlkit-november.csv", 360), ("dbeaver-november.csv", 360),
                    ("dbeaver-fetched.csv", 200)):
    actual = csv_rows(name)
    check(len(actual), count + 1, name + " length including header")
    for i, row in enumerate(actual):
        check(row, report[i], f"{name} record {i}")
print("Both complete exports match. The 200-row sample ends on November 17.")

with (root / "warehouse-events.jsonl").open(encoding="utf-8") as source:
    history = [e for e in map(json.loads, source) if e["refund_id"] in cases]
check(len(history), 11, "event deliveries")
for e in history:
    check(e["order_id"], cases[e["refund_id"]], e["event_id"])
cutoff = "2026-12-01T00:00:00Z"
scans = [e for e in history if e["type"] == "received" and e["occurred_at"] < cutoff]
check(Counter(e["event_id"] for e in scans), {"R340-received": 2, "R1232-received": 1}, "scans")
check({e["refund_id"] for e in scans if e["recorded_at"] < cutoff}, {340}, "visible at close")
check({e["refund_id"] for e in history if e["type"] == "price_adjustment"}, {1, 2}, "adjustments")
last = max((e for e in history if e["refund_id"] == 1251), key=lambda e: e["recorded_at"])
check(last["type"], "in_transit", "refund 1251")
print("Two November receipts, one visible at close. Check order 15430 with the carrier.")
