<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  src: string
  alt: string
  caption: string
  width: number
  height: number
  eager?: boolean
  crop?: [number, number, number, number]
}>()

// The inline view can focus on a small control. The link always opens the full screenshot.
const frame = computed(() => {
  if (!props.crop) return
  const [x, y, width, height] = props.crop
  return {
    aspectRatio: width + ' / ' + height,
    '--image-width': (props.width / width) * 100 + '%',
    '--image-left': (-x / width) * 100 + '%',
    '--image-top': (-y / height) * 100 + '%',
  }
})
</script>

<template>
  <figure class="docs-figure">
    <a :href="withBase(src)" target="_blank" rel="noopener">
      <span :class="{ crop: frame }" :style="frame">
        <img
          :src="withBase(src)"
          :alt="alt"
          :width="width"
          :height="height"
          :loading="eager ? 'eager' : 'lazy'"
          decoding="async"
        />
      </span>
    </a>
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
span {
  display: block;
}
.crop {
  position: relative;
  overflow: hidden;
  border-radius: 11px;
}
.docs-figure .crop img {
  position: absolute;
  width: var(--image-width);
  max-width: none;
  top: var(--image-top);
  left: var(--image-left);
  border-radius: 0;
}
</style>
