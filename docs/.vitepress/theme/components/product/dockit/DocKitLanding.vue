<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { getLocalizedSitePath } from '../../../../site-navigation'
import { downloadCopy } from '../../download-copy'
import { type DownloadLanguage, installerPlatforms } from '../../download-data'
import ProductTypewriter from '../ProductTypewriter.vue'
import DemoClip from './DemoClip.vue'
import ProductDownload from '../ProductDownload.vue'
import ScreenshotZoom from './ScreenshotZoom.vue'
import ShowcaseTabs from './ShowcaseTabs.vue'

const { frontmatter, lang, hash } = useData()
const language = computed(() => lang.value as DownloadLanguage)
const copy = computed(() => frontmatter.value.landing)
const labels = computed(() => downloadCopy[language.value])
const site = (path: string) => getLocalizedSitePath(path, lang.value)
const guide = (slug: string) =>
  ['installation', 'connect-to-server'].includes(slug) && lang.value !== 'en'
    ? '/' + lang.value + '/docs/dockit/' + slug
    : site('/docs/dockit/' + slug)
const trial = 'https://console.geekfun.club/subscribe?intent=trial'
const scenarios = ['explore', 'diagnose', 'manage', 'bridge']
const tasks = [
  { key: 'editor', video: '/dockit/editor-completion' },
  { key: 'builder', image: '/dockit-dynamodb-query-ui.webp' },
  { key: 'cluster', image: '/dockit-es-manage.webp', ultimate: true },
  { key: 'collections', image: '/dockit-mongodb-manage.webp', ultimate: true },
  { key: 'export', video: '/dockit-import-export-demo', ultimate: true },
  { key: 'history', image: '/dockit-query-history.webp' },
  { key: 'files', image: '/dockit/local-files.webp' },
]
const clients = [
  { label: 'MongoDB', image: 'dockit-mongodb-editor', compare: 'mongodb-compass' },
  { label: 'Elasticsearch', image: 'dockit-client-ui', compare: 'kibana' },
  { label: 'DynamoDB', image: 'dockit-dynamodb-partiql-editor', compare: 'dynobase' },
  { label: 'OpenSearch', image: 'manage-indices', compare: 'opensearch-dashboards' },
  { label: 'EasySearch', image: 'dockit-multi-database-manage-demo' },
].map((item) => {
  const key = item.label.toLowerCase()
  return { ...item, key, logo: '/db-' + key + (key === 'opensearch' ? '.png' : '.svg') }
})
const studioTabs = computed(() => scenarios.map((key) => ({ key, label: copy.value[key][0] })))
const taskTabs = computed(() => tasks.map(({ key, ultimate }) => ({ key, ultimate, label: copy.value[key][0] })))
const clientLink = (key: string) =>
  key === 'easysearch'
    ? guide('connect-to-server') +
      (lang.value === 'zh' ? '#连接到-easysearch' : lang.value === 'en' ? '#connect-to-easysearch' : '')
    : site('/products/dockit/' + key + '-gui-client')

// Older links use the localized Markdown headings, sometimes in decomposed Unicode.
const legacySections = new Map([
  ['why-dockit-for-multi-database-teams', 'databases'],
  ['为什么选择-dockit-管理多数据库', 'databases'],
  ['複数データベースを扱うチームに-dockit-を選ぶ理由', 'databases'],
  ['다중-데이터베이스-팀이-dockit을-선택하는-이유', 'databases'],
  ['por-que-dockit-para-equipos-con-multiples-bases-de-datos', 'databases'],
  ['por-que-o-dockit-para-equipes-com-multiplos-bancos-de-dados', 'databases'],
  ['frequently-asked-questions', 'faq'],
  ['常见问题', 'faq'],
  ['よくある質問', 'faq'],
  ['자주-묻는-질문', 'faq'],
  ['preguntas-frecuentes', 'faq'],
  ['perguntas-frequentes', 'faq'],
])

function resolveFragment(value: string) {
  let id: string
  try {
    id = decodeURIComponent(value.slice(1)).normalize()
  } catch {
    return ''
  }
  const db = clients.find(({ key }) => id.startsWith(key + '-gui-') ||
    id === 'cliente-gui-' + key || id === 'cliente-gui-de-' + key)
  if (db) return 'database-' + db.key
  if (/^(easysearch-(support|支持|サポート|지원)|soporte-de-easysearch|suporte-ao-easysearch)$/.test(id)) {
    return 'database-easysearch'
  }
  return legacySections.get(id) ?? id
}

