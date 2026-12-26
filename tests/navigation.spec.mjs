import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(url => url.origin !== baseURL, route => route.abort())
  await page.addInitScript(() => localStorage.setItem('vitepress-theme-appearance', 'light'))
})

test('bar follows the section behind it without changing theme or menu colors', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/products/anyterm/')
  const bar = page.locator('.VPNavBar')
  const brand = bar.locator('.VPNavBarTitle a')
  const anchor = page.locator('.anyterm .hero')
  const foreground = locator => locator.evaluate(el => getComputedStyle(el).color)
  const scrollTo = selector => page.locator(selector).evaluate(el => {
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + 8, behavior: 'instant' })
  })

  await expect(bar).toHaveClass(/top/)
  await expect(bar).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  const inkText = await foreground(page.locator('.night'))
  const pageText = await foreground(page.locator('.anyterm'))
  expect(inkText).not.toBe(pageText)
  await expect(brand).toHaveCSS('color', inkText)
  expect((await brand.boundingBox()).x).toBeCloseTo((await anchor.boundingBox()).x, 0)
  await scrollTo('.tour')
  await expect(bar).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(brand).toHaveCSS('color', inkText)
  // Opposite foreground and background transitions can briefly erase all labels.
  await bar.evaluate(el => {
    el.addEventListener('transitionrun', event => {
      if (['color', 'background-color'].includes(event.propertyName)) {
        el.dataset.colorTransition = event.propertyName
      }
    })
  })
  await scrollTo('.handbook')
  await expect(brand).toHaveCSS('color', pageText)
  await scrollTo('.finish')
  await expect(brand).toHaveCSS('color', inkText)
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  expect(await bar.getAttribute('data-color-transition')).toBeNull()

  const products = bar.locator('.mega-menu-trigger')
  await products.press('Enter')
  const first = bar.getByRole('menuitem', { name: /^DocKit/ })
  await expect(first.locator('.mega-menu-item-name')).toHaveCSS('color', pageText)
  const panel = bar.locator('.mega-menu-panel')
  expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0)
  await first.press('Escape')
  await expect(products).toBeFocused()
  await products.press('Enter')
  await first.click()
  await expect(page).toHaveURL('/products/dockit/')
  await expect(brand).toHaveCSS('color', pageText)
  await expect(products).toHaveClass(/active/)
  await products.press('Enter')
  await expect(products).toHaveAttribute('aria-expanded', 'true')
  await page.setViewportSize({ width: 1100, height: 430 })
  const last = panel.getByRole('menuitem').last()
  await last.focus()
  await expect(last).toBeInViewport({ ratio: 1 })
  expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0)
  await last.press('Tab')
  await expect(products).toHaveAttribute('aria-expanded', 'false')
  await products.press('Enter')
  await expect(products).toHaveAttribute('aria-expanded', 'true')
  await page.setViewportSize({ width: 820, height: 850 })
  await expect(products).toHaveAttribute('aria-expanded', 'false')
  await page.setViewportSize({ width: 1440, height: 850 })
  await scrollTo('#agentic-data-studio')
  await expect(page.locator('#agentic-data-studio')).toHaveAttribute('data-nav-surface', 'alt')
  await scrollTo('#databases')
  await expect(page.locator('[data-nav-surface]')).toHaveCount(0)
})

test('translated desktop controls stay separate and inside the viewport beside a sidebar', async ({ page }) => {
  await page.goto('/es/docs/anyterm/installation')
  const bar = page.locator('.VPNavBar')
  await expect(bar).toHaveClass(/has-sidebar/)
  for (const width of [1100, 1279, 1280, 1400, 1440]) {
    await page.setViewportSize({ width, height: 780 })
    await expect(bar.locator('.nav-auth-link')).toBeInViewport({ ratio: 1 })
    const controls = bar.locator('.VPNavBarMenuLink, .mega-menu-trigger, .VPNavBarExtra > .button, ' +
      '.VPNavBarAppearance button, .VPNavBarSocialLinks a, .language-trigger, .nav-auth-link')
    const fits = await controls.evaluateAll(els => {
      const boxes = els.map(el => el.getBoundingClientRect()).filter(rect => rect.width > 0)
      return boxes.every((box, i) => box.right <= innerWidth && (!i || box.left >= boxes[i - 1].right - 0.5))
    })
    expect(fits, 'Spanish controls at ' + width).toBe(true)
  }
})

test('the mobile theme switch uses the selected language and updates its action', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/zh/products/anyterm/')
  await page.locator('.VPNavBarHamburger').click()
  const appearance = page.locator('.VPNavScreenAppearance')
  const toggle = appearance.getByRole('switch')
  await expect(appearance).toContainText('外观')
  await expect(toggle).toHaveAttribute('title', '切换到深色模式')
  await toggle.click()
  await expect(toggle).toHaveAttribute('title', '切换到浅色模式')
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('phone and tablet navigation have one account entry and a visible menu icon', async ({ page }) => {
  for (const [width, path] of [[320, '/products/anyterm/'], [820, '/'], [1024, '/docs/anyterm/installation']]) {
    await page.setViewportSize({ width, height: 820 })
    await page.goto(path)
    const trigger = page.getByRole('button', { name: 'mobile navigation' })
    await expect(trigger).toBeInViewport({ ratio: 1 })
    await expect(trigger.locator('.container')).toHaveCSS('width', '16px')
    await expect(page.locator('.nav-auth.bar')).toBeHidden()
    await trigger.click()
    await expect(page.getByRole('link', { name: 'Log in', exact: true })).toHaveCount(1)
    await expect(page.locator('.VPNavScreen .nav-auth-link')).toBeVisible()
    await trigger.click()
    await expect(page.locator('.VPNavScreen')).toBeHidden()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})
