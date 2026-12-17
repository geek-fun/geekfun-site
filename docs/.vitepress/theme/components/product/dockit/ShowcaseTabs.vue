<script setup lang="ts">
import { ref, watch } from 'vue'
import TabRotation from './TabRotation.vue'

const props = defineProps<{
  id: string
  title: string
  items: { key: string; label: string; logo?: string; ultimate?: boolean }[]
  fragment: string
  side?: boolean
  rotate?: boolean
}>()
const emit = defineEmits<{ select: [id: string] }>()

const root = ref<HTMLElement>()
const selected = ref(0)
const stopped = ref(false)
const ready = ref(new Set([0]))
const tabs = ref<HTMLElement>()

function activate(index: number) {
  if (index === selected.value) return
  root.value?.querySelectorAll('video').forEach((video) => video.pause())
  ready.value.add(index)
  selected.value = index
}

function choose(index: number) {
  stopped.value = true
  activate(index)
  emit('select', props.id + '-' + props.items[index].key)
}

watch(() => props.fragment, (id) => {
  const index = props.items.findIndex(item => id === props.id + '-' + item.key)
  if (index !== -1) {
    stopped.value = true
    activate(index)
  } else if (!id || id === root.value?.closest('section')?.id) activate(0)
})

function navigate(event: KeyboardEvent) {
  const count = props.items.length
  const next: Record<string, number> = {
    Home: 0,
    End: count - 1,
    [props.side ? 'ArrowDown' : 'ArrowRight']: (selected.value + 1) % count,
    [props.side ? 'ArrowUp' : 'ArrowLeft']: (selected.value + count - 1) % count,
  }
  if (props.side && tabs.value && getComputedStyle(tabs.value).gridTemplateColumns.split(' ').length === 2) {
    // In a two-column layout the first tab spans both columns for odd counts.
    const i = selected.value
    next.ArrowLeft = (i + count - 1) % count
    next.ArrowRight = (i + 1) % count
    next.ArrowUp = i === 0 ? count - 1 : Math.max(0, i - 2)
    const below = i === 0 && count % 2 ? 1 : i + 2
    next.ArrowDown = below < count ? below : 0
  }
  if (!(event.key in next)) return
  event.preventDefault()
  choose(next[event.key])
  tabs.value?.querySelectorAll('button')[selected.value].focus()
}
</script>

