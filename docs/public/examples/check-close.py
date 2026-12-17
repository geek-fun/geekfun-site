"""Check the November SQLite report and CSV exports offline with Python 3."""
import csv
import sqlite3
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
    # A split refund repeats the order total. Count the gross just once per order.
    refunds = sql("return-cases.sql")
    for order_id, net in ((10001, 10000), (11412, 0)):
        credits = [row for row in refunds if row["order_id"] == order_id]
        if not credits:
            raise SystemExit(f"No refund details for order {order_id}")
        check(credits[0]["gross"] - sum(row["refund_cents"] for row in credits),
              net, f"order {order_id} net cents")
print("5,717 paid orders. Corrected 259 orders from a total of $698,831.73 to $689,113.01.")

report = [rows[0].keys()] + [list(map(str, row)) for row in rows]
for name, count in (("sqlkit-november.csv", 360), ("dbeaver-november.csv", 360),
                    ("dbeaver-fetched.csv", 200)):
    actual = csv_rows(name)
    check(len(actual), count + 1, name + " length including header")
    for i, row in enumerate(actual):
        check(row, report[i], f"{name} record {i}")
print("Both complete exports match. The 200-row sample ends on November 17.")
