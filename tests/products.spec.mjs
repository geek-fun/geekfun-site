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

test('DocKit keeps one active scenario, pauses hidden demos and supports keyboard switching', async ({ page }) => {
  await page.goto('/products/dockit/')
  const heading = page.getByRole('heading', { level: 1 })
  await expect(heading).toContainText('DocKit Agentic NoSQL GUI Client')
  const studio = page.locator('#agentic-data-studio')
  const start = studio.getByRole('button', { name: /Play demo/ })
  await expect(start).toHaveCount(1)
  await start.click()
  const first = studio.locator('#studio-explore video')
  await expect.poll(() => first.evaluate(video => video.currentTime)).toBeGreaterThan(0)
  await studio.getByRole('tab', { name: 'Diagnose issues' }).click()
  await expect.poll(() => first.evaluate(video => video.paused)).toBe(true)
  await expect(studio.getByRole('tabpanel')).toContainText('TR-284')
  await page.keyboard.press('End')
  await expect(studio.getByRole('tabpanel')).toHaveAttribute('id', 'studio-bridge')
  await page.keyboard.press('ArrowRight')
  await expect(studio.getByRole('tabpanel')).toHaveAttribute('id', 'studio-explore')
  const databases = page.locator('#databases')
  const tab = databases.getByRole('tab', { name: 'DynamoDB' })
  await tab.click()
  await expect(databases.getByRole('tabpanel')).toContainText('PartiQL')
  await page.setViewportSize({ width: 390, height: 844 })
  const positions = await databases.locator('.zoom').evaluateAll(buttons =>
    buttons.map(button => button.getBoundingClientRect().top))
  expect(positions).toHaveLength(5)
  expect(Math.max(...positions) - Math.min(...positions)).toBeLessThan(1)
  await databases.getByRole('button', { name: /Enlarge screenshot/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect.poll(() => page.getByRole('dialog').evaluate(el => el.scrollWidth)).toBeGreaterThan(390)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await page.locator('#work-tab-history').click()
  const work = page.locator('.work').getByRole('button', { name: /Enlarge screenshot/ })
  await work.press('Enter')
  await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('src', '/dockit-query-history.webp')
  await page.keyboard.press('Escape')
  await expect(work).toBeFocused()
})

test('DocKit restores shared tabs, legacy links and browser history', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/products/dockit/#database-opensearch')
  const tabs = page.locator('#databases').getByRole('tablist')
  const panel = page.locator('#databases').getByRole('tabpanel')
  await expect(panel).toHaveAttribute('id', 'database-opensearch')
  await expect(panel.locator('img')).toHaveAttribute('alt', /OpenSearch.*catalog-live/)
  await tabs.getByRole('tab', { name: 'DynamoDB' }).click()
  await expect(page).toHaveURL(/#database-dynamodb$/)
  await page.goBack()
  await expect(panel).toHaveAttribute('id', 'database-opensearch')
  await expect(tabs).toBeInViewport({ ratio: 1 })
  await page.goForward()
  await expect(panel).toHaveAttribute('id', 'database-dynamodb')
  await page.reload()
  await expect(panel).toHaveAttribute('id', 'database-dynamodb')
  await page.goto('/products/dockit/#elasticsearch-gui-client')
  await expect(panel).toHaveAttribute('id', 'database-elasticsearch')
  await page.goto('/zh/products/dockit/#opensearch-gui-客户端')
  await expect(panel).toHaveAttribute('id', 'database-opensearch')
  await page.goto('/ja/products/dockit/#' + 'easysearch-サポート'.normalize('NFD'))
  await expect(panel).toHaveAttribute('id', 'database-easysearch')
})

test('DocKit defers inactive media while keeping tab copy and links in HTML', async ({ page }) => {
  const requests = new Set()
  page.on('request', request => requests.add(new URL(request.url()).pathname))
  const response = await page.goto('/products/dockit/')
  const html = await response.text()
  expect(html).toContain('catalog-live')
  expect(html).toContain('href="/products/dockit/opensearch-gui-client"')
  await expect(page.locator('#database-tab-opensearch')).toBeEnabled()
  for (const path of ['/manage-indices.webp', '/dockit/studio/bridge.webp', '/dockit-query-history.webp']) {
    expect(requests.has(path), path).toBe(false)
  }
  await page.locator('#database-tab-opensearch').click()
  await expect.poll(() => requests.has('/manage-indices.webp')).toBe(true)
  await page.locator('#studio-tab-bridge').click()
  await expect(page).toHaveURL(/#studio-bridge$/)
  await expect.poll(() => requests.has('/dockit/studio/bridge.webp')).toBe(true)
})

test('DocKit serves all six locales with matching visible questions and structured data', async ({ page }) => {
  for (const prefix of ['', '/zh', '/ja', '/es', '/ko', '/pt-BR']) {
    await page.goto(prefix + '/products/dockit/')
    const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(tags =>
      tags.map(tag => JSON.parse(tag.textContent)))
    const questions = schemas.find(data => data['@type'] === 'FAQPage').mainEntity
    expect(questions.some(q => q.name.includes('MCP') && q.acceptedAnswer.text.includes('7'))).toBe(true)
    const apps = schemas.filter(data => data['@type'] === 'SoftwareApplication')
    expect(apps).toHaveLength(1)
    const [app] = apps
    expect(app.applicationCategory).toBe('DeveloperApplication')
    expect(app.url).toBe('https://www.geekfun.club' + prefix + '/products/dockit/')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', app.description)
    await expect(page.locator('#plans p:not(.cost)')).toHaveText(app.featureList)
    for (const db of ['MongoDB', 'Elasticsearch', 'OpenSearch', 'DynamoDB', 'EasySearch']) {
      expect(app.description).toContain(db)
      await expect(page.locator('.intro .lede')).toContainText(db)
    }
    const tabs = page.locator('.work').getByRole('tab')
    const tasks = ['editor', 'builder', 'cluster', 'collections', 'export', 'history', 'files']
    await expect(tabs).toHaveText(tasks.map(() => /\S/))
    expect(await tabs.evaluateAll(nodes => nodes.map(node => node.id))).toEqual(
      tasks.map(key => 'work-tab-' + key))
    await expect(page.locator('#faq summary')).toHaveText(questions.map(q => q.name))
    await expect(page.locator('#faq details p')).toHaveText(questions.map(q => q.acceptedAnswer.text))
    const databases = page.locator('#faq details').filter({ hasText: 'PostgreSQL' })
    await databases.locator('summary').click()
    const sqlkit = databases.getByRole('link', { name: 'SqlKit', exact: true })
    await expect(sqlkit).toBeVisible()
    await expect(sqlkit).toHaveAttribute('href', prefix + '/products/sqlkit/')
    for (const width of [320, 390, 540, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth), prefix).toBe(width)
      const badges = page.locator('.dk .edition')
      await expect(badges).toHaveCount(4)
      expect(await badges.evaluateAll(tags => tags.every(tag => {
        const label = tag.previousElementSibling.getBoundingClientRect()
        const badge = tag.getBoundingClientRect()
        const gap = badge.left - label.right
        return gap >= 0 && gap <= 8 && badge.top <= label.top + 2 && badge.bottom > label.top
          && badge.bottom < label.bottom
      })), `${prefix} ${width}px Ultimate badges`).toBe(true)
      if (width > 540) continue
      for (const selector of ['.intro .actions', '.finish .actions', '#databases [role="tablist"]']) {
        const cells = page.locator(selector + ' > *')
        await expect(cells).toHaveCount(selector.startsWith('#databases') ? 5 : 2)
        const boxes = await cells.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect()))
        expect(boxes.every(box => box.top === boxes[0].top && box.width >= 44 && box.height >= 44),
          `${prefix} ${width}px ${selector}`).toBe(true)
      }
    }
  }
})

