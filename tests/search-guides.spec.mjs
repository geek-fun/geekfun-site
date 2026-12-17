import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

for (const prefix of ['', '/zh']) {
  const locale = prefix ? 'zh' : 'en'
  test(`${locale} DBeaver comparison covers database support, product choices and reproducible examples`, async ({ page }) => {
    const path = prefix + '/blog/dbeaver-alternative'
    const statements = await Promise.all(['broken-join.sql', 'sqlite-sales.sql'].map(async file =>
      (await readFile(new URL('../dist/examples/' + file, import.meta.url), 'utf8')).trim()))
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(prefix + '/blog')
    await page.locator(`a[href="${path}"]`).first().click()
    const article = page.locator('.vp-doc')
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.geekfun.club' + path)
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', await page.title())
    await expect(article.locator('h1')).toContainText('DBeaver')
    const comparison = article.locator('.report-table').first()
    await expect(comparison.locator('th')).toHaveText([/.+/, 'SqlKit', 'DBeaver'])
    for (const engine of ['PostgreSQL', 'MySQL', 'SQL Server']) {
      const row = comparison.locator('tr').filter({ hasText: engine })
      await expect(row.locator('td')).toHaveText([engine, /Native|原生驱动/, 'JDBC'])
    }
    await expect(article.locator(`a[href="${prefix}/docs/sqlkit/supported-databases"]`)).toContainText('68')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /PostgreSQL.*MySQL.*SQL Server/)
    const downloadRow = comparison.locator('tr').filter({ hasText: 'DMG' })
    await expect(downloadRow.locator('td')).toHaveText([/DMG/, '48.8 MB', '120 MB'])
    await expect(article.locator('a[href="https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0"]')).toHaveCount(1)
    await expect(article.locator('a[href="https://github.com/dbeaver/dbeaver/releases/tag/26.3.0"]')).toHaveCount(1)
    const sqlExample = article.locator('details').filter({ has: page.locator('.language-sql') })
    await expect(sqlExample.locator('.language-sql').first()).toBeHidden()
    await sqlExample.locator('summary').click()
    await expect(sqlExample.locator('.language-sql code')).toHaveText(statements)
    await sqlExample.locator('summary').click()
    const mcpExample = article.locator('details').filter({ has: page.locator('.language-bash') })
    await mcpExample.locator('summary').click()
    await expect(mcpExample.locator('pre code')).toContainText('@geek-fun/data-studio-mcp@latest')
    for (const file of ['november-close.zip', 'sales.sqlite', 'broken-join.sql', 'reconcile-orders.sql',
      'sqlite-sales.sql', 'order-10001.sql', 'sqlite-product-mix.sql', 'return-cases.sql',
      'check-close.py', 'macos-launch.csv',
      'sqlkit-november.csv', 'dbeaver-november.csv', 'dbeaver-fetched.csv']) {
      await expect(article.locator(`a[download][href="/examples/${file}"]`)).toHaveCount(1)
    }
    await expect(article).toContainText('9,718.72')
    await expect(article).toContainText('68,911,301')
    const intro = article.locator('p:not(h2 ~ p)').filter({ has: page.locator('a[href="#plans"]') })
    await expect(intro).toContainText(/DBeaver.*(paid subscription|付费订阅)/)
    await expect(intro).toContainText(/MongoDB.*DynamoDB/)
    await expect(intro.locator(`a[href="${prefix}/download#dockit"]`)).toBeVisible()
    await expect(intro).toContainText(/DocKit.*(Community.*free|社区版.*免费)/)
    const planLink = intro.locator('a[href="#plans"]')
    await expect(planLink).toContainText(/one Ultimate subscription|共用一份 Ultimate 订阅/)
    await expect(planLink).toContainText(/SqlKit.*DocKit/)
    const noSqlNote = article.locator('#plans + p')
    await expect(noSqlNote.locator(`a[href="${prefix}/download#dockit"]`)).toBeVisible()
    await expect(noSqlNote).toContainText(/free|免费/)
    await expect(noSqlNote).toContainText('PartiQL')
    const sharedPlan = article.locator('p').filter({ hasText: 'GEEKFUN Data Studio Ultimate' })
    await expect(sharedPlan).toContainText('SqlKit')
    await expect(sharedPlan).toContainText('DocKit')
    await expect(sharedPlan).toContainText(/no extra charge|无需再付费/)
    const prices = article.locator('.report-table').filter({ hasText: 'DBeaver Lite' })
    await expect(prices.locator('tbody tr').first().locator('td')).toHaveText(['GEEKFUN Data Studio Ultimate', '$9.90', '$99'])
    await expect(prices.locator('tr').filter({ hasText: 'DBeaver Lite' }).locator('td')).toHaveText(['DBeaver Lite', '$12', '$113'])
    await expect(article.locator('a[href="https://dbeaver.com/edition/"]')).toBeVisible()
    await expect(article.locator(`a[href="${prefix}/pricing#trial"]`)).toContainText('7')
    await expect(article.locator(`a[href="${prefix}/pricing#pricing"]`).last()).toContainText(/subscription|订阅/)
    await expect(article.locator('h1, h2, h3').filter({ hasText: /DocKit|MongoDB/ })).toHaveCount(0)
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', /DocKit|MongoDB/)
    const video = article.locator('video')
    await expect(video).toHaveAttribute('src', '/blog/sqlite/query-tabs.mp4')
    await expect(video).toHaveAttribute('preload', 'none')
    await expect(video).toHaveAttribute('controls')
    expect(await video.evaluate(el => el.paused && !el.autoplay)).toBe(true)
    await article.locator('details').filter({ has: page.locator('.language-csv') }).locator('summary').click()
    await expect(article.locator('.language-csv code')).toBeVisible()
    await expect(article.locator('.language-csv code')).toContainText('"Store, East",16,244578,21334,223244')
    const localized = ['sales', 'bridge'].map(name => name + '-' + locale)
    const screenshots = ['sqlkit-report', 'dbeaver-report', 'dbeaver-extraction', 'sqlkit-order', ...localized]
    const figures = [
      '/sqlkit-explain-tree.png',
      `/blog/introducing-sqlkit/sqlkit-adapter-architecture${prefix ? '-zh' : ''}.png`,
      ...screenshots.map(name => '/blog/sqlite/' + name + '.webp'),
    ]
    for (const src of figures) {
      const example = article.locator(`figure a[href="${src}"] img[src="${src}"]`)
      await expect(example).toHaveAttribute('alt', /.+/)
      expect(await example.evaluate(async img => {
        img.loading = 'eager'
        await img.decode()
        return img.naturalWidth === Number(img.getAttribute('width'))
          && img.naturalHeight === Number(img.getAttribute('height'))
      })).toBe(true)
    }
    const cover = '/blog/covers/dbeaver-alternative.webp'
    const image = page.locator('.blog-cover--article img')
    await expect(image).toHaveAttribute('src', cover)
    await expect(image).toHaveAttribute('alt', /DBeaver.*SqlKit/)
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(selector)).toHaveAttribute('content', 'https://www.geekfun.club' + cover)
    }
    await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
    for (const [key, size] of Object.entries(await image.evaluate(img => ({
      width: img.naturalWidth, height: img.naturalHeight,
    })))) {
      await expect(page.locator(`meta[property="og:image:${key}"]`)).toHaveAttribute('content', String(size))
    }
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      const tables = article.locator('.report-table')
      await expect(tables).toHaveCount(3)
      expect(await tables.evaluateAll(elements => elements.every(el => el.scrollWidth <= el.clientWidth))).toBe(true)
    }
    await page.setViewportSize({ width: 390, height: 844 })
    const downloads = article.locator(`a[href="${prefix}/download#sqlkit"]`)
    await expect(downloads).toHaveCount(2)
    await downloads.first().click()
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
