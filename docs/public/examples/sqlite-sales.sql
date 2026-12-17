WITH paid AS (
  SELECT order_id, SUM(cents) AS gross
  FROM payments WHERE status = 'captured'
  GROUP BY order_id
), refunded AS (
  SELECT order_id, SUM(cents) AS credit
  FROM refunds WHERE status = 'settled' AND refunded_on < '2026-12-01'
  GROUP BY order_id
)
SELECT o.order_day, s.name AS store, COUNT(*) AS paid_orders,
       SUM(p.gross) AS gross_cents,
       SUM(COALESCE(r.credit, 0)) AS refund_cents,
       SUM(p.gross - COALESCE(r.credit, 0)) AS net_cents
FROM orders o JOIN stores s ON s.id = o.store_id
JOIN paid p ON p.order_id = o.id
LEFT JOIN refunded r ON r.order_id = o.id
WHERE o.order_day >= '2026-11-01' AND o.order_day < '2026-12-01'
GROUP BY o.order_day, s.id, s.name
ORDER BY o.order_day, s.id;