test('DocKit keeps the heading stable as the Agentic cursor types and erases', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'light' })
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') })
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'))
  await page.goto('/products/dockit/')
  const heading = page.getByRole('heading', { level: 1 })
  const text = heading.locator('.hero-type-text')
  await text.waitFor({ state: 'attached' })
  await page.evaluate(() => document.fonts.ready)
  const category = heading.locator('.category')
  const origin = await category.boundingBox()
  for (const [elapsed, word] of [[360, 'Ag'], [900, 'Agentic'], [1360, 'Agenti'], [2240, 'A']]) {
    await page.clock.runFor(elapsed)
    await expect(text).toHaveAttribute('data-text', word)
    const gap = await text.evaluate(el =>
      el.nextElementSibling.getBoundingClientRect().left - el.getBoundingClientRect().right)
    expect(gap).toBeCloseTo(1)
    expect(await category.boundingBox()).toEqual(origin)
    await expect(heading).toHaveAccessibleName('DocKit Agentic NoSQL GUI Client')
  }
  await expect(text).toHaveCSS('color', 'rgb(248, 155, 64)')
  await expect(text).toHaveCSS('font-weight', '800')
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' })
  await expect(heading.locator('.hero-type-cursor')).toHaveCount(0)
  await expect(heading.locator('.hero-type-mirror')).toHaveCSS('color', 'rgb(251, 169, 90)')
  await expect(heading).toHaveText('DocKit Agentic NoSQL GUI Client')
})

