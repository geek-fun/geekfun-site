<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useData } from 'vitepress'
import { getLocalizedSitePath } from '../../../../site-navigation'
import DocsIcon, { type DocsIconName } from '../../docs/DocsIcon.vue'
import FeatureGlyph from './FeatureGlyph.vue'
import Reveal from '../../Reveal.vue'
import ProductDatabaseGrid from '../ProductDatabaseGrid.vue'
import ProductHero from '../ProductHero.vue'
import ScreenshotZoom from '../dockit/ScreenshotZoom.vue'

const { frontmatter, lang } = useData()
const copy = computed(() => frontmatter.value.landing)
const guide = (page: string) => (lang.value === 'en' ? '' : '/' + lang.value) + '/docs/sqlkit/' + page
const site = (path: string) => getLocalizedSitePath(path, lang.value)
const modules = [
  { key: 'studio', guide: 'agentic-datastudio', ultimate: true },
  { key: 'connections', guide: 'connect-to-database' },
  { key: 'editor', guide: 'query-editor' },
  { key: 'plan', guide: 'query-editor#explain-plans', fallback: 'capabilities#query' },
  { key: 'grid', guide: 'table-browser', fallback: 'capabilities#data' },
  { key: 'diagram', guide: 'schema-and-er-diagrams', fallback: 'capabilities#schema', ultimate: true },
  { key: 'ssh', guide: 'ssh-tunnel', fallback: 'capabilities#connections', ultimate: true },
  { key: 'mcp', guide: 'mcp-bridge', ultimate: true },
]
const tools = computed(() => modules.map(tool => ({ ...tool, ...copy.value.modules[tool.key] })))
const extras: { key: string; icon: DocsIconName; ultimate?: boolean }[] = [
  { key: 'jdbc', icon: 'plug' },
  { key: 'tls', icon: 'shield' },
  { key: 'keyboard', icon: 'keyboard' },
  { key: 'create', icon: 'table' },
  { key: 'ddl', icon: 'code' },
  { key: 'themes', icon: 'settings' },
  { key: 'local', icon: 'file-text' },
  { key: 'transfer', icon: 'upload', ultimate: true },
  { key: 'assistant', icon: 'sparkles', ultimate: true },
]
const hero = computed(() => frontmatter.value.hero)
const toolGuide = (tool: typeof modules[number]) =>
  guide(tool.fallback && !['en', 'zh'].includes(lang.value) ? tool.fallback : tool.guide)
const faqLink = (path: string) => path.startsWith('/') ? site(path) : guide(path)
const screenshot = (key: string) => {
  const localized = lang.value === 'zh' && ['grid', 'studio', 'connections'].includes(key)
  return '/sqlkit/' + key + (localized ? '-zh' : '') + '.webp'
}
const dialog = ref<HTMLDialogElement>()
const preview = ref({ src: '', alt: '' })

async function enlarge(src: string, alt: string) {
  preview.value = { src, alt }
  await nextTick()
  const modal = dialog.value
  if (!modal) return
  modal.showModal()
  // Open the editor preview on the assistant side when the image is wider than the phone.
  const assistant = src === hero.value.screenshot || src === screenshot('grid')
  modal.scrollTo(assistant ? modal.scrollWidth : 0, 0)
}

// Fixed test versions and conditions are shown with the results and linked methodology.
const measurements = [
  { key: 'download', unit: 'MB', values: [48.8, 120] },
  { key: 'window', unit: 's', values: [0.35, 2.76] },
  { key: 'memory', unit: 'MiB', values: [164.1, 490.3] },
]
const measured = ref(measurements[0])
const apps = ['SqlKit 1.1.0', 'DBeaver Community 26.3.0']
</script>

