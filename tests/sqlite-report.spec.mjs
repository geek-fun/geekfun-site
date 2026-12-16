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