test('DocKit social icons load locally and mobile download menus stay in view', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/zh/products/dockit/')
  const actions = page.locator('.intro .actions')
  await expect(actions.getByRole('link')).toHaveCount(2)
  await expect(actions.getByRole('link', { name: '免费试用' })).toHaveAttribute('href', /subscribe\?intent=trial$/)
  await expect(page.locator('.intro').getByRole('link', { name: /GitHub/ })).toHaveCount(0)
  const icons = page.locator('.VPSocialLink:visible [class^="vpi-social-"]')
  await expect(icons).toHaveClass(['vpi-social-github', 'vpi-social-x', 'vpi-social-youtube'])
  await expect(page.getByRole('link', { name: 'X', exact: true })).toHaveAttribute('href', 'https://x.com/geekfun_club')
  await icons.evaluateAll(nodes => Promise.all(nodes.map(async node => {
    const mask = getComputedStyle(node).maskImage
    if (!mask.startsWith('url(')) throw new Error('Missing mask for ' + node.className)
    const image = new Image()
    image.src = mask.slice(5, -2)
    await image.decode()
  })))
  await page.setViewportSize({ width: 320, height: 568 })
  const databases = page.locator('#databases')
  await expect(databases.getByRole('tab').locator('img')).toHaveCount(5)
  await databases.getByRole('tab', { name: 'OpenSearch' }).click()
  await expect(databases.getByRole('tabpanel').locator('.client-name')).toHaveText('OpenSearch')
  await expect(databases.getByRole('tabpanel').locator('.client-name')).toBeVisible()
  for (const section of ['.intro', '.finish']) {
    const trigger = page.locator(section + ' .download button')
    await trigger.press('ArrowDown')
    const menu = page.locator(section + ' .packages')
    await expect(menu.locator('a').first()).toBeFocused()
    await expect(menu).toBeInViewport({ ratio: 1 })
    expect((await menu.boundingBox()).y).toBeGreaterThan(64)
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
  }
})

test('Everyday work opens with autocomplete and follows the visual order on desktop and mobile', async ({ page }) => {
  await page.goto('/products/dockit/#everyday-work')
  const work = page.locator('.work')
  await expect(work.getByRole('heading')).toBeInViewport()
  const panel = work.getByRole('tabpanel')
  await expect(panel).toHaveAttribute('id', 'work-editor')
  await expect(panel).toContainText('shipping_region')
  const editor = work.locator('#work-editor video')
  await expect(editor).toHaveAttribute('poster', '/dockit/editor-completion.webp')
  await expect(editor).toHaveAttribute('src', '/dockit/editor-completion.mp4')
  await work.getByRole('button', { name: /Play demo/ }).click()
  await expect.poll(() => editor.evaluate(video => video.currentTime)).toBeGreaterThan(0)
  await work.getByRole('tab', { name: 'Visual queries' }).click()
  await expect.poll(() => editor.evaluate(video => video.paused)).toBe(true)
  await expect(panel).toContainText('partition key')
  await expect(panel.locator('img')).toHaveAttribute('src', '/dockit-dynamodb-query-ui.webp')
  await page.keyboard.press('ArrowDown')
  await expect(panel.locator('img')).toHaveAttribute('src', '/dockit-es-manage.webp')
  await expect(panel).toContainText('94%')
  await page.keyboard.press('ArrowDown')
  await expect(panel.locator('img')).toHaveAttribute('src', '/dockit-mongodb-manage.webp')
  await expect(panel).toContainText('99 products')
  await page.keyboard.press('ArrowDown')
  await expect(panel.locator('video')).toHaveAttribute('src', '/dockit-import-export-demo.mp4')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.keyboard.press('Home')
  await expect(panel).toHaveAttribute('id', 'work-editor')
  await page.keyboard.press('ArrowDown')
  await expect(panel).toHaveAttribute('id', 'work-builder')
  await page.keyboard.press('ArrowRight')
  await expect(panel).toHaveAttribute('id', 'work-cluster')
  await page.keyboard.press('ArrowDown')
  await expect(panel).toHaveAttribute('id', 'work-export')
  await page.keyboard.press('ArrowDown')
  await expect(panel).toHaveAttribute('id', 'work-files')
  await expect(panel.locator('img')).toHaveAttribute('src', '/dockit/local-files.webp')
  await expect(panel.locator('img')).toHaveAttribute('alt', /orders\.partiql/)
  await page.keyboard.press('ArrowLeft')
  await expect(panel).toHaveAttribute('id', 'work-history')
  const sizes = await work.locator('.zoom, .clip').evaluateAll(nodes =>
    nodes.map(el => el.getBoundingClientRect().height))
  expect(sizes).toHaveLength(7)
  expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThan(1)
})

