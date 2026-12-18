<script setup lang="ts">
import type { DesktopApp } from '../download-data'
import ProductDownload from './ProductDownload.vue'

export type ProductAction =
  | { text: string; link: string; theme: 'brand' | 'alt'; external?: boolean }
  | { installer: DesktopApp['id'] }

defineProps<{ actions: ProductAction[]; menuId: string }>()
</script>

<template>
  <template v-for="action in actions" :key="'installer' in action ? action.installer : action.link">
    <ProductDownload
      v-if="'installer' in action"
      :id="menuId"
      :product="action.installer"
      pill
    />
    <a
      v-else
      :href="action.link"
      :class="['gf-btn', action.theme === 'brand' ? 'gf-btn-primary' : 'gf-btn-secondary']"
      :target="action.external ? '_blank' : undefined"
      :rel="action.external ? 'noopener noreferrer' : undefined"
    >
      {{ action.text }}
    </a>
  </template>
</template>
