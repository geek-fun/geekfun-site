import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const example = '/examples/month-end/'
const asset = file => new URL('../dist' + example + file, import.meta.url)

for (const prefix of ['', '/zh']) {
  const lang = prefix ? 'zh' : 'en'
  test(`${lang} reconciliation links the sample to the same SQL and MongoDB queries`, async ({ page, baseURL }) => {
    await page.route(url => url.origin !== baseURL, route => route.abort())
    const path = prefix + '/blog/sql-to-mongodb-month-end-reconciliation'
    await page.goto(prefix + '/blog')
    await page.locator(`a[href="${path}"]`).first().click()
    const article = page.locator('.vp-doc')
    await expect(article.locator('h1')).toContainText('MongoDB')
    const queries = await Promise.all(['return-cases.sql', 'history.js', 'receipts.js'].map(async name =>
      (await readFile(asset(name), 'utf8')).trim()))
    await expect(article.locator('.language-sql code, .language-js code')).toHaveText(queries)
    await expect(article).toContainText('281.39')
    await expect(article).toContainText('23:54')
    await expect(article).toContainText('00:08')
    const download = article.locator(`a[download][href="${example}month-end.zip"]`)
    const [file] = await Promise.all([page.waitForEvent('download'), download.click()])
    expect((await readFile(await file.path())).equals(await readFile(asset('month-end.zip')))).toBe(true)

    for (const name of ['orders', 'history', 'mongo', 'receipts']) {
      const src = `/blog/month-end/${name}-${lang}.webp`
      const image = article.locator(`figure a[href="${src}"] img[src="${src}"]`)
      await expect(image).toHaveAttribute('alt', /.+/)
      expect(await image.evaluate(async img => {
        img.loading = 'eager'
        await img.decode()
        return img.naturalWidth === Number(img.getAttribute('width'))
          && img.naturalHeight === Number(img.getAttribute('height'))
      })).toBe(true)
    }
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 840 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}
