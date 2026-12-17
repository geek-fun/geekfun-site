-- Compare a direct join with payments and refunds summed separately.
WITH paid AS (
  SELECT order_id, COUNT(*) AS captures, SUM(cents) AS gross
  FROM payments
  WHERE status = 'captured'
  GROUP BY order_id
), credits AS (
  SELECT order_id, COUNT(*) AS refunds, SUM(cents) AS credit
  FROM refunds
  WHERE status = 'settled' AND refunded_on < '2026-12-01'
  GROUP BY order_id
), ledger AS (
  SELECT o.id AS order_id, p.captures, COALESCE(c.refunds, 0) AS refunds,
         p.gross, COALESCE(c.credit, 0) AS credit
  FROM orders o
  JOIN paid p ON p.order_id = o.id
  LEFT JOIN credits c ON c.order_id = o.id
  WHERE o.order_day >= '2026-11-01' AND o.order_day < '2026-12-01'
)
SELECT captures, refunds, COUNT(*) AS orders,
       SUM(gross - credit) AS net_cents,
       SUM(gross * (MAX(1, refunds) - 1)
           - credit * (captures - 1)) AS error_cents
FROM ledger
GROUP BY captures, refunds
ORDER BY captures, refunds;
