<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { NEWS_PRODUCTS } from '../../../news'
import { getNewsCopy } from './news-copy'
import { data } from './releases.data.mts'

const { lang, page } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))
const copy = computed(() => getNewsCopy(lang.value))

const normalizedPath = computed(() =>
  '/' + page.value.relativePath.replace(/\.md$/, ''),
)

const localeReleases = computed(() =>
  data.filter(({ url }) => url.startsWith(isZh.value ? '/zh/news/' : '/news/')),
)

const currentIndex = computed(() =>
  localeReleases.value.findIndex((entry) => entry.url.replace(/\.html$/, '') === normalizedPath.value),
)

const newerRelease = computed(() =>
  currentIndex.value > 0 ? localeReleases.value[currentIndex.value - 1] : undefined,
)

const olderRelease = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < localeReleases.value.length - 1
    ? localeReleases.value[currentIndex.value + 1]
    : undefined,
)
</script>

<template>
  <nav v-if="newerRelease || olderRelease" class="news-pager" :aria-label="copy.pagerLabel">
    <a
      v-if="newerRelease"
      class="news-pager-card news-pager-card--newer"
      :data-product="newerRelease.product"
      :href="withBase(newerRelease.url)"
    >
      <span class="news-pager-dir">
        <span class="editorial-arrow editorial-arrow--back" aria-hidden="true"></span>
        <span>{{ copy.newerRelease }}</span>
      </span>
      <span class="news-pager-product">
        <img
          class="news-product-logo"
          :src="withBase(NEWS_PRODUCTS[newerRelease.product].logo)"
          alt=""
          width="16"
          height="16"
          loading="lazy"
          decoding="async"
        >
        <span>{{ NEWS_PRODUCTS[newerRelease.product].name }}</span>
        <span v-if="newerRelease.version" class="news-version-tag">{{ newerRelease.version }}</span>
      </span>
      <span class="news-pager-title">{{ newerRelease.title }}</span>
    </a>
    <span v-else class="news-pager-spacer" aria-hidden="true"></span>

    <a
      v-if="olderRelease"
      class="news-pager-card news-pager-card--older"
      :data-product="olderRelease.product"
      :href="withBase(olderRelease.url)"
    >
      <span class="news-pager-dir">
        <span>{{ copy.olderRelease }}</span>
        <span class="editorial-arrow" aria-hidden="true"></span>
      </span>
      <span class="news-pager-product">
        <img
          class="news-product-logo"
          :src="withBase(NEWS_PRODUCTS[olderRelease.product].logo)"
          alt=""
          width="16"
          height="16"
          loading="lazy"
          decoding="async"
        >
        <span>{{ NEWS_PRODUCTS[olderRelease.product].name }}</span>
        <span v-if="olderRelease.version" class="news-version-tag">{{ olderRelease.version }}</span>
      </span>
      <span class="news-pager-title">{{ olderRelease.title }}</span>
    </a>
  </nav>
</template>
