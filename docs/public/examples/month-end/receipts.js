db.warehouse_events.aggregate([
  { $match: {
    refund_id: { $in: [1, 2, 340, 1232, 1251] },
    type: "received",
    occurred_at: { $lt: "2026-12-01T00:00:00Z" }
  } },
  { $group: {
    _id: "$event_id",
    refund: { $first: "$refund_id" },
    deliveries: { $sum: 1 },
    scanned: { $min: "$occurred_at" },
    first_seen: { $min: "$recorded_at" }
  } },
  { $sort: { refund: 1 } }
])