const fragment = ref('')
function followFragment() {
  const id = resolveFragment(hash.value)
  if (id === fragment.value) return
  fragment.value = id
  // VitePress may scroll to the panel itself before the tab strip has mounted.
  requestAnimationFrame(() => {
    if (id !== fragment.value) return
    const section = document.getElementById(id)?.closest('.dk > section')
    section?.scrollIntoView({ behavior: 'instant' })
  })
}
onMounted(followFragment)
watch(hash, followFragment)

const page = ref<HTMLElement>()
let entrances: IntersectionObserver | undefined
onMounted(() => {
  if (!page.value || !('IntersectionObserver' in window)) return
  entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entrances?.unobserve(entry.target)
      entry.target.classList.add('entered')
    }
  })
  page.value.querySelectorAll('[data-enter]').forEach(el => entrances?.observe(el))
})
onUnmounted(() => entrances?.disconnect())

function selectTab(id: string) {
  if (location.hash === '#' + id) return
  fragment.value = id
  const oldURL = location.href
  // Restore the strip as well as the panel when VitePress handles Back or Forward.
  const scrollPosition = window.scrollY
  if (!history.state?.scrollPosition) history.replaceState({ ...history.state, scrollPosition }, '')
  history.pushState({ scrollPosition }, '', '#' + id)
  window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }))
}

const dialog = ref<HTMLDialogElement>()
const preview = ref({ src: '', alt: '' })
async function enlarge(src: string, alt: string) {
  preview.value = { src, alt }
  await nextTick()
  dialog.value?.showModal()
  dialog.value?.scrollTo(0, 0)
}
</script>