<template>
  <div class="sqlkit">
    <ProductHero :hero="hero">
      <template #preview>
        <button
          type="button"
          class="hero-preview"
          :aria-label="copy.zoom + ' · ' + hero.screenshotAlt"
          aria-haspopup="dialog"
          :disabled="!dialog"
          @click="enlarge(hero.screenshot, hero.screenshotAlt)"
        >
          <img
            class="hero-image"
            :src="hero.screenshot"
            :alt="hero.screenshotAlt"
            :width="hero.screenshotSize[0]"
            :height="hero.screenshotSize[1]"
            fetchpriority="high"
          />
        </button>
      </template>
    </ProductHero>

    <div id="everyday-features" class="features-section">
      <div class="workflow">
        <article
          v-for="tool in tools"
          :id="tool.key === 'studio' ? 'agentic-data-studio' : 'work-' + tool.key"
          :key="tool.key"
          class="tool"
          :aria-labelledby="tool.key + '-title'"
        >
          <span v-if="tool.key === 'editor'" :id="copy.anchors?.work"></span>
          <template v-if="tool.key === 'ssh'">
            <span id="connectivity-security"></span>
            <span v-if="lang === 'zh'" id="连接与安全"></span>
          </template>
          <Reveal class="wrap">
            <header>
              <h2 :id="tool.key + '-title'" class="gf-tagged">
                <span>{{ tool.title }}</span>
                <span v-if="tool.ultimate" class="gf-tag">Ultimate</span>
              </h2>
              <p>{{ tool.summary }}</p>
            </header>
            <div class="spread">
              <ul class="capabilities" :class="{ six: Object.keys(tool.features).length === 6 }">
                <li v-for="(label, name) in tool.features" :key="name">
                  <FeatureGlyph :name="String(name)" />
                  {{ label }}
                </li>
              </ul>
              <figure>
                <ScreenshotZoom
                  ready
                  :disabled="!dialog"
                  :src="screenshot(tool.key)"
                  :alt="tool.alt"
                  :label="copy.zoom"
                  @enlarge="enlarge"
                />
                <figcaption v-if="tool.key === 'studio'">
                  <strong>{{ copy.prompt }}</strong> {{ copy.example }}
                </figcaption>
              </figure>
            </div>
            <div class="guides">
              <a v-if="tool.key === 'studio'" class="more" :href="site('/products/sqlkit/agentic-sql-client')">{{ copy.studioLearn }}</a>
              <a class="more" :href="toolGuide(tool)">{{ tool.link }}</a>
              <a v-if="tool.key === 'connections'" class="more" href="#multi-database-architecture">{{ copy.databases.title }}</a>
            </div>
            <small v-if="tool.key === 'studio'" class="sample">{{ copy.sample }}</small>
          </Reveal>
        </article>
      </div>

      <section id="more-tools" class="wrap extras">
        <h2>{{ copy.extras.title }}</h2>
        <ul>
          <li v-for="item in extras" :key="item.key">
            <DocsIcon :name="item.icon" :size="24" />
            <h3 class="gf-tagged">
              <span>{{ copy.extras[item.key].title }}</span>
              <span v-if="item.ultimate" class="gf-tag">Ultimate</span>
            </h3>
            <p>{{ copy.extras[item.key].body }}</p>
          </li>
        </ul>
        <a class="more features-guide" :href="guide('capabilities')">{{ copy.featuresGuide }}</a>
      </section>
    </div>

    <ProductDatabaseGrid id="multi-database-architecture" :title="copy.databases.title" :anchor="copy.anchors?.databases">
      <div class="guides">
        <a class="more" :href="site('/docs/sqlkit/supported-databases')">{{ copy.databases.guide }}</a>
        <a class="more" :href="guide('installation')">{{ copy.install }}</a>
        <a class="more" :href="guide('query-editor')">{{ copy.query }}</a>
      </div>
    </ProductDatabaseGrid>

    <section id="is-sqlkit-a-dbeaver-alternative" class="wrap split comparison">
      <div>
        <h2 :id="copy.anchors?.compare">{{ copy.compare.title }}</h2>
        <p>{{ copy.compare.body }}</p>
        <a class="more" :href="site('/blog/dbeaver-alternative')">{{ copy.compare.guide }}</a>
      </div>
      <figure>
        <div role="group" :aria-label="copy.compare.title" class="measures">
          <button
            v-for="metric in measurements"
            :key="metric.key"
            type="button"
            :disabled="!dialog"
            :aria-pressed="measured.key === metric.key"
            @click="measured = metric"
          >{{ copy.compare[metric.key] }}</button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div v-for="(app, i) in apps" :key="app" class="result">
            <div>{{ app }}<strong>{{ measured.values[i].toLocaleString(lang) }} {{ measured.unit }}</strong></div>
            <span :style="{ transform: 'scaleX(' + measured.values[i] / Math.max(...measured.values) + ')' }"></span>
          </div>
        </div>
        <figcaption>{{ copy.compare.note }}</figcaption>
      </figure>
    </section>

    <section id="frequently-asked-questions" class="wrap questions">
      <h2 :id="copy.anchors?.faq">{{ copy.questions }}</h2>
      <div class="question-list">
        <details v-for="item in copy.faq" :key="item.question">
          <summary>{{ item.question }}<span aria-hidden="true"></span></summary>
          <p>{{ item.answer }}</p>
          <a v-if="item.link" class="more" :href="faqLink(item.link[1])">{{ item.link[0] }}</a>
        </details>
      </div>
      <a class="more" :href="guide('')">{{ copy.docs }}</a>
    </section>
    <dialog ref="dialog" :aria-label="preview.alt" @click.self="dialog?.close()">
      <button type="button" :aria-label="copy.close" @click="dialog?.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
      </button>
      <img v-if="preview.src" :src="preview.src" :alt="preview.alt" @click="dialog?.close()" />
    </dialog>
  </div>
