<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { blogDateFormatter } from '../../../blog'
import {
  DOCKIT_V09_PATCHES,
  NEWS_PRODUCTS,
  type NewsProductId,
  type NewsRelease,
} from '../../../news'
import { getLocalizedSitePath } from '../../../site-navigation'
import { getLocalizedEditorialCopy } from '../editorial-copy'
import { getNewsCopy } from './news-copy'
import { data } from './releases.data.mts'

type ProductFilter = 'all' | NewsProductId

const { lang } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))
const isFallbackLocale = computed(() => Boolean(getLocalizedEditorialCopy(lang.value)))
const copy = computed(() => getNewsCopy(lang.value))
const formatter = computed(() => blogDateFormatter(lang.value))
const formatDate = (date: string): string => formatter.value.format(new Date(date))

const releases = computed(() =>
  data.filter(({ url }) => url.startsWith(isZh.value ? '/zh/news/' : '/news/')),
)

const latestByProduct = computed<NewsRelease[]>(() => {
  const seen = new Set<NewsProductId>()
  const result: NewsRelease[] = []
  for (const release of releases.value) {
    if (!seen.has(release.product)) {
      seen.add(release.product)
      result.push(release)
    }
  }
  return result
})

const productCounts = computed(() => {
  const counts = new Map<NewsProductId, number>()
  for (const release of releases.value) {
    counts.set(release.product, (counts.get(release.product) ?? 0) + 1)
  }
  return counts
})

const filterOptions = computed(() => {
  const products = (['dockit', 'sqlkit', 'data-studio-agent', 'community'] as NewsProductId[])
    .filter((id) => (productCounts.value.get(id) ?? 0) > 0)
    .map((id) => ({
      id: id as ProductFilter,
      label: NEWS_PRODUCTS[id].name,
      logo: NEWS_PRODUCTS[id].logo,
      count: productCounts.value.get(id) ?? 0,
    }))

  return [
    {
      id: 'all' as ProductFilter,
      label: copy.value.filterAll,
      logo: undefined,
      count: releases.value.length,
    },
    ...products,
  ]
})

const activeProduct = ref<ProductFilter>('all')

const filteredReleases = computed(() =>
  activeProduct.value === 'all'
    ? releases.value
    : releases.value.filter((release) => release.product === activeProduct.value),
)

type ReleaseDateGroup = {
  date: string
  releases: NewsRelease[]
}

const groupedReleases = computed<ReleaseDateGroup[]>(() => {
  const groups: ReleaseDateGroup[] = []
  for (const release of filteredReleases.value) {
    const dateKey = release.date ?? ''
    const last = groups[groups.length - 1]
    if (last && last.date === dateKey) {
      last.releases.push(release)
    } else {
      groups.push({ date: dateKey, releases: [release] })
    }
  }
  return groups
})

const downloadHref = (product: NewsProductId): string | undefined => {
  const hash = NEWS_PRODUCTS[product].downloadHash
  if (!hash) return undefined
  return withBase(`${getLocalizedSitePath('/download', lang.value)}#${hash}`)
}

const isV09Release = (release: NewsRelease): boolean =>
  release.url.endsWith('/dockit-v0-9-release') || release.url.endsWith('/dockit-v0-9-release.html')
</script>

