<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'
import { trackInstallerClick } from '../../analytics'
import { getLocalizedSitePath } from '../../../site-navigation'
import { downloadCopy } from '../download-copy'
import {
  appInstallers,
  appRepository,
  desktopApps,
  installerPlatforms,
  packageLabels,
  type DesktopApp,
  type DownloadLanguage,
  type PackageType,
} from '../download-data'

const props = defineProps<{
  product: DesktopApp['id']
  id: string
  pill?: boolean
}>()
const { lang } = useData()
const language = computed(() => lang.value as DownloadLanguage)
type Platform = (typeof installerPlatforms)[number]
const app = computed(() => desktopApps.find((item) => item.id === props.product)!)
const packages = computed(() => appInstallers(app.value))
const copy = computed(() => downloadCopy[language.value])
const all = computed(() => getLocalizedSitePath('/download', language.value) + '#' + app.value.id)
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const open = ref(false)
const above = ref(false)
const platform = ref<Platform>()
const format = computed(() => (platform.value?.id === 'linux' ? 'appImage' : platform.value?.packages[0]))
const notes: Partial<Record<PackageType, string>> = { deb: 'Debian / Ubuntu', rpm: 'Fedora / RHEL' }

function select(os: Platform, pkg: PackageType) {
  open.value = false
  trackInstallerClick(app.value, os.id, pkg, language.value)
}

async function showMenu(focusFirst = false) {
  trigger.value?.focus({ preventScroll: true })
  open.value = true
  await nextTick()
  if (!root.value || !menu.value) return

  const anchor = root.value.getBoundingClientRect()
  const required = menu.value.offsetHeight + 24
  const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vp-nav-height'))
  above.value = window.innerHeight - anchor.bottom < required && anchor.top - nav >= required
  await nextTick()
  menu.value?.scrollIntoView({ block: 'nearest' })
  if (focusFirst) menu.value?.querySelector('a')?.focus({ preventScroll: true })
}

function close() {
  if (!open.value) return
  open.value = false
  trigger.value?.focus({ preventScroll: true })
}

function outside(event: Event) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

let narrow: MediaQueryList
function updatePlatform() {
  platform.value = undefined
  if (narrow.matches) return
  const ua = navigator.userAgent
  if (
    !/Mobile|Android|iPad|iPhone|CrOS|aarch64|armv|arm64|i686/i.test(ua) &&
    !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  ) {
    const os = /Macintosh/.test(ua)
      ? 'macos'
      : /Windows/.test(ua)
        ? 'windows'
        : /Linux/.test(ua)
          ? 'linux'
          : ''
    platform.value = installerPlatforms.find((item) => item.id === os)
  }
}

onMounted(() => {
  narrow = window.matchMedia('(max-width: 540px)')
  updatePlatform()
  narrow.addEventListener('change', updatePlatform)
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
})
onUnmounted(() => {
  narrow.removeEventListener('change', updatePlatform)
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
})
</script>

