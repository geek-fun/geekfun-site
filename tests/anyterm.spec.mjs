import { readFile, stat } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { selectAnyTermRelease } from '../docs/.vitepress/anyterm-release.mts'

const repo = 'https://github.com/geek-fun/AnyTerm'
const locales = ['en', 'zh', 'ja', 'ko', 'pt-BR', 'es']
const dist = new URL('../dist/', import.meta.url)
const branding = {
  en: ['The remote workspace for developers and AI agents.', 'SSH client'],
  zh: ['面向开发者和 AI 智能体的远程工作区', 'SSH 客户端'],
  ja: ['開発者と AI エージェントのためのリモートワークスペース', 'SSH クライアント'],
  ko: ['개발자와 AI 에이전트를 위한 원격 작업 공간', 'SSH 클라이언트'],
  'pt-BR': ['O espaço de trabalho remoto para desenvolvedores e agentes de IA.', 'cliente SSH'],
  es: ['El espacio de trabajo remoto para desarrolladores y agentes de IA.', 'cliente SSH'],
}
const guides = [
  'installation', 'first-ssh-connection', 'credential-vault', 'hosts-and-routes',
  'terminal-and-tmux', 'sftp', 'remote-desktop', 'monitoring', 'assistant', 'mcp', 'troubleshooting',
]

test('AnyTerm requires a complete, stable release with matching asset URLs and version', () => {
  const asset = name => ({ name, browser_download_url: repo + '/releases/download/v1.2.3/' + name })
  const assets = [
    'AnyTerm_1.2.3_universal.dmg', 'AnyTerm_1.2.3_x64-setup.exe', 'AnyTerm_1.2.3_x64_en-US.msi',
    'any-term_1.2.3_amd64.deb', 'any-term-1.2.3-1.x86_64.rpm', 'AnyTerm_1.2.3_amd64.AppImage',
  ].map(asset)
  const release = { tag_name: 'v1.2.3', draft: false, prerelease: false, assets }
  const current = selectAnyTermRelease(release)
  expect(current.version).toBe('1.2.3')
  expect(Object.values(current.installers)).toEqual(assets.map(a => a.browser_download_url))
  for (const override of [
    { draft: true }, { prerelease: true }, { tag_name: 'v1.2.3-beta' },
    { assets: assets.slice(1) },
    { assets: [asset('AnyTerm_11.2.3_universal.dmg'), ...assets.slice(1)] },
    { assets: [{ ...assets[0], browser_download_url: 'https://example.org/fake.dmg' }, ...assets.slice(1)] },
  ]) expect(selectAnyTermRelease({ ...release, ...override })).toBeNull()
})

test('every AnyTerm translation has its own illustrated guides and social preview', async () => {
  for (const locale of locales) {
    const prefix = locale === 'en' ? '' : locale + '/'
    const docs = prefix + 'docs/anyterm/'
    const read = path => readFile(new URL(path + '.html', dist), 'utf8')
    const overview = await read(docs + 'index')
    const product = await read(prefix + 'products/anyterm/index')
    const preview = 'anyterm/share-' + locale + '.png'
    expect((await stat(new URL(preview, dist))).size).toBeGreaterThan(0)
    expect(product).toContain(preview)
    const [slogan, keyword] = branding[locale]
    const alt = 'AnyTerm — ' + slogan
    expect(product).toContain('property="og:image:alt" content="' + alt + '"')
    expect(product).toContain('name="twitter:image:alt" content="' + alt + '"')
    expect(product.match(/<title>(.*?)<\/title>/)?.[1]).toMatch(new RegExp(keyword, 'i'))
    const schemas = [...product.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
      .map(([, data]) => JSON.parse(data))
    const software = schemas.find(s => s['@type'] === 'SoftwareApplication')
    expect(software).toMatchObject({ name: 'AnyTerm', inLanguage: locale, offers: { price: '0' } })
    expect(software.downloadUrl).toBe('https://www.geekfun.club/' + prefix + 'download#anyterm')
    expect(schemas.find(s => s['@type'] === 'FAQPage').mainEntity).toHaveLength(5)
    for (const slug of ['index', ...guides]) {
      if (slug !== 'index') expect(overview).toContain('href="/' + docs + slug + '"')
      const html = await read(docs + slug)
      expect(html).toContain('<html lang="' + locale + '"')
      expect(html).toContain(preview)
      expect(html).toContain('property="og:image:alt" content="' + alt + '"')
      expect(html.match(/<link rel="alternate" hreflang=/g)).toHaveLength(locales.length + 1)
      const figures = Array.from(html.matchAll(/<figure class="docs-figure"[^>]*>(.+?)<\/figure>/gs))
      const paired = ['first-ssh-connection', 'sftp', 'terminal-and-tmux'].includes(slug)
      expect(figures, docs + slug).toHaveLength(paired ? 2 : 1)
      for (const [, figure] of figures) {
        const src = figure.match(/<img src="\/(anyterm\/[^"]+.webp)"/)?.[1]
        expect(src, docs + slug).toMatch(locale === 'zh' ? /-zh\.webp$/ : /-en\.webp$/)
        expect(figure).toContain('href="/' + src + '"')
        expect((await stat(new URL(src, dist))).size).toBeGreaterThan(0)
      }
    }
  }
})

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(url => url.origin !== baseURL, route => route.abort())
})

