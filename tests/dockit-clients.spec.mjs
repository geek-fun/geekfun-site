import { expect, test } from '@playwright/test'

const clients = [
  ['MongoDB', 'dockit-mongodb-editor'],
  ['DynamoDB', 'dockit-dynamodb-partiql-editor'],
  ['Elasticsearch', 'dockit-client-ui'],
  ['OpenSearch', 'manage-indices'],
]

for (const prefix of ['', '/zh']) {
  for (const [name, preview] of clients) {
    test(`${prefix || '/en'} DocKit landing page for ${name}`, async ({ page, baseURL }) => {
      const path = `${prefix}/products/dockit/${name.toLowerCase()}-gui-client`
      await page.route(url => url.origin !== baseURL, route => route.abort())
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(path)
      const main = page.locator('main.dockit-client')
      await expect(main.locator('h1')).toHaveCount(1)
      await expect(main.locator('h1')).toContainText(`DocKit ${name}`)
      await expect(main.locator('.custom-block.tip')).toHaveCount(0)
      const download = main.locator('.gf-btn-primary')
      await expect(download).toHaveAttribute('href', prefix + '/download#dockit')
      await expect(download).toBeInViewport({ ratio: 1 })
      await expect(main.locator('.gf-btn-secondary')).toHaveAttribute('href', 'https://github.com/geek-fun/dockit')
      const image = main.locator('figure img')
      await expect(image).toHaveAttribute('src', `/${preview}.webp`)
      await expect(image).toBeInViewport()
      await image.evaluate(el => el.decode())

      for (const id of ['features', 'comparison', 'getting-started', 'faq']) {
        await expect(main.locator(`nav a[href="#${id}"]`)).toHaveCount(1)
        await expect(main.locator(`h2#${id}`)).toHaveCount(1)
      }
      await expect(main.locator('table')).toHaveCount(1)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.geekfun.club' + path)
      const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(
        scripts => scripts.map(s => JSON.parse(s.textContent)))
      const faqs = schemas.filter(s => s['@type'] === 'FAQPage')
      expect(faqs).toHaveLength(1)
      expect(faqs[0].mainEntity.length).toBeGreaterThan(0)
      for (const question of faqs[0].mainEntity) {
        await expect(main.locator('.vp-doc')).toContainText(question.name)
        await expect(main.locator('.vp-doc')).toContainText(question.acceptedAnswer.text)
      }
      for (const width of [320, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
        expect(await main.locator('table').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
      }
      if (name === 'DynamoDB') {
        await main.locator('summary').first().click()
        await expect(main.locator('details').first().locator('pre').first()).toBeVisible()
      }
      await main.locator('nav a[href="#comparison"]').click()
      await expect(main.locator('#comparison')).toBeInViewport()
      await download.click()
      await expect(page).toHaveURL(prefix + '/download#dockit')
      await expect(page.locator('#dockit')).toBeInViewport()
    })
  }
}
