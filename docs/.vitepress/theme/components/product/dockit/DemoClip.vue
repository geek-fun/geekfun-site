<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{ src: string; label: string; play: string; ready: boolean }>()
const player = ref<HTMLVideoElement>()
const button = ref<HTMLButtonElement>()
const started = ref(false)
const loading = ref(false)
const failed = ref(false)

async function playClip() {
  const video = player.value
  if (!video || loading.value) return
  loading.value = true
  failed.value = false
  try {
    if (video.error) video.load()
    await video.play()
    if (video.paused) return
    if (button.value === document.activeElement) video.focus({ preventScroll: true })
    started.value = true
  } catch {
    // A tab change may pause playback before the first frame arrives.
    failed.value = !!video.error
  } finally {
    loading.value = false
  }
}

async function resetPlayer() {
  const restoreFocus = document.activeElement === player.value
  started.value = false
  await nextTick()
  if (restoreFocus) button.value?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="clip" :class="{ started }">
    <video
      v-if="ready"
      ref="player"
      class="showcase-image"
      controls
      muted
      playsinline
      preload="none"
      :poster="src + '.webp'"
      :src="src + '.mp4'"
      :aria-label="label"
      :tabindex="started ? 0 : -1"
      @ended="resetPlayer"
    ></video>
    <button
      v-if="ready && !started"
      ref="button"
      type="button"
      :disabled="!player"
      :aria-busy="loading"
      :aria-label="play + ' · ' + label"
      @click="playClip"
    >
      <img loading="lazy" :src="src + '.webp'" alt="" />
      <span>
        <svg v-if="failed" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" />
        </svg>
        <svg v-else class="play" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3 21 12 6 21Z" />
        </svg>
        {{ play }}
      </span>
    </button>
  </div>
</template>

<style scoped>
.clip {
  position: relative;
  aspect-ratio: 1.6;
  border-radius: 14px;
  background: #16181e;
  box-shadow: 0 16px 35px #0002;
  overflow: hidden;
}
.clip:has(:focus-visible) {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
video,
button,
img {
  width: 100%;
  height: 100%;
  display: block;
}
video {
  position: absolute;
  inset: 0;
  opacity: 0;
}
.started video {
  opacity: 1;
}
button {
  position: absolute;
  inset: 0;
  color: #fff;
}
button span {
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 24px;
  background: #141419ed;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 3px 12px #0003;
  transition:
    background 0.2s,
    transform 0.2s var(--ease);
}
button svg {
  color: #fba95a;
}
button svg.play {
  fill: currentColor;
  stroke: none;
}
button[aria-busy='true'] {
  cursor: progress;
}
button[aria-busy='true'] span {
  animation: pulse 0.7s ease-in-out 0.25s infinite alternate;
}
@keyframes pulse {
  to {
    opacity: 0.6;
  }
}
button:hover span {
  transform: translateY(-2px);
  background: #08080b;
}
@media (max-width: 600px) {
  .clip {
    border-radius: 8px;
  }
  button span {
    left: 8px;
    bottom: 8px;
    padding: 6px 11px;
  }
}
</style>