for (const locale of locales) {
  const prefix = locale === 'en' ? '' : '/' + locale
  test('AnyTerm tour and guide links in ' + locale, async ({ page }) => {
    await page.goto(prefix + '/products/anyterm/')
    const main = page.locator('main .anyterm')
    await expect(main.locator('h1')).toContainText('AnyTerm')
    const docs = prefix + '/docs/anyterm/'
    await expect(main.locator('.hero-actions .gf-btn-secondary')).toHaveAttribute('href', docs + 'first-ssh-connection')
    await expect(main.locator('.cta-actions .gf-btn-secondary')).toHaveAttribute('href', docs)
    const [slogan, keyword] = branding[locale]
    expect(await main.locator('.headline').textContent()).toBe(slogan)
    await expect(main.locator('.intro p')).toHaveText(new RegExp(keyword, 'i'))
    for (const [i, slug] of ['first-ssh-connection', 'sftp', 'remote-desktop', 'mcp'].entries()) {
      await expect(main.locator('.waypoint').nth(i)).toHaveAttribute('href', docs + slug)
    }
    const tabs = main.getByRole('tab')
    await expect(tabs.first()).toBeEnabled()
    await expect(main.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    await tabs.first().press('ArrowDown')
    await expect(tabs.nth(1)).toBeFocused()
    await tabs.nth(1).press('Home')
    for (const [i, key] of ['files', 'terminal', 'activity', 'assistant'].entries()) {
      if (i) await tabs.nth(i - 1).press('ArrowRight')
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
      const img = main.locator('.screen img')
      await expect(img).toHaveCount(1)
      await expect(img).toHaveAttribute('src', '/anyterm/' + key + (locale === 'zh' ? '-zh' : '-en') + '.webp')
      await expect.poll(() => img.evaluate(el => el.naturalWidth)).toBeGreaterThan(0)
      expect(await main.locator('.caption a').getAttribute('href')).toMatch(new RegExp('^' + docs))
    }
    await expect(main.locator('.caption a')).toHaveAttribute('href', docs + 'assistant')
    for (const width of [320, 390, 541, 741, 768, 1024, 1025, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      if (locale === 'zh' && width <= 390) {
        const lines = await main.locator('.headline').evaluate(el => el.innerText.split('\n').map(s => s.trim()))
        expect(lines).toEqual(['面向开发者和 AI 智能体的', '远程工作区'])
      }
      for (const selector of ['.controls button', '.waypoint']) {
        const fits = await main.locator(selector).evaluateAll(elements => {
          const boxes = elements.map(el => el.getBoundingClientRect())
          const margin = elements[0].matches('.waypoint') ? 12 : 0
          return boxes.every((b, i) => b.left >= margin && b.right <= innerWidth - margin && boxes.slice(0, i).every(a =>
            b.left >= a.right - 1 || b.top >= a.bottom - 1 || b.right <= a.left + 1 || b.bottom <= a.top + 1
          ))
        })
        expect(fits, locale + ' ' + selector + ' at ' + width).toBe(true)
      }
    }
    for (const [i, image] of ['agents', 'hosts', 'monitor'].entries()) {
      const topic = main.locator('.story button').nth(i)
      if (i) await topic.press('Enter')
      await expect(topic).toHaveAttribute('aria-expanded', 'true')
      await expect(main.locator('.story-text:visible')).toHaveCount(1)
      await expect(main.locator('.detail:visible img')).toHaveAttribute('src', new RegExp('/' + image + '-'))
    }
    await main.locator('summary').first().press('Enter')
    await expect(main.locator('details[open] p')).toBeVisible()
    await main.locator('.caption a').click()
    await expect(page).toHaveURL(docs + 'assistant')
    await expect(page.locator('.docs-figure img')).toBeVisible()
    if (locale === 'zh') {
      await expect(page.locator('.VPDocFooter .desc')).toHaveText(['上一页', '下一页'])
    }
  })
}

test('AnyTerm mobile zoom, keyboard focus and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/zh/products/anyterm/')
  const main = page.locator('main .anyterm')
  await expect(main.getByRole('tab').first()).toBeEnabled()
  await main.getByRole('tab').first().press('End')
  await expect(main.getByRole('tab').last()).toBeFocused()
  await main.locator('.play').click()
  await expect(main.locator('.play')).toHaveAccessibleName('暂停演示')
  await expect(main.locator('video')).not.toHaveAttribute('src')
  expect(await main.locator('.progress').evaluate(el => getComputedStyle(el).animationName)).toBe('none')
  await main.getByRole('tab').last().click()
  await expect(main.locator('.play')).toHaveAccessibleName('播放演示')
  await main.locator('.screen').press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('img')).toHaveAttribute('src', '/anyterm/assistant-zh.webp')
  await expect.poll(() => dialog.evaluate(el => el.scrollLeft)).toBeGreaterThan(300)
  await page.keyboard.press('Escape')
  await expect(main.locator('.screen')).toBeFocused()
  await main.locator('.story button').nth(1).click()
  await main.locator('.detail.hosts').click()
  await expect(dialog.locator('img')).toHaveAttribute('src', '/anyterm/hosts-zh.webp')
  await dialog.getByRole('button').click()
  await expect(dialog).toBeHidden()
})

