import { expect, test } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })

test.beforeEach(async ({ page, baseURL }) => {
  await page.route((url) => url.origin !== baseURL, (route) => route.abort())
})

test('flipped product cards cover the homepage actions', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  const hero = page.locator('.hero-blind')
  const actions = hero.locator('.hero-actions a')
  const panels = hero.locator('.blind-panel')
  const actionTargets = () => actions.evaluateAll((links) => links.map((link) => {
    const { left, top, width, height } = link.getBoundingClientRect()
    const target = document.elementFromPoint(left + width / 2, top + height / 2)
    return target?.closest('.blind-panel')?.getAttribute('aria-label') ?? target?.closest('a')?.textContent.trim()
  }))

  const flip = async (index) => {
    const panel = panels.nth(index)
    const { x, y, width } = await panel.boundingBox()
    await page.mouse.click(x + width / 2, y + 24)
    await expect(panel).toHaveClass(/is-open/)
    await expect.poll(() => panel.locator('.blind-inner').evaluate((inner) =>
      new DOMMatrix(getComputedStyle(inner).transform).m11,
    )).toBe(-1)
  }

  await expect.poll(actionTargets).toEqual(['Products', 'GitHub'])
  await flip(2)
  await expect.poll(actionTargets).toEqual(['Data Studio Agent', 'GitHub'])
  await flip(3)
  await expect.poll(actionTargets).toEqual(['Data Studio Agent', 'ServerlessInsight'])
})

test('home cards expose links before interaction and support keyboard activation', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('.blind-panel')
  await expect(cards.locator('a[href]')).toHaveCount(6)
  const card = cards.first()
  await card.locator('button').press('Enter')
  await expect(card.locator('a')).toBeFocused()
  await card.locator('a').press('Enter')
  await expect(page).toHaveURL('/products/dockit/')
})