test('Everyday tools rotate only while visible, without taking over links or selection', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/products/dockit/')
  const work = page.locator('#everyday-work')
  const deck = work.locator('.deck')
  const indicator = work.locator('.track i')
  const expectVerticalProgress = async () => {
    const row = await work.getByRole('tab', { selected: true }).boundingBox()
    const track = work.locator('.track')
    await expect.poll(async () => Math.abs((await track.boundingBox()).y - row.y)).toBeLessThan(1)
    const rail = await track.boundingBox()
    expect(rail.height).toBeCloseTo(row.height, 0)
    expect(rail.width).toBeLessThanOrEqual(4)
    expect(Math.abs(rail.x + rail.width / 2 - row.x)).toBeLessThan(2)
  }
  const state = () => indicator.evaluate(el => el.getAnimations()[0]?.playState)
  const advance = () => indicator.evaluate(el => el.getAnimations()[0].finish())
  const current = work.locator('[role="tabpanel"]:not([inert])')
  // Playwright may scroll a moving target to the edge of the viewport during its entrance.
  const waitForNavigation = async () => {
    const navigation = work.locator('.navigation.entered')
    await navigation.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)))
    await expect(deck).toBeInViewport({ ratio: 0.4 })
  }
  await expect.poll(state).toBe('paused')
  await expect(work.locator('.navigation button:not([role="tab"])')).toHaveCount(0)
  await deck.scrollIntoViewIfNeeded()
  await expect.poll(state).toBe('running')
  expect(await indicator.evaluate(el => el.getAnimations()[0].effect.getTiming().duration)).toBe(8000)
  await waitForNavigation()
  await work.getByRole('tab', { name: 'Visual queries' }).hover()
  await expect.poll(state).toBe('paused')
  await expectVerticalProgress()
  await indicator.evaluate(el => { el.getAnimations()[0].currentTime = 4000 })
  const half = await indicator.boundingBox()
  const rail = await work.locator('.track').boundingBox()
  expect(half.y).toBeCloseTo(rail.y)
  expect(half.height).toBeCloseTo(rail.height / 2, 0)
  expect(half.width).toBe(rail.width)
  await page.mouse.move(3, 3)
  await expect.poll(state).toBe('running')
  await advance()
  await expect(current).toHaveAttribute('id', 'work-builder')
  await expect(page).toHaveURL(/\/products\/dockit\/$/)
  await expectVerticalProgress()
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(state).toBe('paused')
  await page.mouse.move(3, 3)
  await deck.scrollIntoViewIfNeeded()
  await expect.poll(state).toBe('running')
  await current.getByRole('button', { name: /Enlarge screenshot/ }).click()
  await page.keyboard.press('Escape')
  await expect(indicator).toHaveCount(0)
  await page.mouse.move(3, 3)
  await page.reload()
  // Let VitePress finish scrolling to the top before scrolling back to the tools.
  await expect(indicator).toBeAttached()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await deck.scrollIntoViewIfNeeded()
  await expect.poll(state).toBe('running')
  await waitForNavigation()
  for (const key of ['builder', 'cluster', 'collections', 'export', 'history', 'files', 'editor']) {
    await advance()
    await expect(current).toHaveAttribute('id', 'work-' + key)
  }
  await expectVerticalProgress()
  await current.getByRole('button', { name: /Play demo/ }).click()
  await expect(indicator).toHaveCount(0)
  await work.locator('#work-tab-files').click()
  await page.mouse.move(3, 3)
  await expect(indicator).toHaveCount(0)
  await expect(page).toHaveURL(/#work-files$/)
  await page.reload()
  await expect(current).toHaveAttribute('id', 'work-files')
  await waitForNavigation()
  await expect(indicator).toHaveCount(0)
  await work.locator('#work-tab-files').focus()
  await page.keyboard.press('ArrowDown')
  await expect(current).toHaveAttribute('id', 'work-editor')
  await expect(indicator).toHaveCount(0)
})

test('DocKit entrances run once, and mobile or reduced motion keeps tab changes manual', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/zh/products/dockit/')
  const work = page.locator('#everyday-work')
  await expect(work.locator('#work-tab-editor')).toBeEnabled()
  const logos = page.locator('#databases .navigation')
  await expect(logos).not.toHaveClass(/entered/)
  await page.evaluate(() => {
    window.logoEntrances = 0
    document.addEventListener('animationstart', event => {
      if (event.target.id === 'database-tab-mongodb') window.logoEntrances++
    })
  })
  await logos.scrollIntoViewIfNeeded()
  await expect.poll(() => page.evaluate(() => window.logoEntrances)).toBe(1)
  await work.scrollIntoViewIfNeeded()
  await expect(work.locator('.rotation')).toHaveCount(0)
  await logos.scrollIntoViewIfNeeded()
  await expect(logos).toHaveClass(/entered/)
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(work.locator('.rotation .track')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(work.locator('.rotation')).toHaveCount(0)
  await work.locator('#work-tab-cluster').click()
  await expect(work.getByRole('tabpanel')).toHaveAttribute('id', 'work-cluster')
  expect(await page.evaluate(() => window.logoEntrances)).toBe(1)
  expect(await work.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
})
