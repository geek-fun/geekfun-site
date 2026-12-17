WITH units AS (
  SELECT c.segment, p.name, SUM(i.quantity) AS units_ordered
  FROM orders o
  JOIN customers c ON c.id = o.customer_id
  JOIN order_items i ON i.order_id = o.id
  JOIN products p ON p.id = i.product_id
  WHERE o.order_day >= '2026-11-01' AND o.order_day < '2026-12-01'
    AND EXISTS (
      SELECT 1 FROM payments t
      WHERE t.order_id = o.id AND t.status = 'captured'
    )
  GROUP BY c.segment, p.id, p.name
), ranked AS (
  SELECT *, DENSE_RANK() OVER (
    PARTITION BY segment ORDER BY units_ordered DESC
  ) AS position
  FROM units
)
SELECT segment, name, units_ordered
FROM ranked WHERE position = 1
ORDER BY segment, name;
