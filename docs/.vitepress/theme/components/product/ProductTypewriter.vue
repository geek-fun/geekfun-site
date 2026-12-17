<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{ word: string }>()
const animate = ref(false)
const displayed = ref('')
const cursorVisible = ref(true)
let motion: MediaQueryList

function updateMotion() {
  animate.value = !motion.matches
}

onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion()
  motion.addEventListener('change', updateMotion)
})
onUnmounted(() => motion.removeEventListener('change', updateMotion))

watch([animate, () => props.word], ([enabled, word], _, onCleanup) => {
  if (!enabled || !word) return

  const step = 180
  let length = 0
  let deleting = false
  displayed.value = ''
  cursorVisible.value = true

  function tick() {
    // The original loop pauses on the tick after reaching either end.
    if (deleting ? length === 0 : length === word.length) {
      deleting = !deleting
      timer = setTimeout(tick, step + (deleting ? 1000 : 800))
      return
    }
    length += deleting ? -1 : 1
    displayed.value = word.slice(0, length)
    timer = setTimeout(tick, step)
  }

  let timer = setTimeout(tick, step)
  const blink = setInterval(() => {
    cursorVisible.value = !cursorVisible.value
  }, 500)
  onCleanup(() => {
    clearTimeout(timer)
    clearInterval(blink)
  })
})
</script>

<template>
  <span class="hero-type-wrapper">
    <!-- The full word sets the width and remains the only text read aloud. -->
    <span class="hero-type-mirror" :class="{ typing: animate }">{{ word }}</span>
    <span v-if="animate" class="hero-type-content" aria-hidden="true">
      <span class="hero-type-text" :data-text="displayed"></span>
      <span class="hero-type-cursor" :class="{ 'cursor-hidden': !cursorVisible }"></span>
    </span>
  </span>
</template>

<style scoped>
.hero-type-wrapper {
  display: inline-block;
  position: relative;
  white-space: nowrap;
  color: var(--gf-c-brand-display);
  font-weight: 800;
  letter-spacing: -0.03em;
}
.hero-type-mirror.typing {
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .hero-type-mirror::after {
    content: '|';
    visibility: hidden;
  }
}
.hero-type-content {
  position: absolute;
  left: 0;
  top: 0;
}
.hero-type-text::before {
  content: attr(data-text);
}
.hero-type-cursor {
  font-weight: 300;
  margin-left: 1px;
  transition: opacity 0.1s;
}
.hero-type-cursor::after {
  content: '|';
}
.cursor-hidden {
  opacity: 0;
}
</style>
