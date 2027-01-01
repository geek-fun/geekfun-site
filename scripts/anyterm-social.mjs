// Run after docs:build with docs:preview running. Pass the local preview URL as argv[2].
import { chromium } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const slogans = JSON.parse(await readFile(new URL('../docs/.vitepress/anyterm-slogans.json', import.meta.url)))
const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4173').origin
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    baseURL: origin, viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce',
  })
  await page.route(url => url.origin !== origin, route => route.abort())

  for (const [lang, lines] of Object.entries(slogans)) {
    const prefix = lang === 'en' ? '' : '/' + lang
    await page.goto(prefix + '/products/anyterm/')
    const hero = page.locator('.anyterm .hero')
    if (await hero.locator('.headline').textContent() !== lines.join('')) {
      throw new Error('Rebuild the site before generating the ' + lang + ' card.')
    }
    // Preserve the page's artwork and typography while removing interactive controls.
    await page.addStyleTag({ content: `
      body * { visibility: hidden; }
      .anyterm .hero, .anyterm .hero * { visibility: visible; }
      .anyterm .hero {
        position: fixed; inset: 0; background: #06090f; overflow: hidden;
        width: 1200px; height: 630px; margin: 0; padding: 0 0 0 64px;
      }
      .anyterm .hero .intro { width: 540px; }
      .anyterm .hero .wordmark { font-size: 85px; }
      .anyterm .hero .headline { font-size: 34px; margin-top: 35px; }
      .anyterm .hero .headline:lang(zh) { font-size: 43px; }
      .anyterm .hero .headline:lang(ja) { font-size: 32px; }
      .anyterm .hero .headline:is(:lang(pt-BR), :lang(es)) { font-size: 32px; max-width: 480px; }
      .anyterm .hero .world { width: 893px; right: -171px; transform: translateY(-41%); }
      .anyterm .hero :is(.intro p, .hero-actions, .meta a, .waypoint) { display: none; }
      .anyterm .hero .meta { font-size: 20px; margin-top: 43px; gap: 27px; }
      .anyterm .hero .meta img { width: 21px; height: 21px; }
      .anyterm .hero .meta span { gap: 10px; }
    ` })
    await hero.evaluate(async el => {
      const earth = el.querySelector('.earth')
      earth.removeAttribute('srcset')
      await Promise.all([...el.querySelectorAll('img')].map(img => img.decode()))
      await document.fonts.ready
    })
    const path = fileURLToPath(new URL('../docs/public/anyterm/share-' + lang + '.png', import.meta.url))
    await page.screenshot({ path, animations: 'disabled' })
  }
} finally {
  await browser.close()
}
