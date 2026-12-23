<script setup lang="ts">
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'

defineProps<{
  label: string
  shots: { name: string, src: string, caption: string }[]
}>()

const { lang } = useData()
const current = ref(0)
</script>

<template>
  <figure class="comparison-shots" :aria-label="label">
    <div v-if="shots.length > 1" role="group" :aria-label="label">
      <button
        v-for="(shot, index) in shots"
        :key="shot.src"
        type="button"
        :aria-pressed="current === index"
        @click="current = index"
      >
        {{ shot.name }}
      </button>
    </div>
    <a
      v-for="(shot, index) in shots"
      v-show="current === index"
      :key="shot.src"
      :href="withBase(shot.src)"
      target="_blank"
      rel="noopener"
      :aria-label="(lang.startsWith('zh') ? '在新标签页中放大查看' : 'Open full size in a new tab · ') + shot.caption"
    >
      <img :src="withBase(shot.src)" :alt="shot.caption" loading="lazy" decoding="async" />
    </a>
    <figcaption aria-live="polite">{{ shots[current].caption }}</figcaption>
  </figure>
</template>

<style scoped>
.comparison-shots {
  margin: 24px 0 32px;
  text-align: center;
}
[role="group"] {
  display: inline-flex;
  max-width: 100%;
  margin-bottom: 8px;
  padding: 3px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
button {
  padding: 6px 14px;
  min-height: 40px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  border-radius: 9px;
  color: var(--vp-c-text-2);
}
@media (max-width: 374px) {
  [role="group"]:has(> button:nth-child(3)) button {
    padding-inline: 6px;
    font-size: 13px;
    overflow-wrap: normal;
  }
}
button:hover { color: var(--vp-c-text-1); }
button[aria-pressed="true"] {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  box-shadow: 0 1px 4px #0002;
}
:is(a, button):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.comparison-shots a {
  display: grid;
  place-items: center;
  aspect-ratio: 1.6;
  padding: 0 1.5%;
  cursor: zoom-in;
}
img {
  width: 100%;
  height: auto;
  border-radius: clamp(4px, 1vw, 10px);
  box-shadow: 0 2px 5px #0002, 0 8px 20px -6px #0004;
}
figcaption {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
</style>
