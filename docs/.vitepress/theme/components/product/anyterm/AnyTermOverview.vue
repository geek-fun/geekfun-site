<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import slogans from '../../../../anyterm-slogans.json'
import { useTour } from './useTour'
import ConnectionArt from './ConnectionArt.vue'
import DocsIcon, { type DocsIconName } from '../../docs/DocsIcon.vue'
import ProductActions, { type ProductAction } from '../ProductActions.vue'
import { anyTermRepository } from '../../download-data'
import { getLocalizedSitePath } from '../../../../site-navigation'

type Scene = { image: string; label: string; caption: string; guide: string; icon: DocsIconName }
type Story = { image: string; title: string; body: string; guide: string; link: string }
type Landing = {
  tourTitle: string
  tourIntro: string
  playDemo: string
  workspaceTitle: string
  intro: string
  start: string
  docs: string
  tour: string
  play: string
  pause: string
  expand: string
  close: string
  scenes: Scene[]
  stories: Story[]
  faqTitle: string
  faq: { question: string; answer: string }[]
  more: string
  extra: { icon: DocsIconName; title: string; guide: string; text: string }[]
  outro: string
}

const { lang, frontmatter } = useData()
const copy = computed<Landing>(() => frontmatter.value.landing)
const guide = (id = '') => getLocalizedSitePath('/docs/anyterm/' + id, lang.value)
const language = computed(() => lang.value === 'zh' ? 'zh' : 'en')
const shot = (image: string) => withBase(`/anyterm/${image}-${language.value}.webp`)
const film = computed(() => withBase(`/anyterm/tour-${language.value}.mp4`))
const slogan = computed(() => slogans[lang.value as keyof typeof slogans] ?? slogans.en)
const story = ref(0)
const steps = ['0:00', '0:05', '0:11', '0:16']
const storyIcons = ['shield', 'server', 'monitor'] as const
const actions = computed<ProductAction[]>(() => [
  { installer: 'anyterm' },
  { text: copy.value.start, link: guide('first-ssh-connection'), theme: 'alt' },
])

const {
  video, tour, camera, index, pending, playing, showingFilm, remaining, stop, select, toggle, onPlaying, unavailable,
} = useTour(film, computed(() => copy.value.scenes.length))
const scene = computed(() => copy.value.scenes[index.value])
const vertical = ref(false)
let wide: MediaQueryList
const syncOrientation = () => { vertical.value = wide.matches }
onMounted(() => {
  wide = matchMedia('(min-width: 1025px)')
  syncOrientation()
  wide.addEventListener('change', syncOrientation)
})
onUnmounted(() => wide.removeEventListener('change', syncOrientation))

const tabs = ref<HTMLButtonElement[]>([])
function choose(i: number, focus = false) {
  select(i)
  if (focus) tabs.value[i]?.focus({ preventScroll: true })
}
function navigate(event: KeyboardEvent) {
  const count = copy.value.scenes.length
  const positions: Record<string, number> = {
    ArrowLeft: (index.value + count - 1) % count,
    ArrowRight: (index.value + 1) % count,
    Home: 0, End: count - 1,
  }
  if (vertical.value) {
    positions.ArrowUp = positions.ArrowLeft
    positions.ArrowDown = positions.ArrowRight
  }
  if (!Object.hasOwn(positions, event.key)) return
  event.preventDefault()
  choose(positions[event.key], true)
}

const modal = ref<HTMLDialogElement>()
const enlarged = ref<{ image: string; label: string }>()
async function expand(image: string, label: string) {
  stop()
  enlarged.value = { image, label }
  await nextTick()
  const view = modal.value
  if (!view) return
  view.showModal()
  view.scrollTop = 0
  // Match the leading edge of each pane, even on very narrow phones.
  const left: Record<string, number> = {
    files: 180, terminal: 180, assistant: 868, agents: 694, hosts: 181, monitor: 181,
  }
  view.scrollLeft = image === 'activity'
    ? (view.scrollWidth - view.clientWidth) / 2
    : view.scrollWidth * (left[image] ?? 0) / 1240
}
</script>

