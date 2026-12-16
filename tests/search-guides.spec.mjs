import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

for (const prefix of ['', '/zh']) {
  const locale = prefix ? 'zh' : 'en'
  test(`${locale} SQLite comparison shows the downloadable example and links to SqlKit`, async ({ page }) => {
    const path = prefix + '/blog/dbeaver-alternative'
    const sql = await readFile(new URL('../dist/examples/sqlite-sales.sql', import.meta.url), 'utf8')
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(prefix + '/blog')
    await page.locator(`a[href="${path}"]`).first().click()
    const article = page.locator('.vp-doc')
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.geekfun.club' + path)
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', await page.title())
    await expect(article.locator('h1')).toContainText('DBeaver')
    await expect(article.locator('.language-sql code')).toHaveText(sql.trim())
    await expect(article.locator('a[download]')).toHaveAttribute('href', '/examples/sqlite-sales.sql')
    await expect(article.locator('.language-csv code')).toContainText('"Store, East",2,1300')
    const image = page.locator('.blog-cover--article img')
    await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
    for (const [key, size] of Object.entries(await image.evaluate(img => ({
      width: img.naturalWidth, height: img.naturalHeight,
    })))) {
      await expect(page.locator(`meta[property="og:image:${key}"]`)).toHaveAttribute('content', String(size))
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    await article.locator(`a[href="${prefix}/download#sqlkit"]`).click()
    await expect(page.locator('#sqlkit')).toBeInViewport()
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website')
    await expect(page.locator('meta[property="article:tag"]')).toHaveCount(0)
    await page.evaluate(() => document.addEventListener('click', event => {
      if (event.target.closest('.download-binary')) event.preventDefault()
    }, { capture: true }))
    await page.locator('#sqlkit .download-binary').first().click()
    const events = await page.evaluate(() => window.dataLayer
      .filter(entry => entry[0] === 'event' && entry[1] === 'installer_click')
      .map(entry => entry[2]))
    expect(events).toEqual([expect.objectContaining({ product: 'sqlkit', source_path: path, site_language: locale })])
  })

  test(`${locale} product FAQs reflect the same limitations in the page and JSON-LD`, async ({ page }) => {
    const pages = [
      ['sqlkit/agentic-sql-client', prefix ? '查询结果' : 'query results'],
      ['dockit/opensearch-gui-client', 'SigV4'],
      ['dockit/dockit-vs-opensearch-dashboards', 'SigV4'],
    ]
    for (const [path, topic] of pages) {
      await page.goto(`${prefix}/products/${path}`)
      const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(
        scripts => scripts.map(s => JSON.parse(s.textContent)))
      const faq = schemas.find(s => s['@type'] === 'FAQPage')
      const answer = faq.mainEntity.map(item => item.acceptedAnswer.text).find(text => text.includes(topic))
      expect(answer, path).toBeTruthy()
      await expect(page.locator('.vp-doc')).toContainText(answer)
    }
  })
}
