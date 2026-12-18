<script setup lang="ts">
import { useData } from 'vitepress'
import DocsDb from '../docs/DocsDb.vue'
import { data as profiles } from './sqlkit/profiles.data.mts'

defineProps<{ title: string; anchor?: string }>()
const { lang } = useData()

// Keep the original logo order. New entries from the driver guide follow it.
const tones: Record<string, string> = {
  oracle: '#f80000',
  mysql: '#4479a1',
  sqlserver: '#cc2927',
  postgresql: '#4169e1',
  snowflake: '#29b5e8',
  databricks: '#ff3621',
  db2: '#054ada',
  cassandra: '#1287b1',
  sqlite: '#5aa6d6',
  mariadb: '#c0765a',
  hive: '#fdee00',
  access: '#a4373a',
  bigquery: '#669df6',
  hana: '#0099cc',
  teradata: '#f37421',
  clickhouse: '#fccb00',
  firebird: '#e66510',
  redshift: '#8b4dff',
  informix: '#0089d1',
  duckdb: '#fff000',
  vertica: '#e6742d',
  h2: '#1a6b3c',
  trino: '#dd00a1',
  presto: '#58c1c8',
  timescaledb: '#fdb515',
  cockroachdb: '#6933ff',
  questdb: '#e34a6f',
  derby: '#9b2b2b',
  iris: '#ba0c2f',
  yugabytedb: '#1a8cff',
  exasol: '#e20074',
  manticore: '#f68121',
  tidb: '#e6002b',
  polardb: '#00a1d6',
  tdengine: '#f90',
  oceanbase: '#ff6a00',
  gbase: '#1a73e8',
  starrocks: '#5b2ad4',
  tdsql: '#0052d9',
  opengauss: '#0056d2',
  kylin: '#00968b',
  kingbasees: '#0d6efd',
  doris: '#1b7dfa',
  databend: '#e5143d',
  dm8: '#c9372d',
  goldendb: '#d6a235',
  gaussdb: '#1e88e5',
  highgo: '#1ba0e2',
  uxdb: '#1e3a5f',
  vastbase: '#0066b4',
  yashandb: '#0a5c8a',
  xugudb: '#004080',
  selectdb: '#ff6900',
  rqlite: '#3b66bc',
  turso: '#4ff8d2',
  sqlcipher: '#276d91',
  alloydb: '#4285f4',
  cloudsqlpg: '#4285f4',
  cloudsqlmysql: '#4285f4',
  cratedb: '#1e8ae0',
  enterprisedb: '#336791',
  fujitsupg: '#4169e1',
  greenplum: '#31a868',
  materialize: '#7d4bc6',
  singlestore: '#a052cf',
  scylladb: '#32a9df',
}

const order = new Map(Object.keys(tones).map((key, index) => [key, index]))
const rank = (id: string) => order.get(id) ?? order.size
const databases = [...profiles].sort((a, b) => rank(a.id) - rank(b.id))

const guide = (path?: string) => {
  if (!path) return
  const localized = !['en', 'zh'].includes(lang.value) ? path.split('#')[0] : path
  return (lang.value === 'en' ? '' : '/' + lang.value) + localized
}
</script>

<template>
  <section class="database-section">
    <div class="container">
      <div class="database-header">
        <h2 :id="anchor" class="database-title">{{ title }}</h2>
      </div>
      <ul class="database-grid">
        <li v-for="item in databases" :key="item.label">
          <component
            :is="item.guide ? 'a' : 'div'"
            :href="guide(item.guide)"
            class="database-item"
            :title="item.label"
            :style="{ '--db-tone': tones[item.id] ?? 'var(--vp-c-brand-1)' }"
          >
            <DocsDb :id="item.id" :label="item.name" />
          </component>
        </li>
      </ul>
      <slot />
    </div>
  </section>
</template>

<style scoped lang="scss">
.container {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  width: 100%;

  @media (min-width: 1440px) {
    max-width: 1320px;
    padding: 0 48px;
  }
}

.database-section {
  padding: 48px 0 64px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--vp-c-brand-1) 6%, transparent) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 32px 0 48px;
  }
}

.database-header {
  text-align: center;
  margin-bottom: 40px;
}

.database-title {
  scroll-margin-top: calc(var(--vp-nav-height) + 20px);
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  margin: 0;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 1.375rem;
  }
}

.database-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;

  @media (max-width: 768px) {
    gap: 10px;
  }
}

.database-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100px;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  background: color-mix(in srgb, var(--vp-c-bg-soft) 70%, transparent);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--gf-c-border-subtle, var(--vp-c-divider));
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover, &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px color-mix(in srgb, var(--db-tone) 20%, transparent);
    border-color: var(--db-tone);
  }

  @media (max-width: 768px) {
    width: min(88px, calc((100vw - 68px) / 3));
  }
}

.database-item :deep(.docs-db) { display: contents; }

.database-item :deep(.docs-db__icon) {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background: var(--vp-c-bg);
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

  @media (max-width: 768px) {
    width: 38px;
    height: 38px;
  }
}

.database-item :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.database-item :deep(.docs-db__label) {
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-align: center;
  line-height: 1.3;
  max-width: 88px;
  text-wrap: balance;
  overflow-wrap: anywhere;

  @media (max-width: 768px) {
    font-size: 0.625rem;
    max-width: min(74px, 100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .database-item, .database-item:hover, .database-item:focus-visible { transition: none; transform: none; }
}
</style>
