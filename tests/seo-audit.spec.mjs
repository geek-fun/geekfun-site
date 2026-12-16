import { expect, test } from '@playwright/test'
import { DOCKIT_VERSION, SQLKIT_VERSION } from '../docs/.vitepress/theme/version.ts'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

for (const [prefix, language] of [['', 'en'], ['/zh', 'zh']]) {
  test(`${language} comparison to installer records one event per activation`, async ({ page }) => {
    const article = prefix + '/blog/best-elasticsearch-gui-client-2026'
    await page.goto(article + '?test=do-not-send')
    const links = page.locator(`.vp-doc a[href="${prefix}/download#dockit"]`)
    await links.first().click()
    await expect(page.locator('#dockit')).toBeInViewport()
    await page.evaluate(() => {
      document.addEventListener('click', event => {
        if (event.target.closest('.download-binary')) event.preventDefault()
      }, { capture: true })
    })
    const events = () => page.evaluate(() => window.dataLayer
      .filter(entry => entry[0] === 'event' && entry[1] === 'installer_click')
      .map(entry => entry[2]))
    const expected = []
    for (const [product, release_version] of [['dockit', DOCKIT_VERSION], ['sqlkit', SQLKIT_VERSION]]) {
      for (const [os, formats] of [['macos', ['.dmg']], ['windows', ['.exe', '.msi']], ['linux', ['.deb', '.rpm', 'AppImage']]]) {
        const row = page.locator(`#${product} [data-platform="${os}"]`)
        for (const label of formats) {
          if (formats.length > 1) {
            await row.getByRole('button').click()
            await row.getByRole('option').filter({ has: page.getByText(label, { exact: true }) }).click()
          }
          expect(await events()).toEqual(expected)
          const link = row.locator('.download-binary')
          if (language === 'en') await link.click()
          else await link.press('Enter')
          expected.push({
            product, os, release_version, site_language: language,
            package_format: label.replace('.', '').toLowerCase(), source_path: article,
          })
          expect(await events()).toEqual(expected)
        }
      }
    }
  })
}

test('home cards expose links before interaction and support keyboard activation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const cards = page.locator('.blind-panel')
  await expect(cards.locator('a[href]')).toHaveCount(6)
  await expect(page.locator('img[src="/sqlkit.png"]')).toHaveCount(0)
  const card = cards.first()
  await card.locator('button').press('Enter')
  await expect(card.locator('a')).toBeFocused()
  await card.locator('a').press('Enter')
  await expect(page).toHaveURL('/products/dockit/')
})

test('DocKit demos wait for playback and the Portuguese guide is reachable', async ({ page }) => {
  const requests = []
  page.on('request', request => {
    if (/\.(gif|mp4)$/.test(request.url())) requests.push(request.url())
  })
  await page.goto('/pt-BR/products/dockit/')
  const demos = page.locator('video.showcase-image')
  await expect(demos).toHaveCount(3)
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
