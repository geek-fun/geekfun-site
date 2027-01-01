<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useData } from 'vitepress'
import ProductHero from './ProductHero.vue'
import ProductPlatformGrid from './ProductPlatformGrid.vue'
import ProductShowcase from './ProductShowcase.vue'
import ProductFeatures from './ProductFeatures.vue'
import ProductSecurity from './ProductSecurity.vue'
import ProductCTA from './ProductCTA.vue'
import ProductInstall from './ProductInstall.vue'
import ProductEcosystem from './ProductEcosystem.vue'
import ProductArchitecture from './ProductArchitecture.vue'
import ProductTools from './ProductTools.vue'

const AnyTermOverview = defineAsyncComponent(() => import('./anyterm/AnyTermOverview.vue'))
const SqlKitOverview = defineAsyncComponent(() => import('./sqlkit/SqlKitOverview.vue'))
const { frontmatter } = useData()
</script>

<template>
  <main id="main-content" class="product-layout" :class="{ 'sqlkit-page': frontmatter.showBody === 'sqlkit' }">
    <AnyTermOverview v-if="frontmatter.showBody === 'anyterm'" />
    <SqlKitOverview v-else-if="frontmatter.showBody === 'sqlkit'" />
    <ProductHero v-else-if="frontmatter.hero" :hero="frontmatter.hero" />
    <ProductShowcase v-if="frontmatter.showcase" :showcase="frontmatter.showcase" />
    <ProductInstall v-if="frontmatter.install" :install="frontmatter.install" />
    <ProductEcosystem v-if="frontmatter.ecosystem" :ecosystem="frontmatter.ecosystem" />
    <ProductArchitecture v-if="frontmatter.architecture" :architecture="frontmatter.architecture" />
    <ProductTools v-if="frontmatter.tools" :tools="frontmatter.tools" />
    <ProductFeatures v-if="frontmatter.features" :features="frontmatter.features" />
    <section v-if="frontmatter.showBody === true" class="product-body vp-doc">
      <Content />
    </section>
    <ProductSecurity v-if="frontmatter.security" :security="frontmatter.security" />
    <ProductPlatformGrid v-if="frontmatter.platforms" :platforms="frontmatter.platforms" />
    <ProductCTA v-if="frontmatter.cta" :cta="frontmatter.cta" />
  </main>
</template>

<style scoped lang="scss">
.product-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.dark .sqlkit-page :deep(.platform-logo) { filter: invert(1); }

.sqlkit-page :deep(:is(.hero-section, .cta-section)) {
  overflow: clip visible;
}

@media (max-width: 680px) {
  .sqlkit-page :deep(:is(.hero-actions, .cta-actions)) {
    position: relative;
    width: 100%;
    max-width: 480px;
    flex-direction: row;
    flex-wrap: nowrap;
    gap: 8px;
  }

  .sqlkit-page :deep(.download) { flex: 1 0 auto; }
  .sqlkit-page :deep(.get-app) { flex: 1; }

  .sqlkit-page :deep(:is(.hero-actions, .cta-actions) .gf-btn) {
    width: auto;
    flex: 1 1 auto;
    min-width: 0;
    white-space: normal;
    text-wrap: balance;
    padding-inline: clamp(6px, 2.5vw, 12px);
    font-size: clamp(14px, 4vw, 15px);
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sqlkit-page :deep(.platform-item:hover) { transform: none; }
}

.product-body {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 48px 24px 72px;
}
</style>
