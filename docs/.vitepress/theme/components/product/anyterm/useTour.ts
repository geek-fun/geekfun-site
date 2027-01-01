import { computed, onMounted, onUnmounted, ref, watch, type Ref } from 'vue'

// Both recordings use the same four chapter boundaries, in milliseconds.
const chapter = 5400

export function useTour(src: Ref<string>, count: Ref<number>) {
  const video = ref<HTMLVideoElement>()
  const tour = ref<HTMLElement>()
  const playing = ref(false)
  const showingFilm = ref(false)
  const slideshow = ref(false)
  const pending = computed(() => playing.value && !showingFilm.value && !slideshow.value)
  const position = ref(0)
  const index = computed(() => Math.min(count.value - 1, Math.floor(position.value / chapter)))
  const restart = computed(() => !playing.value && position.value === (count.value - 1) * chapter)
  const remaining = computed(() => {
    const duration = count.value * chapter
    return Math.ceil((duration - (restart.value ? 0 : position.value)) / 1000)
  })
  const camera = computed(() => {
    // Pre-position the camera before playback to avoid an initial pan from the wrong chapter.
    if (position.value < chapter) return 'logs'
    if (position.value >= 19000) return 'answer'
    if (position.value >= 16350) return 'message'
    if (position.value >= 11750) return 'output'
    return 'shell'
  })
  let frame = 0
  let start = 0
  let failed = false
  let observer: IntersectionObserver | undefined

  function stop() {
    cancelAnimationFrame(frame)
    playing.value = false
    video.value?.pause()
  }

  function select(i: number) {
    stop()
    position.value = i * chapter
    tour.value?.style.removeProperty('--progress')
    showingFilm.value = false
  }

  function update() {
    if (!playing.value) return
    // Read the media clock so a stalled connection never advances the captions.
    position.value = slideshow.value ? performance.now() - start : video.value!.currentTime * 1000
    if (position.value >= count.value * chapter) return select(count.value - 1)
    const progress = (position.value % chapter) / chapter
    tour.value?.style.setProperty('--progress', String(progress))
    frame = requestAnimationFrame(update)
  }

  function slides() {
    cancelAnimationFrame(frame)
    slideshow.value = true
    showingFilm.value = false
    video.value?.pause()
    start = performance.now() - position.value
    update()
  }

  function unavailable() {
    failed = true
    if (playing.value && !slideshow.value) slides()
  }

  function toggle() {
    const media = video.value
    if (!media || playing.value) return stop()
    if (restart.value) select(0)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const rect = tour.value?.getBoundingClientRect()
    if (rect && (rect.bottom > innerHeight || rect.top < 52)) {
      tour.value?.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' })
    }
    playing.value = true
    if (reduced || failed || !media.canPlayType('video/mp4')) return slides()
    slideshow.value = false
    if (!media.hasAttribute('src')) media.src = src.value
    if (!showingFilm.value) media.currentTime = position.value / 1000
    media.play().catch(error => {
      if (error.name !== 'AbortError' && playing.value) unavailable()
    })
  }

  function onPlaying() {
    if (!playing.value || slideshow.value) return
    showingFilm.value = true
    cancelAnimationFrame(frame)
    update()
  }

  function onVisibility() {
    if (document.hidden) stop()
  }

  watch(src, () => {
    select(0)
    failed = false
    video.value?.removeAttribute('src')
    video.value?.load()
  })
  onMounted(() => {
    document.addEventListener('visibilitychange', onVisibility)
    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(tour.value!)
  })
  onUnmounted(() => {
    stop()
    observer?.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
  })

  return { video, tour, camera, index, pending, playing, showingFilm, remaining, stop, select, toggle, onPlaying, unavailable }
}