</template>

<style scoped>
.sqlkit {
  --accent: #a24708;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --gap: clamp(56px, 6vw, 92px);
  color: var(--vp-c-text-1);
  line-height: 1.6;
  text-wrap: pretty;
}
.dark .sqlkit { --accent: var(--gf-c-brand-display); }
.sqlkit :deep(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 4px; }
.sqlkit :deep(.zoom svg), dialog svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.hero-preview { display: block; width: 100%; cursor: zoom-in; }
.hero-image { display: block; width: 100%; height: auto; }
.sqlkit :deep(.hero-headline) { white-space: normal; text-wrap: balance; }
.sqlkit :deep(.hero-tagline) { text-wrap: balance; }
.wrap { width: min(89%, 1140px); margin: auto; padding-block: var(--gap); }
[id] { scroll-margin-top: calc(var(--vp-nav-height) + 20px); }
.split {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: clamp(32px, 5vw, 76px);
  align-items: center;
}
h2 {
  font-size: clamp(28px, 3.1vw, 40px);
  line-height: 1.15;
  font-weight: 680;
  letter-spacing: -.03em;
  text-align: center;
  text-wrap: balance;
}
.split h2 { text-align: left; }
p { margin: 18px 0 8px; font-size: clamp(16px, 1.25vw, 18px); color: var(--vp-c-text-2); }
.more {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--accent);
  font-weight: 550;
  gap: .6em;
}
.more::after {
  content: '';
  width: .45em;
  height: .45em;
  border: solid currentColor;
  border-width: 1.5px 1.5px 0 0;
  transform: rotate(45deg);
  flex: none;
}
.more:hover { text-decoration: underline; text-underline-offset: .2em; }
figure { margin: 0; min-width: 0; }
figcaption { color: var(--vp-c-text-2); font-size: .875rem; text-align: center; }
.features-section { text-align: center; }
.tool:nth-child(odd) { background: var(--vp-c-bg-alt); }
.extras { border-top: 1px solid var(--vp-c-divider); }
.tool > span { display: block; }
.tool .wrap { padding-block: clamp(48px, 5vw, 76px); }
.tool header {
  margin: 0 auto clamp(24px, 2.4vw, 36px);
  max-width: 76ch;
}
.tool header p { margin: 12px auto 0; text-wrap: balance; }
.tool .spread {
  display: grid;
  grid-template-columns: minmax(0, 10fr) minmax(0, 14fr);
  align-items: center;
  gap: clamp(24px, 3.2vw, 56px);
}
.tool:nth-child(even) .spread { grid-template-columns: minmax(0, 14fr) minmax(0, 10fr); }
.tool:nth-child(even) figure { order: -1; }
.tool figcaption { text-align: left; max-width: 68ch; margin-inline: auto; }
.tool figcaption strong { font-weight: 600; color: var(--vp-c-text-1); }
.sample { color: var(--vp-c-text-2); display: block; margin-top: 4px; font-size: .875rem; }
ul { padding: 0; margin: 0; list-style: none; }
.capabilities {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 2.25vw, 36px) clamp(16px, 1.5vw, 24px);
}
.capabilities.six { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.capabilities li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  font-size: clamp(15px, 1.25vw, 18px);
  font-weight: 600;
  letter-spacing: -.01em;
  line-height: 1.35;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.extras ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  text-align: left;
  margin: clamp(32px, 4vw, 56px) auto 24px;
  gap: 36px clamp(28px, 4vw, 64px);
}
.extras li {
  display: grid;
  grid-template-columns: auto 1fr;
  align-content: start;
  column-gap: 16px;
  row-gap: 8px;
}
.extras .docs-icon { color: var(--accent); }
.extras h3 { font-weight: 650; line-height: 1.35; font-size: 1.125rem; }
.extras p { grid-column: 2; margin: 0; font-size: 1rem; }
.sqlkit :deep(.zoom), .sqlkit :deep(.zoom img) { aspect-ratio: 2944 / 1952; }
.guides { display: flex; gap: 0 28px; flex-wrap: wrap; justify-content: center; margin-top: 16px; }
#multi-database-architecture .guides a { color: var(--vp-c-text-2); }
.comparison { grid-template-columns: .9fr 1.1fr; }
.measures { display: flex; border-bottom: 1px solid var(--vp-c-divider); }
.measures button {
  flex: 1;
  min-height: 48px;
  padding: 6px;
  line-height: 1.3;
  font-weight: 550;
  color: var(--vp-c-text-2);
  border-bottom: 2px solid transparent;
}
.measures button:hover, .measures [aria-pressed=true] { color: var(--accent); }
.measures [aria-pressed=true] { border-color: currentColor; }
.result { margin-top: 22px; font-variant-numeric: tabular-nums; }
.result div { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.result strong { font-size: 18px; white-space: nowrap; }
.result span {
  display: block;
  height: 10px;
  margin-top: 6px;
  background: var(--vp-c-text-3);
  transform-origin: left;
  border-radius: 8px;
}
.result:first-child span { background: var(--gf-c-brand-display); }
.comparison figcaption { text-align: left; font-size: 14px; margin-top: 18px; }
.questions {
  border-top: 1px solid var(--vp-c-divider);
  display: grid;
  justify-items: center;
  gap: clamp(24px, 3vw, 40px);
}
.question-list { width: min(100%, 840px); }
details { border-bottom: 1px solid var(--vp-c-divider); padding-block: 8px; }
details:first-child { padding-top: 0; }
summary {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 52px;
  cursor: pointer;
  font-size: 1.125rem;
  line-height: 1.4;
  font-weight: 570;
}
summary::-webkit-details-marker { display: none; }
summary:hover, details[open] summary { color: var(--accent); }
summary span {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
}
summary span::before, summary span::after {
  content: '';
  grid-area: 1 / 1;
  height: 1.5px;
  width: 14px;
  background: currentColor;
}
summary span::after { transform: rotate(90deg); }
details[open] summary span::after { transform: rotate(0); }
details p { font-size: 16px; margin: 6px 0 12px; }
:global(html:has(.sqlkit dialog[open])) { overflow: hidden; }
dialog {
  margin: auto;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  max-width: 100%;
  max-height: 100%;
  overscroll-behavior: contain;
  cursor: zoom-out;
}
dialog::backdrop { background: rgba(10,10,14,.88); }
dialog img { max-width: 98vw; max-height: 96dvh; object-fit: contain; }
dialog button {
  position: fixed;
  top: max(16px, env(safe-area-inset-top));
  right: max(16px, env(safe-area-inset-right));
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--vp-c-bg-elv);
}
@media (prefers-reduced-motion: no-preference) {
  .result span, summary span::after { transition: transform .4s var(--ease); }
  @media (hover: hover) and (pointer: fine) {
    .hero-image, .sqlkit :deep(.zoom img) { transition: transform .4s var(--ease); }
    .hero-preview:hover img, .sqlkit :deep(.zoom:hover img) { transform: translateY(-4px); }
  }
}
@media (prefers-reduced-motion: reduce) {
  .sqlkit :deep(.zoom svg) { transition: none; }
  :global(html:has(.sqlkit)) { scroll-behavior: auto; }
}
@media (max-width: 840px) {
  .split, .tool .spread, .tool:nth-child(even) .spread { grid-template-columns: minmax(0, 1fr); }
  .split { gap: 16px; }
  .tool figure, .tool:nth-child(even) figure { order: -1; }
  .tool .zoom { width: 106%; margin-inline: -3%; }
  .tool header { margin-bottom: 16px; }
  .tool .spread { gap: 20px; }
  .capabilities { width: min(100%, 400px); margin-inline: auto; }
  .capabilities.six { width: min(100%, 540px); }
  .capabilities li { gap: 8px; }
  .extras ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
  .comparison { gap: 28px; }
  .measures button { font-size: 14px; }
  dialog[open] { width: 100vw; height: 100dvh; align-content: safe center; }
  dialog img { max-width: none; max-height: none; width: max(100vw, 1010px); }
}
@media (max-width: 600px) {
  .extras ul { grid-template-columns: 1fr; gap: 24px; }
  .extras li { column-gap: 12px; row-gap: 4px; }
  .capabilities.six { width: min(100%, 400px); grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 375px) and (max-width: 600px) {
  .capabilities:lang(zh).six { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 12px; }
  .capabilities:lang(zh).six li { font-size: 14px; }
}
@media (max-width: 480px) {
  .sqlkit :deep(.hero-section) { padding: 40px 0 22px; }
  .sqlkit :deep(.hero-container) { gap: 20px; }
  .sqlkit :deep(.hero-visual) { width: 110%; }
  .hero-preview { flex-shrink: 0; }
  .guides { gap: 0 16px; }
}
</style>
