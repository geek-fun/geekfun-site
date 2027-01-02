"""Reconcile the five sample credits offline. Run with Python 3 after extraction."""
import json
import sqlite3
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CUTOFF = "2026-12-01T00:00:00Z"


def load_credits():
    uri = (ROOT / "sales.sqlite").as_uri() + "?mode=ro"
    with closing(sqlite3.connect(uri, uri=True)) as db:
        db.row_factory = sqlite3.Row
        query = (ROOT / "return-cases.sql").read_text(encoding="utf-8")
        return {row["refund_id"]: row for row in db.execute(query)}


def load_history(credits):
    history = {key: [] for key in credits}
    with (ROOT / "warehouse-events.jsonl").open(encoding="utf-8") as source:
        for event in map(json.loads, source):
            key = event["refund_id"]
            if key not in credits:
                continue
            if event["order_id"] != credits[key]["order_id"]:
                raise ValueError(f"Refund {key} has conflicting order IDs")
            history[key].append(event)
    return history


def reconcile():
    credits = load_credits()
    history = load_history(credits)
    cents = sum(row["refund_cents"] for row in credits.values())
    orders = {row["order_id"] for row in credits.values()}
    print(f"{len(orders)} orders, {len(credits)} refunds, {cents} cents")
    print(f"{sum(map(len, history.values()))} deliveries")
    print("refund  order  at_close  restated  evidence")
    for key, events in sorted(history.items()):
        # A redelivery has a new _id but retains the original scan's event_id.
        scans = [e for e in events if e["type"] == "received" and e["occurred_at"] < CUTOFF]
        at_close = {e["event_id"] for e in scans if e["recorded_at"] < CUTOFF}
        restated = {e["event_id"] for e in scans}
        if scans:
            evidence = f"receipt deliveries = {len(scans)}"
        elif events:
            evidence = max(events, key=lambda e: e["recorded_at"])["type"]
        else:
            evidence = "no matching event"
        order = credits[key]["order_id"]
        print(f"{key:6}  {order:5}  {len(at_close):8}  {len(restated):8}  {evidence}")


if __name__ == "__main__":
    reconcile()