<template>
  <a v-if="!packages" class="gf-btn gf-btn-primary release-link" :href="appRepository(app) + '/releases/latest'">
    {{ copy.download }} · GitHub
  </a>
  <div v-else ref="root" class="download" :class="{ pill }" @keydown.esc.stop="close">
    <a
      class="get-app"
      :key="format"
      :href="format ? packages[format] : all"
      :aria-label="platform ? undefined : copy.download + ' ' + app.name"
      @click="platform && format && select(platform, format)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
      <template v-if="platform">{{ copy.downloadFor.replace('{os}', platform.name) }}</template>
      <span v-else>{{ copy.download }}<span class="product-name"> {{ app.name }}</span></span>
    </a>
    <button
      ref="trigger"
      type="button"
      :disabled="!root"
      :aria-expanded="open"
      :aria-controls="open ? id : undefined"
      :aria-label="copy.platform + ' / ' + copy.packageType"
      @click="open ? close() : showMenu()"
      @keydown.down.prevent="showMenu(true)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <Transition name="picker">
      <div v-if="open" :id="id" ref="menu" class="packages" :class="{ above }">
        <div v-for="os in installerPlatforms" :key="os.id">
          <strong
            >{{ os.name }} <small>{{ os.architecture || copy.appleArchitecture }}</small></strong
          >
          <div class="formats">
            <a
              v-for="pkg in os.packages"
              :key="pkg"
              :href="packages[pkg]"
              :aria-label="[os.name, packageLabels[pkg], notes[pkg]].join(' ')"
              :title="notes[pkg]"
              @click="select(os, pkg)"
              >{{ packageLabels[pkg] }}</a
            >
          </div>
        </div>
        <a class="all" :href="all" @click="open = false">{{ copy.title }} · {{ app.name }} {{ app.version }}</a>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.download {
  display: inline-flex;
  position: relative;
  align-items: stretch;
  max-width: 100%;
  --radius: 12px;
  color: var(--gf-c-text-on-brand);
}
.get-app,
button {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gf-c-btn-fill);
  color: inherit;
  transition: background 0.16s;
  min-height: 48px;
}
.get-app {
  padding: 0 17px;
  gap: 9px;
  font-size: 16px;
  font-weight: 650;
  white-space: nowrap;
  border-radius: var(--radius) 0 0 var(--radius);
  line-height: 1.25;
}
button {
  width: 44px;
  flex: none;
  border-radius: 0 var(--radius) var(--radius) 0;
  border-left: 1px solid #24150535;
}
svg {
  width: 19px;
  height: 19px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pill {
  --radius: var(--gf-btn-radius);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --accent: #a24708;
  line-height: 1.6;
}
.dark .pill { --accent: var(--gf-c-brand-display); }
.pill :is(.get-app, button) { min-height: 36px; }
.pill .get-app {
  padding-inline: 18px 13px;
  font-size: .9375rem;
  font-weight: 500;
  gap: 7px;
}
.pill :focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
button svg {
  transition: transform 0.22s var(--ease);
}
button[aria-expanded='true'] svg {
  transform: rotate(180deg);
}
button:hover,
.get-app:hover {
  background: var(--gf-c-btn-fill-hover);
}
.packages {
  position: absolute;
  z-index: 9;
  top: calc(100% + 9px);
  left: 50%;
  width: min(310px, 90vw);
  max-height: calc(100dvh - var(--vp-nav-height) - 86px);
  scroll-margin: calc(var(--vp-nav-height) + 18px) 0 18px;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--vp-c-divider);
  padding: 14px 18px;
  background: var(--vp-c-bg-elv);
  border-radius: 14px;
  box-shadow: 0 10px 44px #0003;
  transform: translateX(-50%);
  color: var(--vp-c-text-1);
  text-align: left;
  font-size: 15px;
}
.packages.above {
  top: auto;
  bottom: calc(100% + 9px);
  --offset: 6px;
}
strong {
  display: block;
  margin: 4px 0 7px;
}
small {
  font-size: 13px;
  color: var(--vp-c-text-2);
  font-weight: 500;
}
.formats {
  display: flex;
  gap: 6px;
  padding-bottom: 8px;
}
.formats a {
  display: grid;
  place-items: center;
  background: var(--vp-c-default-soft);
  border-radius: 7px;
  flex: 1;
  padding: 9px 6px;
  min-height: 44px;
  font-size: 14px;
}
.formats a:hover {
  color: var(--accent);
  background: var(--vp-c-brand-soft);
}
.all {
  display: block;
  padding: 10px 0;
  text-align: center;
  color: var(--accent);
}
.picker-enter-active,
.picker-leave-active {
  transition:
    transform 0.2s var(--ease),
    opacity 0.15s;
}
.picker-enter-from,
.picker-leave-to {
  transform: translate(-50%, var(--offset, -6px));
  opacity: 0;
}
@media (max-width: 600px) {
  .get-app {
    font-size: 15px;
    padding-inline: 12px;
  }
}
@media (pointer: coarse), (max-width: 540px) {
  .pill :is(.get-app, button) { min-height: 44px; }
}
@media (max-width: 540px) {
  .download {
    /* Center the installer menu on the whole row. */
    position: static;
  }
  .get-app, .pill .get-app {
    flex: 1;
    gap: 6px;
    padding-inline: 6px;
    font-size: clamp(14px, 4vw, 15px);
  }
  .product-name {
    display: none;
  }
}
@media (max-width: 359px) {
  .get-app svg {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .picker-enter-active, .picker-leave-active, button svg { transition: none; }
}
</style>
