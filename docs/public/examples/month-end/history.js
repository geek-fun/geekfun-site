db.warehouse_events.find({
  refund_id: { $in: [1, 2, 340, 1232, 1251] }
}).sort({ recorded_at: 1 })
