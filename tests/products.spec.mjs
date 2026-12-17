import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

const clients = ['MongoDB', 'DynamoDB', 'Elasticsearch', 'OpenSearch']

for (const prefix of ['', '/zh']) {
  for (const name of clients) {
    test(`${prefix || '/en'} DocKit landing page for ${name}`, async ({ page }) => {
      const path = `${prefix}/products/dockit/${name.toLowerCase()}-gui-client`
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(path)
      const main = page.locator('main.dockit-client')
      await expect(main.locator('h1')).toHaveCount(1)
      await expect(main.locator('h1')).toContainText(`DocKit ${name}`)
      const download = main.locator('.gf-btn-primary')
      await expect(download).toHaveAttribute('href', prefix + '/download#dockit')
      await expect(download).toBeInViewport({ ratio: 1 })
      await expect(main.locator('.gf-btn-secondary')).toHaveAttribute('href', 'https://github.com/geek-fun/dockit')
      const image = main.locator('figure img')
      await expect(image).toBeInViewport()
      await expect.poll(() => image.evaluate(el => el.naturalWidth)).toBeGreaterThan(0)

      for (const id of ['features', 'comparison', 'getting-started', 'faq']) {
        await expect(main.locator(`nav a[href="#${id}"]`)).toHaveCount(1)
        await expect(main.locator(`h2#${id}`)).toHaveCount(1)
      }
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

test('DocKit demos wait for playback and the Portuguese guide is reachable', async ({ page }) => {
  const requests = []
  page.on('request', request => {
    if (/\.(gif|mp4)$/.test(request.url())) requests.push(request.url())
  })
  await page.goto('/pt-BR/products/dockit/')
  const demos = page.locator('video.showcase-image')
  await demos.first().scrollIntoViewIfNeeded()
  expect(await demos.evaluateAll(videos => videos.every(video =>
    video.preload === 'none' && !video.autoplay && video.controls && video.poster.endsWith('.webp'),
  ))).toBe(true)
  expect(requests).toEqual([])
  await page.locator('footer a[href="/pt-BR/products/dockit/mongodb-gui-client"]').click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/MongoDB/)
})

test('MCP tool names fit the product grid on narrow and wide screens', async ({ page }) => {
  await page.goto('/products/data-studio-agent/')
  await expect(page.locator('.tools-grid')).toBeVisible()
  for (const width of [390, 1025, 1440]) {
    await page.setViewportSize({ width, height: 850 })
    const overflow = await page.locator('.tools-grid, .tool-group-card, .tool-main').evaluateAll(
      nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.className),
    )
    expect(overflow, String(width)).toEqual([])
  }
})
