WITH orders(channel, status, cents) AS (
  VALUES
    ('Web', 'paid', 1200),
    ('Web', 'refunded', 400),
    ('Store, East', 'paid', 750),
    ('Store, East', 'paid', 550),
    ('Store, East', 'cancelled', 900)
)
SELECT channel, COUNT(*) AS paid_orders, SUM(cents) AS paid_cents
FROM orders
WHERE status = 'paid'
GROUP BY channel
ORDER BY paid_cents DESC, channel;
