<template>
  <div class="page">
    <div v-if="loading" class="page__loading">Chargement...</div>
    <div v-else-if="error" class="page__error">{{ error }}</div>
    <div v-else-if="page" class="page__content">
      <h1 class="page__title">{{ page.title }}</h1>
      
      <div v-if="page.layout && page.layout.length > 0" class="page__blocks">
        <component
          v-for="(block, index) in page.layout"
          :key="index"
          :is="getBlockComponent(block.blockType)"
          :block="block"
        />
      </div>
    </div>
    <div v-else class="page__not-found">
      Page non trouvée.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { pageService, type Page } from '@/services/api'
import HeroBanner from '@/components/blocks/HeroBanner.vue'
import ArticleList from '@/components/blocks/ArticleList.vue'
import ContentBlock from '@/components/blocks/ContentBlock.vue'
import ImageBlock from '@/components/blocks/ImageBlock.vue'

const route = useRoute()
const page = ref<Page | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const getBlockComponent = (blockType: string) => {
  switch (blockType) {
    case 'heroBanner':
      return HeroBanner
    case 'articleList':
      return ArticleList
    case 'contentBlock':
      return ContentBlock
    case 'imageBlock':
      return ImageBlock
    default:
      return null
  }
}

onMounted(async () => {
  const slug = route.params.slug as string
  
  // Exclure les routes existantes
  if (['articles', 'about'].includes(slug)) {
    return
  }
  
  try {
    page.value = await pageService.getBySlug(slug)
    if (!page.value) {
      error.value = 'Page non trouvée'
    }
  } catch (err) {
    error.value = 'Erreur lors du chargement de la page'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<style lang="scss" scoped>
.page {
  padding: 2rem 0;
}

.page__title {
  text-align: center;
  margin-bottom: 2rem;
}

.page__blocks {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.page__loading,
.page__error,
.page__not-found {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.page__error {
  color: #d32f2f;
}
</style>

