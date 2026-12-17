<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watchEffect } from 'vue'

const props = defineProps<{
  deck: HTMLElement
  index: number
  count: number
}>()
const emit = defineEmits<{ prepare: [index: number]; advance: [index: number] }>()
const desktop = ref(false)
const visible = ref(false)
const foreground = ref(false)
const hovered = ref(false)
const running = computed(() => desktop.value && visible.value && foreground.value && !hovered.value)
const next = computed(() => (props.index + 1) % props.count)

let media: MediaQueryList | undefined
let observer: IntersectionObserver | undefined
const updateMode = () => { desktop.value = !!media?.matches }
const updateVisibility = () => { foreground.value = !document.hidden }
function trackPointer(event: MouseEvent) {
  hovered.value = event.type === 'mouseenter'
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  media = window.matchMedia('(min-width: 841px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  updateMode()
  updateVisibility()
  media.addEventListener('change', updateMode)
  document.addEventListener('visibilitychange', updateVisibility)
  props.deck.addEventListener('mouseenter', trackPointer)
  props.deck.addEventListener('mouseleave', trackPointer)
  observer = new IntersectionObserver(entries => {
    visible.value = entries[entries.length - 1].intersectionRatio >= 0.4
  }, { threshold: 0.4, rootMargin: '-64px 0px 0px' })
  observer.observe(props.deck)
})

onUnmounted(() => {
  observer?.disconnect()
  media?.removeEventListener('change', updateMode)
  document.removeEventListener('visibilitychange', updateVisibility)
  props.deck.removeEventListener('mouseenter', trackPointer)
  props.deck.removeEventListener('mouseleave', trackPointer)
})

watchEffect(() => {
  if (running.value) emit('prepare', next.value)
})
</script>

<template>
  <div v-if="desktop" class="rotation">
    <div class="track" aria-hidden="true">
      <i
        :key="index"
        :style="{ animationPlayState: running ? 'running' : 'paused' }"
        @animationend="emit('advance', next)"
      />
    </div>
  </div>
</template>

<style scoped>
.rotation {
  position: absolute;
  inset: 0;
  container-type: size;
  z-index: 1;
  pointer-events: none;
}
/* WebKit rounds a percentage of the marker height before multiplying by the row index. */
@supports (height: 1cqh) {
  .track {
    --row-height: calc(100cqh / var(--count));
  }
}
.track {
  position: absolute;
  left: -1px;
  background: color-mix(in srgb, var(--accent) 38%, var(--vp-c-divider));
}
.track i {
  display: block;
  height: 100%;
  background: var(--accent);
  border-radius: inherit;
  transform-origin: top;
  animation: fill-step 8s linear both;
}
@keyframes fill-step {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
</style>
