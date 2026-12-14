import { expect, test } from '@playwright/test'
import { DOCKIT_VERSION, SQLKIT_VERSION } from '../docs/.vitepress/theme/version.ts'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

test('news index spotlights latest releases, sorts chronologically, and filters by product', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/news')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('News')

  const spotlight = page.locator('.news-spotlight-card')
  await expect(spotlight).toHaveCount(2)
  await expect(spotlight.nth(0)).toContainText(`v${DOCKIT_VERSION}`)
  await expect(spotlight.nth(1)).toContainText(`v${SQLKIT_VERSION}`)

  const timelineLinks = page.locator('.news-entry .news-stretched-link')
  const hrefs = await timelineLinks.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')))
  expect(hrefs.indexOf('/news/dockit-v1-1-release')).toBeLessThan(hrefs.indexOf('/news/dockit-v1-0-release'))
  expect(hrefs.indexOf('/news/dockit-v1-0-release')).toBeLessThan(hrefs.indexOf('/news/dockit-v0-9-release'))
  expect(hrefs.indexOf('/news/dockit-v0-9-release')).toBeLessThan(hrefs.indexOf('/news/dockit-v0-8-dynamodb-support'))

  const sqlkitFilter = page.locator('.news-filters').getByRole('button', { name: /SqlKit/ })
  await sqlkitFilter.click()
  await expect(sqlkitFilter).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.news-entry[data-product="dockit"]')).toHaveCount(0)
  await expect(page.locator('.news-entry[data-product="sqlkit"]')).toHaveCount(7)

  const dockitFilter = page.locator('.news-filters').getByRole('button', { name: /DocKit/ })
  await dockitFilter.click()
  await expect(dockitFilter).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.news-entry[data-product="sqlkit"]')).toHaveCount(0)
  await expect(page.locator('.news-entry[data-product="dockit"]')).toHaveCount(11)

  const patches = page.locator('.news-patches')
  await patches.locator('summary').click()
  await expect(patches).toHaveAttribute('open', '')
  await expect(patches.locator('.news-patch-item')).toHaveCount(10)
})

test('Chinese news index deduplicates releases and renders localized chrome', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/zh/news')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('新闻')
  await expect(page.locator('.news-entry a[href="/zh/news/dockit-v1-0-release"]')).toHaveCount(1)
  await expect(page.locator('.news-entry a[href="/zh/news/dockit-v0-8-dynamodb-support"]')).toHaveCount(1)
  await expect(page.locator('.news-spotlight-card').first().getByRole('link', { name: '下载' }))
    .toHaveAttribute('href', '/zh/download#dockit')
})

test('localized news pages render cleanly without horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [path, heading] of [
    ['/news', 'News'],
    ['/zh/news', '新闻'],
    ['/es/news', 'Noticias'],
    ['/ja/news', 'ニュース'],
    ['/ko/news', '소식'],
    ['/pt-BR/news', 'Notícias'],
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, path).toBeLessThanOrEqual(1)
  }
})

test('release note pages render editorial header, actions, and adjacent release pager', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/news/dockit-v2-1-0-release')

  const header = page.locator('.news-article-header')
  await expect(header.getByRole('link', { name: 'All releases' })).toHaveAttribute('href', '/news')
  await expect(header.getByRole('heading', { level: 1 })).toContainText('DocKit v2.1.0')
  await expect(header.locator('.news-version-tag')).toHaveText('v2.1.0')
  await expect(header.locator('time')).toHaveAttribute('datetime', '2026-12-14')
  await expect(header.getByRole('link', { name: 'Download DocKit' })).toHaveAttribute('href', '/download#dockit')
  await expect(header.getByRole('link', { name: 'GitHub release' }))
    .toHaveAttribute('href', 'https://github.com/geek-fun/dockit/releases/tag/v2.1.0')

  const olderCard = page.locator('.news-pager-card--older')
  await expect(olderCard).toHaveAttribute('href', '/news/sqlkit-v1-1-0-release')
  await olderCard.click()
  await expect(page).toHaveURL('/news/sqlkit-v1-1-0-release')
  await expect(page.locator('.news-pager-card--newer')).toHaveAttribute('href', '/news/dockit-v2-1-0-release')
})