<template>
  <main ref="page" class="dk" id="main-content">
    <section class="intro wrap">
      <h1>
        <span class="name">DocKit <ProductTypewriter word="Agentic" /></span>{{ ' ' }}<span class="category">{{ copy.category }}</span>
      </h1>
      <p class="lede">{{ copy.intro }}</p>
      <div class="actions">
        <ProductDownload product="dockit" id="hero-packages" />
        <a class="secondary" :href="trial">{{ copy.trial }}</a>
      </div>
      <div class="systems">
        <a v-for="os in installerPlatforms" :key="os.id" :href="site('/download') + '#dockit'">
          <img width="16" height="16" :src="'/platform/platform-' + os.id + '.svg'" alt="" />{{ os.name }}
        </a>
        <span>{{ copy.free }}</span>
      </div>
      <ScreenshotZoom
        hero
        src="/dockit-client-ui.webp"
        :alt="copy.alt.elasticsearch"
        :label="copy.zoom"
        @enlarge="enlarge"
      />
    </section>

    <section id="agentic-data-studio" class="band" v-nav-surface:alt>
      <div class="wrap studio">
        <div class="studio-title gf-tagged" data-enter>
          <h2>Agentic Data Studio</h2>
          <span class="edition gf-tag">Ultimate</span>
        </div>
        <p class="lede" data-enter>{{ copy.studio }}</p>
        <ShowcaseTabs id="studio" title="Agentic Data Studio" :items="studioTabs" :fragment="fragment" @select="selectTab">
          <template v-for="key in scenarios" :key="key" #[key]="{ ready }">
            <figure>
              <figcaption>{{ copy[key][1] }}</figcaption>
              <DemoClip :ready="ready" :src="'/dockit/studio/' + key" :label="copy[key][1]" :play="copy.play" />
              <div class="caption">
                <span>{{ copy.sample }}</span>
                <a class="more" :href="guide(key === 'bridge' ? 'mcp-bridge' : 'agentic-datastudio')">{{
                  labels.docs
                }}</a>
              </div>
            </figure>
          </template>
        </ShowcaseTabs>
        <p class="models">{{ copy.models }}</p>
        <a class="primary" :href="trial">{{ copy.trial7 }}</a>
      </div>
    </section>

    <section id="databases" class="wrap block">
      <h2 data-enter>{{ copy.databases }}</h2>
      <ShowcaseTabs id="database" :items="clients" :title="copy.databases" :fragment="fragment" @select="selectTab">
        <template v-for="db in clients" :key="db.key" #[db.key]="{ ready }">
          <div class="client">
            <div>
              <span class="client-name" aria-hidden="true">{{ db.label }}</span>
              <h3>{{ copy[db.key][0] }}</h3>
              <p>{{ copy[db.key][1] }}</p>
              <a class="more" :href="clientLink(db.key)">{{ copy[db.key][2] }}</a>
              <a v-if="db.compare" class="compare" :href="site('/products/dockit/dockit-vs-' + db.compare)">{{
                copy[db.key][3]
              }}</a>
            </div>
            <ScreenshotZoom
              :ready="ready"
              :src="'/' + db.image + '.webp'"
              :alt="copy.alt[db.key]"
              :label="copy.zoom"
              @enlarge="enlarge"
            />
          </div>
        </template>
      </ShowcaseTabs>
    </section>

    <section id="everyday-work" class="wrap work block">
      <h2 data-enter>{{ copy.work }}</h2>
      <ShowcaseTabs
        side
        rotate
        id="work"
        :items="taskTabs"
        :title="copy.work"
        :fragment="fragment"
        @select="selectTab"
      >
        <template v-for="{ key, image, video } in tasks" :key="key" #[key]="{ ready }">
          <figure>
            <DemoClip v-if="video" :ready="ready" :src="video" :label="copy[key][1]" :play="copy.play" />
            <ScreenshotZoom
              v-else-if="image"
              :ready="ready"
              :src="image"
              :alt="copy.alt[key]"
              :label="copy.zoom"
              @enlarge="enlarge"
            />
            <figcaption>{{ copy[key][1] }}</figcaption>
          </figure>
        </template>
      </ShowcaseTabs>
    </section>

    <section class="band" v-nav-surface:alt>
      <div class="wrap split block privacy">
        <div data-enter>
          <h2>{{ copy.privacy }}</h2>
          <p>{{ copy.local }}</p>
          <p>{{ copy.cloud }}</p>
          <a class="more" :href="guide('ai-permissions')">{{ copy.permissions }}</a>
        </div>
        <figure data-enter="preview">
          <DemoClip ready src="/dockit-settings-llm" :label="copy.settings" :play="copy.play" />
          <figcaption>{{ copy.settings }}</figcaption>
        </figure>
      </div>
    </section>

    <section id="plans" class="wrap block plans">
      <h2 data-enter>{{ copy.plans }}</h2>
      <div class="split">
        <div data-enter>
          <h3>Community</h3>
          <p class="cost">{{ copy.free }}</p>
          <p>{{ copy.community }}</p>
          <a class="more" :href="site('/download') + '#dockit'">{{ labels.download }} DocKit</a>
        </div>
        <div data-enter>
          <h3>Ultimate</h3>
          <p class="cost">{{ copy.cost }}</p>
          <p>{{ copy.ultimate }}</p>
          <a class="more" :href="site('/pricing')">{{ copy.pricing }}</a>
        </div>
      </div>
    </section>
    <section id="faq" class="wrap block faq">
      <div data-enter>
        <h2>{{ copy.questions }}</h2>
        <a class="more" :href="(language === 'en' ? '' : '/' + language) + '/docs/dockit/'">{{
          labels.docs
        }}</a>
      </div>
      <div>
        <details v-for="item in copy.faq" :key="item.question">
          <summary>
            {{ item.question }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
          </summary>
          <div class="answer">
            <p>
              <template v-for="(part, i) in item.answer.split(item.link?.text)" :key="i">
                <a v-if="i > 0" :href="site(item.link.path)">{{ item.link.text }}</a>{{ part }}
              </template>
            </p>
          </div>
        </details>
      </div>
    </section>

    <section class="band finish block" v-nav-surface:alt>
      <img width="62" height="62" loading="lazy" src="/dockit-icon.webp" alt="" />
      <h2 data-enter>{{ copy.final }}</h2>
      <div class="actions" data-enter>
        <ProductDownload product="dockit" id="footer-packages" />
        <a class="secondary" :href="guide('installation')">{{ copy.install }}</a>
      </div>
    </section>
    <dialog ref="dialog" :aria-label="preview.alt" @click.self="dialog?.close()">
      <button type="button" :aria-label="copy.close" @click="dialog?.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
      </button>
      <img v-if="preview.src" :src="preview.src" :alt="preview.alt" />
    </dialog>
  </main>
</template>

<style scoped src="./landing.css"></style>
