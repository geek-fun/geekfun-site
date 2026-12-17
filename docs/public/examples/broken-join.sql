-- Reproduce the inflated November dashboard. Do not use this total for reporting.
SELECT COUNT(DISTINCT o.id) AS paid_orders,
       SUM(p.cents - COALESCE(r.cents, 0)) AS net_cents
FROM orders o
JOIN payments p ON p.order_id = o.id AND p.status = 'captured'
LEFT JOIN refunds r ON r.order_id = o.id
  AND r.status = 'settled' AND r.refunded_on < '2026-12-01'
WHERE o.order_day >= '2026-11-01' AND o.order_day < '2026-12-01';
