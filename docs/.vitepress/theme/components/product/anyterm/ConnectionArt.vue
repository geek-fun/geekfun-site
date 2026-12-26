<script setup lang="ts">
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { getLocalizedSitePath } from '../../../../site-navigation'
import DocsIcon from '../../docs/DocsIcon.vue'

const { lang } = useData()
const active = ref('')
// Projected endpoints in the artwork's 1000 × 840 coordinate system.
const routes = [
  { name: 'SSH', guide: 'first-ssh-connection', x: 260, y: 419, path: 'M603 584 Q409 296 260 419' },
  { name: 'SFTP', guide: 'sftp', x: 567, y: 378, path: 'M260 419 Q353 150 567 378' },
  { name: 'RDP / VNC', guide: 'remote-desktop', x: 772, y: 440, path: 'M567 378 Q723 182 772 440' },
  { name: 'MCP', guide: 'mcp', x: 603, y: 584, path: 'M772 440 Q647 365 603 584' },
]
</script>

<template>
  <div class="atlas">
    <img class="earth" :src="withBase('/anyterm/orbit.webp')" width="2000" height="1680"
      :srcset="withBase('/anyterm/orbit-small.webp') + ' 1100w, ' + withBase('/anyterm/orbit.webp') + ' 2000w'"
      sizes="(max-width: 740px) 121vw, (max-width: 1500px) 69vw, 1060px"
      alt="" fetchpriority="high">
    <svg class="routes" aria-hidden="true" viewBox="0 0 1000 840" fill="none">
      <g v-for="(route, i) in routes" :key="route.name" :class="{ live: active === route.name }">
        <path class="rail" :d="route.path" />
        <path class="packet" :d="route.path" pathLength="100" :style="{ '--i': i }" />
        <circle :cx="route.x" :cy="route.y" r="10" fill="#ffb768" fill-opacity=".28" stroke="#ffbb77" />
        <circle :cx="route.x" :cy="route.y" r="4.2" fill="#ffedc6" />
      </g>
    </svg>
    <a v-for="route in routes" :key="route.name" class="waypoint"
      :href="getLocalizedSitePath('/docs/anyterm/' + route.guide, lang)"
      :style="{ left: route.x / 10 + '%', top: route.y / 8.4 + '%' }"
      @pointerenter="active = route.name" @pointerleave="active = ''"
      @focus="active = route.name" @blur="active = ''">
      <span>{{ route.name }} <DocsIcon name="arrow-right" :size="13" /></span>
    </a>
  </div>
</template>

<style scoped>
.atlas {
  position: absolute;
  aspect-ratio: 1000 / 840;
  pointer-events: none;
  user-select: none;
}
.earth, .routes { position: absolute; inset: 0; width: 100%; height: 100%; }
.earth {
  mask-image: linear-gradient(90deg, transparent, black 22%, black 95%, transparent),
              linear-gradient(transparent, black 12%, black 67%, transparent 97%);
  mask-composite: intersect;
}
.rail, .packet { vector-effect: non-scaling-stroke; }
.rail { stroke: #ffb762; stroke-width: 1.1; }
.packet { stroke: #fff6ce; stroke-linecap: round; stroke-dasharray: 3.5 100; stroke-width: 2; opacity: 0; }
.live .rail { stroke: #ffdfa3; stroke-width: 2; }
.waypoint {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  min-height: 46px;
  transform: translate(-50%, 8px);
  pointer-events: auto;
  color: #fff;
  white-space: nowrap;
  border-radius: 9px;
}
.waypoint span {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  font: 550 13px/1.25 var(--display);
  background: #0b1323ed;
  border: 1px solid #9eb3d650;
  border-radius: 6px;
}
.waypoint svg { color: #ffbd7a; transform: rotate(-45deg); }
.waypoint:is(:hover,:focus-visible) span { border-color: #ffb064; color: #ffc688; }
@media (prefers-reduced-motion: no-preference) {
  .packet { animation: travel 2.1s calc(.35s + var(--i)*.56s) cubic-bezier(.25,.6,.3,1); }
  .live .packet { animation: send 1.6s ease-out; }
  .waypoint span { transition: color .2s, border-color .2s, transform .2s; }
  .waypoint:hover span { transform: translateY(-2px); }
  .waypoint:active span { transform: scale(.96); }
  @keyframes travel { from { stroke-dashoffset: 4; opacity: 1; } to { stroke-dashoffset: -100; opacity: 1; } }
  @keyframes send { from { stroke-dashoffset: 4; opacity: 1; } to { stroke-dashoffset: -100; opacity: 1; } }
}
.waypoint:focus-visible { outline: 2px solid #ffb064; outline-offset: 1px; }
@media (min-width: 741px) and (max-width: 1024px) {
  .waypoint span { font-size: 11px; padding: 5px 6px; gap: 2px; }
  .waypoint:nth-of-type(3) { transform: translate(-68%, 8px); }
}
@media (max-width: 740px) {
  .waypoint:first-of-type { transform: translate(-29%, 1px); }
  .waypoint:nth-of-type(3) { transform: translate(-35%, 1px); }
  .waypoint span { font-size: 11px; padding: 4px 6px; gap: 2px; }
  .waypoint { transform: translate(-50%, 1px); }
}
</style>
