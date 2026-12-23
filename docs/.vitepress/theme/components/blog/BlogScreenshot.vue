<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useData, withBase } from 'vitepress'

defineProps<{
  src: string
  alt: string
  width: number
  height: number
  cover?: string
}>()

const { lang } = useData()
const dialog = ref<HTMLDialogElement>()
const viewport = ref<HTMLElement>()
const opened = ref(false)
const fullSize = ref(false)

function open(event: MouseEvent) {
  if (!dialog.value?.showModal) return
  event.preventDefault()
  opened.value = true
  fullSize.value = false
  dialog.value.showModal()
}

async function zoom(event: MouseEvent) {
  const view = viewport.value
  if (!view) return
  const image = event.currentTarget as HTMLButtonElement
  const bounds = image.getBoundingClientRect()
  const x = event.detail ? (event.clientX - bounds.left) / bounds.width : 0.5
  const y = event.detail ? (event.clientY - bounds.top) / bounds.height : 0.5

  fullSize.value = !fullSize.value
  await nextTick()
  view.scrollLeft = image.offsetLeft + image.offsetWidth * x - view.clientWidth / 2
  view.scrollTop = image.offsetTop + image.offsetHeight * y - view.clientHeight / 2
}
</script>

<template>
  <a
    class="screenshot"
    :class="{ 'blog-frame': !cover }"
    :href="withBase(src)"
    target="_blank"
    rel="noopener"
    aria-haspopup="dialog"
    :aria-label="(lang.startsWith('zh') ? '放大查看 ' : 'Enlarge image · ') + alt"
    @click.exact="open"
  >
    <img
      :src="withBase(cover || src)"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="cover ? 'eager' : 'lazy'"
      :fetchpriority="cover ? 'high' : 'auto'"
      decoding="async"
    />
    <span class="zoom-hint" aria-hidden="true"><span class="vpi-search" /></span>
  </a>
  <dialog ref="dialog" class="screenshot-dialog" :aria-label="alt" @close="opened = false">
    <button
      type="button"
      class="close"
      :aria-label="lang.startsWith('zh') ? '关闭预览' : 'Close preview'"
      @click="dialog?.close()"
    >
      <span class="vpi-plus" aria-hidden="true" />
    </button>
    <div ref="viewport" class="viewport" @click.self="dialog?.close()">
      <button
        v-if="opened"
        type="button"
        class="detail"
        :class="{ 'full-size': fullSize }"
        :aria-label="lang.startsWith('zh')
          ? (fullSize ? '适应屏幕' : '查看原始尺寸')
          : (fullSize ? 'Fit to screen' : 'View actual size')"
        @click="zoom"
      >
        <img :src="withBase(src)" :alt="alt" />
      </button>
      <span v-if="opened && !fullSize" class="tap-hint" aria-hidden="true">
        {{ lang.startsWith('zh') ? '点按图片查看原始尺寸' : 'Tap the image to see it at full size' }}
      </span>
    </div>
  </dialog>
</template>

<style scoped>
.screenshot {
  position: relative;
  display: block;
  cursor: zoom-in;
}
.screenshot img {
  display: block;
  width: 100%;
  height: auto;
}
.zoom-hint, .close {
  position: absolute;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #0c1224ce;
  color: white;
  box-shadow: inset 0 0 0 1px #ffffff40;
}
.zoom-hint {
  bottom: 10px;
  right: 10px;
  width: 34px;
  height: 34px;
  font-size: 18px;
}
.screenshot:is(:hover, :focus-visible) .zoom-hint, .close:hover {
  background: white;
  color: #11182c;
}
.screenshot:focus-visible, button:focus-visible {
  outline: 3px solid var(--vp-c-brand-1);
  outline-offset: -3px;
}
:global(html:has(.screenshot-dialog[open])) {
  overflow: hidden;
}
.screenshot-dialog {
  border: 0;
  padding: 0;
  margin: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  background: transparent;
}
.screenshot-dialog::backdrop {
  background: rgb(4 8 18 / 96%);
}
.close {
  top: max(12px, env(safe-area-inset-top));
  right: max(12px, env(safe-area-inset-right));
  width: 44px;
  height: 44px;
  font-size: 26px;
  z-index: 1;
}
.close span { transform: rotate(45deg); }
.viewport {
  position: relative;
  display: flex;
  overflow: auto;
  overscroll-behavior: contain;
  width: 100%;
  height: 100%;
  padding: 60px 2vw 24px;
  cursor: zoom-out;
}
.detail {
  flex: none;
  margin: auto;
  max-width: 100%;
  cursor: zoom-in;
}
.detail img {
  max-height: calc(100dvh - 84px);
  width: auto;
  border-radius: 8px;
}
.detail.full-size, .full-size img {
  max-width: none;
  max-height: none;
  cursor: zoom-out;
}
.tap-hint { display: none; }
@media (max-width: 540px) {
  .zoom-hint {
    bottom: 5px;
    right: 8px;
    width: 26px;
    height: 26px;
    font-size: 15px;
  }
}
@media (pointer: coarse) and (orientation: portrait) {
  .viewport { padding-bottom: 60px; }
  .detail:not(.full-size) img { max-height: calc(100dvh - 120px); }
  .tap-hint {
    display: block;
    position: absolute;
    inset-inline: 0;
    bottom: max(18px, env(safe-area-inset-bottom));
    text-align: center;
    font-size: 14px;
    line-height: 20px;
    color: #d6def0;
    pointer-events: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .zoom-hint { transition: color .2s, background .2s; }
  .screenshot-dialog[open] .viewport { animation: appear .2s ease-out; }
  @keyframes appear {
    from { opacity: 0; transform: scale(.98); }
  }
}
</style>
