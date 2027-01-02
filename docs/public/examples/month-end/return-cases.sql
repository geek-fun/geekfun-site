-- Hand off the refund IDs to the warehouse team. Keep money in integer cents.
WITH captured AS (
  SELECT order_id, COUNT(*) AS payments, SUM(cents) AS gross
  FROM payments WHERE status = 'captured' GROUP BY order_id
)
SELECT r.order_id, c.payments, c.gross, r.id AS refund_id, r.refunded_on,
       r.cents AS refund_cents
FROM refunds r JOIN captured c ON c.order_id = r.order_id
WHERE r.status = 'settled' AND r.refunded_on < '2026-12-01'
  AND r.order_id IN (10001, 11412, 15351, 15430)
ORDER BY r.order_id, r.id;
