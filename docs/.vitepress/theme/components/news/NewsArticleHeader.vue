<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { blogDate, blogDateFormatter } from '../../../blog'
import {
  extractReleaseVersion,
  getNewsProductId,
  NEWS_PRODUCTS,
  type NewsFrontmatter,
} from '../../../news'
import { getLocalizedSitePath } from '../../../site-navigation'
import { getNewsCopy } from './news-copy'
import { data } from './releases.data.mts'

const { frontmatter, lang, page } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))
const copy = computed(() => getNewsCopy(lang.value))
const article = computed(() => frontmatter.value as NewsFrontmatter)

const normalizedPath = computed(() =>
  '/' + page.value.relativePath.replace(/\.md$/, ''),
)

const matchedRelease = computed(() =>
  data.find((entry) => entry.url.replace(/\.html$/, '') === normalizedPath.value),
)

const productId = computed(
  () => matchedRelease.value?.product ?? getNewsProductId(page.value.relativePath, article.value.product),
)
const productMeta = computed(() => NEWS_PRODUCTS[productId.value])
const version = computed(
  () => matchedRelease.value?.version ?? extractReleaseVersion(page.value.relativePath, article.value.version),
)
const date = computed(() => matchedRelease.value?.date ?? blogDate(article.value.date))
const formattedDate = computed(() =>
  date.value ? blogDateFormatter(lang.value).format(new Date(date.value)) : undefined,
)
const deck = computed(() => article.value.summary ?? article.value.description)
const githubUrl = computed(() => matchedRelease.value?.githubUrl ?? article.value.githubUrl)
const downloadHref = computed(() => {
  const hash = productMeta.value.downloadHash
  if (!hash) return undefined
  return withBase(`${getLocalizedSitePath('/download', lang.value)}#${hash}`)
})
</script>

<template>
  <header class="news-article-header" :data-product="productId">
    <a class="news-article-back" :href="withBase(isZh ? '/zh/news' : '/news')">
      <span class="editorial-arrow editorial-arrow--back" aria-hidden="true"></span>
      <span>{{ copy.backToNews }}</span>
    </a>

    <slot />

    <p v-if="deck" class="news-article-deck">{{ deck }}</p>

    <div class="news-article-bar">
      <div class="news-article-meta">
        <span class="news-product-chip">
          <img
            class="news-product-logo"
            :src="withBase(productMeta.logo)"
            alt=""
            width="20"
            height="20"
            decoding="async"
          >
          <span class="news-product-name">{{ productMeta.name }}</span>
          <span v-if="version" class="news-version-tag">{{ version }}</span>
        </span>
        <time v-if="date" :datetime="date">{{ formattedDate }}</time>
      </div>

      <div v-if="downloadHref || githubUrl" class="news-article-actions">
        <a v-if="downloadHref" class="news-action-pill news-action-pill--primary" :href="downloadHref">
          <svg class="news-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          </svg>
          <span>{{ copy.downloadProduct(productMeta.name) }}</span>
        </a>
        <a
          v-if="githubUrl"
          class="news-action-pill news-action-pill--ghost"
          :href="githubUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{{ copy.githubRelease }}</span>
          <svg class="news-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      </div>
    </div>
  </header>
</template>
