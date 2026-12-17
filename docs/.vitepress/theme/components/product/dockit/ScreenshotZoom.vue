<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  label: string
  hero?: boolean
  ready?: boolean
}>()
defineEmits<{ enlarge: [src: string, alt: string] }>()
</script>

<template>
  <button
    type="button"
    class="zoom"
    :class="{ 'hero-shot': hero }"
    :aria-label="label + ' · ' + alt"
    aria-haspopup="dialog"
    @click="$emit('enlarge', src, alt)"
  >
    <img
      v-if="hero || ready"
      :src="src"
      :alt="alt"
      :width="hero ? 3424 : undefined"
      :height="hero ? 2224 : undefined"
      :loading="hero ? 'eager' : 'lazy'"
      :fetchpriority="hero ? 'high' : 'auto'"
    />
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 6 6M10 7v6m-3-3h6" />
    </svg>
  </button>
</template>

<style scoped>
.zoom {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1.54;
  min-width: 0;
  cursor: zoom-in;
  border-radius: 12px;
}
img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1.54;
  object-fit: contain;
}
.zoom svg {
  position: absolute;
  right: 5%;
  bottom: 8%;
  box-sizing: content-box;
  padding: 10px;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 16px #0003;
  border-radius: 50%;
  transition: color 0.18s, opacity 0.18s, transform 0.22s var(--ease);
}
.zoom:is(:hover, :focus-visible) svg {
  color: var(--accent);
}
@media (hover: hover) and (pointer: fine) {
  .zoom:not(:hover, :focus-visible) svg {
    opacity: 0;
    transform: translateY(4px);
  }
}
@media (max-width: 600px) {
  .zoom svg {
    padding: 7px;
  }
}
</style>
