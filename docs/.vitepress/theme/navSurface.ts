import type { ObjectDirective } from 'vue'

// A full-width section may opt into a different bar surface. The narrow observer
// band switches at the middle of the bar, including on restored scroll positions.
const sections = new Map<HTMLElement, string>()
let observer: IntersectionObserver | undefined

function observeSections() {
  observer?.disconnect()
  const height = document.documentElement.clientHeight
  const bar = document.querySelector('.VPNavBar')
  const middle = Math.floor((bar?.clientHeight || 64) / 2)
  const bottom = Math.max(0, height - middle - 1)
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement
      const surface = sections.get(el)
      if (entry.isIntersecting && surface) el.dataset.navSurface = surface
      else delete el.dataset.navSurface
    }
  }, { rootMargin: `-${middle}px 0px -${bottom}px 0px` })
  sections.forEach((_, el) => observer?.observe(el))
}

export const navSurface: ObjectDirective<HTMLElement> = {
  getSSRProps({ arg, modifiers }) {
    return modifiers.top ? { 'data-nav-surface': arg } : {}
  },
  mounted(el, { arg, modifiers }) {
    if (!arg) return
    if (modifiers.top) el.dataset.navSurface = arg
    sections.set(el, arg)
    if (observer) observer.observe(el)
    else {
      observeSections()
      window.addEventListener('resize', observeSections)
    }
  },
  unmounted(el) {
    observer?.unobserve(el)
    sections.delete(el)
    if (!sections.size) {
      observer?.disconnect()
      observer = undefined
      window.removeEventListener('resize', observeSections)
    }
  },
}