test('AnyTerm can complete a tour when the film is unavailable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route('**/anyterm/tour-*.mp4', route => route.abort())
  await page.goto('/products/anyterm/')
  const tour = page.locator('.anyterm .tour')
  const play = tour.locator('.play')
  await expect(play).toBeEnabled()
  await page.clock.install()
  await play.click()
  await expect(play).toHaveAttribute('aria-busy', 'false')
  await expect(tour.locator('video')).toBeHidden()
  await page.clock.fastForward(5500)
  await expect(tour.locator('[aria-selected=true]')).toHaveText('Terminal')
  await page.clock.fastForward(17000)
  await expect(tour.locator('[aria-selected=true]')).toHaveText('Assistant')
  await expect(play).toHaveAccessibleName('Play the tour')
})

test('AnyTerm loads video on request, pauses and follows the media clock', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'dark' })
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/products/anyterm/')
  const tour = page.locator('.anyterm .tour')
  const play = tour.locator('.play')
  const video = tour.locator('video')
  const active = tour.locator('[role=tab][aria-selected=true]')
  await expect(play).toBeEnabled()
  await expect(active).toHaveText('Logs')
  await expect(video).not.toHaveAttribute('src')
  await expect(video).toHaveAttribute('preload', 'none')
  await play.click()
  await expect(play).toHaveAccessibleName('Pause the tour')
  await expect(tour.locator('.caption')).toBeInViewport({ ratio: 1 })
  // Some Chromium distributions omit H.264. The fallback is tested independently.
  if (await video.evaluate(el => el.canPlayType('video/mp4; codecs="avc1.640032"'))) {
    await expect(video).toBeVisible()
    await expect(video).toHaveClass(/logs/)
    await video.evaluate(el => { el.currentTime = 5.8 })
    await expect(active).toHaveText('Terminal')
    await expect(video).toHaveClass(/shell/)
    await play.press('Space')
    await expect(video).toHaveJSProperty('paused', true)
    const time = await video.evaluate(el => el.currentTime)
    await play.press('Space')
    await expect.poll(() => video.evaluate(el => el.currentTime)).toBeGreaterThan(time)
    await video.evaluate(el => { el.currentTime = 13.1 })
    await expect(active).toHaveText('Activity')
  }
  await tour.getByRole('tab', { name: 'Assistant' }).click()
  await expect(play).toHaveAccessibleName('Play the tour')
  await expect(video).toBeHidden()
  await expect(video).toHaveJSProperty('paused', true)
  await expect(tour.locator('.progress')).toHaveCount(0)
})

test('AnyTerm preserves the current screenshot if playback is cancelled during loading', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/zh/products/anyterm/')
  const tour = page.locator('.anyterm .tour')
  const play = tour.locator('.play')
  const video = tour.locator('video')
  if (!await video.evaluate(el => el.canPlayType('video/mp4'))) return
  let release
  const barrier = new Promise(resolve => { release = resolve })
  await page.route('**/anyterm/tour-zh.mp4', async route => {
    await barrier
    await route.continue()
  })
  const requested = page.waitForRequest('**/anyterm/tour-zh.mp4')
  try {
    await play.click()
    await requested
    await expect(play).toHaveAttribute('aria-busy', 'true')
    await expect(video).toBeHidden()
    await expect(tour.locator('.screen img')).toBeVisible()
    await tour.getByRole('tab', { name: '活动' }).click()
    await expect(play).toHaveAttribute('aria-busy', 'false')
  } finally {
    release()
  }
  await expect(tour.locator('.screen img')).toHaveAttribute('src', '/anyterm/activity-zh.webp')
  await expect(video).toHaveJSProperty('paused', true)
  await expect(play).toHaveAccessibleName('播放演示')
})