<template>
  <div class="editorial-index news-index">
    <header class="editorial-index-heading news-index-heading">
      <h1>{{ copy.title }}</h1>
      <p>{{ copy.description }}</p>
      <p v-if="copy.sourceNote" class="news-source-note">{{ copy.sourceNote }}</p>
    </header>

    <section
      v-if="latestByProduct.length"
      class="news-spotlight"
      aria-labelledby="latest-releases-title"
    >
      <div class="news-section-heading">
        <h2 id="latest-releases-title">{{ copy.latestReleases }}</h2>
      </div>

      <div
        class="news-spotlight-grid"
        :class="{ 'news-spotlight-grid--single': latestByProduct.length === 1 }"
      >
        <article
          v-for="release in latestByProduct"
          :key="release.url"
          class="news-spotlight-card"
          :data-product="release.product"
        >
          <div class="news-card-meta">
            <span class="news-product-chip">
              <img
                class="news-product-logo"
                :src="withBase(NEWS_PRODUCTS[release.product].logo)"
                alt=""
                width="24"
                height="24"
                loading="eager"
                decoding="async"
              >
              <span class="news-product-name">{{ NEWS_PRODUCTS[release.product].name }}</span>
              <span v-if="release.version" class="news-version-tag">{{ release.version }}</span>
            </span>
            <time v-if="release.date" :datetime="release.date">{{ formatDate(release.date) }}</time>
          </div>

          <h3>
            <a
              class="news-stretched-link"
              :href="withBase(release.url)"
              :lang="isFallbackLocale ? 'en' : undefined"
              :hreflang="isFallbackLocale ? 'en' : undefined"
            >{{ release.title }}</a>
          </h3>

          <p v-if="release.description" class="news-card-summary">{{ release.description }}</p>

          <div class="news-card-footer">
            <span class="news-read-cue" aria-hidden="true">
              {{ copy.readNotes }}
              <span class="editorial-arrow"></span>
            </span>

            <div class="news-utility-links">
              <a
                v-if="downloadHref(release.product)"
                class="news-utility-link"
                :href="downloadHref(release.product)"
              >
                <svg class="news-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
                <span>{{ copy.download }}</span>
              </a>
              <a
                v-if="release.githubUrl"
                class="news-utility-link"
                :href="release.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{{ copy.github }}</span>
                <svg class="news-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="all-releases" class="news-history" aria-labelledby="all-releases-title">
      <div class="news-section-heading news-history-heading">
        <div class="news-history-title-group">
          <h2 id="all-releases-title">{{ copy.allReleases }}</h2>
          <p class="news-history-count">{{ copy.count(filteredReleases.length) }}</p>
        </div>

        <div
          v-if="filterOptions.length > 2"
          class="news-filters"
          role="group"
          :aria-label="copy.filterLabel"
        >
          <button
            v-for="option in filterOptions"
            :key="option.id"
            type="button"
            class="news-filter-btn"
            :class="{ 'is-active': activeProduct === option.id }"
            :data-product="option.id === 'all' ? undefined : option.id"
            :aria-pressed="activeProduct === option.id"
            @click="activeProduct = option.id"
          >
            <img
              v-if="option.logo"
              class="news-filter-logo"
              :src="withBase(option.logo)"
              alt=""
              width="16"
              height="16"
              decoding="async"
            >
            <span>{{ option.label }}</span>
            <span class="news-filter-count">{{ option.count }}</span>
          </button>
        </div>
      </div>

      <ol v-if="groupedReleases.length" class="news-timeline" role="list">
        <li v-for="group in groupedReleases" :key="group.date || 'undated'" class="news-date-group">
          <div class="news-date-rail">
            <time v-if="group.date" :datetime="group.date">{{ formatDate(group.date) }}</time>
          </div>

          <div class="news-group-entries">
            <template v-for="release in group.releases" :key="release.url">
              <article class="news-entry" :data-product="release.product">
                <div class="news-entry-meta">
                  <span class="news-product-chip news-product-chip--compact">
                    <img
                      class="news-product-logo"
                      :src="withBase(NEWS_PRODUCTS[release.product].logo)"
                      alt=""
                      width="18"
                      height="18"
                      loading="lazy"
                      decoding="async"
                    >
                    <span class="news-product-name">{{ NEWS_PRODUCTS[release.product].name }}</span>
                    <span v-if="release.version" class="news-version-tag">{{ release.version }}</span>
                  </span>
                </div>

                <h3>
                  <a
                    class="news-stretched-link"
                    :href="withBase(release.url)"
                    :lang="isFallbackLocale ? 'en' : undefined"
                    :hreflang="isFallbackLocale ? 'en' : undefined"
                  >{{ release.title }}</a>
                </h3>

                <p v-if="release.description" class="news-entry-summary">
                  {{ release.description }}
                </p>

                <div class="news-entry-footer">
                  <span class="news-read-cue" aria-hidden="true">
                    {{ copy.readNotes }}
                    <span class="editorial-arrow"></span>
                  </span>

                  <div class="news-utility-links">
                    <a
                      v-if="downloadHref(release.product)"
                      class="news-utility-link"
                      :href="downloadHref(release.product)"
                    >{{ copy.download }}</a>
                    <a
                      v-if="release.githubUrl"
                      class="news-utility-link"
                      :href="release.githubUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{{ copy.github }}</span>
                      <svg class="news-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>

              <details v-if="isV09Release(release)" class="news-patches" data-product="dockit">
                <summary class="news-patches-summary">
                  <svg class="news-patches-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                  <span>{{ copy.patchSummary(DOCKIT_V09_PATCHES.length) }}</span>
                </summary>

                <ol class="news-patches-list" role="list">
                  <li v-for="patch in DOCKIT_V09_PATCHES" :key="patch.version" class="news-patch-item">
                    <div class="news-patch-head">
                      <span class="news-version-tag">{{ patch.version }}</span>
                      <a
                        class="news-patch-link"
                        :href="patch.githubUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        :lang="isFallbackLocale ? 'en' : undefined"
                      >
                        <span>{{ isZh ? patch.title.zh : patch.title.en }}</span>
                        <svg class="news-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </a>
                      <time :datetime="patch.date">{{ formatDate(patch.date) }}</time>
                    </div>
                    <p class="news-patch-summary">{{ isZh ? patch.summary.zh : patch.summary.en }}</p>
                  </li>
                </ol>
              </details>
            </template>
          </div>
        </li>
      </ol>

      <p v-else class="news-empty">{{ copy.emptyFilter }}</p>
    </section>
  </div>
</template>
