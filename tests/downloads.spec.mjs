import { expect, test } from '@playwright/test'
import { DOCKIT_VERSION, SQLKIT_VERSION } from '../docs/.vitepress/theme/version.ts'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

for (const prefix of ['', '/zh', '/es', '/ja', '/ko', '/pt-BR']) {
  test(`shareable download tabs on ${prefix || '/'}`, async ({ page }) => {
    const path = `${prefix}/download`
    await page.goto(`${path}#serverless-tools`)
    await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'serverless-tools')
    await expect(page.locator('#serverless-tools-tab')).toHaveAttribute('aria-selected', 'true')

    await page.locator('#serverless-tools-tab').press('ArrowRight')
    await expect(page.locator('#developer-tools-tab')).toBeFocused()
    await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'developer-tools')
    await expect(page).toHaveURL(`${path}#developer-tools`)

    await page.reload()
    await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'developer-tools')
    await page.locator('#database-clients-tab').click()
    await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'database-clients')
    await expect(page).toHaveURL(`${path}#database-clients`)
  })
}

test('a saved language preference leaves the requested download URL intact', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('gf-lang', 'zh'))
  await page.goto('/download?source=docs#developer-tools')
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'developer-tools')
  await expect(page).toHaveURL('/download?source=docs#developer-tools')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('product download links reach the right card on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const { prefix, app } of [{ prefix: '', app: 'sqlkit' }, { prefix: '/zh', app: 'dockit' }]) {
    const href = `${prefix}/download#${app}`
    await page.goto(`${prefix}/products/${app}/`)
    await page.locator(`main a[href="${href}"]`).first().click()
    await expect(page).toHaveURL(href)
    await expect(page.locator('.download-page').getByRole('tabpanel')).toHaveAttribute('id', 'database-clients')
    const heading = page.locator(`#${app}`).getByRole('heading')
    await expect(heading).toBeInViewport()
  }
})

const installerFormats = [
  ['macos', ['.dmg']],
  ['windows', ['.exe', '.msi']],
  ['linux', ['.deb', '.rpm', 'AppImage']],
]

const selectInstaller = async (page, row, types, type) => {
  if (types.length > 1) {
    await row.getByRole('button').click()
    await row.getByRole('option').filter({ has: page.getByText(type, { exact: true }) }).click()
  }
  return row.locator('.download-binary')
}

test('every installer matches a published release asset', async ({ page, request }) => {
  const headers = { Accept: 'application/vnd.github+json' }
  if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`

  await page.goto('/download')
  const apps = [['dockit', DOCKIT_VERSION], ['sqlkit', SQLKIT_VERSION]]
  const anyTerm = page.locator('#anyterm')
  if (await anyTerm.locator('.download-version').count()) {
    const tag = await anyTerm.locator('.download-version').textContent()
    apps.push(['anyterm', tag.slice(1)])
  } else {
    await expect(anyTerm.locator('a.gf-btn')).toHaveAttribute('href', 'https://github.com/geek-fun/AnyTerm/releases/latest')
  }
  for (const [app, version] of apps) {
    const repository = app === 'anyterm' ? 'AnyTerm' : app
    const url = `https://api.github.com/repos/geek-fun/${repository}/releases/tags/v${version}`
    const response = await request.get(url, { headers, maxRetries: 2 })
    expect(response.ok(), `${url} returned HTTP ${response.status()}`).toBe(true)
    const { assets } = await response.json()
    const published = assets.map(({ browser_download_url }) => browser_download_url)

    const installers = new Set()
    for (const [platform, types] of installerFormats) {
      const row = page.locator(`#${app} [data-platform="${platform}"]`)
      for (const type of types) {
        const link = await selectInstaller(page, row, types, type)
        const href = await link.getAttribute('href')
        expect(href?.endsWith(type), `${app} ${platform} ${type} file extension`).toBe(true)
        expect(published, `${app} ${platform} ${type}`).toContain(href)
        installers.add(href)
      }
    }
    expect(installers.size).toBe(6)
  }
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
      for (const [os, formats] of installerFormats) {
        const row = page.locator(`#${product} [data-platform="${os}"]`)
        for (const label of formats) {
          const link = await selectInstaller(page, row, formats, label)
          expect(await events()).toEqual(expected)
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

for (const [platform, ua, format] of [
  ['windows', 'Windows NT 10.0; Win64; x64', 'exe'],
  ['linux', 'X11; Linux x86_64', 'appimage'],
  ['macos', 'Macintosh; Intel Mac OS X 10_15_7', 'dmg'],
]) {
  for (const [product, selector] of [['dockit', '.intro'], ['sqlkit', '.hero-actions']]) {
    test(`${product} chooses a desktop installer and tracks one click on ${platform}`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ userAgent: 'Mozilla/5.0 (' + ua + ')' })
      await page.route(url => url.origin !== baseURL, route => route.abort())
      await page.goto(`${baseURL}/products/${product}/`)
      const hero = page.locator(selector + ' .download')
      const link = hero.locator('.get-app')
      await expect(link).toHaveAttribute('href', new RegExp('\\.' + format + '$', 'i'))
      const menu = hero.getByRole('button')
      await menu.click()
      await expect(hero.locator('.formats a')).toHaveCount(6)
      await page.keyboard.press('Escape')
      await expect(menu).toHaveAttribute('aria-expanded', 'false')
      await expect(menu).toBeFocused()
      await page.evaluate(() => document.addEventListener('click', e => e.preventDefault(), { once: true, capture: true }))
      await link.click()
      const clicks = await page.evaluate(() => window.dataLayer.filter(entry => entry[1] === 'installer_click').map(entry => entry[2]))
      expect(clicks).toEqual([expect.objectContaining({ os: platform, package_format: format, product })])
      await page.setViewportSize({ width: 390, height: 844 })
      await expect(link).toHaveAttribute('href', `/download#${product}`)
      await page.close()
    })
  }
}

test('SqlKit offers the same installer choices at both ends of the page on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/zh/products/sqlkit/')
  await page.evaluate(() => {
    document.addEventListener('click', event => {
      if (event.target.closest('.formats a')) event.preventDefault()
    }, { capture: true })
  })
  for (const section of ['.hero-actions', '.cta-actions']) {
    const picker = page.locator(section + ' .download')
    const trigger = picker.getByRole('button')
    const panel = picker.locator('.packages')
    await expect(trigger).toBeEnabled()
    await trigger.press('ArrowDown')
    await expect(panel).toBeInViewport({ ratio: 1 })
    await expect(panel.locator('.formats a').first()).toBeFocused()
    await expect(panel.locator('.all')).toHaveAttribute('href', '/zh/download#sqlkit')
    await expect(panel.locator('.formats a')).toHaveText(installerFormats.flatMap(([, formats]) => formats))
    const rpm = panel.getByRole('link', { name: /Linux .*rpm/ })
    await expect(rpm).toHaveAttribute('href',
      `https://github.com/geek-fun/sqlkit/releases/download/v${SQLKIT_VERSION}/SqlKit-${SQLKIT_VERSION}-1.x86_64.rpm`)
    if (section === '.hero-actions') {
      await page.keyboard.press('Escape')
      await expect(trigger).toBeFocused()
    } else {
      await rpm.click()
    }
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  }
  const clicks = await page.evaluate(() => window.dataLayer.filter(entry => entry[1] === 'installer_click').map(entry => entry[2]))
  expect(clicks).toEqual([expect.objectContaining({
    product: 'sqlkit', os: 'linux', package_format: 'rpm', site_language: 'zh', release_version: SQLKIT_VERSION,
  })])
})
