// Run with Node 24 from the repository root. All records are synthetic.
import { DatabaseSync } from 'node:sqlite'
import { writeFileSync } from 'node:fs'

const db = new DatabaseSync(':memory:')
db.exec(`
  CREATE TABLE stores(id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL);
  CREATE TABLE customers(id INTEGER PRIMARY KEY, segment TEXT NOT NULL);
  CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT NOT NULL, price_cents INTEGER NOT NULL);
  CREATE TABLE orders(
    id INTEGER PRIMARY KEY, order_day TEXT NOT NULL,
    store_id INTEGER NOT NULL REFERENCES stores, customer_id INTEGER NOT NULL REFERENCES customers
  );
  CREATE TABLE order_items(
    order_id INTEGER NOT NULL REFERENCES orders, product_id INTEGER NOT NULL REFERENCES products,
    quantity INTEGER NOT NULL, unit_cents INTEGER NOT NULL, PRIMARY KEY(order_id, product_id)
  );
  CREATE TABLE payments(
    id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders,
    status TEXT NOT NULL, cents INTEGER NOT NULL
  );
  CREATE TABLE refunds(
    id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders,
    refunded_on TEXT NOT NULL, status TEXT NOT NULL, cents INTEGER NOT NULL
  );
  CREATE INDEX orders_by_day ON orders(order_day, store_id);
  CREATE INDEX payments_by_order ON payments(order_id);
  CREATE INDEX refunds_by_order ON refunds(order_id);
`)

const stores = ['Store, East', 'Web', 'West End', 'Midtown', 'Old Port', 'Airport',
  'South Park', 'Central', 'Café Market', 'North Pier', 'Station', 'Outlet']
const products = [
  ['Camera strap', 4500], ['Sling bag', 7500], ['Tripod', 12900], ['Memory card', 2450],
  ['USB cable', 990], ['Filter', 3200], ['Lens cap', 850], ['Travel case', 6995],
  ['Cleaning kit', 1599], ['Battery', 4800], ['Card reader', 2400], ['Rain cover', 1795],
]
const store = db.prepare('INSERT INTO stores VALUES (?, ?)')
const product = db.prepare('INSERT INTO products VALUES (?, ?, ?)')
const customer = db.prepare('INSERT INTO customers VALUES (?, ?)')
const order = db.prepare('INSERT INTO orders VALUES (?, ?, ?, ?)')
const item = db.prepare('INSERT INTO order_items VALUES (?, ?, ?, ?)')
const payment = db.prepare('INSERT INTO payments VALUES (NULL, ?, ?, ?)')
const refund = db.prepare('INSERT INTO refunds VALUES (NULL, ?, ?, ?, ?)')
stores.forEach((name, i) => store.run(i + 1, name))
products.forEach(([name, price], i) => product.run(i + 1, name, price))
for (let i = 1; i <= 1800; i++) customer.run(i, i % 5 ? 'retail' : 'business')

let seed = 20261101
const random = n => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return Math.floor((seed / 2 ** 32) * n)
}
const date = day => new Date(Date.UTC(2026, 10, day)).toISOString().slice(0, 10)

// Two equal captures and two credits make both a raw join and SUM(DISTINCT) wrong.
order.run(10001, date(1), 1, 1)
item.run(10001, 1, 1, 4500)
item.run(10001, 2, 1, 7500)
payment.run(10001, 'captured', 6000)
payment.run(10001, 'captured', 6000)
refund.run(10001, date(3), 'settled', 1500)
refund.run(10001, date(7), 'settled', 500)

// Include adjacent dates, failed attempts, retries, split payments and late refunds.
let id = 10001
for (let day = -6; day <= 33; day++) {
  for (let location = 1; location <= stores.length; location++) {
    const count = 8 + random(16) + (location === 2 ? 15 : 0) + (day === 27 ? 24 : 0)
    for (let i = 0; i < count; i++) {
      id++
      order.run(id, date(day), location, 1 + random(1800))
      const basket = new Set()
      const size = 1 + random(4)
      while (basket.size < size) basket.add(random(products.length))
      let total = 0
      for (const index of basket) {
        const quantity = random(4) ? 1 : 2
        const price = products[index][1]
        item.run(id, index + 1, quantity, price)
        total += price * quantity
      }
      if (random(8) === 0) {
        payment.run(id, 'failed', total)
        if (random(2)) continue
      }
      const first = random(6) ? total : Math.floor(total / 2)
      payment.run(id, 'captured', first)
      if (first < total) payment.run(id, 'captured', total - first)
      if (random(6) === 0) {
        const credit = random(3) ? Math.floor(total / 4) : total
        refund.run(id, date(day + random(7)), 'settled', credit)
        if (credit < total && !random(3)) refund.run(id, date(day + 7), 'settled', credit)
      } else if (!random(20)) {
        refund.run(id, date(day + 1), 'rejected', total)
      }
    }
  }
}
writeFileSync('docs/public/examples/sales.sqlite', db.serialize())
db.close()
