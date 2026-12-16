<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import ProductHero from './ProductHero.vue'

const clients = {
  MongoDB: { src: '/dockit-mongodb-editor.webp', width: 2080, height: 1352 },
  DynamoDB: { src: '/dockit-dynamodb-partiql-editor.webp', width: 2080, height: 1352 },
  Elasticsearch: { src: '/dockit-client-ui.webp', width: 3424, height: 2224 },
  OpenSearch: { src: '/manage-indices.webp', width: 2080, height: 1352 },
}

const { frontmatter, lang } = useData()
const preview = computed(() => clients[frontmatter.value.database as keyof typeof clients])
const zh = computed(() => lang.value.startsWith('zh'))
const base = computed(() => zh.value ? '/zh' : '')
const hero = computed(() => ({
  name: 'DocKit',
  headline: frontmatter.value.database + (zh.value ? ' GUI 客户端' : ' GUI Client'),
  tagline: frontmatter.value.description,
  screenshot: preview.value.src,
  actions: [
    { text: zh.value ? '免费下载 DocKit' : 'Download DocKit', link: base.value + '/download#dockit', theme: 'brand' as const },
    { text: zh.value ? '在 GitHub 上查看' : 'View on GitHub', link: 'https://github.com/geek-fun/dockit', theme: 'alt' as const, external: true },
  ],
}))
</script>

<template>
  <main class="dockit-client">
    <ProductHero :hero="hero">
      <template #preview>
        <figure>
          <a :href="hero.screenshot" target="_blank" rel="noopener"
            :aria-label="zh ? '在新标签页中放大查看截图' : 'Open full-size screenshot in a new tab'">
            <img :src="hero.screenshot" :alt="frontmatter.preview" fetchpriority="high"
              :width="preview.width" :height="preview.height" />
          </a>
          <figcaption>{{ frontmatter.preview }}</figcaption>
        </figure>
      </template>
    </ProductHero>

    <div class="client-guide">
      <nav :aria-label="zh ? '本页内容' : 'On this page'">
        <a href="#features">{{ zh ? '主要功能' : 'Features' }}</a>
        <a href="#comparison">{{ zh ? '工具对比' : 'Comparison' }}</a>
        <a href="#getting-started">{{ zh ? '快速开始' : 'Quick start' }}</a>
        <a href="#faq">{{ zh ? '常见问题' : 'FAQ' }}</a>
      </nav>
      <Content class="vp-doc" />
      <nav :aria-label="zh ? 'DocKit 数据库客户端' : 'DocKit database clients'">
        <a :href="base + '/products/dockit/'">{{ zh ? 'DocKit 概览' : 'Explore DocKit' }}</a>
        <template v-for="(_, name) in clients" :key="name">
          <a v-if="name !== frontmatter.database" :href="base + '/products/dockit/' + name.toLowerCase() + '-gui-client'">{{ name }}</a>
        </template>
      </nav>
    </div>
  </main>
</template>

<style scoped lang="scss">
.dockit-client {
  --client-accent: #b95600;
  --client-link: #924800;
  --vp-c-brand-1: var(--client-link);
  --vp-c-brand-2: var(--client-link);
  --vp-code-color: var(--client-link);
  :deep(.hero-section) { padding-block: clamp(40px, 5vw, 80px) 32px; }
  :deep(.hero-brand-text) { color: var(--client-accent); }
  :deep(.hero-headline) { white-space: normal; text-wrap: balance; }
  :deep(.hero-tagline) {
    max-width: 66ch;
    font-size: 1.125rem;
    line-height: 1.6;
    text-wrap: pretty;
  }
  :deep(.gf-btn) { min-height: 44px; }
  :deep(.hero-visual) { max-width: 960px; }
  :deep(a:focus-visible), :deep(summary:focus-visible) {
    outline: 2px solid var(--client-accent);
    outline-offset: 4px;
  }
}
.dark .dockit-client {
  --client-accent: var(--gf-c-brand-display);
  --client-link: var(--gf-c-brand-display);
}
figure {
  margin: 0;
  width: 100%;
  a { display: block; cursor: zoom-in; }
  img { width: 100%; height: auto; }
}
figcaption {
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.5;
  text-wrap: balance;
}
.client-guide {
  max-width: 840px;
  margin: auto;
  padding: 0 24px 64px;
}
nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0 28px;
  padding: 8px 0;
  border-block: 1px solid var(--vp-c-divider);
  font-size: 0.875rem;
  font-weight: 600;
  a { display: inline-flex; min-height: 44px; align-items: center; }
  a:hover { color: var(--client-link); text-decoration: underline; text-underline-offset: 4px; }
}
.vp-doc {
  padding-bottom: 40px;
  overflow-wrap: anywhere;
  :deep(h2) {
    border: 0;
    padding: 0;
    margin: 56px 0 20px;
    font-size: 1.75rem;
    line-height: 1.25;
    text-wrap: balance;
  }
  :deep(h3) { margin-top: 32px; line-height: 1.4; text-wrap: pretty; }
  :deep(p) { max-width: 74ch; }
  :deep(table) {
    display: table;
    width: 100%;
    table-layout: fixed;
    font-size: 1rem;
  }
  :deep(th), :deep(td) { vertical-align: top; line-height: 1.6; }
  :deep(th:first-child) { width: 22%; }
  :deep(summary) { cursor: pointer; font-weight: 600; padding-block: 12px; }
  :deep(details) { margin: 16px 0; border-block: 1px solid var(--vp-c-divider); }
  :deep(details[open]) { padding-bottom: 16px; }
  :deep(img), :deep(video) { width: 100%; height: auto; }
}
@media (max-width: 768px) {
  .dockit-client {
    :deep(.hero-brand-text) { display: block; margin-bottom: 4px; }
    :deep(.hero-tagline) { font-size: 1rem; }
    :deep(.gf-btn) { min-height: 48px; }
    :deep(.hero-actions) { gap: 12px; }
    :deep(.hero-container) { gap: 20px; }
  }
  nav { gap: 0 16px; }
  .vp-doc {
    :deep(h2) { margin-top: 36px; font-size: 1.5rem; }
  }
}
@media (max-width: 640px) {
  .vp-doc {
    :deep(table), :deep(thead), :deep(tbody) { display: block; }
    :deep(table) { overflow: visible; font-size: 0.875rem; }
    :deep(tr) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      background: var(--vp-c-bg);
      border: 0;
    }
    :deep(th), :deep(td) {
      min-width: 0;
      padding: 10px;
      border: 0;
      hyphens: auto;
      text-align: left;
    }
    :deep(th:first-child) {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      clip-path: inset(50%);
      overflow: hidden;
    }
    :deep(th:not(:first-child)) {
      background: var(--vp-c-bg);
      color: var(--client-link);
      font-size: 1rem;
      align-self: end;
    }
    :deep(td:first-child) {
      grid-column: 1 / -1;
      background: var(--vp-c-bg-soft);
      font-weight: 600;
    }
    :deep(td:last-child) { border-left: 1px solid var(--vp-c-divider); }
  }
}
</style>