<template>
  <div ref="root" class="deck" :class="{ side }" :style="{ '--count': items.length, '--active': selected }">
    <div class="navigation" data-enter="tabs">
      <TabRotation
        v-if="rotate && root && !stopped"
        :deck="root"
        :index="selected"
        :count="items.length"
        @prepare="ready.add($event)"
        @advance="activate"
      />
      <div
        ref="tabs"
        class="choices"
        role="tablist"
        :aria-label="title"
        :aria-orientation="side ? 'vertical' : 'horizontal'"
        @focusin="stopped = true"
        @keydown="navigate"
      >
        <button
          v-for="(item, i) in items"
          :key="item.key"
          :id="id + '-tab-' + item.key"
          role="tab"
          :aria-label="item.logo ? item.label : undefined"
          :disabled="!root"
          :aria-selected="i === selected"
          :aria-controls="id + '-' + item.key"
          :style="item.logo ? { '--order': i } : undefined"
          :tabindex="i === selected ? 0 : -1"
          type="button"
          @pointerenter="ready.add(i)"
          @focus="ready.add(i)"
          @click="choose(i)"
        >
          <img v-if="item.logo" :src="item.logo" width="28" height="28" alt="" />
          <span v-if="item.ultimate" class="gf-tagged">
            <span>{{ item.label }}</span>
            <span class="edition gf-tag">Ultimate</span>
          </span>
          <span v-else>{{ item.label }}</span>
        </button>
      </div>
    </div>
    <div
      class="panels"
      data-enter="preview"
      @focusin="stopped = true"
      @click="stopped = true"
      @play.capture="stopped = true"
    >
      <div
        v-for="(item, i) in items"
        :key="item.key"
        role="tabpanel"
        :id="id + '-' + item.key"
        :aria-labelledby="id + '-tab-' + item.key"
        :inert="selected !== i"
        :class="{ current: selected === i }"
      >
        <slot :name="item.key" :ready="ready.has(i)" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.deck {
  --pos: translateX(calc(var(--active) * 100%));
  min-width: 0;
}
.navigation {
  min-width: 0;
}
.choices {
  display: grid;
  position: relative;
  grid-template-columns: repeat(var(--count), minmax(0, 1fr));
  margin: auto;
  max-width: 1020px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.choices::after,
.side :deep(.rotation .track) {
  border-radius: 4px;
  transition: transform 0.38s var(--ease);
}
.choices::after {
  content: '';
  position: absolute;
  width: calc(100% / var(--count));
  height: 3px;
  left: 0;
  bottom: -1px;
  background: var(--accent);
  transform: var(--pos);
}
button {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  padding: 15px 3px 18px;
  line-height: 1.3;
  font-size: clamp(14px, 1.32vw, 18px);
  font-weight: 560;
  color: var(--vp-c-text-2);
  transition: color 0.18s;
}
button:hover,
button[aria-selected='true'] {
  color: var(--vp-c-text-1);
}
button img {
  object-fit: contain;
  transition: transform 0.25s var(--ease);
}
button[aria-selected='true'] img {
  transform: translateY(-2px);
}
.dark #database-tab-easysearch img {
  background: #fff;
  border-radius: 50%;
}
.dark #database-tab-opensearch img {
  filter: brightness(1.9);
}
.panels {
  display: grid;
  min-width: 0;
  isolation: isolate;
}
[role='tabpanel'] {
  grid-area: 1/1;
  width: 100%;
  min-width: 0;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.17s ease-out,
    visibility 0s 0.17s,
    transform 0s 0.17s;
  pointer-events: none;
}
[role='tabpanel'].current {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.3s var(--ease), transform 0.32s var(--ease);
  pointer-events: auto;
  z-index: 1;
}
.side {
  display: grid;
  grid-template-columns: minmax(244px, 1fr) minmax(0, 2.5fr);
  gap: 5%;
  align-items: center;
}
.side .choices {
  margin: 0;
  grid-template-columns: auto;
  grid-template-rows: repeat(var(--count), 1fr);
  border: 0;
  border-left: 1px solid var(--vp-c-divider);
}
.side .navigation {
  position: relative;
}
.side .rotation + .choices::after {
  display: none;
}
.side .choices::after {
  left: -2px;
}
.side .choices::after,
.side :deep(.rotation .track) {
  width: 3px;
  height: calc(100% / var(--count));
  top: 0;
  transform: translateY(calc(var(--row-height, 100%) * var(--active)));
}
.side button {
  gap: 5px 8px;
  padding: clamp(11px, 1.2vw, 18px) clamp(12px, 1.35vw, 20px);
  font-size: clamp(17px, 1.55vw, 22px);
  text-align: left;
  justify-content: start;
  letter-spacing: -0.02em;
}
@media (prefers-reduced-motion: no-preference) {
  .navigation.entered button:has(img) {
    animation: present-logo 480ms var(--ease) calc(var(--order) * 55ms) backwards;
  }
  .side .navigation.entered {
    animation: present-tools 520ms var(--ease) backwards;
  }
  .navigation.entered .choices:has(img)::after {
    transform-origin: calc(var(--active) * 100%) center;
    animation: trace-tabs 640ms var(--ease) backwards;
  }
  [role='tabpanel']:not(.current) {
    transform: translateY(7px);
  }
}
@keyframes trace-tabs {
  from { scale: 0 1; }
}
@keyframes present-logo {
  from { opacity: 0; transform: translateY(12px) scale(0.94); }
}
@keyframes present-tools {
  from { opacity: 0.25; transform: translateX(-12px); }
}
@media (max-width: 840px) {
  .side {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .side .choices {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: none;
    border-left: none;
  }
  .side button:first-child:nth-last-child(odd) {
    grid-column: 1 / -1;
  }
  .side .choices::after {
    display: none;
  }
  .side button {
    position: relative;
    padding: 9px 12px;
    min-height: 44px;
    font-size: clamp(14px, 3.8vw, 17px);
    flex-direction: row;
    align-content: center;
    border-left: 1px solid var(--line);
    text-wrap: balance;
  }
  .side button::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 -2px;
    width: 3px;
    background: var(--accent);
    border-radius: 4px;
    transform: scaleY(0);
    transition: transform 0.24s var(--ease);
  }
  .side button[aria-selected='true']::before {
    transform: scaleY(1);
  }
  button {
    flex-direction: column;
    font-size: 14px;
    padding: 11px 2px;
    gap: 6px;
  }
}
@media (max-width: 620px) {
  .side button {
    padding: 6px;
  }
  .side .gf-tagged {
    gap: 4px;
  }
  .deck .choices {
    margin-inline: -3%;
  }
  button {
    font-size: clamp(13px, 3.6vw, 15px);
    min-height: 56px;
    hyphens: auto;
  }
  button img {
    height: 24px;
    width: 24px;
  }
  button:has(img) {
    font-size: 14px;
    letter-spacing: -0.02em;
  }
}
@media (max-width: 540px) {
  button img + span {
    display: none;
  }
  button img {
    width: 28px;
    height: 28px;
  }
}
</style>