<template>
  <div class="anyterm">
    <div class="night gf-nav-cover" data-nav-frame="wide" v-nav-surface:ink.top>
      <header class="hero frame">
        <div class="intro">
          <h1>
            <span class="wordmark"><img src="/anyterm/icon.webp" width="96" height="96" alt="">AnyTerm</span>
            <span class="headline"><span>{{ slogan[0] }}</span><span>{{ slogan[1] }}</span></span>
          </h1>
          <p>{{ copy.intro }}</p>
          <div class="hero-actions">
            <ProductActions :actions="actions" menu-id="anyterm-packages" />
          </div>
          <div class="meta">
            <span v-for="os in ['macOS', 'Windows', 'Linux']" :key="os">
              <img :src="withBase('/platform/platform-' + os.toLowerCase() + '.svg')" width="14" height="14" alt="">
              {{ os }}
            </span>
            <a :href="anyTermRepository">
              <span class="vpi-social-github" aria-hidden="true"></span> GitHub
            </a>
          </div>
        </div>
        <ConnectionArt class="world" />
      </header>

      <section class="tour frame" aria-labelledby="case-heading" ref="tour">
        <div class="controls">
          <div class="case">
            <h2 id="case-heading">{{ copy.tourTitle }}</h2>
            <p>{{ copy.tourIntro }}</p>
          </div>
          <button class="play" :aria-busy="pending" :disabled="!modal" :aria-label="playing ? copy.pause : copy.play" :title="playing ? copy.pause : copy.play"
            @click="toggle">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path v-if="playing" d="M6 4h4v16H6zm8 0h4v16h-4z" />
              <path v-else d="M6 3.95a1 1 0 0 1 1.5-.87l13 8.05a1 1 0 0 1 0 1.74l-13 8.05A1 1 0 0 1 6 20.05z" />
            </svg>
            <span class="play-label">{{ playing ? copy.pause : copy.playDemo }}</span>
            <span class="time" aria-hidden="true">0:{{ String(remaining).padStart(2, '0') }}</span>
          </button>
          <div role="tablist" :aria-orientation="vertical ? 'vertical' : 'horizontal'" :aria-label="copy.tour" @keydown="navigate">
            <button v-for="(item, i) in copy.scenes" :key="item.image" ref="tabs"
              :aria-label="item.label" :data-time="steps[i]"
              :id="'scene-' + i" role="tab" :disabled="!modal" :aria-selected="index === i"
              aria-controls="anyterm-screen" :tabindex="index === i ? 0 : -1" @click="choose(i)">
              <DocsIcon :name="item.icon" :size="18" />
              {{ item.label }}
              <span v-if="i === index && playing" class="progress"></span>
            </button>
          </div>
        </div>
        <div id="anyterm-screen" role="tabpanel" :aria-labelledby="'scene-' + index">
          <button class="screen" :aria-busy="pending" :disabled="!modal" :aria-label="copy.expand + ' · ' + scene.label" @click="expand(scene.image, scene.caption)">
            <img :class="scene.image" :src="shot(scene.image)" :alt="scene.caption" width="2480" height="1500" fetchpriority="high">
            <video ref="video" :class="[camera, { visible: showingFilm }]"
              muted playsinline preload="none" disablepictureinpicture aria-hidden="true"
              @playing="onPlaying" @error="unavailable" @ended="choose(copy.scenes.length - 1)" />
            <svg v-show="!playing" class="zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6M7 10h6"/>
            </svg>
          </button>
          <p class="caption"><span>{{ scene.caption }}</span>
            <a :href="guide(scene.guide)">{{ copy.docs }} <DocsIcon name="arrow-right" /></a>
          </p>
        </div>
      </section>
    </div>

    <div class="frame handbook">
      <section class="workspace">
        <h2>{{ copy.workspaceTitle }}</h2>
        <div class="features">
          <div class="choices">
            <div v-for="(item, i) in copy.stories" :key="item.image" class="story">
              <h3>
                <button :id="'topic-' + i" :aria-expanded="story === i" :aria-disabled="story === i"
                  :aria-controls="'topic-panel-' + i" @click="story = i">
                  <DocsIcon :name="storyIcons[i]" :size="24" />
                  {{ item.title }}
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor"
                    stroke-width="1.7" aria-hidden="true">
                    <path d="M2 10h16"/><path v-if="story !== i" d="M10 2v16"/>
                  </svg>
                </button>
              </h3>
              <div v-show="story === i" :id="'topic-panel-' + i" class="story-text">
                <p>{{ item.body }}</p>
                <a :href="guide(item.guide)">{{ item.link }} <DocsIcon name="arrow-right" /></a>
              </div>
            </div>
          </div>
          <div class="inspect">
            <button v-for="(item, i) in copy.stories" v-show="story === i" :key="item.image"
              :disabled="!modal" :class="['detail', item.image]" :aria-label="copy.expand + ' · ' + item.title"
              @click="expand(item.image, item.title)">
              <img :src="shot(item.image)" :alt="item.title" loading="lazy" width="2480" height="1500">
              <svg class="zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6M7 10h6"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section class="reference">
        <h2>{{ copy.more }}</h2>
        <div>
          <a v-for="item in copy.extra" :key="item.guide" :href="guide(item.guide)">
            <DocsIcon :name="item.icon" :size="22" />
            <span><strong>{{ item.title }}</strong>{{ item.text }}</span>
            <DocsIcon name="arrow-right" />
          </a>
        </div>
      </section>

      <section class="questions">
        <h2>{{ copy.faqTitle }}</h2>
        <details v-for="item in copy.faq" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </section>

    </div>

    <section class="finish" v-nav-surface:ink>
      <img src="/anyterm/icon.webp" width="72" height="72" alt="">
      <h2>{{ copy.outro }}</h2>
      <div class="cta-actions">
        <ProductActions :actions="[{ installer: 'anyterm' }, { text: copy.docs, link: guide(), theme: 'alt' }]"
          menu-id="anyterm-bottom-packages" />
      </div>
    </section>

    <dialog ref="modal" :aria-label="enlarged?.label" @click.self="modal?.close()" @close="enlarged = undefined">
      <template v-if="enlarged">
        <button autofocus :aria-label="copy.close" @click="modal?.close()">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
        <img :src="shot(enlarged.image)" :alt="enlarged.label" width="2480" height="1500">
      </template>
    </dialog>
  </div>
</template>

<style scoped lang="scss" src="./overview.scss"></style>
