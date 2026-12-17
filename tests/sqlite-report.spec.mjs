import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const example = name => new URL('../dist/examples/' + name, import.meta.url)
const content = name => readFileSync(example(name), 'utf8').trim()

test('the downloadable SQLite reports reconcile with both desktop exports', () => {
  const db = new DatabaseSync(fileURLToPath(example('sales.sqlite')), { readOnly: true })
  try {
    expect(db.prepare('PRAGMA foreign_key_check').all()).toEqual([])
    expect(db.prepare('SELECT count(*) AS n FROM orders').get().n).toBe(8093)
    const rows = db.prepare(content('sqlite-sales.sql')).all()
    expect(rows).toHaveLength(360)
    const totals = list => ['paid_orders', 'gross_cents', 'refund_cents', 'net_cents']
      .map(key => list.reduce((sum, row) => sum + row[key], 0))
    expect(totals(rows)).toEqual([5717, 74725209, 5813908, 68911301])
    expect(totals(rows.slice(0, 200))[3]).toBe(36098008)
    expect(rows[199]).toMatchObject({ order_day: '2026-11-17', store: 'Central' })

    // The two applications quote headers and dates differently. Only store names contain commas.
    for (const client of ['sqlkit', 'dbeaver']) {
      const quote = text => client === 'dbeaver' ? `"${text}"` : text
      const header = Object.keys(rows[0]).map(quote).join(',')
      const lines = rows.map(row => [
        quote(row.order_day), row.store.includes(',') ? `"${row.store}"` : row.store,
        row.paid_orders, row.gross_cents, row.refund_cents, row.net_cents,
      ].join(','))
      expect(content(client + '-november.csv').split(/\r?\n/)).toEqual([header, ...lines])
    }
    expect(content('dbeaver-fetched.csv').split(/\r?\n/))
      .toEqual(content('dbeaver-november.csv').split(/\r?\n/).slice(0, 201))
    expect(db.prepare(content('order-10001.sql')).all().map(row => row.cents))
      .toEqual([4500, 7500, 6000, 6000, -1500, -500])
    expect(db.prepare(content('sqlite-product-mix.sql')).all()).toEqual([
      { segment: 'business', name: 'Filter', units_ordered: 326 },
      { segment: 'retail', name: 'Battery', units_ordered: 1250 },
    ])
  } finally {
    db.close()
  }
})

test('the dashboard error reconciles and the warehouse snapshot respects late deliveries', () => {
  const db = new DatabaseSync(fileURLToPath(example('sales.sqlite')), { readOnly: true })
  try {
    const dashboard = db.prepare(content('broken-join.sql')).get()
    expect(dashboard).toEqual({ paid_orders: 5717, net_cents: 69883173 })
    const breakdown = db.prepare(content('reconcile-orders.sql')).all()
    expect(breakdown.filter(group => group.error_cents !== 0)
      .map(g => [g.captures, g.refunds, g.orders, g.error_cents])).toEqual([
      [1, 2, 121, 1547372],
      [2, 1, 103, -815560],
      [2, 2, 35, 240060],
    ])
    expect(breakdown.reduce((sum, g) => sum + g.error_cents, 0)).toBe(dashboard.net_cents - 68911301)
    const cases = db.prepare(content('return-cases.sql')).all()
    expect(cases.map(r => [r.order_id, r.refund_id, r.payments, r.gross, r.refund_cents])).toEqual([
      [10001, 1, 2, 12000, 1500],
      [10001, 2, 2, 12000, 500],
      [11412, 340, 2, 850, 850],
      [15351, 1232, 1, 14949, 14949],
      [15430, 1251, 1, 10340, 10340],
    ])
    const events = content('warehouse-events.jsonl').split('\n').map(line => JSON.parse(line))
    expect(events).toHaveLength(2394)
    expect(new Set(events.map(e => e._id)).size).toBe(events.length)
    const settled = new Map(db.prepare("SELECT id, order_id FROM refunds WHERE status = 'settled'")
      .all().map(row => [row.id, row.order_id]))
    expect(events.every(e => settled.get(e.refund_id) === e.order_id)).toBe(true)
    const trace = events.filter(e => cases.some(c => c.refund_id === e.refund_id))
    expect(trace).toHaveLength(11)
    expect(trace.filter(e => e.type === 'price_adjustment').map(e => e.refund_id)).toEqual([1, 2])
    expect(trace.filter(e => e.refund_id === 1251).at(-1))
      .toMatchObject({ type: 'in_transit', recorded_at: '2026-11-28T11:25:00Z' })
    const close = '2026-12-01T00:00:00Z'
    const scans = trace.filter(e => e.type === 'received' && e.occurred_at < close)
    expect(scans.map(e => e.event_id)).toEqual(['R340-received', 'R340-received', 'R1232-received'])
    expect(new Set(scans.filter(e => e.recorded_at < close).map(e => e.event_id)).size).toBe(1)
    expect(scans.at(-1)).toMatchObject({
      occurred_at: '2026-11-30T23:54:00Z', recorded_at: '2026-12-01T00:08:00Z',
    })
  } finally {
    db.close()
  }
})

test('the launch comparison uses the median of five alternating pairs', () => {
  const runs = content('macos-launch.csv').split(/\r?\n/).slice(1).map(line => line.split(','))
  expect(runs.map(row => row[1])).toEqual([
    'sqlkit', 'dbeaver', 'dbeaver', 'sqlkit', 'sqlkit', 'dbeaver', 'dbeaver', 'sqlkit', 'sqlkit', 'dbeaver',
  ])
  const median = (app, index) => runs.filter(row => row[1] === app)
    .map(row => Number(row[index])).sort((a, b) => a - b)[2]
  for (const [app, seconds, memory] of [['sqlkit', 0.35, 164.1], ['dbeaver', 2.76, 490.3]]) {
    expect(median(app, 4)).toBeCloseTo(seconds, 2)
    expect(median(app, 5)).toBeCloseTo(memory, 1)
  }
})
