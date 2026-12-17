SELECT 'item' AS entry, p.name AS detail,
       i.quantity * i.unit_cents AS cents
FROM order_items i JOIN products p ON p.id = i.product_id
WHERE i.order_id = 10001
UNION ALL
SELECT 'payment', status, cents
FROM payments WHERE order_id = 10001
UNION ALL
SELECT 'refund', refunded_on, -cents
FROM refunds WHERE order_id = 10001
ORDER BY entry, detail;
