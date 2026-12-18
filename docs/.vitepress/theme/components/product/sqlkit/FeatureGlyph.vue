<script setup lang="ts">
import { withBase } from 'vitepress'
import DocsIcon, { type DocsIconName } from '../../docs/DocsIcon.vue'
import { data as ollama } from './ollama.data.mts'

defineProps<{ name: string }>()

// Short examples stay decorative. The visible label next to each one is localized.
const examples: Record<string, [DocsIconName, string]> = {
  open: ['table', 'orders'],
  inspect: ['database', 'public'],
  read: ['lock', 'SELECT'],
  auth: ['lock', 'id_rsa'],
  alias: ['terminal', 'ssh db'],
  proxy: ['globe', 'HTTP'],
  setup: ['terminal', 'MCP'],
  export: ['download', 'CSV'],
  filter: ['code', 'WHERE'],
}
</script>

<template>
  <div aria-hidden="true" class="glyph">
    <template v-if="name === 'models'">
      <svg class="ollama" width="32" height="32" viewBox="0 0 24 24" v-html="ollama" />
      <span>Ollama</span>
    </template>
    <template v-else-if="name === 'agents'">
      <img
        v-for="agent in ['codex', 'claude-code', 'cursor']"
        :key="agent"
        :src="withBase('/agent-logos/' + agent + '-logo.png')"
        alt=""
        width="28"
        height="28"
        loading="lazy"
      />
    </template>
    <template v-else-if="examples[name]">
      <DocsIcon :name="examples[name][0]" :size="24" />
      <span>{{ examples[name][1] }}</span>
    </template>
    <svg v-else class="illustration" viewBox="0 0 96 52">
      <g v-if="name === 'chat'">
        <path d="M16 6h41a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H27l-10 8v-8h-1a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z" class="blue"/>
        <path d="M20 14h31m-31 6h12" class="blue"/>
        <path d="M43 20h37a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-2v6l-9-6H43a5 5 0 0 1-5-5V25a5 5 0 0 1 5-5Z" class="violet" fill="var(--surface)"/>
        <text x="62" y="35" text-anchor="middle" class="violet selection">SQL</text>
      </g>
      <g v-else-if="name === 'approval'" class="green" stroke-width="3">
        <path d="M48 5 66 12v12q0 15-18 23Q30 39 30 24V12Z"/>
        <path d="m40 25 6 6 11-12"/>
      </g>
      <g v-else-if="name === 'context'">
        <g class="blue">
          <ellipse cx="28" cy="15" rx="14" ry="5"/>
          <path d="M14 15v21a14 5 0 0 0 28 0V15M14 25a14 5 0 0 0 28 0"/>
        </g>
        <g class="amber" fill="var(--surface)">
          <path d="M56 19v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5"/>
          <rect x="46" y="19" width="36" height="23" rx="4"/>
          <path d="M46 28q18 6 36 0M64 29v5"/>
        </g>
      </g>
      <g v-else-if="name === 'sshProfiles'">
        <g class="blue">
          <circle cx="20" cy="23" r="9"/>
          <path d="M29 23h20m-5 0v7m-8-7v5"/>
        </g>
        <g class="muted">
          <path d="M58 12h26M58 26h26M58 40h26"/>
          <circle cx="66" cy="12" r="3.5" fill="var(--surface)"/>
          <circle cx="77" cy="26" r="3.5" fill="var(--surface)"/>
          <circle cx="69" cy="40" r="3.5" fill="var(--surface)"/>
        </g>
      </g>
      <g v-else-if="name === 'clients'">
        <rect x="19" y="8" width="55" height="35" rx="5" class="blue"/>
        <path d="m29 18 7 7-7 7m13 0h12"/>
        <circle cx="71" cy="38" r="8" fill="var(--green)" stroke="var(--surface)" stroke-width="3"/>
      </g>
      <g v-else-if="name === 'views'">
        <g class="blue">
          <rect x="9" y="11" width="12" height="12" rx="2"/>
          <rect x="27" y="11" width="12" height="12" rx="2"/>
          <rect x="9" y="29" width="12" height="12" rx="2"/>
          <rect x="27" y="29" width="12" height="12" rx="2"/>
        </g>
        <path d="M57 14h28M57 26h28M57 38h28" stroke-width="4" class="muted"/>
      </g>
      <g v-else-if="name === 'test'">
        <path d="M8 26h9m0-9h7a9 9 0 0 1 0 18h-7ZM32 22h7m-7 8h7" class="blue"/>
        <circle cx="65" cy="26" r="16" class="green"/>
        <path d="m57 26 6 6 11-12" class="green" stroke-width="3"/>
      </g>
      <g v-else-if="name === 'sessions'">
        <circle v-for="y in [12,26,40]" :key="y" cx="18" :cy="y" r="4" fill="currentColor" stroke="none" :class="y === 40 ? 'muted' : 'green'"/>
        <path d="M32 12h45M32 26h31M32 40h38" class="muted" stroke-width="5"/>
      </g>
      <g v-else-if="name === 'complete'">
        <text x="12" y="32">SEL<tspan class="muted">ECT</tspan></text>
        <path d="M47 14v24" class="amber"/>
      </g>
      <g v-else-if="name === 'syntax'" stroke-width="6">
        <path d="M14 11h28m9 0h26" class="blue"/>
        <path d="M24 21h17m10 0h10" class="violet"/>
        <path d="M14 31h17m10 0h14" class="amber"/>
        <path d="M64 31h16M44 41h21" class="green"/>
        <path d="M24 41h10M70 21h10" class="muted"/>
      </g>
      <g v-else-if="name === 'tabs'">
        <rect x="9" y="8" width="78" height="36" rx="5"/>
        <path d="M10 22h76M34 9v12m27-12v12" class="muted"/>
        <path d="M35 21h25" class="amber" stroke-width="3"/>
        <path d="M17 15h10m15 0h11m15 0h11M18 30h26m-18 7h32" class="blue"/>
      </g>
      <g v-else-if="name === 'format'" stroke-width="5">
        <path d="M16 10h27m-27 31h28" class="blue"/>
        <path d="M31 20h49M31 31h33" class="muted"/>
        <path d="M15 19v12h6" class="amber" stroke-width="2"/>
      </g>
      <g v-else-if="name === 'run'">
        <path d="m12 18 12 8-12 8Z" class="green" fill="currentColor"/>
        <path d="M33 10h33M33 42h23" class="muted" stroke-width="4"/>
        <rect x="30" y="16" width="58" height="20" rx="3" fill="currentColor" opacity=".12"/>
        <text x="35" y="31" class="blue selection">SELECT</text>
      </g>
      <g v-else-if="name === 'saved'">
        <path d="M17 43V12q0-4 4-4h19q4 0 4 4v31l-14-9Z" class="amber" fill="currentColor"/>
        <circle cx="66" cy="26" r="15"/>
        <path d="M66 17v10l7 4"/>
      </g>
      <g v-else-if="name === 'tree' || name === 'hops'">
        <path d="M22 27v11h48V24" class="muted"/>
        <path v-if="name === 'tree'" d="M46 38V16" class="muted"/>
        <rect x="9" y="17" width="24" height="12" rx="4" class="blue"/>
        <rect x="58" y="17" width="24" height="12" rx="4" class="green"/>
        <rect x="34" :y="name === 'tree' ? 4 : 32" width="24" height="12" rx="4" class="amber" fill="var(--surface)"/>
      </g>
      <g v-else-if="name === 'cost'" stroke-width="6">
        <path d="M15 12h23m-23 28h34" class="muted"/>
        <path d="M15 26h66" class="amber"/>
      </g>
      <g v-else-if="name === 'summary' || name === 'sort' || name === 'edit'">
        <rect x="12" y="8" width="72" height="36" rx="4" class="muted"/>
        <path d="M13 20h70M13 32h70M36 9v34M60 9v34" class="muted"/>
        <path v-if="name === 'sort'" d="M24 11v6m-4-3 4 4 4-4m20 3v-6m-4 3 4-4 4 4" class="blue"/>
        <g v-else-if="name === 'edit'">
          <rect x="36" y="20" width="24" height="12" class="blue"/>
          <path d="M42 23v6" class="blue"/>
        </g>
        <path v-else d="M17 14h13m12 0h12m12 0h12" class="blue" stroke-width="4"/>
      </g>
      <g v-else-if="name === 'raw' || name === 'json'">
        <text x="48" y="32" text-anchor="middle" class="violet">{{ name === 'json' ? '[ { } ]' : '{ … }' }}</text>
      </g>
      <g v-else-if="name === 'search'">
        <path d="M13 13h27M13 25h18M13 37h24" class="muted" stroke-width="5"/>
        <circle cx="61" cy="22" r="13" class="blue"/>
        <path d="m71 32 11 11" class="blue" stroke-width="4"/>
      </g>
      <g v-else-if="name === 'related' || name === 'relations'">
        <path d="M36 18h12v16h12" class="muted"/>
        <rect x="10" y="6" width="26" height="25" rx="3" class="blue"/>
        <path d="M11 15h24" class="blue"/>
        <g :class="name === 'related' ? 'amber' : 'green'">
          <rect x="60" y="21" width="26" height="25" rx="3"/>
          <path d="M61 30h24"/>
        </g>
      </g>
      <g v-else-if="name === 'arrange'">
        <rect x="9" y="7" width="31" height="24" rx="4" class="muted" stroke-dasharray="4 4"/>
        <rect x="49" y="17" width="31" height="24" rx="4" class="violet"/>
        <path d="m67 28 5 18 4-7 8-3Z" fill="var(--surface)"/>
      </g>
      <g v-else-if="name === 'policy'">
        <path d="M20 14h56M20 37h56" class="muted" stroke-width="5"/>
        <circle cx="60" cy="14" r="7" class="green" fill="currentColor"/>
        <circle cx="36" cy="37" r="7" class="muted" fill="currentColor"/>
      </g>
      <g v-else-if="name === 'sources'">
        <g v-for="(color, i) in ['blue', 'amber', 'green']" :key="color" :class="color" :transform="'translate(' + (i * 29 + 9) + ' 12)'">
          <ellipse cx="10" cy="4" rx="10" ry="4"/>
          <path d="M0 4v20a10 4 0 0 0 20 0V4M0 14a10 4 0 0 0 20 0"/>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.glyph {
  --surface: var(--vp-c-bg);
  --blue: #3881e1;
  --green: #159b80;
  --amber: #ed8c2e;
  --violet: #9070dc;
  --muted: #939cae;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  max-width: 152px;
  aspect-ratio: 1.8;
  border-radius: 12px;
  background: var(--surface);
  border: 1px solid var(--vp-c-divider);
  font: 650 clamp(14px, 1.2vw, 17px)/1.25 var(--vp-font-family-mono);
}
.glyph img { width: min(23%, 28px); height: auto; border-radius: 22%; }
.ollama { width: 26%; height: auto; }
.illustration {
  width: 88%;
  height: 88%;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
text { fill: currentColor; stroke: none; font-size: 19px; }
.selection { font-size: 13px; }
.blue { color: var(--blue); }
.green { color: var(--green); }
.amber { color: var(--amber); }
.violet { color: var(--violet); }
.muted { color: var(--muted); }
.docs-icon { color: var(--blue); }
li:nth-child(2n) .docs-icon { color: var(--green); }
li:nth-child(3n) .docs-icon { color: var(--violet); }
</style>
